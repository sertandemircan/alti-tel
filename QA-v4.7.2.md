# TONEL 4.7.2 · Menü ve kayıtlar

## Değişiklikler
- Ana menüdeki Plan sekmesi kaldırıldı. Egzersizler sayfasında **Çalışma rutinim** açılır bölümü bulunur. Günlük Rutin kısayolu ve eski `practice.html` bağlantısı bu bölümü açar.
- Rutin, çalışma süreleri ve geçmiş için kullanılan anahtar değişmedi. JSON indirme ve geri yükleme **Ayarlar** ekranındadır. Geçerli bir dosya seçildiğinde değişecek bölümler gösterilir ve kullanıcı onayı beklenir. Mevcut tarayıcı kayıtlarının taşınması için yeniden içe aktarma gerekmez.
- Çevrimdışı paket ve Android yerel dosya listesi yeni sayfaları içerir. Android paketinde web sürümüne özgü indirme düğmesi gizlidir.

## Yerel kontroller
- 11 Node test paketi: akort, metronom, egzersiz, teori, kulak, ses motorları, yedekleme ve sayfalar. Eski yedek, bozuk veri ve depolama hatası durumları denendi.
- Chromium: Türkçe ve İngilizce, telefon ve masaüstü boyutları. Rutin ekleme, geri sayım, atlama, duraklatma, geçmiş, ayarlar, JSON indirme, geri yüklemeyi iptal/onay ve eski bağlantı denendi. Tekrar için: [tarayıcı testleri](qa/tarayici/README.md).
- 4.7.1'den yükseltme: tarayıcıdaki deneme kayıtları korundu. Önceki web sürümünün oluşturduğu yedi bölümlü deneme dosyası 4.7.2'de çevrimdışı geri yüklendi, değerler karşılaştırıldı. Tonlar'ın güncel kataloğu için internet gerekir.
- Yerel Android projesi oluşturuldu, ayarlar ve rutin dosyalarının pakete eklendiği doğrulandı. Bu bir APK, AAB veya IPA derlemesi değildir.

## Gerçek telefonda son kontrol
1. Safari veya Chrome'da aynı site adresini açıp altta v4.7.2 göründüğünü kontrol et. Eski sürüm kalırsa açık TONEL sekmelerini kapatıp çevrimiçi yeniden aç. Site verilerini silme.
2. Egzersizler'de eski çalışma geçmişini ve özel egzersizleri kontrol et. Ayarlar'da JSON yedeği indir, dosyanın kaydedildiğini doğrula. PDF ve ses dosyalarını ayrıca sakla.
3. Bir dakikalık denemede bittikten sonra bir dakikanın kaydedildiğini, Atla'nın süre eklemediğini doğrula. Ekranı kilitleyip geri dön. Mikrofonu ve metronomu gerçek enstrümanla da dene.
4. Gerçek telefon, Safari, Android WebView, gitar ve ses ekipmanı bu yerel testlere dahil değildir.
