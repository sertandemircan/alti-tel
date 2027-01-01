# TONEL 4.7.1 | Final test raporu
**1 Ocak 2027 · Karar: Web sürümü telefon testine hazır. Mağaza ve genel yayın onayı yok.**

Bu sürüm, kullanıcının TONEL 4.7.0 ZIP dosyasından ayrı bir çalışma kopyası olarak hazırlandı. Orijinal dosya ve canlı GitHub Pages sitesi değiştirilmedi. Özel bağlantıda ChatGPT oturumu gerekir. Test sonuçları, aksi belirtilmedikçe yerelde sunulan uygulamaya ait; bağlantının üretim sunucusundaki oturum sonrası davranışı ve gerçek telefon performansı ayrıca doğrulanmalı.

## Gerçek cihazda son prova
1. iPhone’da Safari veya Android’de Chrome ile özel bağlantıyı aç. Sayfa altında **v4.7.1** yazdığını doğrula. ChatGPT içindeki önizleme yerine telefonun tarayıcısını kullan.
2. **Akort:** Mikrofonu aç, izin ver. A4 = 440 Hz ve Standart düzeni seç. Önce boş kalın Mi, sonra La (110 Hz), son olarak ince Mi telini tek tek kontrol et. Referans akort cihazınla karşılaştır. Metronoma geçince mikrofonun kapanmasını kontrol et.
3. **Metronom:** Sesi düşükten başlat. 100 BPM, 4/4 çalıştır. Önce 7/8’e, sonra 4/4’e dön; sırasıyla yedi ve dört düğme görünmeli. Bir vuruşu sustur, alt bölüntü aç, Durdur'a bas. Kuyrukta kalan klik olmamalı.
4. **Mikser:** Canlı dört kanalı başlat. M ve S düğmelerini sırayla açıp kapat. Kablolu kulaklıkta ve hoparlörde dengeyi dinle. Başka sekmeye geç, geri dön ve tekrar başlat. Telefon kilidi ve arama kesintisinden dönüşü ayrıca dene.
5. **Plan ve PDF:** Bir dakikalık blok oluştur. Atlamak bir dakika eklememeli; normal bitişte bir dakika eklenmeli. Deneme PDF'si yükle; yeniden açıp ikinci sayfayı kontrol et. Kişisel verileri silme.
6. **Çevrimdışı:** İnternet açıkken çevrimdışı hazırlık tamamlanırsa aynı adreste bağlantıyı kesip tekrar aç. Tonlar’ın güncel kataloğu ve gerektiğinde özel giriş doğrulaması internet ister. Herhangi bir sorun olursa telefon modeli, tarayıcı, sürüm, işlem ve ekrandaki hatayı kaydet.

**Veri notu:** Ayrı adresler aynı tarayıcıdaki ilerlemeyi otomatik paylaşmaz. Eski adreste Plan → JSON Yedek İndir; gerekirse yeni adreste Plan → JSON Geri Yükle. Önemli verileri dışa aktarmadan önbelleği veya site kayıtlarını temizleme. PDF, ses dosyaları ve ton taslakları JSON’a dahil değildir. Altı bölümlük gerçek tarayıcı yedeği site ayarları temizlendikten sonra geri yüklendi ve özgün değerlerle karşılaştırıldı; bu kontrol eski canlı sürümün tüm verileri için geçiş garantisi vermez.

## Neyi düzelttik ve nasıl sınadık?
| Alan | Sonuç | Yorum |
| --- | --- | --- |
| Akort | 873 + 1.746 ölçüm geçti | Temel 440 Hz grubunda en yüksek hata 0,397 cent. Ek 432/446 Hz referanslı, hafif gürültülü testte eski kod 10 kez 1 cent eşiğini kaçırdı; en yüksek hata 11,744 cent idi. Pes seslerde hesaplama aralığını genişlettik. Aynı sette yeni en yüksek hata 0,420 cent, yanlış nota veya kayıp ölçüm yok. |
| Metronom | 6 ek zamanlama senaryosu geçti | 11 ölçü × 6 bölüntü × 3 hız, sekizer ölçülük döngüler. 28.968 olay simüle edildi. 220 BPM'de ölçü değişimi, sessiz vuruşlar ve durduktan sonra sırada ses kalmaması ayrıca sınandı. Bu sayılar gerçek hoparlör gecikmesi değildir. |
| Ses düzeyi | 104 kısa ölçümde dijital tepe aşımı yok | 13 klik sesi, iki örnekleme hızı, iki ses seviyesi ve normal/sahne karşılaştırması. Sahne modu ortalama kazancı %55 ayarda 3,69 dB, %100 ayarda 2,60 dB. Cihazın akustik ses düzeyi ölçülmedi. |
| Pratik planı | Atlanan çalışma artık tamamlandı sayılmıyor | Geri yükleme çalışan sayacı durdurup doğru bloğa döndü. Yedi bozuk örnek mevcut değerleri değiştirmedi. Yedi farklı noktada yapay yazma hatasında önceki değerler geri geldi. |
| Çevrimdışı çalışma | 8 sayfa açıldı | 4.7.0’da Tonlar sayfası çevrimdışıyken açılmıyordu. 4.7.1’de HTML, betik ve yerel stüdyo açıldı. Canlı katalog isteği çevrimdışı reddediliyor; uygulama buna uygun uyarı veriyor. Eski önbellekten yükseltmede ayrı deneme kaydı korundu. |
| Android hazırlığı | Dosya eşlemesi geçti | Eksik sayfa eşlemeleri düzeltildi. Üretilen projede 23 yerel dosya, 8 HTML sayfası. Chromium'da yerel dosya eşlemesiyle gezinti ve örnek PDF denendi. Bu APK / AAB derleme veya Android WebView donanım testi değildir. |

## Diğer kontroller
- 4.7.0’daki 8 Node test paketi ayrı çalıştırıldı; 8’i geçti. Uzun v2 testi 487,74 saniye sürdü. 4.7.1’de 8 ana paket ile zamanlama, ek akort ve yedek testleri birlikte **11/11** geçti. Ana testler ve tarayıcı adımları aynı sayaca eklenmedi.
- Ağır ses testinde işlemci yükünü azaltmak için yalnızca testin ses motorunu başlatma yöntemini değiştirdik. Orijinal ve yeni çalıştırıcıyla kontroller geçti. Dört dakikalık WAV deneme süreleri, eşikler ve kontroller kısaltılmadı. Yerel test, GitHub Actions çalışması değildir.
- 24 eşlik tarzı, kanal ayrımı, döngü kenarları, stereo aktarım, 24 / 44,1 / 48 kHz WAV kontrolleri. Ölçülen ses örneğinde sayısal kırpılma bulunmadı. Canlı mikserin davul kanalı susturulduğunda kazanç 0,001'in altına düştü; durdurma ve tekrar başlatma denendi.
- 220 egzersiz, 30 dizi/mod, 24 akor tipi, altı akort düzeni ve 1.728 akor diyagramının geometrisi doğrulandı. Bu, her dersi bir öğretmenin tek tek çalıp değerlendirdiği anlamına gelmez.
- Chromium'da 320, 375, 390, 430, 844 ve 1.366 piksel genişlikler denendi. Teorinin yatay gitar klavyesi kendi alanında kaydırılıyor. Sayfa genelinde yatay taşma saptanmadı.
- Mikrofonun reddedilmesi, izin sonrası açılması, 110 Hz deneme sinyali, referans değişimi ve akışın kapatılması sanal mikrofonla denendi. PDF içe aktarma, kopya önleme, iki sayfa, yakınlaştırma, çevrimdışı hatırlama ve silme denendi.
- 27 web dosyası, yayın iş akışındaki listeden ayrıldı. Kaynak paketi, özel web kopyası ve hafif web paketi aynı uygulama dosyalarını kullanır. Web dağıtımı için HTTPS gerekir. Statik klasörün tamamını birlikte taşı; ZIP önizlemesi bir kurulum değildir.

## Kapsam dışı ve karar
Gerçek enstrüman, sahne monitörü, kablolu/Bluetooth gecikmesi, telefon mikrofonu, sessiz mod, ekran kilidi, iOS Safari ve Android cihaz testleri bekliyor. iOS Swift projesi ayrı ve web sürümüyle özellik eşitliğinde değil. Android çevrimdışı paketinde satış ve dışa aktarma kısıtları var. APK, AAB, IPA, mağaza başvurusu, satış işlemi, marka ve lisans onayı yapılmadı. Test adayı herkese açık sürümün yerini almadı.

## Tekrar çalıştırma
Kaynak paketinde README.md içindeki 11 Node komutunu proje kökünde çalıştır. Test ortamı Node 24, Python 3.12 ve Chromium 158. Uygulama içi denemelerin betikleri ve günlükleri qa/tarayici, sayısal test kayıtları qa/otomatik klasöründe. Tarayıcı çıktılarını hata satırlarıyla birlikte incele; çevrimdışı canlı katalog hatası beklenir.
