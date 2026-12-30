import AVFoundation
import SwiftUI

final class SoundEngine: ObservableObject {
    @Published var frequency: Double?
    @Published var listening = false
    @Published var playing = false
    @Published var problem = false
    @Published var beat = -1
    private var engine: AVAudioEngine?
    private weak var metronomePlayer: AVAudioPlayerNode?
    func setMetroVolume(_ volume:Double) {
        metronomePlayer?.volume = Float(max(0,min(1,volume)))
    }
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
        metronomePlayer = nil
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
    func sound(hz: Double? = nil, bpm: Int = 100, beats: Int = 4, volume: Double = 0.5, voice:Int = 0, levels:[Int] = [3,2,2,2], preview:Bool = false) {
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
            let ticks = hz == nil ? [false,true].map { MetroVoice.frames(voice,$0,rate) } : []
            for i in 0..<count {
                let t = Double(i)/rate
                let j = Int(t/period)
                let u = hz == nil ? t-Double(j)*period : t
                if let f = hz {
                    let env = min(1,u*500)*exp(-2.6*u)
                    data[i] = Float(volume*0.5*env*sin(2*Double.pi*f*u))
                } else {
                    let level = j < levels.count ? min(3,max(0,levels[j])) : 2
                    let index = max(0,Int((u*rate).rounded()))
                    let tick = ticks[level == 3 ? 1 : 0]
                    let gain = [0.0,0.42,0.81,1.0][level]
                    data[i] = index < tick.count ? Float(0.98*gain)*tick[index] : 0
                }
            }
            if hz == nil { metronomePlayer = player; setMetroVolume(volume) }
            graph.attach(player)
            graph.connect(player,to:graph.mainMixerNode,format:fmt)
            try graph.start()
            player.scheduleBuffer(pcm,at:nil,options:hz == nil && !preview ? .loops : [])
            player.play()
            let id = token
            if hz == nil && !preview {
                timer = Timer.scheduledTimer(withTimeInterval: 0.025,repeats:true) { [weak self] _ in
                    guard let self, self.token == id, let render = player.lastRenderTime,
                          let pos = player.playerTime(forNodeTime:render) else { return }
                    let step = Int(Double(pos.sampleTime % Int64(count))/rate/period)
                    if self.beat != step { self.beat = step }
                }
            } else {
                DispatchQueue.main.asyncAfter(deadline:.now()+seconds+0.1) { [weak self] in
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

enum MetroVoice {
    static let names = ["Klasik|Classic", "Ahşap blok|Woodblock", "Baget|Sticks", "Rimshot", "Kapalı hi-hat|Closed hi-hat", "Trampet|Snare", "Kick", "Cowbell", "Çan|Bell", "Bongo", "Marakas|Shaker", "Dijital|Digital", "Yumuşak|Soft"]
    static let ratios:[Double] = [1.614, 1.27, 1.17, 1.21, 1.09, 1.16, 1.36, 1.22, 1.33, 1.39, 1.14, 1.25, 1.5]
    static let layers:[[[Double]]] = [
        [[880, 88, 1, 0]],
        [[645, 36, 0.86, 82], [1295, 58, 0.37, 0], [2200, 135, 0.26, 0], [-1, 340, 0.29, 0]],
        [[1190, 94, 0.65, 50], [2400, 110, 0.65, 0], [3730, 182, 0.45, 0], [-1, 168, 0.84, 0]],
        [[405, 47, 0.73, 92], [830, 68, 0.5, 0], [1660, 44, 0.29, 0], [-1, 75, 0.55, 0]],
        [[-2, 46, 0.8, 0], [4700, 75, 0.14, 0], [5871, 55, 0.19, 0], [6430, 70, 0.16, 0]],
        [[193, 25, 0.8, 100], [321, 41, 0.46, 0], [-1, 25, 0.78, 0], [-2, 52, 0.26, 0]],
        [[68, 21, 0.94, 197], [136, 34, 0.4, 191], [-1, 200, 0.22, 0]],
        [[540, 19, 0.72, 0], [804, 26, 0.66, 0], [1610, 82, 0.21, 0], [-1, 120, 0.16, 0]],
        [[1120, 16, 0.56, 0], [1685, 24, 0.34, 0], [2780, 36, 0.19, 0]],
        [[311, 28, 0.83, 120], [489, 45, 0.38, 82], [-1, 149, 0.3, 0]],
        [[-2, 26, 0.53, 0], [-1, 58, 0.57, 0]],
        [[1420, 68, 0.68, 0], [2840, 73, 0.37, 0], [4260, 84, 0.17, 0]],
        [[494, 32, 0.85, 0], [988, 72, 0.1, 0]]
    ]
    static func frames(_ voice:Int,_ accent:Bool,_ rate:Double) -> [Float] {
        let id = names.indices.contains(voice) ? voice : 0
        let ratio = accent ? ratios[id] : 1.0
        var out = [Float](repeating:0,count:Int(ceil(rate*0.2)))
        var seed:UInt32 = 173
        var prev=0.0, peak=0.0, energy=0.0
        for i in out.indices {
            let t = Double(i)/rate
            seed = 1664525 &* seed &+ 1013904223
            let noise = Double(seed)/2147483648.0-1
            var sample = 0.0
            for layer in layers[id] {
                let f = layer[0]
                let phase = (f*t+layer[3]*(1-exp(-160*t))/160)*ratio
                let wave = f == -2 ? (noise-prev)*0.67 : f < 0 ? noise : sin(2*Double.pi*phase)
                sample += layer[2]*exp(-layer[1]*t*0.76)*wave
            }
            prev = noise
            sample *= min(1,t*(id == 10 ? 95 : 1100),(0.2-t)*120)
            peak = max(peak,abs(sample))
            out[i] = Float(sample)
        }
        let drive = 2.6/peak
        peak = 0
        for i in out.indices {
            let y = tanh(Double(out[i])*drive)
            out[i] = Float(y)
            peak = max(peak,abs(y))
            energy += y*y
        }
        let scale = Float(min(0.93/peak,0.185/sqrt(energy/Double(out.count))))
        return out.map { $0*scale }
    }
}
