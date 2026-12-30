# Altı Tel • v0.1.0

[Akort uygulamasını aç](https://sertandemircan.github.io/alti-tel/)

A Turkish, dependency-free six-string guitar tuner. Audio processing stays in the browser.

## Çalıştırma

Bu dizinde `python3 -m http.server 8000 --bind 127.0.0.1` çalıştırıp aynı bilgisayarda http://localhost:8000 adresini açın. Telefonda mikrofon erişimi için HTTPS üzerinden açın. Dosya önizlemeleri mikrofonu engelleyebilir.

## Kullanım

Akort düzenini ve La referansını seçin. Mikrofon izni verin. Diğer telleri susturup tek tel çalın. Otomatik mod en yakın hedefi seçer. Akort çok bozuksa önce doğru teli elle seçin ve oktavı kontrol edin. Gösterilen nota hedef, Hz değeri ölçümdür. ±5 cent içinde onay görünür. Referans sesi mikrofonu kapatır.

## GitHub Pages

Herkese açık bir depoya bu klasörün içeriğini yükleyin. index.html ana dizinde olmalı. Settings → Pages → Deploy from a branch → main → / (root) → Save. Yayınlanan HTTPS adresini Safari veya Chrome'da açın.

## Test ve katkı

Node.js ile `node test.cjs` ve `node smoke.cjs` çalıştırın. İlk test 44,1 ve 48 kHz örneklemede 6 düzen × 6 tel × 3 sapma ile sessizliği dener. İkincisi sahte arayüz ve yapay sesle Drop D akışını sınar. Gerçek mikrofon testleri bekleniyor. Gürültü ve güçlü üst harmonikler oktav hatasına neden olabilir.

Hata bildirirken cihaz, tarayıcı, akort düzeni, tel ve karşılaştırdığınız akort cihazındaki farkı belirtin. Ses kaydı paylaşmanız gerekmez.

MIT
