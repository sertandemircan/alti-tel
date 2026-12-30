# v4.5.0 Professional Sound — ilk DSP güncellemesi
- 24-tap, 256 fazlı pencerelemeli sinc örnekleme dönüşümü; kaynak kayıtlar değişmedi.
- Canlı miks koruyucusu daha geniş giriş aralığı ve 2x oversampling kullanır; kompresör knee WAV yoluna yaklaştırıldı. İki yol bire bir eşit değildir.
- Davul geçişi gerçek döngü uzunluğuna göre hesaplanır.
- PWA cache sürümü güncellendi; Ritim Koçu geri eklenmedi.
- Test: 873 akort örneği, smoke UI/metronom, 24/44.1/48 kHz stem testleri başarılı. v2 testinin sözdizimi, cache ve metronom bölümleri başarılı; kalan bölüm süre sınırında tamamlanmadı.
- Gerçek stüdyo kayıtları eklenmedi; kaynaklar 24 kHz. Gerçek cihaz, dinleme, mikrofon ve tam regresyon testleri bekliyor. Swift ses motoru değişmedi.
