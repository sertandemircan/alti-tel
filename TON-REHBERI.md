# Altı Tel 4.5.1 · Prova için ton seçimi

**Başlangıç:** ZIP’i çıkar. Bilgisayarda [Backing Track](tabs.html#backing) bölümünü aç. Önce kulaklık veya hoparlör seviyesini kıs. Herhangi bir kayıt yüklemeden çalabilirsin.

## 1. Amfi mi, bütün grup mu?

| Grup tonu | Gitar | Bas | Davul | Pad |
|---|---|---|---|---|
| Clean | Parlak, açık karakterli Glass Clean | Sıcak parmak | Akustik oda | Sıcak |
| Crunch | Daha belirgin orta frekanslı British Crunch | Ataklı pena | Akustik oda | Sıcak |
| Drive | Bası sıkı, daha yoğun Tight Drive | Ataklı pena | Sert atak | Parlak |
| Klasik | Tarza göre 4.5 | Tarza göre 4.5 | Klasik | Klasik |

Üstteki düğmeler dört kanalı birden değiştirir. Yalnızca gitarı karşılaştıracaksan **Gitar amfisi** listesini kullan. Klasik, eski ton seçimini getirir; 4.5.0 motorunun bütün davranışlarını geri almaz.

## 2. Aynı yerde A/B karşılaştır

1. Canlı 4-Kanal’ı başlat. İstersen gitar satırında **S** ile yalnızca gitarı dinle.
2. İlk ayarı A olarak sakla. Başka bir amfi veya grup tonu seç; bu da B olur.
3. Karşılaştırma düğmesiyle A ve B arasında geç. Yeni ton hazırlanırken önceki döngü sürer. Kanal seviyeleri, M/S, ana miks, tempo, tonalite ve pad genişliği karşılaştırmaya dahil değildir.
4. Karar verince **Ana miks** içinde etkin ayarı kaydet. A/B çifti sayfa kapatılana kadardır. Kaydedilen miks aynı tarayıcıda kalır. Eski kayıtlı miksin varsa yeni sesleri denemek için Clean, Crunch veya Drive’a dokun.
5. Sahnede gitarı kendin çalıyorsan **S**’yi kaldır ve gitar kanalında **M** ile ritim gitarı sustur. Sadece miks içinde biraz yer istiyorsan **Soloya yer aç** seçeneğini dene.
6. WAV ayrı oluşturulur. Önceden indirdiğin dosyalar ton değişince güncellenmez.

## 3. Gitarını veya basını kaydet

Tek notayı, gecikme ve uzun reverb olmadan, başında boşluk bırakmadan kaydet. Çalışma dizisi ya da şarkı yüklemek gerekmez. Kısa ve ayrı kayıtlar kullan. En fazla ilk 4,5 saniye işlenir. WAV pratik bir seçimdir.

| Kayıt | Örnek dosya adları |
|---|---|
| Elektro gitar | `gtr_E2.wav`, `gtr_A2.wav`, `gtr_D3.wav`, `gtr_G3.wav`, `gtr_B3.wav`, `gtr_E4.wav` |
| Bas | `bass_E1.wav`, `bass_A1.wav`, `bass_D2.wav`, `bass_G2.wav` |
| Power akor | `power_E2.wav`, `power_A2.wav` — dosya adında akorun kökü |
| Pad | `pad_C3.wav`, `pad_C4.wav`, `pad_C5.wav` |
| Davul | `kick.wav`, `snare.wav`, `hat.wav` |

**Özel WAV / SFZ Ses Paketi → WAV / SFZ seç** ile aynı enstrümanın dosyalarını tek seferde seç. Altta tanınan kök notalarını gör. Gitar, bas, power ve pad yuvaları ayrı ayrı en çok 12 farklı notayı tutar; motor en yakın örneği kullanır. Nota ismi gerçek sesle aynı olmalı; yazılım perdeyi kayıttan ölçmez. Diyez için `pad_C#4.wav`, bemol için `pad_Db4.wav`, MIDI değeri için `pad_midi61.wav` kullanabilirsin. C4 = MIDI 60. Kayıt sırası için 01–09 gibi kısa numaralar kullan; 10–127 arasındaki bağımsız sayılar MIDI numarası kabul edilir.

Aynı yuvaya yeni bir paket yüklemek, **yalnızca o yuvanın** önceki kayıt setini değiştirir. **Tek slot** o yuvayı tek kayıtla değiştirir. Aynı kök notasında ilk geçerli kayıt tutulur; atlanan dosyalar için uyarı gösterilir. **Sıfırla** bütün harici örnekleri kaldırır. Kayıtlarını ayrıca yedekle; tarayıcı depolama izni vermezse kayıtlar oturumluk kalabilir.

SFZ ve seslerini aynı seçimde ver. Bölge, sample, key ve pitch_keycenter üzerinden temel eşleme yapılır. Bu bir tam SFZ oynatıcı değildir: velocity katmanları, round-robin ve dosya içi döngü komutları desteklenmez. Aynı isimli iki farklı dosyanın yolunu tarayıcı ayırt edemeyebilir. Dosyalara benzersiz isim ver. Yeni harici sesler ekledikten sonra canlı altyapıyı yeniden hazırla.

**Ses kaynakları:** Tonlar mevcut kayıtların işlenmesiyle elde edilir. Bir marka amfi profili veya yeni stüdyo icrası değildir. Gerçek cihazda kulaklık ve sahne sisteminin tepkisini ayrıca karşılaştır.
