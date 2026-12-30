import AVFoundation
import SwiftUI

final class SoundEngine: ObservableObject {
    @Published var frequency: Double?
    @Published var listening = false
    @Published var playing = false
    @Published var problem = false
    @Published var beat = -1
    private var engine: AVAudioEngine?
    private var tapped = false
    private var token = UUID()
    private var timer: Timer?
    private var median = [Double]()
    private var misses = 0
    private let session = AVAudioSession.sharedInstance()

    func stop() {
        token = UUID()
        timer?.invalidate()
        timer = nil
        if tapped { engine?.inputNode.removeTap(onBus: 0) }
        tapped = false
        engine?.stop()
        engine = nil
        if listening || playing { try? session.setActive(false, options: .notifyOthersOnDeactivation) }
        frequency = nil
        playing = false
        listening = false
        problem = false
        beat = -1
        median.removeAll()
        misses = 0
    }

    func listen() {
        stop()
        let id = token
        AVAudioApplication.requestRecordPermission { [weak self] granted in
            DispatchQueue.main.async {
                guard let self, self.token == id else { return }
                if granted { self.capture(id) } else { self.problem = true }
            }
        }
    }

    private func capture(_ id: UUID) {
        do {
            try session.setCategory(.record, mode: .measurement)
            try session.setActive(true)
            listening = true
            let graph = AVAudioEngine()
            engine = graph
            let mic = graph.inputNode
            let format = mic.outputFormat(forBus: 0)
            let rate = format.sampleRate
            guard rate >= 16000, format.channelCount > 0 else { stop(); problem = true; return }
            let size = rate > 96000 ? 32768 : (rate > 48000 ? 16384 : 8192)
            let worker = SampleWindow(size: size, rate: rate)
            mic.installTap(onBus: 0, bufferSize: 2048, format: format) { [weak self] buffer, _ in
                guard let ptr = buffer.floatChannelData?[0] else { return }
                let chunk = Array(UnsafeBufferPointer(start: ptr,count: Int(buffer.frameLength)))
                worker.feed(chunk) { [weak self] result in
                    DispatchQueue.main.async {
                        guard let self, self.token == id else { return }
                        if let result {
                            self.misses = 0
                            self.median.append(result)
                            if self.median.count > 3 { self.median.removeFirst() }
                            self.frequency = self.median.sorted()[self.median.count/2]
                        } else {
                            self.misses += 1
                            if self.misses >= 4 { self.frequency = nil; self.median.removeAll() }
                        }
                    }
                }
            }
            tapped = true
            try graph.start()
        } catch { stop(); problem = true }
    }

    // Render a complete bar and loop it in the audio engine, independent of UI timers.
    func sound(hz: Double? = nil, bpm: Int = 100, beats: Int = 4, volume: Double = 0.5) {
        stop()
        do {
            try session.setCategory(.playback, mode: .default, options: [.mixWithOthers])
            try session.setActive(true)
            playing = true
            let graph = AVAudioEngine(), player = AVAudioPlayerNode()
            engine = graph
            let rate = 44100.0
            let period = 60.0/Double(bpm)
            let seconds = hz == nil ? period*Double(beats) : 2.0
            let count = Int((seconds*rate).rounded())
            guard let fmt = AVAudioFormat(standardFormatWithSampleRate: rate,channels: 1),
                  let pcm = AVAudioPCMBuffer(pcmFormat: fmt,frameCapacity: AVAudioFrameCount(count)),
                  let data = pcm.floatChannelData?[0] else { stop(); problem = true; return }
            pcm.frameLength = AVAudioFrameCount(count)
            for i in 0..<count {
                let t = Double(i)/rate
                let j = Int(t/period)
                let u = hz == nil ? t-Double(j)*period : t
                let f = hz ?? (j == 0 ? 1420.0 : 880.0)
                let env = min(1,u*500)*exp(-(hz == nil ? 88.0 : 2.6)*u)
                data[i] = Float(volume*0.5*env*sin(2*Double.pi*f*u))
            }
            graph.attach(player)
            graph.connect(player,to:graph.mainMixerNode,format:fmt)
            try graph.start()
            player.scheduleBuffer(pcm,at:nil,options:hz == nil ? .loops : [])
            player.play()
            let id = token
            if hz == nil {
                timer = Timer.scheduledTimer(withTimeInterval: 0.025,repeats:true) { [weak self] _ in
                    guard let self, self.token == id, let render = player.lastRenderTime,
                          let pos = player.playerTime(forNodeTime:render) else { return }
                    let step = Int(Double(pos.sampleTime % Int64(count))/rate/period)
                    if self.beat != step { self.beat = step }
                }
            } else {
                DispatchQueue.main.asyncAfter(deadline:.now()+2.1) { [weak self] in
                    if self?.token == id { self?.stop() }
                }
            }
        } catch { stop(); problem = true }
    }
}

private final class SampleWindow {
    let queue = DispatchQueue(label:"Altitel.analysis",qos:.userInitiated)
    let size: Int
    let rate: Double
    private var samples = [Float]()
    private var added = 0
    init(size: Int,rate: Double) { self.size = size; self.rate = rate }
    func feed(_ chunk: [Float], result: @escaping (Double?)->Void) {
        queue.async { [self] in
            samples.append(contentsOf:chunk)
            added += chunk.count
            if samples.count > size { samples.removeFirst(samples.count-size) }
            if samples.count == size && added >= Int(rate*0.06) {
                added = 0
                result(Pitch.detect(samples,rate:rate))
            }
        }
    }
}
