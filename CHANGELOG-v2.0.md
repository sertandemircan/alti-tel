# Altı Tel v2.0.0 — Değişiklik Kaydı (Changelog)

Yedek (orijinal v1.6.2): `alti-tel-backup/` (dokunulmadı)
Geliştirme sürümü: `alti-tel-v2/`

## Değiştirilen Dosyalar
- `index.html`:
  - Pro Metronom: Master `DynamicsCompressorNode` limiter eklendi (yüksek seste kırpılmayı önler).
  - 6 ritmik bölüntü (1, 2, 3, 4, Swing 8ths, 5) + bağımsız alt vuruş sesi (`subVol`) ve alt vuruş LED göstergesi.
  - Yeni ölçüler: `5/8`, `7/4`, `11/8`, `12/8` (toplam 11 ölçü).
  - Pro Çalışma Araçları: Count-in (0/1/2 ölçü), Gap Trainer (3/1, 4/1, 2/2, 4/4), Speed Trainer (ölçü başı otomatik BPM artırıcı).
  - Zamanlayıcı temizliği (`pendingTimers` dizisi `stopMetro()` içinde iptal edilir).
  - Egzersiz ve Teori sekmelerine üst navigasyon ve hızlı erişim bağlantıları eklendi.
- `band.js`:
  - **20 tarz**: `Fusion` ve `Neo-Soul` eklendi (yedili akor ve pocket groove mantığına dahil edildi).
  - `renderBand()` imzası geriye dönük uyumlu olarak genişletildi: `(style, key, minor, bpm, tone, guitarGain, padGain, drumGain, bassGain)`.
  - Bağımsız `drumBus` ve `bassBus` veri yolları oluşturularak gerçek 4 kanallı Mute/Solo izolasyonu sağlandı.
- `tabs.html`:
  - 2 kaydırıcılı yapı **4 kanallı Mikser**e (Davul, Bas, Gitar, Pad — bağımsız Ses %, Mute `M`, Solo `S`) yükseltildi.
  - Üst navigasyona Egzersizler, Teori & Klavye, Akort/Metronom ve Tonlar bağlantıları eklendi.
- `sw.js`: Önbellek sürümü `alti-tel-2.0.0` yapıldı; `exercises.html`, `exercises-data.js`, `theory.html`, `theory-data.js` çevrimdışı listeye eklendi.
- `make_android.py`: Yeni çevrimdışı modüller Android varlık kopyalama listesine eklendi; sürüm `2.0` (`versionCode 4`).

## Yeni Dosyalar
- `exercises-data.js`: 11 teknik ve 4 seviyeyi (Başlangıç, Orta, İleri, Profesyonel) kapsayan 16 egzersizlik iki dilli veri kütüphanesi.
- `exercises.html`: Metronom eşlikli TAB ve nota görüntüleyici, tempo kontrolü (`-5/-1/+1/+5`, `0.5×/0.75×/1×`) ve `localStorage` ilerleme takibi.
- `theory-data.js`: 21 gam/mod, 18 akor/arpej, 3 akort düzeni, çevrimler, diyatonik akor ve uyumlu gam hesaplama motoru.
- `theory.html`: 16 perdelik interaktif gitar klavyesi (Web Audio gitar tınısı), nota/derece/ikisi modu, pozisyon filtresi, çevrim seçici ve akor-gam ilişkisi vurgulayıcısı.
- `v2-tests.cjs`: v2.0 modüllerinin tümünü doğrulayan otomatik test paketi.

## Çözülen Hatalar
- `index.html`: `stopMetro()` sonrasında bekleyen `setTimeout` görsel vuruş zamanlayıcılarının iptal edilmemesi giderildi.
- `index.html`: Node 18 uyumluluğu ve mevcut `smoke.cjs` mock uyumluluğu için `classList?.remove` yerine `classList?.toggle('muted-bar', false)` kullanıldı.
- `band.js`: Davul ve bas kanallarının tek `mix` veri yolunda birleşmesinden dolayı bağımsız sessize alma/solo yapılamaması giderildi.

## Çalıştırılan Testler (Node v18.20.4)
- `node test.cjs` → GEÇTİ (`{ count: 873, worst: 0.38420407348738117 }`)
- `node -e "global.navigator={}; require('./smoke.cjs')"` → GEÇTİ (`UI and metronome tests passed`)
- `node v2-tests.cjs` → GEÇTİ (inline JS sözdizimi, 13 metronom sesi, 6 bölüntü, 20 backing track tarzı, 4 kanal mute/solo izolasyonu, Fusion WAV üretimi, 16 egzersiz, 21 gam/mod, 18 akor, çevrimler, diyatonik akor ve uyumlu gam testleri)
- `node --check band.js`, `node --check sw.js`, `python3 -m py_compile make_android.py` → GEÇTİ

## Çalıştırılamayan Testler / Kalan Eksikler
- `node smoke.cjs` doğrudan çalıştırıldığında Node 18'de global `navigator` olmadığı için hata verir (`global.navigator={}` ile geçer; README Node 22+ önerir).
- `node tone-tests.cjs` Node 18'de global `File` sınıfı olmadığı için çalıştırılamadı (Node 20+/22+ gerekir).
- Gerçek iOS (Safari/Xcode) ve Android (Chrome/Gradle APK) cihazlarda donanım ses gecikmesi, mikrofon akort ölçümü ve `make_ios.py` (`sips` macOS aracı gerekir) testleri bu Linux ortamında yapılmadı.
- Backing Track mikserinde Mute/Solo değişikliği şu an 4:00 WAV'ı yeniden render ediyor; anlık (gerçek zamanlı) stem geçişi için 4 ayrı kısa döngü stem'inin Web Audio `AudioBufferSourceNode` ile senkronize oynatılması bir sonraki performans adımı olarak önerilir.
- Egzersiz veri seti 16 çekirdek egzersiz içeriyor; her teknik × 4 seviye tam matrisi (44+ egzersiz) ve gerçek kayıtlı akustik enstrüman multi-sample paketleri ilerleyen sürümlerde eklenebilir.
