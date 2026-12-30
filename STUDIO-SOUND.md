# Altı Tel · 4.5.1 Band Studio

Yerleşik seslerin kaynak çözünürlüğü 24 kHz’dir. 48 kHz seçmek eski kayıtlarda bulunmayan ayrıntıyı geri getirmez. Yeni sesler yazılım işlemidir; amfi profili, lisanslı bir kayıt bankası veya haricî servis eklenmedi. [Tonları seçme ve kendi WAV kayıtlarını yükleme](TON-REHBERI.md).

## Ses motoru

- Clean, Crunch ve Drive profillerinde stereo gitar kanalına farklı giriş filtreleri, doğrusal olmayan kazanç katları, kabin ve kısa yansıma işlemleri uygulanır. Bunlar kayıtlı sesleri şekillendirir; girişteki mikrofonu veya bağlı gitarı efekt işlemcisinden geçirmez.
- Canlı çalmada ton değişince dört kanal aynı zaman konumunda yenilenir. Normal çalma sırasında 36 ms çapraz geçiş uygulanır. Miks seviyeleri ve susturma seçimleri korunur. Hazırlama süresi cihaz, örnek sayısı ve döngü uzunluğuna bağlıdır.
- Stereo pad genişliği yalnızca pad kanalında işlenir. A/B dört ton ayarını karşılaştırır; ana miks, tempo ve genişlik A/B ile geri alınmaz.


- WAV ve tarayıcının çözebildiği dosyalar: mono veya stereo, kanal başına en çok 4,5 saniye. İki kanala ortak seviye katsayısı uygulanır. Örnekler 48 kHz olarak yerel tarayıcı deposuna kaydedilir. Depolama doluysa, özel gezinmede veya tarayıcı verileri silinirse kalıcılık garanti edilmez.
- Kök notası belirtilmezse bas A2 (110 Hz), gitar ve power E2 (82,4 Hz), pad C4 (261,6 Hz) kabul edilir. Kök notası belirtilen kayıtlar için çalınacak notaya en yakın örnek kullanılır. Davul, perküsyon ve pena kanalları tek kayıt alır.
- Davul: vuruş çeşitlemesi, kısa oda yansımaları, bağlantılı stereo kazanç kontrolü. Dışarıdan yüklenen kick ve trampet yerleşik ikinci katmanla tekrar çalınmaz. Bas: parmak ve pena atakları, DC giderme. Gitar: Clean ve Overdrive, dinamik amfi tepkisi ve kabin filtreleri. Pad: alt frekansların stereo farkını azaltan genişlik kontrolü.
- Ana miks: 115 Hz, 1,45 kHz, 6,5 kHz, ±6 dB. Dört mikser seçeneği; yumuşak tepe sınırı. Canlı dinleme Web Audio ile, WAV dosyası DSP ile çalışır. Sıkıştırıcı ve sınırlayıcının tepkisi iki yolda bire bir aynı değildir. Kompresör yüzdesi bir kontrol değeridir, dB cinsinden kazanç düşümü değildir.
- WAV: 24 / 44,1 / 48 kHz, stereo 16 bit PCM. Sekiz ölçülük bloklara geçilirken iki önceki ölçü, kuyrukları ve filtre durumunu hazırlamak için işlenir. Özel dizilim her iki çıktıya da uygulanır. Canlının ölçü sayısı diziye, WAV'ınki 4 dakikalık sabit süreye bağlıdır.
- Metronom: Sahne modu varsayılan olarak kapalıdır. +4 dB, sıkıştırmadan önceki kazançtır. Fiziksel ses yüksekliği kulaklığa, cihaza ve ses ayarlarına göre değişir.

## 4.5.1 kontrolleri

- `node band-studio-tests.cjs`: Beş tarzda dört amfi geçişi için diğer üç enstrümanın sağ ve sol kanallarında 120 eşitlik denetimi; gitar susturulmuş WAV, gitar/pad ayrımı, bas dokunuşu, davul kitleri, pad, harici power örneği ve çoklu nota yükleme kontrolleri.
- Chromium, localhost: canlı 4 kanal, A/B geçişinde konumun korunması, giriş sayımında ses değişimi ve durdurma, sayfa kapanışında bekleyen işin iptali, mikserin geri gelmesi, mono/stereo dosya yükleme ve tarayıcı deposundan geri okuma, temizleme, 4:00 WAV. Ekran genişlikleri: 320, 360, 390, 768 piksel. Ses aygıtı yerine tarayıcı otomasyonu kullanıldı.
- Ayrı telefon, kulaklık, kulak içi monitör ve sahne sistemi testi yapılmadı. Profesyonel stüdyo veya belirli bir amfiyle işitsel eşdeğerlik iddiası yok.

## Önceki sürümün kontrol notları

Node.js 22+ ile uygulama kökünde README'deki testleri çalıştır. Ek test: `node studio-tests.cjs`. Her test, dış dosya indirmeden kendi denetim sinyallerini kullanır. Özgün sürümdeki ses kaynakları yerinde kalır.

- 24 tarzın her biri için 2 ölçü / 8 çıkış: sonlu değerler, sessiz kalmayan kanallar ve döngünün uç noktaları. Seçili tarzlarda 24, 44,1 ve 48 kHz dört dakikalık WAV başlığı, boyutu ve kanal susturma. Dışarıdan verilen sağ kanal test vuruşu, karşılaştırma WAV'ının sol kanalını değiştirmedi.
- Chromium'da yerel web sunucusu üzerinden stereo WAV seçimi, IndexedDB'den geri yükleme, Worker, canlı mikser ve indirilen WAV denendi. Bir örnekte 48 kHz, 11.520.000 kare, 240 sn ve 46.080.044 bayt. 320, 375, 390 ve 768 piksel genişliklerde arayüz kontrol edildi.
- Metronomda 13 ses × 2 örnekleme hızı (44,1 ve 48 kHz), giriş seviyesi %55, aksanlı vuruş, Chromium OfflineAudioContext: normal duruma kıyasla sahne modunda ortalama +3,37 dB RMS, en yüksek sayısal tepe yaklaşık 0,80. Bu, telefon hoparlöründe ölçülen ses basıncı değildir.
- Node.js üzerinde örnek bir 48 kHz WAV işlemi yaklaşık 204 MiB en yüksek işlem belleği kullandı. Bu değer cihaz garantisi değildir. Telefon belleği, hoparlörü, Bluetooth gecikmesi ve gerçek sahnede dinleme ayrıca denenmelidir.

Bu paket web/PWA kaynaklarıdır. Ayrı Swift projesine Studio Sound aktarılmadı. Android ve iOS kurulum paketleri derlenmedi. Uygulama internette yayımlanmadı.
