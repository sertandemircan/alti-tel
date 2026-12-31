// Altı Tel v2.3 — Complete 44-Exercise Guitar Curriculum (TR / EN)
// Full matrix: 11 techniques × 4 levels (Beginner, Intermediate, Advanced, Pro).
(function (root) {
const TECHNIQUES = [
  { id: 'alternate', tr: 'Alternate Picking', en: 'Alternate Picking' },
  { id: 'economy', tr: 'Economy Picking', en: 'Economy Picking' },
  { id: 'sweep', tr: 'Sweep Picking', en: 'Sweep Picking' },
  { id: 'hybrid', tr: 'Hybrid Picking', en: 'Hybrid Picking' },
  { id: 'legato', tr: 'Legato', en: 'Legato' },
  { id: 'tapping', tr: 'Tapping', en: 'Tapping' },
  { id: 'skipping', tr: 'String Skipping', en: 'String Skipping' },
  { id: 'bend', tr: 'Bend ve Vibrato', en: 'Bend & Vibrato' },
  { id: 'fingerstyle', tr: 'Fingerstyle', en: 'Fingerstyle' },
  { id: 'rhythm', tr: 'Ritim Gitar', en: 'Rhythm Guitar' },
  { id: 'speed', tr: 'Hız ve Koordinasyon', en: 'Speed & Coordination' }
];

const LEVELS = [
  { id: 'beginner', tr: 'Başlangıç', en: 'Beginner' },
  { id: 'intermediate', tr: 'Orta', en: 'Intermediate' },
  { id: 'advanced', tr: 'İleri', en: 'Advanced' },
  { id: 'pro', tr: 'Profesyonel', en: 'Pro' }
];

const EXERCISES = [
  // 1. ALTERNATE PICKING (4)
  {
    id: 'alt-1', technique: 'alternate', level: 'beginner', meter: '4/4', subdiv: 4, startBpm: 60, targetBpm: 100, beats: 4,
    title: { tr: 'Temel Kromatik Örümcek', en: 'Basic Chromatic Spider' },
    desc: { tr: 'Her notayı kesinlikle aşağı-yukarı (D-U) vuruşlarla ve eşit ses şiddetiyle çal.', en: 'Play every note strictly down-up (D-U) with even dynamics and relaxed wrists.' },
    tips: { tr: 'Parmakları perdelerden çok uzağa kaldırma; başparmağı sapın arkasında ortala.', en: 'Keep fingers close to the frets and anchor your thumb behind the neck.' },
    notation: '4/4 · 16th notes · D-U-D-U · E F F# G',
    tab: [
      'e|------------------------------------5-6-7-8-|',
      'B|----------------------------5-6-7-8---------|',
      'G|--------------------5-6-7-8-----------------|',
      'D|------------5-6-7-8-------------------------|',
      'A|----5-6-7-8---------------------------------|',
      'E|-5-6-7-8------------------------------------|'
    ]
  },
  {
    id: 'alt-2', technique: 'alternate', level: 'intermediate', meter: '4/4', subdiv: 4, startBpm: 80, targetBpm: 130, beats: 4,
    title: { tr: '3 Nota/Tel La Minör Dizi', en: '3-NPS A Minor Scale Run' },
    desc: { tr: 'La doğal minör dizisini her telde 3 nota olarak kesintisiz alternate picking ile in-çık.', en: 'Ascend and descend A natural minor using 3 notes per string with strict alternate picking.' },
    tips: { tr: 'Tel geçişlerinde sağ el açısını (pick slant) sabit ve temiz tut.', en: 'Keep your pick slant consistent across string changes.' },
    notation: '4/4 · 3-NPS · A B C D E F G A',
    tab: [
      'e|-----------------------------------5-7-8-7-5---|',
      'B|-----------------------------5-6-8-----------8-|',
      'G|-----------------------4-5-7-------------------|',
      'D|-----------------5-7-9-------------------------|',
      'A|-----------5-7-8-------------------------------|',
      'E|-5-7-8-5-7-8-----------------------------------|'
    ]
  },
  {
    id: 'alt-3', technique: 'alternate', level: 'advanced', meter: '4/4', subdiv: 4, startBpm: 95, targetBpm: 145, beats: 4,
    title: { tr: 'Paul Gilbert Tarzı 6’lı Motif', en: 'Six-Note Inside/Outside Motif' },
    desc: { tr: 'İki tel arasında dış ve iç pena geçişlerini yüksek doğrulukla dengeleyen klasik shred motifi.', en: 'Classic two-string shred motif balancing inside and outside pick escapes.' },
    tips: { tr: 'Vuruş hareketini mümkün olduğunca küçük tut; tüm hareket bilekten gelsin.', en: 'Minimize pick motion and drive the pulse from the wrist.' },
    notation: '4/4 · 16th sextuplets · D-U-D-U-D-U',
    tab: [
      'e|-5-7-8-7-5-------7-8-10-8-7-------|',
      'B|-----------8-6-5------------10-8--|',
      'G|----------------------------------|',
      'D|----------------------------------|',
      'A|----------------------------------|',
      'E|----------------------------------|'
    ]
  },
  {
    id: 'alt-4', technique: 'alternate', level: 'pro', meter: '4/4', subdiv: 4, startBpm: 110, targetBpm: 165, beats: 4,
    title: { tr: 'Pedal Noktalı Hızlı La Armonik Minör', en: 'Pedal-Tone Harmonic Minor Burst' },
    desc: { tr: 'İnce Mi (12. perde) pedal notası üzerinden tüm melodik hareketleri strict alternate picking ile bağla.', en: 'Weave harmonic minor melodies around a high E pedal tone using strict alternate picking.' },
    tips: { tr: 'Her 1. vuruşu hafifçe vurgula ki yüksek hızda ritmik dağılma olmasın.', en: 'Lightly accent every downbeat to stay locked at high speeds.' },
    notation: '4/4 · A Harmonic Minor · Pedal E',
    tab: [
      'e|-12-13-12-10-12-8-12-10-12-12-13-12-16-12-13-12-|',
      'B|------------------------------------------------|',
      'G|------------------------------------------------|',
      'D|------------------------------------------------|',
      'A|------------------------------------------------|',
      'E|------------------------------------------------|'
    ]
  },

  // 2. ECONOMY PICKING (4)
  {
    id: 'eco-1', technique: 'economy', level: 'beginner', meter: '4/4', subdiv: 2, startBpm: 58, targetBpm: 92, beats: 4,
    title: { tr: 'İki Telli Temel Ekonomi Geçişi', en: 'Two-String Basic Economy Shift' },
    desc: { tr: 'Alt telde aşağı-yukarı-aşağı (D-U-D) çaldıktan sonra aynı aşağı hareketle üst tele kay.', en: 'Pick D-U-D on the lower string and carry the last downstroke onto the next string.' },
    tips: { tr: 'Tel geçişinde penayı zıplatmadan telin üzerine yaslayarak geçir (rest stroke).', en: 'Let the pick rest smoothly into the adjacent string instead of hopping.' },
    notation: '4/4 · D-U-D | D-U-D',
    tab: [
      'e|----------------------------------|',
      'B|-------5-6-8-------5-6-8----------|',
      'G|-4-5-7-------4-5-7----------------|',
      'D|----------------------------------|',
      'A|----------------------------------|',
      'E|----------------------------------|'
    ]
  },
  {
    id: 'eco-2', technique: 'economy', level: 'intermediate', meter: '3/4', subdiv: 3, startBpm: 72, targetBpm: 120, beats: 3,
    title: { tr: '3 Nota/Tel Ekonomik Geçiş', en: '3-NPS Economy Sweep-Pick' },
    desc: { tr: 'Üst tele geçerken son aşağı vuruşu (D) yeni telin ilk vuruşuyla tek harekette birleştir.', en: 'Carry each downward stroke directly into the next higher string without resetting.' },
    tips: { tr: 'Üçlemeleri eşit zamanla; geçiş notası aceleye gelmesin.', en: 'Keep triplets evenly spaced; do not rush the swept string change.' },
    notation: '3/4 · Triplets · D-U-D | D-U-D',
    tab: [
      'e|-------------------5-7-8-|',
      'B|-------------5-6-8-------|',
      'G|-------4-5-7-------------|',
      'D|-5-7-9-------------------|',
      'A|-------------------------|',
      'E|-------------------------|'
    ]
  },
  {
    id: 'eco-3', technique: 'economy', level: 'advanced', meter: '4/4', subdiv: 3, startBpm: 88, targetBpm: 138, beats: 4,
    title: { tr: 'İniş-Çıkış Simetrik Ekonomi Dizi', en: 'Ascending & Descending Economy Run' },
    desc: { tr: 'Çıkarken D-D, inerken U-U süpürme hareketleriyle tam bir oktav üzerinde akıcı simetri kur.', en: 'Use D-D sweeps ascending and U-U sweeps descending seamlessly across a full octave.' },
    tips: { tr: 'Yukarı süpürme (U-U) anında pena ucunun hafifçe aşağı eğimli (downward tilt) olmasına dikkat et.', en: 'Angle the pick slightly downward during ascending-pitch U-U sweeps.' },
    notation: '4/4 · Triplets · D-U-D ascending / U-D-U descending',
    tab: [
      'e|-------------------5-7-8-8-7-5-------------------|',
      'B|-------------5-6-8-------------8-6-5-------------|',
      'G|-------4-5-7-------------------------7-5-4-------|',
      'D|-5-7-9-------------------------------------9-7-5-|',
      'A|-------------------------------------------------|',
      'E|-------------------------------------------------|'
    ]
  },
  {
    id: 'eco-4', technique: 'economy', level: 'pro', meter: '4/4', subdiv: 4, startBpm: 95, targetBpm: 155, beats: 4,
    title: { tr: 'Lydian Hızlı Ekonomi Zinciri', en: 'Lydian High-Speed Economy Chain' },
    desc: { tr: 'F Lydian üzerinde ardışık 3-NPS motifleriyle yukarı-aşağı kesintisiz akış çalış.', en: 'Chain 3-NPS ascending and descending F Lydian fragments seamlessly.' },
    tips: { tr: 'Aşağı inişlerde yukarı doğru (U-U) süpürme hareketini bilekten değil koldan hafifçe destekle.', en: 'Support sweeps with subtle forearm tracking for even tone.' },
    notation: '4/4 · F G A B C D E F (Lydian)',
    tab: [
      'e|-----------------7-8-10-12-10-8-7----------|',
      'B|-----------6-8-10-----------------10-8-6---|',
      'G|-----5-7-9-------------------------------9-|',
      'D|-5-7-9-------------------------------------|',
      'A|-------------------------------------------|',
      'E|-------------------------------------------|'
    ]
  },

  // 3. SWEEP PICKING (4)
  {
    id: 'swp-1', technique: 'sweep', level: 'beginner', meter: '3/4', subdiv: 3, startBpm: 52, targetBpm: 88, beats: 3,
    title: { tr: '2 Telli Küçük Triad Süpürme', en: '2-String Mini Triad Sweep' },
    desc: { tr: 'Süpürme hareketini kontrol altına almak için B ve e tellerinde sade üçlü arpej.', en: 'Simple two-string triad shape to master smooth pick glide and muting.' },
    tips: { tr: 'Her iki notayı ayrı ayrı değil tek kesintisiz eğim hareketiyle çal.', en: 'Use one smooth gliding motion rather than two separate picked attacks.' },
    notation: '3/4 · Am mini sweep · D-D-U',
    tab: [
      'e|----5-8p5----5-8p5----|',
      'B|---5--------5---------|',
      'G|----------------------|',
      'D|----------------------|',
      'A|----------------------|',
      'E|----------------------|'
    ]
  },
  {
    id: 'swp-2', technique: 'sweep', level: 'intermediate', meter: '4/4', subdiv: 3, startBpm: 60, targetBpm: 110, beats: 4,
    title: { tr: '3 Telli Minör & Majör Arpej', en: '3-String Minor & Major Triads' },
    desc: { tr: 'Am ve C majör üçlü arpejlerini temiz nota ayrımıyla tek akışta süpür.', en: 'Sweep clean A minor and C major triads with strict note separation.' },
    tips: { tr: 'Hiçbir iki notanın aynı anda çınlamamasına dikkat et; sol el susturması kilit.', en: 'Lift each fretting finger immediately after the note sounds.' },
    notation: 'Am: A-C-E-A | C: C-E-G-C · D-D-U-P',
    tab: [
      'e|----8p5----------12p8-------|',
      'B|---5---5--------8----8------|',
      'G|--5-----5------9------9-----|',
      'D|----------------------------|',
      'A|----------------------------|',
      'E|----------------------------|'
    ]
  },
  {
    id: 'swp-3', technique: 'sweep', level: 'advanced', meter: '4/4', subdiv: 4, startBpm: 72, targetBpm: 132, beats: 4,
    title: { tr: '5 Telli Am7 Arpej', en: '5-String Am7 Sweep Arpeggio' },
    desc: { tr: 'Klasik 5 telli Am7 formunu hem çıkış hem iniş yönünde sıfır gürültüyle süpür.', en: 'Execute a full 5-string Am7 sweep ascending and descending with muted unused strings.' },
    tips: { tr: 'Sağ el ayasını alt tellere hafifçe yaslayarak istenmeyen titreşimleri kes.', en: 'Lightly mute lower strings with your picking palm during the descent.' },
    notation: 'Am7 · A-C-E-G-C · 12th position',
    tab: [
      'e|------------12-17p12-------------|',
      'B|---------13----------13----------|',
      'G|------12----------------12-------|',
      'D|---14----------------------14----|',
      'A|-12---------------------------12-|',
      'E|---------------------------------|'
    ]
  },
  {
    id: 'swp-4', technique: 'sweep', level: 'pro', meter: '4/4', subdiv: 4, startBpm: 88, targetBpm: 148, beats: 4,
    title: { tr: '6 Telli Diminished7 Sweep Zinciri', en: '6-String Diminished 7th Chain' },
    desc: { tr: 'Simetrik dim7 arpejlerini 3’er perde yukarı kaydırarak dramatik neo-klasik geçişler üret.', en: 'Shift symmetrical dim7 sweeps up in minor thirds for soaring neoclassical motion.' },
    tips: { tr: 'Her kaydırma (slide) sırasında sağ eli tel üzerinde senkron tut.', en: 'Time each minor-third shift tightly with the turnaround pull-off.' },
    notation: '4/4 · C#dim7 → Edim7 → Gdim7',
    tab: [
      'e|--------------9-12p9---------------12-15p12---|',
      'B|-----------11-------11----------14---------14-|',
      'G|---------9------------9------12---------------|',
      'D|------11-------------------14-----------------|',
      'A|---10-------------------13--------------------|',
      'E|-9-------------------12-----------------------|'
    ]
  },

  // 4. HYBRID PICKING (4)
  {
    id: 'hyb-1', technique: 'hybrid', level: 'beginner', meter: '4/4', subdiv: 2, startBpm: 58, targetBpm: 94, beats: 4,
    title: { tr: 'Temel Bas-Tiz Hibrit Çiftleme', en: 'Basic Bass-Treble Hybrid Pluck' },
    desc: { tr: 'Pena ile D telini çalarken orta parmak (m) ile B telini aynı anda ve dengeli çek.', en: 'Pluck the D string with your pick while snapping the B string with your middle finger.' },
    tips: { tr: 'Elini köprüye gevşekçe yasla; tiz çekişi gereğinden sert olmasın.', en: 'Keep your palm relaxed near the bridge and match pick and finger volume.' },
    notation: '4/4 · P (D) + M (B)',
    tab: [
      'e|-------------------------|',
      'B|---5---5---6---6---8---8-|',
      'G|-------------------------|',
      'D|-5---5---5---5---5---5---|',
      'A|-------------------------|',
      'E|-------------------------|'
    ]
  },
  {
    id: 'hyb-2', technique: 'hybrid', level: 'intermediate', meter: '4/4', subdiv: 4, startBpm: 70, targetBpm: 118, beats: 4,
    title: { tr: 'Pena + Orta Parmak Çift Tel', en: 'Pick + Middle Finger Chicken Pickin\'' },
    desc: { tr: 'Bas notaları pena (P), tiz notaları orta parmak (M) ile keskin ve ritmik çek.', en: 'Play bass notes with the pick (P) and snap treble notes with the middle finger (M).' },
    tips: { tr: 'Tırnak veya parmak ucu çekişinin pena sesiyle dengeli olmasına dikkat et.', en: 'Balance finger snap attack with pick attack.' },
    notation: '4/4 · P (A/D) + M (G/B)',
    tab: [
      'e|---------------------------|',
      'B|-----5-----6-----7-----8---|',
      'G|---5-----5-----5-----5-----|',
      'D|---------------------------|',
      'A|-3-----3-----3-----3-------|',
      'E|---------------------------|'
    ]
  },
  {
    id: 'hyb-3', technique: 'hybrid', level: 'advanced', meter: '4/4', subdiv: 4, startBpm: 80, targetBpm: 128, beats: 4,
    title: { tr: 'Country Dominant 7 Double-Stop Koşusu', en: 'Country Mixolydian Hybrid Run' },
    desc: { tr: 'Pena, orta (m) ve yüzük (a) parmaklarıyla üçlü ve altılı aralıklı akıcı blues-country cümlesi.', en: 'Combine pick, middle, and ring fingers across crisp 3rd and 6th intervals.' },
    tips: { tr: 'Çekişlerden sonra parmakları derhal serbest bırakıp kısa staccato hissi ver.', en: 'Release each double-stop quickly for punchy staccato bite.' },
    notation: '4/4 · G Mixolydian · P + M + A',
    tab: [
      'e|-----7-----5-----3---------|',
      'B|---8-----6-----5-----3-1-0-|',
      'G|-----7-----5-----4---------|',
      'D|-5-------------------------|',
      'A|---------------------------|',
      'E|---------------------------|'
    ]
  },
  {
    id: 'hyb-4', technique: 'hybrid', level: 'pro', meter: '4/4', subdiv: 4, startBpm: 92, targetBpm: 142, beats: 4,
    title: { tr: 'Modern Füzyon Geniş Arpej Hibrit', en: 'Modern Fusion Wide-Interval Hybrid' },
    desc: { tr: 'Geniş aralıklı maj9 ve m9 arpejlerini pena + m + a kombinasyonuyla hızlı ve kristal netliğinde icra et.', en: 'Execute wide maj9 and m9 arpeggios cleanly using pick, middle, and ring fingers.' },
    tips: { tr: 'Bas notaları kısa tutarken üst tiz notalarda hafif sustain bırak.', en: 'Keep lower roots tight while letting upper color tones bloom.' },
    notation: '4/4 · Am9 / Fmaj7 wide voicings',
    tab: [
      'e|-------12---------8----------|',
      'B|-----12---------10-----------|',
      'G|---12----------9-------------|',
      'D|-----------------------------|',
      'A|-12----------8---------------|',
      'E|-----------------------------|'
    ]
  },

  // 5. LEGATO (4)
  {
    id: 'leg-1', technique: 'legato', level: 'beginner', meter: '4/4', subdiv: 4, startBpm: 64, targetBpm: 112, beats: 4,
    title: { tr: 'Hammer-On / Pull-Off Dayanıklılık', en: 'Hammer-On / Pull-Off Control' },
    desc: { tr: 'Tel başına yalnızca ilk notayı penayla çal; kalan tüm notaları güçlü sol el tekniğiyle üret.', en: 'Pick only the first note per string; articulate the rest purely with hammers and pulls.' },
    tips: { tr: 'Pull-off sırasında parmağı yukarı kaldırma, hafifçe aşağı doğru çek (snap).', en: 'Pull slightly downward across the string rather than lifting straight off.' },
    notation: '4/4 · 5h7h8p7p5 (H/P)',
    tab: [
      'e|-5h7h8p7p5-------------------------|',
      'B|-----------5h6h8p6p5---------------|',
      'G|---------------------5h7h9p7p5-----|',
      'D|-------------------------------7---|',
      'A|-----------------------------------|',
      'E|-----------------------------------|'
    ]
  },
  {
    id: 'leg-2', technique: 'legato', level: 'intermediate', meter: '4/4', subdiv: 3, startBpm: 74, targetBpm: 126, beats: 4,
    title: { tr: 'Trill & 4. Parmak Güçlendirme', en: 'Pinky Trill & Endurance Drill' },
    desc: { tr: 'İşaret-yüzük ve işaret-serçe parmakları arasında eşit zamanlı üçleme legato serisi.', en: 'Build even pinky strength with rhythmic triplet trills across multiple frets.' },
    tips: { tr: 'Elinde yanma veya aşırı kasılma başlarsa hemen 15 saniye dinlen.', en: 'Pause and shake out your hand if tension builds.' },
    notation: '4/4 · Triplets · 5h7p5 / 5h8p5',
    tab: [
      'e|-5h8p5h8p5-5h7p5h7p5--------------|',
      'B|---------------------5h8p5h8p5----|',
      'G|----------------------------------|',
      'D|----------------------------------|',
      'A|----------------------------------|',
      'E|----------------------------------|'
    ]
  },
  {
    id: 'leg-3', technique: 'legato', level: 'advanced', meter: '4/4', subdiv: 4, startBpm: 84, targetBpm: 136, beats: 4,
    title: { tr: '3-NPS Kesintisiz Yukarı-Aşağı Legato', en: 'Continuous 3-NPS Flowing Legato' },
    desc: { tr: 'Tek bir pena vuruşu olmadan yalnızca hammer-on-from-nowhere tekniğiyle tam dizi akışı.', en: 'Run a full scale smoothly using hammer-ons from nowhere with minimal pick noise.' },
    tips: { tr: 'İşaret parmağınla hemen üstteki boş tellere hafif dokunarak gürültüyü engelle.', en: 'Lightly brush unused higher strings with your index tip to mute.' },
    notation: '4/4 · A Minor · Minimal picking',
    tab: [
      'e|-------------------5h7h8p7p5-------------------|',
      'B|-------------5h6h8-----------8p6p5-------------|',
      'G|-------4h5h7-----------------------7p5p4-------|',
      'D|-5h7h9-----------------------------------9p7p5-|',
      'A|-----------------------------------------------|',
      'E|-----------------------------------------------|'
    ]
  },
  {
    id: 'leg-4', technique: 'legato', level: 'pro', meter: '4/4', subdiv: 4, startBpm: 90, targetBpm: 145, beats: 4,
    title: { tr: 'Geniş Aralık Dorian Legato', en: 'Wide-Stretch Dorian Legato' },
    desc: { tr: 'Sürekli akan 16’lık notalarla tel geçişlerinde pena vuruşunu gizleyerek ipeksi ton üret.', en: 'Maintain continuous flowing 16th-note legato lines across wide stretches.' },
    tips: { tr: 'Sol el bileğini düşürerek geniş parmak açıklığını zorlamadan yakala.', en: 'Drop your fretting wrist slightly to keep wide stretches relaxed.' },
    notation: '4/4 · D Dorian · 5h7h9 / 10h12h14',
    tab: [
      'e|-------------------10h12h14p12p10-|',
      'B|----------10h12h13----------------|',
      'G|-7h9h11---------------------------|',
      'D|----------------------------------|',
      'A|----------------------------------|',
      'E|----------------------------------|'
    ]
  },

  // 6. TAPPING (4)
  {
    id: 'tap-1', technique: 'tapping', level: 'beginner', meter: '4/4', subdiv: 2, startBpm: 56, targetBpm: 96, beats: 4,
    title: { tr: 'Tek Telli Basit Tap Girişi', en: 'Single-String Basic Tap Intro' },
    desc: { tr: 'Sağ el işaret/orta parmağıyla 12. perdeye net dokun, sol eldeki 5. perdeye çek.', en: 'Tap fret 12 crisply with your right hand and pull cleanly off to fret 5.' },
    tips: { tr: 'Tapping parmağını bir çekiç gibi dik tut; yumuşak et değil uç kısım vurmalı.', en: 'Strike straight down with the fingertip for crisp projection.' },
    notation: '4/4 · T12p5 (eighth notes)',
    tab: [
      'e|-12p5-12p5-12p5-12p5-|',
      'B|---------------------|',
      'G|---------------------|',
      'D|---------------------|',
      'A|---------------------|',
      'E|---------------------|'
    ]
  },
  {
    id: 'tap-2', technique: 'tapping', level: 'intermediate', meter: '4/4', subdiv: 3, startBpm: 72, targetBpm: 126, beats: 4,
    title: { tr: 'Temel Üçleme Arpej Tap', en: 'Classic Triplet Arpeggio Tap' },
    desc: { tr: 'Am – G – F – E üçlemelerini sağ el orta/işaret parmağıyla net tıklatarak (T-P-H) çal.', en: 'Cycle Am – G – F – E triads using a clean right-hand T-P-H pattern.' },
    tips: { tr: 'Boşta kalan telleri sol el işaret parmağının yanıyla ve sağ el bileğiyle sustur.', en: 'Mute open lower strings with your right palm edge and left index tip.' },
    notation: 'T12p5h8 | T10p5h8 | T10p3h7',
    tab: [
      'e|-12p5h8-12p5h8-10p3h7-10p3h7-|',
      'B|-----------------------------|',
      'G|-----------------------------|',
      'D|-----------------------------|',
      'A|-----------------------------|',
      'E|-----------------------------|'
    ]
  },
  {
    id: 'tap-3', technique: 'tapping', level: 'advanced', meter: '4/4', subdiv: 4, startBpm: 80, targetBpm: 132, beats: 4,
    title: { tr: 'Tap Slide & Oktav Sıçrama', en: 'Tapped Slide & Octave Leap' },
    desc: { tr: '12. perdeden 15. perdeye kaydırılan tap notalarıyla melodik 16’lık cümleler kur.', en: 'Slide tapped notes from fret 12 to 15 to create vocal melodic leaps.' },
    tips: { tr: 'Kaydırma sırasında parmak basıncını eşit tut ki ses kesilmesin.', en: 'Keep even fingertip pressure through the slide to preserve sustain.' },
    notation: '4/4 · T12/15p8p5',
    tab: [
      'e|-12/15p8p5-12/17p8p5-12/15p7p3-|',
      'B|-------------------------------|',
      'G|-------------------------------|',
      'D|-------------------------------|',
      'A|-------------------------------|',
      'E|-------------------------------|'
    ]
  },
  {
    id: 'tap-4', technique: 'tapping', level: 'pro', meter: '4/4', subdiv: 4, startBpm: 88, targetBpm: 140, beats: 4,
    title: { tr: 'Çift Telli 8 Parmak Dokusu', en: 'Two-String Modern Tap Motif' },
    desc: { tr: 'İki tel arasında hızlı sağ el geçişiyle harmonik olarak zengin modern füzyon motifi.', en: 'Alternate right-hand taps across adjacent strings for a wide modern fusion sound.' },
    tips: { tr: 'Her tap vuruşundan hemen sonra aynı parmakla hafif aşağı çekiş yap.', en: 'Flick gently downward off each tap so pulled notes match tapped volume.' },
    notation: 'T15p10h12 on B & e strings',
    tab: [
      'e|----------15p10h12----------17p12h14-|',
      'B|-15p10h12----------15p10h12----------|',
      'G|-------------------------------------|',
      'D|-------------------------------------|',
      'A|-------------------------------------|',
      'E|-------------------------------------|'
    ]
  },

  // 7. STRING SKIPPING (4)
  {
    id: 'skp-1', technique: 'skipping', level: 'beginner', meter: '4/4', subdiv: 2, startBpm: 58, targetBpm: 96, beats: 4,
    title: { tr: 'Tek Tel Atlama Kontrolü', en: 'Basic Single-String Skip' },
    desc: { tr: 'D telini atlayarak A ve G telleri arasında temiz ve net sekizlik geçişler yap.', en: 'Skip cleanly over the D string while alternating between A and G.' },
    tips: { tr: 'Önce yavaşça sağ elin hangi mesafeyi katettiğini gözlemeden hissetmeye odaklan.', en: 'Focus on muscle memory for the skip distance without looking at the pick.' },
    notation: '4/4 · Skip D string',
    tab: [
      'e|---------------------|',
      'B|---------------------|',
      'G|---5---7---5---7-----|',
      'D|---------------------|',
      'A|-5---5---7---7-------|',
      'E|---------------------|'
    ]
  },
  {
    id: 'skp-2', technique: 'skipping', level: 'intermediate', meter: '4/4', subdiv: 4, startBpm: 68, targetBpm: 112, beats: 4,
    title: { tr: 'Pentatonik Tel Atlama', en: 'Pentatonic String-Skip Sequence' },
    desc: { tr: 'La minör pentatonik kutusunu klasik sırayla değil tel atlayarak çalıp kulağını aç.', en: 'Break out of box-pattern clichés by skipping strings inside A minor pentatonic.' },
    tips: { tr: 'Atlanan telin tınlamaması için sol el parmağını düzleştirerek hafifçe sustur.', en: 'Lightly flatten fretting fingers to keep skipped strings silent.' },
    notation: '4/4 · A minor pentatonic skips',
    tab: [
      'e|-----------------5-8-|',
      'B|---------------------|',
      'G|---------5-7---------|',
      'D|---------------------|',
      'A|---5-7---------------|',
      'E|-5-8-----------------|',
    ]
  },
  {
    id: 'skp-3', technique: 'skipping', level: 'advanced', meter: '4/4', subdiv: 4, startBpm: 72, targetBpm: 124, beats: 4,
    title: { tr: 'Tel Atlayarak Am Arpej', en: 'Wide String-Skipping Am Arpeggio' },
    desc: { tr: 'A ve G, D ve B tellerini atlayarak geniş aralıklı modern gitar solosu koordinasyonu geliştir.', en: 'Skip over the middle strings to build wide-interval solo accuracy.' },
    tips: { tr: 'Pena ucunun atlanan tele çarpmaması için hafif dıştan (outside picking) yaklaş.', en: 'Clear the skipped string cleanly with compact wrist arc motion.' },
    notation: '4/4 · Skip G/B · Am wide intervals',
    tab: [
      'e|-----------------8-12-8--------------|',
      'B|-------------------------------------|',
      'G|---------5-9-5-----------9-5---------|',
      'D|-------------------------------------|',
      'A|-3-7-3-----------------------7-3-----|',
      'E|-------------------------------------|'
    ]
  },
  {
    id: 'skp-4', technique: 'skipping', level: 'pro', meter: '4/4', subdiv: 4, startBpm: 88, targetBpm: 142, beats: 4,
    title: { tr: 'Oktavlı Çift Tel Atlama Shred', en: 'Multi-Octave Skip Arpeggio Sprint' },
    desc: { tr: 'Kalın Mi’den ince Mi’ye ikişer tel atlayarak aralıksız alternate picking hassasiyeti test et.', en: 'Leap across double-string gaps from low E to high E with strict alternate picking.' },
    tips: { tr: 'Her atlamada dirsek pozisyonunu sabit tutup yalnızca bilek dönüşünü genişlet.', en: 'Keep your elbow steady and widen only the wrist arc.' },
    notation: '4/4 · Low E → G → e leaps',
    tab: [
      'e|-----------------8-12-15-12-8---------|',
      'B|--------------------------------------|',
      'G|---------5-9-12----------------12-9-5-|',
      'D|--------------------------------------|',
      'A|--------------------------------------|',
      'E|-5-8-12-------------------------------|'
    ]
  },

  // 8. BEND & VIBRATO (4)
  {
    id: 'bnd-1', technique: 'bend', level: 'beginner', meter: '4/4', subdiv: 2, startBpm: 60, targetBpm: 92, beats: 4,
    title: { tr: 'Tam Ton Bend & Kontrollü Vibrato', en: 'Full-Step Bend & Controlled Vibrato' },
    desc: { tr: 'Hedef perdeye (2 perde tiz) tam akortla çık, ardından eşit ritimli vibrato uygula.', en: 'Bend smoothly up a whole step (2 frets) dead in pitch, then add steady vibrato.' },
    tips: { tr: 'Bendi tek parmakla değil 1-2-3 parmak desteğiyle bilekten döndürerek yap.', en: 'Support the bending finger with two behind it and pivot from the wrist.' },
    notation: 'B string: 8b10~~ (whole step) | G: 7b9~~',
    tab: [
      'e|----------------------------|',
      'B|-8b10~~~---8b10r8-5---------|',
      'G|--------------------7b9~~~--|',
      'D|----------------------------|',
      'A|----------------------------|',
      'E|----------------------------|'
    ]
  },
  {
    id: 'bnd-2', technique: 'bend', level: 'intermediate', meter: '4/4', subdiv: 2, startBpm: 64, targetBpm: 96, beats: 4,
    title: { tr: 'Pre-Bend ve Yavaş İndirme', en: 'Pre-Bend & Controlled Release' },
    desc: { tr: 'Tele vurmadan önce tam ton kaldır, vurduktan sonra yumuşakça hedef notaya indir.', en: 'Silent bend up before picking, then release smoothly down to pitch.' },
    tips: { tr: 'Hedef sesi önce normal perdesinde dinle ve kas hafızana kazı.', en: 'Reference the target pitch fretted normally before attempting the pre-bend.' },
    notation: '4/4 · Pre-bend 10(8)r8',
    tab: [
      'e|---------------------------|',
      'B|-8(10)r8~---8(10)r8-5------|',
      'G|----------------------7~~~-|',
      'D|---------------------------|',
      'A|---------------------------|',
      'E|---------------------------|'
    ]
  },
  {
    id: 'bnd-3', technique: 'bend', level: 'advanced', meter: '4/4', subdiv: 3, startBpm: 72, targetBpm: 108, beats: 4,
    title: { tr: 'Unison Bend & Geniş Blues Vibrato', en: 'Unison Bend & Vocal Vibrato' },
    desc: { tr: 'B telini ince Mi’deki sabit notayla aynı frekansa getirene dek bükerek kaba titreşimleri sıfırla.', en: 'Bend the B string up into pure unison with a held note on the high E string.' },
    tips: { tr: 'Akort tam tuttuğunda iki tel arasındaki dalgalanma (beating) tamamen durur.', en: 'Listen for the acoustic beating to vanish when pitch locks.' },
    notation: '4/4 · e:5 + B:8b10 unison',
    tab: [
      'e|-5-----5-----8-----8------|',
      'B|-8b10--8b10--11b13-11b13--|',
      'G|--------------------------|',
      'D|--------------------------|',
      'A|--------------------------|',
      'E|--------------------------|'
    ]
  },
  {
    id: 'bnd-4', technique: 'bend', level: 'pro', meter: '4/4', subdiv: 3, startBpm: 78, targetBpm: 118, beats: 4,
    title: { tr: 'Çeyrek/Yarım/Tam Ton İfade Serisi', en: 'Microtonal Expressive Bend Suite' },
    desc: { tr: 'Çeyrek ton, yarım ton, tam ton ve 1.5 ton bend’leri ritmik vibrato ile birleştirerek vokalist gibi ifade kur.', en: 'Combine quarter, half, whole, and step-and-a-half bends with varied vibrato width.' },
    tips: { tr: 'Tepe noktasına ulaştığında vibratoyu anında değil yarım vuruş sonra başlat.', en: 'Let the bent note settle briefly before initiating vibrato.' },
    notation: '4/4 · 1/4, 1/2, 1, 1.5 step bends',
    tab: [
      'e|------------------------------------|',
      'B|-8b8.5~-8b9~-8b10~~-13b16~~~--------|',
      'G|------------------------------------|',
      'D|------------------------------------|',
      'A|------------------------------------|',
      'E|------------------------------------|'
    ]
  },

  // 9. FINGERSTYLE (4)
  {
    id: 'fng-1', technique: 'fingerstyle', level: 'beginner', meter: '4/4', subdiv: 2, startBpm: 68, targetBpm: 112, beats: 4,
    title: { tr: 'Travis Picking (Am – C – G)', en: 'Travis Picking Foundation' },
    desc: { tr: 'Başparmak (p) sabit bas atarken i ve m parmaklarıyla senkoplu melodi ör.', en: 'Keep an alternating thumb bass pulse (p) while i and m weave syncopated treble notes.' },
    tips: { tr: 'Bas telleri hafif palm-mute ile yumuşatmak tiz melodinin öne çıkmasını sağlar.', en: 'Lightly palm-mute the bass strings so the melody sings above them.' },
    notation: '4/4 · p-i-p-m alternating bass',
    tab: [
      'e|---------0---------------0-------|',
      'B|-----1-------1-------1-------1---|',
      'G|-------2---2-----------0---0-----|',
      'D|---2-------2-------2-------2-----|',
      'A|-0-------0-------3-------3-------|',
      'E|---------------------------------|'
    ]
  },
  {
    id: 'fng-2', technique: 'fingerstyle', level: 'intermediate', meter: '3/4', subdiv: 2, startBpm: 72, targetBpm: 118, beats: 3,
    title: { tr: 'P-I-M-A Klasik Arpej Akışı', en: 'P-I-M-A Flowing Classical Arpeggio' },
    desc: { tr: 'Her telden eşit hacimli sıcak ton çıkararak akıcı 3/4 vals arpeji icra et.', en: 'Produce balanced warm tone across p-i-m-a in a smooth 3/4 waltz pattern.' },
    tips: { tr: 'Her vuruştan sonra parmaklarını bir sonraki tele hazır pozisyona getir.', en: 'Plant fingers lightly back on their home strings right after plucking.' },
    notation: '3/4 · p-i-m-a-m-i',
    tab: [
      'e|---------0---------------0-------|',
      'B|-----1-------1-------0-------0---|',
      'G|---2---2---2---2---0---0---0---0-|',
      'D|---------------------------------|',
      'A|-0---------------2---------------|',
      'E|---------------------------------|'
    ]
  },
  {
    id: 'fng-3', technique: 'fingerstyle', level: 'advanced', meter: '4/4', subdiv: 4, startBpm: 80, targetBpm: 120, beats: 4,
    title: { tr: 'Bossa Nova Senkoplu Akor-Bas', en: 'Bossa Nova Syncopated Comping' },
    desc: { tr: 'Başparmak sabit iki vuruşluk bas çalarken üst tellerde klasik Brezilya senkoplarını oturt.', en: 'Lock an effortless thumb pulse under authentic syncopated Brazilian treble chords.' },
    tips: { tr: 'Sağ el bileğini hiç germe; akorları hafifçe yuvarlamadan tek blokta çek.', en: 'Keep your wrist loose and pluck chord blocks evenly together.' },
    notation: '4/4 · Am7 – D9 Bossa feel',
    tab: [
      'e|----------------------------------|',
      'B|---5---5-----5-----5---5-----5----|',
      'G|---5---5-----5-----5---5-----5----|',
      'D|---5---5-----4-----4---4-----4----|',
      'A|-----------5-----5---------5------|',
      'E|-5---5----------------------------|'
    ]
  },
  {
    id: 'fng-4', technique: 'fingerstyle', level: 'pro', meter: '4/4', subdiv: 4, startBpm: 84, targetBpm: 124, beats: 4,
    title: { tr: 'Percussive Thumb-Slap & Melodi', en: 'Percussive Thumb-Slap Chord Melody' },
    desc: { tr: '2. ve 4. vuruşta başparmak vuruşuyla trampet etkisi yaratırken eşzamanlı melodi notası çal.', en: 'Blend snare-like thumb slaps on beats 2 & 4 with simultaneous plucked melody.' },
    tips: { tr: 'Slap vuruşu ve tiz çekişi tek döner bilek hareketinde birleştir.', en: 'Fuse the thumb slap and finger flick into one compact rotational motion.' },
    notation: '4/4 · X = thumb slap on backbeat',
    tab: [
      'e|-----0-X---3---0-X---0---|',
      'B|-----1-X---1---1-X---1---|',
      'G|---2---X---0---2-X---0---|',
      'D|---2---X---2---2-X---2---|',
      'A|-0---------3-----0-------|',
      'E|-------------------------|'
    ]
  },

  // 10. RHYTHM GUITAR (4)
  {
    id: 'rhy-1', technique: 'rhythm', level: 'beginner', meter: '4/4', subdiv: 2, startBpm: 72, targetBpm: 108, beats: 4,
    title: { tr: 'Akustik/Clean Pop Strumming', en: 'Essential Pop Strumming Groove' },
    desc: { tr: 'D – D-U – U-D-U kalıbıyla elin sürekli sabit sarkacında kaldığı temiz akor geçişleri.', en: 'Master the D – D-U – U-D-U strum while keeping your right hand swinging steadily.' },
    tips: { tr: 'Akor değiştirirken sağ elin ritim salınımını asla durdurma.', en: 'Never stop the pendulum swing during chord transitions.' },
    notation: '4/4 · G – D – Em – C · D - D U - U D U',
    tab: [
      'e|-3-3-3-3-3-3-2-2-2-2-2-2-|',
      'B|-3-3-3-3-3-3-3-3-3-3-3-3-|',
      'G|-0-0-0-0-0-0-2-2-2-2-2-2-|',
      'D|-0-0-0-0-0-0-0-0-0-0-0-0-|',
      'A|-2-2-2-2-2-2-------------|',
      'E|-3-3-3-3-3-3-------------|'
    ]
  },
  {
    id: 'rhy-2', technique: 'rhythm', level: 'intermediate', meter: '4/4', subdiv: 4, startBpm: 88, targetBpm: 120, beats: 4,
    title: { tr: '16’lık Funk Chank & Hayalet Vuruş', en: '16th-Note Funk Scratch Groove' },
    desc: { tr: 'Sağ eli 16’lık saat gibi sürekli sallarken yalnızca vurgulu akorları bas.', en: 'Keep the strumming hand locked in steady 16ths while fretting only accented stabs.' },
    tips: { tr: 'Sol el parmaklarını tele yaslı tutup (mute) yalnızca vuruş anında sık.', en: 'Release fretting pressure right after each stab for crisp percussive muting.' },
    notation: '4/4 · E9 · x x 6 7 7 7',
    tab: [
      'e|-7-x-x-7-x-7-x-x-7-x-7-x-x-7-x-x-|',
      'B|-7-x-x-7-x-7-x-x-7-x-7-x-x-7-x-x-|',
      'G|-7-x-x-7-x-7-x-x-7-x-7-x-x-7-x-x-|',
      'D|-6-x-x-6-x-6-x-x-6-x-6-x-x-6-x-x-|',
      'A|-7-x-x-7-x-7-x-x-7-x-7-x-x-7-x-x-|',
      'E|---------------------------------|'
    ]
  },
  {
    id: 'rhy-3', technique: 'rhythm', level: 'advanced', meter: '4/4', subdiv: 4, startBpm: 100, targetBpm: 155, beats: 4,
    title: { tr: 'Metal Gallop & Sıkı Palm Mute', en: 'Thrash Gallop & Tight Palm Mute' },
    desc: { tr: 'Klasik dörtnala (D - D-U) riff tekniğini yüksek gainde sıfır uğultu ve keskin artikülasyonla çal.', en: 'Deliver tight D-D-U metal gallops with crisp palm muting under high gain.' },
    tips: { tr: 'Sağ elin kenarını köprü saddle’larının tam önüne yasla; çok ileri gitme.', en: 'Place your palm edge just ahead of the bridge saddles so notes stay punchy.' },
    notation: '4/4 · PM = palm mute · E5 gallop',
    tab: [
      'e|------------------------------------|',
      'B|------------------------------------|',
      'G|------------------------------------|',
      'D|-------2-------2-------5-------7----|',
      'A|-------2-------2-------5-------7----|',
      'E|-0-0-0-0-0-0-0-0-0-0-0-3-0-0-0-5----|'
    ]
  },
  {
    id: 'rhy-4', technique: 'rhythm', level: 'pro', meter: '7/8', subdiv: 2, startBpm: 90, targetBpm: 138, beats: 7,
    title: { tr: '7/8 Aksak Progressive Ritim Riff', en: '7/8 Odd-Meter Prog Riffing' },
    desc: { tr: '2+2+3 gruplamasıyla aksak ölçüde keskin aksan ve palm-mute kontrastı çalış.', en: 'Lock tight accents and palm-muted syncopations inside a driving 2+2+3 odd meter.' },
    tips: { tr: 'İçinden "1-2 | 1-2 | 1-2-3" diye sayarak her birinci vuruşu vurgula.', en: 'Count "1-2 | 1-2 | 1-2-3" internally and lean into each sub-group downbeat.' },
    notation: '7/8 · (2 + 2 + 3) accent grouping',
    tab: [
      'e|-------------------------|',
      'B|-------------------------|',
      'G|-------------------------|',
      'D|-2---2---5---2---2---4---|',
      'A|-2---2---5---2---2---4---|',
      'E|-0-0-0-0-3-0-0-0-0-0-2-0-|'
    ]
  },

  // 11. SPEED & COORDINATION (4)
  {
    id: 'spd-1', technique: 'speed', level: 'beginner', meter: '4/4', subdiv: 4, startBpm: 60, targetBpm: 98, beats: 4,
    title: { tr: '1-2-3-4 Simetrik Senkronizasyon', en: '1-2-3-4 Precision Synchronization' },
    desc: { tr: 'Pena vuruşu ve sol el baskısı milisaniyesi milisaniyesine aynı anda gerçekleşecek şekilde çalış.', en: 'Align pick attack and fretting finger drop to the exact millisecond.' },
    tips: { tr: 'Sesi kırık veya boğuk duymadığın en yüksek hız senin gerçek çalışma tempon.', en: 'Your real speed limit is the fastest BPM with completely clean tone.' },
    notation: '4/4 · Finger order 1-2-3-4',
    tab: [
      'e|-------------------------5-6-7-8-|',
      'B|-------------------5-6-7-8-------|',
      'G|-------------5-6-7-8-------------|',
      'D|-------5-6-7-8-------------------|',
      'A|-5-6-7-8-------------------------|',
      'E|---------------------------------|'
    ]
  },
  {
    id: 'spd-2', technique: 'speed', level: 'intermediate', meter: '4/4', subdiv: 4, startBpm: 76, targetBpm: 122, beats: 4,
    title: { tr: '1-3-2-4 Çapraz Parmak Koordinasyonu', en: '1-3-2-4 Diagonal Coordination' },
    desc: { tr: 'Alışılmış kromatik kalıbı kırarak 2. ve 3. parmak bağımsızlığını geliştir.', en: 'Break habitual finger orders to build crisp independence between fingers 2 and 3.' },
    tips: { tr: 'Bir sonraki nota gelene kadar önceki parmağını gevşekçe perde üzerinde tut.', en: 'Minimize unnecessary lifting on inactive fingers.' },
    notation: '4/4 · Finger order 1-3-2-4',
    tab: [
      'e|-------------------------5-7-6-8-|',
      'B|-------------------5-7-6-8-------|',
      'G|-------------5-7-6-8-------------|',
      'D|-------5-7-6-8-------------------|',
      'A|-5-7-6-8-------------------------|',
      'E|---------------------------------|'
    ]
  },
  {
    id: 'spd-3', technique: 'speed', level: 'advanced', meter: '4/4', subdiv: 4, startBpm: 85, targetBpm: 148, beats: 4,
    title: { tr: '4-2-3-1 Permütasyon & Senkron', en: '4-2-3-1 Permutation & Sync' },
    desc: { tr: 'Sağ ve sol el senkronizasyonunu tüm parmaklarda maksimum hassasiyetle eşitle.', en: 'Tighten pick-hand and fret-hand synchronization across all four fingers.' },
    tips: { tr: 'Her 4 ölçüde +2 BPM artır; gerginlik hissettiğin hızda durup 10 BPM geri in.', en: 'Bump tempo by +2 BPM every 4 bars; back off 10 BPM if tension appears.' },
    notation: '4/4 · Finger order 4-2-3-1',
    tab: [
      'e|------------------------------------8-6-7-5-|',
      'B|----------------------------8-6-7-5---------|',
      'G|--------------------8-6-7-5-----------------|',
      'D|------------8-6-7-5-------------------------|',
      'A|----8-6-7-5---------------------------------|',
      'E|-8-6-7-5------------------------------------|'
    ]
  },
  {
    id: 'spd-4', technique: 'speed', level: 'pro', meter: '4/4', subdiv: 4, startBpm: 105, targetBpm: 170, beats: 4,
    title: { tr: 'Hız Patlamaları (Burst Training)', en: 'Burst Training Speed Sprints' },
    desc: { tr: '2 vuruş rahat 8’lik, 2 vuruş patlayıcı 16’lık çalarak kas gevşeme hızını ve üst limiti yükselt.', en: 'Alternate relaxed 8th-note recovery bars with explosive 16th-note speed bursts.' },
    tips: { tr: 'Burst sırasında nefesini tutma; omuzlarını ve çeneni bilinçli olarak gevşet.', en: 'Keep breathing and consciously drop your shoulders during bursts.' },
    notation: '4/4 · Burst 16ths → relax 8ths',
    tab: [
      'e|-5-7-8-7-5-7-8-10-8-7-5-----------|',
      'B|------------------------8-6-5-6-8-|',
      'G|----------------------------------|',
      'D|----------------------------------|',
      'A|----------------------------------|',
      'E|----------------------------------|'
    ]
  }
];

// Expand each of the 44 core exercises into 4 transposed / tempo-stepped musical variations
// (Total: 44 core + 176 variations = 220 unique, accurately transposed 6-string TAB exercises).
function shiftTabLine(line, shift) {
  return line.replace(/\d+(?:\.\d+)?/g, (num) => {
    const val = parseFloat(num);
    if (!Number.isFinite(val)) return num;
    const next = Math.max(0, Math.min(24, val + shift));
    return Number.isInteger(val) ? String(Math.round(next)) : String(next);
  });
}
const VARIATION_PROFILES = [
  { key: 'v2', shift: 2, bpmAdd: 5, trTag: ' (+2 Perde / Tam Ton)', enTag: ' (+2 Frets / Whole Step)' },
  { key: 'v3', shift: 3, bpmAdd: 8, trTag: ' (+3 Perde / Küçük 3’lü)', enTag: ' (+3 Frets / Minor 3rd)' },
  { key: 'v4', shift: 5, bpmAdd: 10, trTag: ' (+5 Perde / Tam 4’lü)', enTag: ' (+5 Frets / Perfect 4th)' },
  { key: 'v5', shift: 7, bpmAdd: 14, trTag: ' (+7 Perde / Tam 5’li)', enTag: ' (+7 Frets / Perfect 5th)' }
];
function alignTabColumns(rows) {
  const parts = rows.map(r => r.split('|'));
  const maxCols = Math.max(...parts.map(p => p.length));
  for (const p of parts) while (p.length < maxCols) p.push('');
  const out = parts.map(() => []);
  for (let c = 0; c < maxCols; c++) {
    const w = Math.max(...parts.map(p => p[c].length));
    for (let r = 0; r < parts.length; r++) {
      out[r].push(c === 0 ? parts[r][c].padEnd(w, ' ') : parts[r][c].padEnd(w, '-'));
    }
  }
  return out.map(p => p.join('|'));
}
const ALL_EXERCISES = [...EXERCISES];
EXERCISES.forEach((base) => {
  const minFret = Math.min(...base.tab.flatMap(l => (l.match(/\d+/g) || [0]).map(Number)));
  VARIATION_PROFILES.forEach((vp) => {
    const effShift = minFret === 0 && vp.shift > 5 ? 4 : vp.shift;
    ALL_EXERCISES.push({
      id: `${base.id}-${vp.key}`,
      technique: base.technique,
      level: base.level,
      meter: base.meter,
      subdiv: base.subdiv,
      beats: base.beats,
      startBpm: Math.min(180, base.startBpm + vp.bpmAdd),
      targetBpm: Math.min(210, base.targetBpm + vp.bpmAdd),
      title: { tr: base.title.tr + vp.trTag, en: base.title.en + vp.enTag },
      desc: base.desc,
      tips: base.tips,
      notation: base.notation + ` · Position +${effShift}`,
      tab: alignTabColumns(base.tab.map(l => shiftTabLine(l, effShift)))
    });
  });
});

const API = { TECHNIQUES, LEVELS, EXERCISES: ALL_EXERCISES, CORE_COUNT: EXERCISES.length };
if (typeof module !== 'undefined' && module.exports) module.exports = API;
else root.ALTITEL_EXERCISES = API;
})(typeof window !== 'undefined' ? window : globalThis);
