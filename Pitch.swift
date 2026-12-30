import Foundation

struct Tuning {
    let title: String
    let notes: [Int]
    init(_ title: String, _ notes: [Int]) { self.title = title; self.notes = notes }
    static let instruments = ["Gitar|Guitar", "Bas|Bass", "Ukulele", "Bağlama", "Kromatik|Chromatic"]
    static let sets: [[Tuning]] = [
        [Tuning("Standart|Standard", [40,45,50,55,59,64]),
         Tuning("Drop D", [38,45,50,55,59,64]),
         Tuning("Mi bemol|E flat", [39,44,49,54,58,63]),
         Tuning("Re standart|D standard", [38,43,48,53,57,62]),
         Tuning("Drop C", [36,43,48,53,57,62]),
         Tuning("DADGAD", [38,45,50,55,57,62]),
         Tuning("Open G", [38,43,50,55,59,62]),
         Tuning("Open D", [38,45,50,54,57,62]),
         Tuning("Drop C♯", [37,44,49,54,58,63]),
         Tuning("7 tel|7 strings", [35,40,45,50,55,59,64])],
        [Tuning("4 tel|4 strings", [28,33,38,43]),
         Tuning("5 tel|5 strings", [23,28,33,38,43]),
         Tuning("Drop D", [26,33,38,43])],
        [Tuning("High G", [67,60,64,69]),
         Tuning("Low G", [55,60,64,69]),
         Tuning("Bariton|Baritone", [50,55,59,64])],
        [Tuning("Kısa sap|Short neck", [57,55,62]),
         Tuning("Kara düzen|Long neck", [55,50,57])],
        [Tuning("12 nota|12 notes", [])],
    ]
    static func name(_ m: Int) -> String {
        ["C","C♯","D","E♭","E","F","F♯","G","A♭","A","B♭","B"][m % 12] + String(m / 12 - 1)
    }
    static func hz(_ m: Int, _ a: Int) -> Double {
        Double(a) * pow(2.0, Double(m - 69) / 12.0)
    }
}

enum Pitch {
    static func detect(_ x: [Float], rate: Double) -> Double? {
        let step = max(1, Int(rate / 12000))
        let sr = rate / Double(step)
        let limit = Int(ceil(sr / 26))
        let n = x.count / step - limit
        guard n > limit else { return nil }
        var energy: Float = 0
        for j in stride(from: 0, to: n*step, by: step) { energy += x[j]*x[j] }
        guard energy > Float(n)*0.000004 else { return nil }
        func difference(_ lag: Int) -> Double {
            var sum: Double = 0
            for i in stride(from: 0, to: n*step, by: step) {
                let v = Double(x[i]-x[i+lag])
                sum += v*v
            }
            return sum
        }
        var total = 0.0, prev = 1.0, last = 1.0
        for lag in 1...limit {
            let value = difference(lag*step)
            total += value
            let now = total > 0 ? value*Double(lag)/total : 1
            let k = lag-1
            if k >= Int(sr/1100), last < 0.14, last < prev, last <= now {
                let shift = 0.5*(prev-now)/(prev+now-2*last)
                let mid = Int(((Double(k)+shift)*Double(step)).rounded())
                guard mid > 1, mid+1 <= limit*step else { return nil }
                let l = difference(mid-1), c = difference(mid), r = difference(mid+1)
                let bend = l+r-2*c
                let fine = bend > 0 ? 0.5*(l-r)/bend : 0
                return rate/(Double(mid)+fine)
            }
            prev = last
            last = now
        }
        return nil
    }
}
