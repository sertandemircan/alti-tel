# TONEL • v4.7.0 Final Release Changelog

## Ses Mühendisliği (Audio Engineering)
- **Backing Track Miks Dengesi (`band.js`)**: Bas kanalı alt-100 Hz yığılmasını azaltmak için ~1.65 dB dengelendi (`-17.17 dB` → `-18.82 dB`), stereo pad kanalı `+3.0 dB` yükseltilerek (`-39.34 dB` → `-36.34 dB`) mikste nefes alması sağlandı.
- **Gitar Amfi Tonları Ses Eşitlemesi (`band.js`)**: `Glass Clean` (+1.9 dB) ve `British Crunch` (+1.1 dB) seviyeleri dengelenerek `Classic / Glass / Crunch / Stack` geçişlerindeki algılanan ses farkı `3.46 dB`'den `1.52 dB`'e indirildi.
- **Davul DC Engelleyici (`band.js`)**: `drumBus` (ve stereo `drumR`) üzerine 6 Hz DC engelleyici eklendi; `classic` davul DC sapması `+0.000533`'ten `-0.000010`'a düşürüldü.
- **Canlı Mikser ve Referans Sesleri (`tabs.html`, `index.html`, `ear.html`, `theory.html`)**: Canlı kompresör `knee` değeri `0` → `6` yapılarak çevrimdışı WAV yapısıyla uyumlu hale getirildi. `index.html` referans tonu `masterBus` sınırlayıcısına bağlandı; `ear.html` için `DynamicsCompressorNode` eklendi; `theory.html` akor/dizi oynatmada tek seferlik senkron `AudioContext` uyandırması sağlandı.

## Müzik Teorisi ve Akort
- **Akor Şeması SVG Taşma Düzeltmesi (`theory.html`)**: 6 akort × 12 kök × 24 akor (toplam 1.728 kombinasyon) içinde 5. perde noktalarını düşüren 8 pozisyon düzeltildi (0 taşma doğrulandı).
- **Dinamik Akort Etiketi ve Klavye UX (`theory.html`)**: Sabit `'E–e:'` etiketi seçili akort düzenine göre dinamik hale getirildi; pozisyon seçiminde klavye otomatik kaydırılır ve hücreler klavye/ekran okuyucu erişilebilir (`role="button"`, `tabindex="0"`).

## Mikrofon, iOS Safari ve Çapraz Platform Uyumluluğu
- **iOS `audioSession` Mikrofon Düzeltmesi (`ios-audio.js`, `index.html`)**: Akort mikrofonu açılırken `play-and-record`, çalma modlarında `playback` oturumu kullanılır.
- **HTTPS ve İzin Kurtarma (`index.html`)**: `isSecureContext` / `mediaDevices.getUserMedia` kontrolü ve `NotAllowedError`, `NotFoundError`, `NotReadableError` için yönlendirici TR/EN hata mesajları eklendi.
- **`webkitAudioContext` ve Kesinti Kurtarma (`ios-audio.js` ve tüm ses sayfaları)**: Eski Safari sürümleri için `webkitAudioContext` yedeği ve `statechange` (`interrupted`) kurtarma eklendi.

## Güvenlik ve Yazılım Mimarisi
- **XSS Düzeltmeleri (`practice.html`, `exercises.html`)**: Kullanıcı girdisi ve JSON geri yüklemesinden gelen veriler `innerHTML` yerine `createElement` + `textContent` ile işlenir.
- **CSP ve Bağlantı Güvenliği (8 HTML sayfası)**: Tüm sayfalara Content Security Policy meta etiketi, tüm dış bağlantılara `rel="noopener noreferrer"` eklendi.
- **Yedekleme ve Depolama Sertleştirmesi (`practice.html`, `tabs.html`, `tonlar.js`)**: `BACKUP_KEYS` listesine `altiFolder` eklendi, geri yükleme şema doğrulaması ve `QuotaExceededError` yakalama eklendi, `chMute`/`chSolo` prototip-güvenli kopyalanır, `crypto.subtle` ve `crypto.randomUUID` için güvenli yedekler eklendi, IndexedDB `onerror` ve bellek/düğüm temizlikleri eklendi.

## UI/UX, Mobil Optimizasyon ve GitHub Pages
- **Mobil Optimizasyon**: `tabs.html` mikser satırları `≤420px` ekranlarda 2 satıra yığılarak kaydırıcılar tam genişliğe çıkarıldı; `index.html` BPM boyutu ve vuruş noktaları 320px ekranlara uyarlandı; tüm sayfalarda `44px` dokunma hedefleri, `env(safe-area-inset-*)`, `:focus-visible` ve `-webkit-tap-highlight-color:transparent` uygulandı.
- **Gezinme ve İki Dillilik**: Tüm ana sayfalara statik `tonlar.html` bağlantısı ve `privacy.html` altbilgi bağlantısı eklendi; `tabs.html`'e `#lang` dil düğmesi eklendi; `index.html` ve `exercises.html`'de dil değişimi artık aktif antrenör/metronom durumunu sıfırlamaz.
- **GitHub Pages ve PWA**: `.nojekyll`, `.github/workflows/pages.yml` (37.6 MB `demos/` klasörünü hariç tutan ~4 MB hafif dağıtım), güncellenmiş `sw.js` (`alti-tel-4.7.0-tonel-final`, tüm HTML sayfalarında ağ-öncelikli + çevrimdışı yedek) ve `app.webmanifest` eklendi.
- **Test Paketi**: `smoke.cjs` ve `tone-tests.cjs` Node 18+ ve Node 22+ uyumlu hale getirildi; `final-audit-tests.cjs` eklendi ve CI'a bağlandı.
