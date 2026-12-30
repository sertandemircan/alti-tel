import Foundation
@main struct PitchTests {
    static func main() {
        var count = 0, worst = 0.0
        for sr in [44100.0,48000.0,96000.0] {
            let size = sr > 48000 ? 16384 : 8192
            precondition(Pitch.detect([Float](repeating: 0, count: size), rate: sr) == nil)
            for tuning in Tuning.sets.flatMap({ $0 }) {
                for m in tuning.notes.isEmpty ? [24,48,69,81,84] : tuning.notes {
                    for offset in [-35.0,0,35] {
                        let f = Tuning.hz(m,440)*pow(2.0,offset/1200)
                        var samples = [Float]()
                        for j in 0..<size {
                            let t = Double(j)/sr
                            let p = 2*Double.pi*t*f
                            let v = sin(p)+0.45*sin(2*p)+0.16*sin(3*p)
                            samples.append(Float(0.4*exp(-2*t)*v))
                        }
                        guard let result = Pitch.detect(samples,rate:sr) else { fatalError("no pitch") }
                        let error = abs(1200*log2(result/f))
                        precondition(error < 1, "pitch error: \(error)")
                        worst = max(worst,error)
                        count += 1
                    }
                }
            }
        }
        print("Passed \(count) synthetic notes. Worst error \(worst) cents")
    }
}
