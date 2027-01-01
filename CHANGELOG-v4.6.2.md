# Altı Tel 4.6.2 · Real Guitar Studio

Temel: v4.6.1 Studio Sound Edition. Mevcut sentetik gitar örnekleri yerine **FreePats FSBS (Fender Electric Guitar)** kütüphanelerinden alınan **22 adet gerçek kayıtlı, CC0-1.0 lisanslı** elektro gitar kaydı doğrudan `band.js` içine entegre edildi.

## Gerçek Elektro Gitar Yenilikleri (`band.js`)
- **Fender Clean (Sol/Sağ çift kayıt + Soft Velocity):** `fsbs-clean` kütüphanesinden `E2`, `A2`, `D3`, `B3` notaları için ayrı Sol (`_01`), Sağ (`_02`) ve düşük velocity (`_soft_01`) gerçek Fender kayıtları eklendi. Funk, Jazz, Soul, Bossa Nova, Acoustic Folk, Lo-Fi ve `Clean`/`Glass` modlarında doğal ritmik clean ve yumuşak yukarı vuruşlar sağlar.
- **Dinamik Crunch (Sol/Sağ çift kayıt):** `fsbs-dist1` kütüphanesinden gerçek amfi kırılmalı Sol/Sağ kayıtlar eklendi. Blues Rock, Pop Rock, Slow Rock, Fusion, Latin Rock ve `Crunch` modunda sıcak, hafif kırılan amfi karakteri verir.
- **Rock Power Chord & Overdrive (Sol/Sağ çift kayıt):** `fsbs-dist2` yüksek kazançlı Fender kayıtlarından (`E2 + B2 + E3`) ayrı Sol ve Sağ E5 power chord katmanları üretildi. Alternative Rock, Hard Rock, Metal, Punk Rock, Progressive Rock ve `Stack`/`Overdrive` modlarında gerçekçi çift kayıtlı stereo rock ritmi sağlar.
- **Round-Robin & Stereo Genişlik:** Ardışık vuruşlarda Sol/Sağ gerçek kayıtları dönüşümlü seçilerek mekanik tekrar ("machine-gun") etkisi azaltıldı; Sol ve Sağ kanal her zaman iki farklı insan kaydını çalar.
- **Sentetik katman temizliği:** Gerçek gitar kayıtlarının doğal pena atağı ve tel sönümlemesi korunarak v4.6.1'deki sentetik gürültü/sinüs gitar katmanı kaldırıldı.
- **Karşılaştırmalı WAV demoları:** `demos/` klasörüne Clean (Funk), Crunch (Blues Rock) ve Overdrive (Hard Rock) için `v4.6.1` vs `v4.6.2` `44.1 kHz` stereo 16-bit WAV demoları eklendi.

## Korunan Özellikler & Platform
- Tüm 24 tarz, 90–140 BPM, 220 hizalı TAB egzersizi, 24 perdeli klavye, 30 dizi/24 akor/6 akort, akort cihazı, metronom, haricî WAV/SFZ/IndexedDB yükleyici ve iOS Safari `audioSession`/`wakeLock` desteği bozulmadan korundu.
- `sw.js` (`alti-tel-4.6.2-real-guitar`), `make_android.py` (`versionCode 19`, `versionName '4.6.2'`), `README.md`, `LICENSES-SAMPLES.md` ve tüm regresyon testleri güncellendi.
