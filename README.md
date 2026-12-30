# Altı Tel • v1.0

[Akort uygulamasını aç / Open tuner](https://sertandemircan.github.io/alti-tel/)

Tarayıcıda çalışan Türkçe ve İngilizce akort cihazı ve metronom. Reklam, hesap ve harici bağımlılık yok. Mikrofon sesi kaydedilmez veya sunucuya gönderilmez.

## Hızlı başlangıç

Enstrüman ve düzen seçin, mikrofonu açın. Diğer telleri susturup tek açık tel çalın. Gösterilen nota hedef, ilk Hz değeri ölçümdür. ±3 cent içinde onay görünür. Otomatik mod en yakın hedefi seçer. Büyük değişikliklerde teli elle kilitleyin ve oktavı doğrulayın. Strobe, ölçülen cent sapmasına göre kayan bir görselleştirmedir. Referans sesi ve metronom mikrofonu kapatır. Sekme arka plana geçince ses durur.

- Gitar için 10 düzen, bas için 3, ukulele için 3, bağlama için 2 düzen ve kromatik mod.
- Bağlama grupları üstten alta A3 G3 D4 veya G3 D3 A3. Bunlar örnek konser perdeleridir. Sazınızın tel ve boyuna uygun düzeni kontrol edin. Oktav tellerini ayrı ölçün.
- A4 432–446 Hz. Akort ve tempo seçimi yerel olarak hatırlanır.
- Metronom 30–250 BPM, tap tempo ve 7 ölçü. İlk vuruş vurgulu. 6/8, 7/8 ve 9/8 için her tık bir sekizliktir.
- Safari paylaşım menüsünden veya Android Chrome menüsünden ana ekrana eklenebilir. İlk açılışta çevrimdışı hazır işaretini bekleyin. Tarayıcının önbelleği silinirse yeniden bağlanın.

## English

Bilingual, dependency-free instrument tuner and metronome. Tap EN to switch languages. Play one open string at a time. Select a string to lock it. The animated strobe shows estimated pitch deviation. Background noise and overtones can cause octave errors. Audio stays on the device.

## Development

Serve with HTTPS or run `python3 -m http.server 8000 --bind 127.0.0.1` and open http://localhost:8000. Run `node test.cjs` and `node smoke.cjs` with Node 22+. Synthetic pitch tests and mocked controls do not replace hardware testing. Increment the cache version in sw.js when publishing changes.

Report issues with your browser, instrument, tuning, string and measured deviation. No audio recording needed.

MIT · Developed by Sertan Demircan
