import SwiftUI
import AVFoundation

@main struct AltiTelApp: App {
    var body: some Scene { WindowGroup { Studio().preferredColorScheme(.dark) } }
}

private let lime = Color(red:0.77,green:1,blue:0.39)
private struct Studio: View {
    @StateObject private var audio = SoundEngine()
    @Environment(\.scenePhase) var phase
    @AppStorage("english") var english = false
    @AppStorage("reference") var a = 440
    @AppStorage("bpm") var bpm = 100
    @AppStorage("strobe") var strobe = false
    @State private var instrument = 0
    @State private var preset = 0
    @State private var locked: Int?
    @State private var metro = false
    @State private var meter = "4/4"
    @AppStorage("clickVoice") private var clickVoice = 0
    @AppStorage("accents") private var accents = "322222222"
    private var levels: [Int] { Array((accents.compactMap { $0.wholeNumberValue } + [Int](repeating:2,count:9)).prefix(9)) }
    @AppStorage("metroVolume") private var volume = 0.55
    @State private var taps = [TimeInterval]()
    @State private var showGuide = false
    @State private var showTabs = false
    func tr(_ s:String) -> String {
        let pair = s.components(separatedBy:"|")
        return english ? pair.last! : pair[0]
    }
    var tunings: [Tuning] { Tuning.sets[instrument] }
    var notes: [Int] { tunings[min(preset,tunings.count-1)].notes }
    var midi: Double { 69 + 12*log2((audio.frequency ?? Double(a))/Double(a)) }
    var target: Int {
        if let locked { return locked }
        guard audio.frequency != nil else { return notes.first ?? 69 }
        return notes.min { abs(Double($0)-midi) < abs(Double($1)-midi) } ?? Int(midi.rounded())
    }
    var cents: Double { audio.frequency == nil ? 0 : 100*(midi-Double(target)) }
    var tuned: Bool { audio.frequency != nil && abs(cents) <= 3 }
    var beats: Int { Int(meter.prefix(1)) ?? 4 }
    var hint: String {
        if audio.frequency == nil { return tr(audio.listening ? "Tek tel çal|Play one string" : "Mikrofon kapalı|Microphone off") }
        if abs(cents)>100 { return tr("Teli ve oktavı kontrol et|Check string and octave") }
        if tuned { return tr("✓ Akort tamam|✓ In tune") }
        return tr(cents<0 ? "↑ Biraz sık|↑ Tune up" : "↓ Biraz gevşet|↓ Tune down")
    }
    var body: some View {
        ZStack {
            Color(white:0.065).ignoresSafeArea()
            ScrollView {
                VStack(spacing:17) {
                    HStack {
                        Image(systemName:"waveform").foregroundStyle(lime)
                        Text("Altı Tel").font(.title.bold())
                        Spacer()
                        Button(english ? "TR":"EN") { english.toggle() }
                        Button { showGuide = true } label: { Image(systemName:"questionmark.circle") }
                    }.font(.headline)
                    Picker("",selection:$metro) {
                        Text(tr("Akort|Tuner")).tag(false)
                        Text(tr("Metronom|Metronome")).tag(true)
                    }.pickerStyle(.segmented).onChange(of:metro) { audio.stop() }
                    if metro { metronome } else { tuner }
                    Link(destination:URL(string:"https://sertandemircan.github.io/alti-tel/tabs.html#backing")!) {
                        Label("Backing Track · Web",systemImage:"play.circle.fill").frame(maxWidth:.infinity,minHeight:38)
                    }.simultaneousGesture(TapGesture().onEnded { audio.stop() })
                    Button { audio.stop(); showTabs = true } label: { Label(tr("Tab arşivi|Tab library"),systemImage:"music.note.list").frame(maxWidth:.infinity,minHeight:40) }.buttonStyle(.bordered)
                    if audio.problem {
                        Text(tr("Ses açılamadı. Mikrofon iznini ve ses bağlantısını kontrol et.|Audio unavailable. Check microphone permission and audio route.")).foregroundStyle(.orange)
                    }
                    Text("Developed by Sertan Demircan").font(.caption2).foregroundStyle(.secondary)
                }.padding(18)
            }
        }.tint(lime).monospacedDigit()
        .sheet(isPresented:$showTabs) { TabLibrary(english:english,tempo:$bpm).tint(lime).preferredColorScheme(.dark) }
        .onChange(of:phase) { if phase == .background { audio.stop() } }
        .onReceive(NotificationCenter.default.publisher(for:AVAudioSession.interruptionNotification)) { _ in audio.stop() }
        .alert(tr("Kullanım ve gizlilik|Usage and privacy"),isPresented:$showGuide) {
            Button("OK") {}
        } message: {
            Text(tr("Diğer telleri sustur. Tek tel çal veya hedefi elle seç. Strobe çizgileri pes seste sola, tizde sağa kayar. Mikrofon sesi yalnızca cihazda analiz edilir, kaydedilmez veya gönderilmez.|Mute other strings. Play one open string or lock its target. Strobe stripes move left when flat and right when sharp. Audio is analyzed on device and never stored or uploaded."))
        }
    }

    var tuner: some View {
        VStack(spacing:14) {
            HStack {
                Menu(tr(Tuning.instruments[instrument])) {
                    ForEach(Tuning.instruments.indices,id:\.self) { i in
                        Button(tr(Tuning.instruments[i])) { preset=0; locked=nil; instrument=i }
                    }
                }
                Spacer()
                Menu(tr(tunings[min(preset,tunings.count-1)].title)) {
                    ForEach(tunings.indices,id:\.self) { i in
                        Button(tr(tunings[i].title)) { preset=i; locked=nil }
                    }
                }.disabled(notes.isEmpty)
            }.buttonStyle(.bordered)
            VStack(spacing:10) {
                HStack {
                    Picker("",selection:$strobe) {
                        Text(tr("İbre|Needle")).tag(false)
                        Text("Strobe").tag(true)
                    }.pickerStyle(.segmented).frame(maxWidth:178)
                    Spacer()
                    Menu("A4 · \(a) Hz") {
                        ForEach(432...446,id:\.self) { n in Button("\(n) Hz") { a=n } }
                    }.font(.subheadline)
                }
                MeterView(cents:cents,active:audio.frequency != nil,strobe:strobe)
                    .frame(height:95)
                Text(audio.frequency == nil && locked == nil ? "—" : Tuning.name(target))
                    .font(.system(size:68,weight:.bold,design:.rounded))
                Text(audio.frequency == nil ? "— cent" : String(format:"%+.1f cent",cents)).foregroundStyle(lime)
                Text((audio.frequency.map { String(format:"%.1f Hz  →  ",$0) } ?? "") + String(format:"%.1f Hz",Tuning.hz(target,a)))
                    .font(.callout).foregroundStyle(.secondary)
                Text(hint).bold().foregroundStyle(tuned ? lime : Color.white)
            }.padding().background(LinearGradient(colors:[Color(white:0.17),Color(white:0.105)],startPoint:.top,endPoint:.bottom),in:RoundedRectangle(cornerRadius:25))
            if !notes.isEmpty {
                HStack {
                    Text(tr("Tel seç|Lock a string")).foregroundStyle(.secondary)
                    Spacer()
                    Button(tr("Otomatik|Auto")) { locked=nil }.tint(locked == nil ? lime : .gray)
                }
                HStack(spacing:5) {
                    ForEach(Array(notes.enumerated()),id:\.offset) { i,n in
                        Button { locked=n } label: {
                            VStack {
                                Text(instrument == 3 ? tr(["Üst|Top","Orta|Mid","Alt|Low"][min(i,2)]) : String(notes.count-i)).font(.caption)
                                Text(Tuning.name(n)).bold().minimumScaleFactor(0.55).lineLimit(1)
                            }.frame(maxWidth:.infinity,minHeight:56)
                            .background(target == n && (audio.frequency != nil || locked != nil) ? lime.opacity(0.18) : Color.white.opacity(0.07),in:RoundedRectangle(cornerRadius:12))
                        }
                    }
                }
            }
            action(tr(audio.listening ? "Mikrofonu kapat|Stop microphone" : "Mikrofonu aç|Start microphone")) {
                if audio.listening { audio.stop() } else { audio.listen() }
            }
            Button { audio.sound(hz:Tuning.hz(target,a)) } label: {
                Label(tr("Referans sesi|Play reference")+" · "+Tuning.name(target),systemImage:"speaker.wave.2")
            }.padding(6)
        }.sensoryFeedback(.success,trigger:tuned) { _, new in new }
    }

    func action(_ title:String,_ handler:@escaping ()->Void) -> some View {
        Button(action:handler) {
            Text(title).font(.headline).frame(maxWidth:.infinity,minHeight:54)
                .background(lime,in:RoundedRectangle(cornerRadius:16)).foregroundStyle(.black)
        }
    }
    func startBeat() { audio.sound(bpm:bpm,beats:beats,volume:volume,voice:clickVoice,levels:levels) }
    func beatKey(_ i:Int) -> some View {
        let n = min(3,levels[i])
        let active = audio.beat == i
        let color = n == 3 ? Color.orange : lime
        return Button {
            var values = levels
            values[i] = (n+3)%4
            accents = values.map { String($0) }.joined()
        } label: {
            VStack(spacing:2) {
                Text(String(i+1))
                Text(["–","p","mf","f"][n])
            }.font(.caption.bold()).frame(maxWidth:.infinity,minHeight:44)
             .foregroundStyle(active ? Color.black : n == 3 ? Color.orange : Color.white)
             .background(active ? color : Color.gray.opacity(0.25),in:RoundedRectangle(cornerRadius:8))
        }.buttonStyle(.plain)
    }
    var voiceMenu: some View {
        HStack {
            Picker(tr("Metronom sesi|Click sound"),selection:$clickVoice) {
                ForEach(MetroVoice.names.indices,id:\.self) { index in
                    Text(tr(MetroVoice.names[index])).tag(index)
                }
            }.pickerStyle(.menu)
            Button(tr("▷ Dinle|▷ Preview")) {
                audio.sound(bpm:200,beats:2,volume:volume,voice:clickVoice,levels:[3,2],preview:true)
            }.disabled(audio.playing)
        }
    }
    func tap() {
        let now = ProcessInfo.processInfo.systemUptime
        if let last = taps.last, now-last>2.1 { taps=[] }
        taps.append(now)
        if taps.count>6 { taps.removeFirst() }
        if taps.count>1 {
            let average = (now-taps[0])/Double(taps.count-1)
            bpm = max(30,min(250,Int((60/max(0.1,average)).rounded())))
        }
    }
    var metronome: some View {
        VStack(spacing:28) {
            HStack {
                ForEach(0..<beats,id:\.self) { i in
                    beatKey(i)
                }
            }
            Text(tr("Vurguyu değiştirmek için vuruşa dokun|Tap a beat to change its accent")).font(.caption).foregroundStyle(.secondary)
            Text("\(bpm)").font(.system(size:80,weight:.bold,design:.rounded))
            Stepper("BPM",value:$bpm,in:30...250)
            Slider(value:Binding(get:{Double(bpm)},set:{bpm=Int($0)}),in:30...250,step:1)
            Picker(tr("Ölçü|Meter"),selection:$meter) {
                ForEach(["2/4","3/4","4/4","5/4","6/8","7/8","9/8"],id:\.self) { Text($0).tag($0) }
            }.pickerStyle(.menu)
            HStack { Image(systemName:"speaker.wave.2"); Slider(value:$volume,in:0...1,step:0.01); Text("\(Int((volume*100).rounded()))%").monospacedDigit() }
            voiceMenu
            Button("Tap tempo",action:tap).buttonStyle(.bordered).controlSize(.large)
            action(tr(audio.playing ? "Durdur|Stop" : "Başlat|Start")) {
                if audio.playing { audio.stop() } else { startBeat() }
            }
        }.padding(.vertical,20)
        .onChange(of:bpm) { if audio.playing { startBeat() } }
        .onChange(of:meter) { if audio.playing { startBeat() } }
        .onChange(of:clickVoice) { if audio.playing { startBeat() } }
        .onChange(of:accents) { if audio.playing { startBeat() } }
        .onChange(of:volume) { audio.setMetroVolume(volume) }
    }
}

private struct MeterView: View {
    let cents: Double
    let active: Bool
    let strobe: Bool
    @State private var phase = 0.0
    @State private var speed = 0.0
    var body: some View {
        Canvas { context, size in
            let w = Double(size.width)
            if strobe {
                for i in -1...Int(w/22)+1 {
                    let x = Double(i)*22 + phase
                    context.fill(Path(CGRect(x:x,y:13,width:9,height:68)),with:.color(lime))
                }
            } else {
                let r = min(w*0.56,160)
                let pivot = CGPoint(x:w/2,y:r+6)
                func point(_ angle:Double,_ radius:Double)->CGPoint {
                    CGPoint(x:pivot.x+sin(angle)*radius,y:pivot.y-cos(angle)*radius)
                }
                for i in -25...25 {
                    let angle = Double(i)*0.038
                    var p = Path()
                    p.move(to:point(angle,r))
                    p.addLine(to:point(angle,r-(i%5==0 ? 17 : 8)))
                    context.stroke(p,with:.color(abs(i)<=1 ? lime : .gray),lineWidth:i%5==0 ? 2 : 1)
                }
                let angle = min(50,max(-50,cents))*0.019
                var p = Path()
                p.move(to:point(angle,r+4))
                p.addLine(to:point(angle,r-62))
                context.stroke(p,with:.color(lime),lineWidth:3)
            }
        }.opacity(active ? 1 : 0.4)
        .task(id:strobe && active) {
            guard strobe && active else { return }
            speed = cents
            while !Task.isCancelled {
                try? await Task.sleep(for:.milliseconds(33))
                phase = (phase+max(-4,min(4,speed*0.16))).truncatingRemainder(dividingBy:22)
            }
        }
        .onChange(of:cents) { _, new in speed = new; if abs(new)<0.5 { phase=0 } }
    }
}

import PDFKit
import UniformTypeIdentifiers

private struct Chart: Identifiable, Codable {
    var id = UUID()
    var title: String
    var artist = ""
    var note = ""
    var tuning = "E A D G B E"
    var tempo = 100
    var star = false
    var inSet = false
    var page = 0
    var file: URL {
        URL.documentsDirectory.appending(path:id.uuidString+".pdf")
    }
}
private struct TabLibrary: View {
    let english: Bool
    @Binding var tempo: Int
    @Environment(\.dismiss) private var dismiss
    @State private var items:[Chart] = []
    @State private var search = ""
    @State private var filter = 0
    @State private var importing = false
    @State private var openID: UUID?
    @State private var deleting: Chart?
    @State private var message = ""
    private let catalog = URL.documentsDirectory.appending(path:"charts.json")
    func t(_ a:String,_ b:String)->String { english ? b:a }
    func save() {
        do { try JSONEncoder().encode(items).write(to:catalog,options:.atomic) }
        catch { message=t("Arşiv kaydedilemedi.","Could not save library.") }
    }
    func add(_ urls:[URL]) {
        var skipped = 0
        for url in urls {
            let access = url.startAccessingSecurityScopedResource()
            defer { if access { url.stopAccessingSecurityScopedResource() } }
            let c=Chart(title:url.deletingPathExtension().lastPathComponent)
            guard let doc=PDFDocument(url:url), !doc.isLocked, doc.pageCount>0 else { skipped+=1;continue }
            do {
                try FileManager.default.copyItem(at:url,to:c.file)
                items.append(c)
            } catch { skipped+=1 }
        }
        save();filter=0;search=""
        if skipped>0 {message="\(skipped) "+t("PDF açılamadı.","PDFs could not be opened.")}
    }
    var visible:[Chart] { items.filter{ c in
        (filter==0 || (filter==1 ? c.star:c.inSet)) &&
        (search.isEmpty || (c.title+" "+c.artist+" "+c.tuning).localizedCaseInsensitiveContains(search))
    }}
    var body:some View {
        NavigationStack {
            VStack {
                Picker("",selection:$filter) {
                    Text(t("Tümü","All")).tag(0)
                    Text(t("Favori","Stars")).tag(1)
                    Text(t("Sahne","Setlist")).tag(2)
                }.pickerStyle(.segmented).padding(.horizontal)
                List {
                    ForEach(visible) { chart in
                        Button {
                            openID=chart.id
                        } label: {
                            VStack(alignment:.leading,spacing:5) {
                                Text((chart.star ? "★ ":"")+chart.title).font(.headline)
                                if !chart.artist.isEmpty { Text(chart.artist) }
                                Text("\(chart.tempo) BPM · "+chart.tuning).font(.caption).foregroundStyle(.secondary)
                            }
                        }.swipeActions {
                            Button(role:.destructive){ deleting=chart } label:{ Image(systemName:"trash") }
                        }
                    }.onMove { offsets,to in
                        var list=visible
                        list.move(fromOffsets:offsets,toOffset:to)
                        let ids=Set(list.map(\.id))
                        var j=0
                        for i in items.indices where ids.contains(items[i].id) { items[i]=list[j];j+=1 }
                        save()
                    }
                    if visible.isEmpty {
                        Text(t("PDF ekle veya filtreyi değiştir. Dosyaların bu uygulamada kalır.","Add a PDF or change the filter. Files stay in this app.")).foregroundStyle(.secondary)
                    }
                }
                Button { importing=true } label: {Label(t("PDF ekle","Add PDF"),systemImage:"plus.circle.fill")}.padding()
            }.navigationTitle(t("Tab arşivi","Tab library"))
            .searchable(text:$search)
            .toolbar {
                ToolbarItem(placement:.cancellationAction){Button(t("Kapat","Close")){dismiss()}}
                ToolbarItem(placement:.primaryAction){EditButton()}
            }
            .fileImporter(isPresented:$importing,allowedContentTypes:[.pdf],allowsMultipleSelection:true) { result in
                if case .success(let urls)=result {add(urls)}
            }
            .onAppear {
                if let data=try? Data(contentsOf:catalog), let saved=try? JSONDecoder().decode([Chart].self,from:data) {items=saved}
            }
            .alert(t("Bu kopya silinsin mi?","Delete this copy?"),isPresented:Binding(get:{deleting != nil},set:{if !$0{deleting=nil}}),presenting:deleting) { item in
                Button(t("Sil","Delete"),role:.destructive) {
                    items.removeAll{$0.id==item.id};save();try? FileManager.default.removeItem(at:item.file)
                }
                Button(t("Vazgeç","Cancel"),role:.cancel){}
            }
            .alert(message,isPresented:Binding(get:{!message.isEmpty},set:{if !$0{message=""}})){Button("OK"){}}
            .sheet(isPresented:Binding(get:{openID != nil},set:{if !$0{openID=nil}}),onDismiss:{save()}) {
                if let i=items.firstIndex(where:{$0.id==openID}) {
                    ChartReader(item:$items[i],english:english,tempo:$tempo)
                }
            }
        }
    }
}
private struct ChartReader: View {
    @Binding var item:Chart
    let english:Bool
    @Binding var tempo:Int
    @Environment(\.dismiss) var dismiss
    @State private var settings=false
    @State private var count=1
    func t(_ a:String,_ b:String)->String {english ? b:a}
    var body:some View {
        VStack {
            HStack {
                Button(t("Geri","Back")){dismiss()}
                Spacer()
                Text(item.title).lineLimit(1).bold()
                Spacer()
                Button { settings.toggle() } label:{Image(systemName:settings ? "checkmark":"slider.horizontal.3")}
            }.padding()
            if settings {
                Form {
                    TextField(t("Parça","Title"),text:$item.title)
                    TextField(t("Sanatçı","Artist"),text:$item.artist)
                    TextField(t("Akort","Tuning"),text:$item.tuning)
                    Stepper("\(item.tempo) BPM",value:$item.tempo,in:30...250)
                    Button(t("Metronom temposunu ayarla","Set metronome tempo")){tempo=item.tempo}
                    Toggle(t("Favori","Favorite"),isOn:$item.star)
                    Toggle(t("Sahne listesi","Setlist"),isOn:$item.inSet)
                    TextField(t("Notlar","Notes"),text:$item.note,axis:.vertical)
                }
            } else {
                Text("\(item.tempo) BPM · "+item.tuning).font(.caption)
                if !item.note.isEmpty {Text(item.note).lineLimit(3).font(.caption).padding(.horizontal)}
                PagePDF(file:item.file,page:item.page)
                HStack {
                    Button {item.page-=1} label:{Image(systemName:"chevron.left").frame(width:50,height:44)}.disabled(item.page<=0)
                    Spacer()
                    Text("\(item.page+1) / \(count)")
                    Spacer()
                    Button {item.page+=1} label:{Image(systemName:"chevron.right").frame(width:50,height:44)}.disabled(item.page>=count-1)
                }.padding(.horizontal)
            }
        }.onAppear{count=PDFDocument(url:item.file)?.pageCount ?? 1}
    }
}
private struct PagePDF:UIViewRepresentable {
    let file:URL
    let page:Int
    func makeUIView(context:Context)->PDFView {
        let v=PDFView()
        v.displayMode = .singlePage
        v.document=PDFDocument(url:file)
        v.autoScales=true
        return v
    }
    func updateUIView(_ view:PDFView,context:Context){
        if let p=view.document?.page(at:page),view.currentPage !== p {view.go(to:p)}
    }
}
