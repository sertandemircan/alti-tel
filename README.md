# Altı Tel • v4.5.1 Band Studio

**Gitaristler için dijital çalışma stüdyosu | A digital practice studio for guitarists**

[▶ Uygulamayı aç / Launch app](https://sertandemircan.github.io/alti-tel/)

## English overview

Altı Tel is a bilingual, browser-based guitar practice and music education platform developed by Sertan Demircan, a professional musician and guitar instructor. Its goal is to make music practice tools accessible without requiring an account or advertising.

- Instrument tuner with local audio processing and adjustable reference pitch.
- Advanced metronome with accents, subdivisions and practice trainers.
- Four-channel backing-track studio with 24 styles, 90–140 BPM, instrument mixing and WAV export.
- Guitar technique exercises, interactive fretboard, scales, modes, chords and ear training.
- Practice planning and local progress tracking.

The web version is available now. Native mobile builds require separate device testing; this repository does not provide ready-to-install APK or IPA files.

### Contributing / Katkıda bulunma

Feedback from musicians, educators and developers is welcome. Please use [GitHub Issues](https://github.com/sertandemircan/alti-tel/issues) for reproducible bug reports, accessibility suggestions and feature proposals. For audio issues, include your browser, device and steps to reproduce. Please do not submit copyrighted samples without appropriate permission.

## Türkçe proje rehberi

Çevrimdışı çalışan, iki dilli (Türkçe / İngilizce), reklamsız ve hesapsız profesyonel müzisyen ve gitar çalışma platformu (PWA + iOS / Android).

**Başlangıç:** [Kurulum ve ilk prova](BASLA.txt) · [Ton ve kayıt rehberi](TON-REHBERI.md) · [4.5.1 değişiklikleri](CHANGELOG-v4.5.1.md) · [Ses motoru](STUDIO-SOUND.md).

## Backing Track · Grup tonu

Web/PWA sürümünde [Grup tonu](tabs.html#backing) bölümünü aç. Yeni kurulumda Clean seçilir. Crunch, Drive veya Klasik ile bütün grubun tonunu değiştir; istersen sadece tek bir enstrümanı değiştir. Ton karşılaştırması ve kişisel kayıtlar için [uygulama rehberine](TON-REHBERI.md) bak.

Bu ZIP kaynak kodudur. APK veya IPA içermez. Band Studio ayrı Swift projesine taşınmadı. Android projesindeki izinli yerel betikler güncellendi; telefonda deneme gerekir.

## Modüller
- **Akort Cihazı (`index.html`, `pitch.js`)**: Gitar (10 düzen), bas (3), ukulele (3), bağlama (2), kromatik mod; A4 432–446 Hz; 44.1 / 48 / 96 kHz doğrulandı; ibre + strobe görünümü; referans tonu.
- **Pro Metronom (`index.html`)**: 13 ses, 4 aksan seviyesi (`–/p/mf/f`), 11 ölçü (`2/4`–`12/8`, `7/4`, `11/8`), 6 ritmik bölüntü (`1`, `2`, `3`, `4`, `Swing sekizlik`, `5`) + bağımsız alt vuruş sesi, master `DynamicsCompressorNode` limiter, Count-in, Gap Trainer, Speed Trainer, hazır presetler ve klavye kısayolları (`Space`, `T`).
- **Canlı 4-Kanal Backing Track & Sample Motoru (`tabs.html`, `band.js`, `sample-loader.js`)**: **24 tarz**, **90–140 BPM**, gerçek zamanlı Davul/Bas/Gitar/Pad **Volume + Mute + Solo**, Ana Ses, hız (`0.75×–1.25×`), 4 klik giriş, özel akor dizilimi (iReal Pro tarzı + transpoze), `latencyHint: 'interactive'`, önbellekli mono/stereo `AudioBuffer`, döngü sınırı micro-fade (`2 ms` giriş / `6 ms` çıkış), şeffaf davul sıkıştırma ve bas DC engelleme, `24 / 44.1 / 48 kHz` WAV dışa aktarım, **WAV/SFZ dış sample paketi yükleyici** (2 kutuplu Butterworth anti-aliasing + kübik Hermite resampling + IndexedDB kalıcı depolama) ve yerel PDF tab arşivi / sahne listesi.
- **Gitar Egzersizleri (`exercises.html`, `exercises-data.js`)**: 11 teknik × 4 seviye (**44 çekirdek** + transpozisyon/tempo varyasyonlarıyla toplam **220 benzersiz 6 telli TAB egzersizi**), özel egzersiz ekleme, canlı klik eşlikli TAB ve `localStorage` ilerleme takibi.
- **Müzik Teorisi & 24 Perdeli İnteraktif Klavye (`theory.html`, `theory-data.js`)**: **30 dizi/mod**, **24 akor/arpej**, **6 akort** (`Standard`, `Drop D`, `Eb`, `Drop C`, `Open G`, `DADGAD`), çevrimler, otomatik SVG akor kutu şeması, **♫ Akor Vur (Strum)**, **24 perdeli (`0–24`)** Web Audio gitar klavyesi, diyatonik akor ve uyumlu gam ilişkisi.
- **Kulak Eğitimi Stüdyosu (`ear.html`)**: Aralık, akor kalitesi ve gam/mod tanıma quizleri; doğruluk % ve seri takibi.
- **Günlük Pratik Planlayıcısı & Yedekleme (`practice.html`)**: Hazır rutin şablonları, zamanlayıcı, günlük seri (`streak`) ve tüm veriler için tek tık JSON yedekleme/geri yükleme.
- **iPhone / iOS Uyumluluğu (`ios-audio.js`)**: `navigator.audioSession.type = 'playback'` (sessiz modda ses) ve `navigator.wakeLock` (çalarken ekranı açık tutma).

## Yerel Çalıştırma & Test
```bash
python3 -m http.server 8000 --bind 127.0.0.1
node test.cjs
node studio-tests.cjs
node band-studio-tests.cjs
node audio-preview-tests.cjs
node smoke.cjs      # Node 22+ (Node 18'de: node -e "global.navigator={}; require('./smoke.cjs')")
node v2-tests.cjs
node tone-tests.cjs # Node 20+/22+ (global File gerektirir)
```

MIT · Developed by Sertan Demircan · v4.5.1 Band Studio
