# Altı Tel 4.6.1 · Studio Sound Edition

Temel: v4.6.0 Professional Studio (v4.5.1 Band Studio üzerine kurulu). Tüm ses geliştirmeleri %100 özgün, telifsiz ve MIT lisansıyla dağıtıma uygun fiziksel modelleme / DSP katmanlarıyla üretildi; haricî telifli kayıt eklenmedi.

## Duyulabilir Enstrüman Ses İyileştirmeleri (`band.js`)
- **Akustik Davul (Kick, Snare, Hi-Hat, Crash, Tom):**
  - **Kick:** `138 → 54 Hz` perde kaymalı alt gövde vuruşu, `108 Hz` ahşap gövde rezonansı ve `2.85 kHz` tokmak atağı eklendi (yalnızca yerleşik katmanda; haricî WAV/SFZ izolasyonu korunur).
  - **Snare:** `225 → 186 Hz` akçaağaç gövde, `2.8–7.6 kHz` bant şekilli trampet teli hışırtısı ve `1.68 / 3.9 kHz` kasnak atağı eklendi.
  - **Hi-Hat & Crash:** Düz beyaz gürültü yerine 6 harmonik dışı bronz zil bileşeni (`3.12 – 9.92 kHz`, 24 kHz Nyquist altında) eklendi.
  - **Tom:** Tek sinüs dalgası yerine çift derili akustik tom modeli (`1.59×` üst deri + `2.14×` gövde modu + baget atağı) eklendi.
- **Bas Gitar:** Daha sıcak temel frekans, tel sönümlemeli 2./3. harmonikler, `1.42 kHz` ahşap parmak/pena atağı ve tüplü DI yumuşak doygunluğu.
- **Clean & Overdrive Elektro Gitar:** 2./3. tel gövde harmoniği, ahşap pena tıkırtısı ve klasik kabin yolunda 12" hoparlör orta-frekans (`midBloom`) sıcaklığı.
- **Atmosferik Stereo Klavye Pad:** Evrimleşen harmonik filtreli (1.–4. harmonik), çift LFO koro faz kaymalı sıcak analog stereo pad (`175 Hz` altı mono korunur).

## v4.6.0'dan Taşınan Düzeltmeler
- **220 TAB sütun hizalaması (`exercises-data.js`):** Transpoze edilen 132 egzersizdeki bozuk sütun genişlikleri `alignTabColumns` ile tamamen giderildi (`0` hizasız TAB).
- **Motor önbellekleme (`band.js`) & akort korumaları (`pitch.js`):** `windowed-sinc` çekirdek tablosu ve örnekleme hızı bazlı yerleşik banka önbelleklendi; boş/kısa tampon korumaları eklendi.
- **Ritim Koçu:** Uygulamadan tamamen kaldırılmış durumda (`0` referans).
- **Sürüm & CI:** `sw.js` (`alti-tel-4.6.1-studio-sound`), `make_android.py` (`versionCode 18`, `versionName '4.6.1'`), `v2-tests.cjs` ve `README.md` güncellendi.

## Doğrulama Notu
- Node v18.20.4 üzerinde `test.cjs`, `smoke.cjs`, `v2-tests.cjs`, `audio-preview-tests.cjs`, `studio-tests.cjs`, `band-studio-tests.cjs` ve 24 tarzlık v4.6.0 vs v4.6.1 akustik A/B karşılaştırması çalıştırıldı.
- `tone-tests.cjs` (Node 20+/22+ `File` gerektirir), `make_ios.py` (macOS `sips` gerektirir) ve fiziksel iPhone / Android dinleme testleri ayrıca cihazda yapılmalıdır.
