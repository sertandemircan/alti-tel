# Altı Tel 4.5.1 · Band Studio

Temel: v4.5.0 Professional Sound. Ritim Koçu geri eklenmedi. Yeni Backing Track işlevleri web/PWA motorunda çalışır.

- Dört grup ayarı; gitar, bas, davul ve pad için ayrı seçenekler; Loop konumunu ve mikseri koruyan canlı A/B karşılaştırması. İlk açılış Clean, kayıtlı eski mikslerde önceki seçenekler.
- Canlı oynatma ve WAV için ayrı gitar/pad çıkışları. Gitar aksanını kullanılmayan bir harici power katmanının etkilemesi önlendi.
- Gitar, bas, power ve pad için 12 farklı kök notaya kadar WAV/SFZ içe aktarma, mono/stereo eşleme ve yerel kayıt. Nota çakışmaları, oturumluk veri ve eksik dosyalar için bildirim.
- Giriş sayımı, hızlı durdurma, sayfadan çıkış, iş iptali ve ekran kilidi düzeltmeleri. Android yerel dosya listesine örnek yükleyici ve iOS ses yardımcı betiği eklendi; sürüm kodu 16. iOS Swift projesi değişmedi.
- Yeni testler: `node band-studio-tests.cjs`. Ayrıntılar: [Ton rehberi](TON-REHBERI.md) ve [ses motoru](STUDIO-SOUND.md).

Stüdyo örnek paketi eklenmedi. Kaynak dosyalar paketle birlikte gelir. Gerçek telefon, araç içi ses sistemi, sahne monitörü, mikrofon ve mağaza derlemesi ayrıca denenmeli.
