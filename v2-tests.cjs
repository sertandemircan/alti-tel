const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

// 1. Validate scripts on eight interactive pages + sw.js precache integrity
const htmlPages = ['index.html', 'tabs.html', 'exercises.html', 'theory.html', 'practice.html', 'settings.html', 'ear.html', 'tonlar.html'];
for (const file of htmlPages) {
  const html = fs.readFileSync(file, 'utf8');
  const scripts = [...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]);
  for(const src of ['tonlar.js','practice.js','navigation.js']){
    if(html.includes('src="'+src+'"')) scripts.push(fs.readFileSync(src,'utf8'));
  }
  assert.ok(scripts.length >= 1, `${file} must contain inline script`);
  scripts.forEach((code, idx) => {
    assert.doesNotThrow(() => new vm.Script(code, { filename: `${file}#${idx}` }));
  });
}
const swCode = fs.readFileSync('sw.js', 'utf8');
const swVer = swCode.match(/const version='([^']+)'/)?.[1];
assert.equal(swVer, 'alti-tel-4.7.2-tonel', 'sw.js cache version must match v4.7.2');
const precache = swCode.match(/addAll\(\[([^\]]+)\]/)?.[1]
  .split(',')
  .map(s => s.trim().replace(/^'|'$/g, ''))
  .filter(p => p && p !== './');
for (const p of precache) {
  assert.ok(fs.existsSync(p), `Missing precached file: ${p}`);
}
console.log(`✓ JS syntax OK (8 interactive pages) & sw.js precache verified (${precache.length} files, ${swVer})`);

// 2. Pro Metronome tests (index.html)
{
  const html = fs.readFileSync('index.html', 'utf8');
  const nodes = {};
  const ctxMock = {
    Option: class {},
    window: null,
    navigator: {},
    document: {
      documentElement: {},
      querySelectorAll: () => [],
      querySelector: () => ({ append() {} }),
      getElementById: id => nodes[id] ??= {
        value: '0', textContent: '', innerHTML: '', style: {},
        classList: { toggle() {}, remove() {} },
        children: [], append() {}, setAttribute() {}, add() {},
        querySelector() { return {}; },
        replaceChildren(...arr) { this.children = arr; }
      },
      createElement: () => ({
        style: {}, dataset: {}, classList: { toggle() {} }, children: [],
        append() {}, setAttribute() {}, add() {},
        querySelector() { return {}; },
        replaceChildren(...arr) { this.children = arr; }
      })
    },
    localStorage: { getItem: () => null, setItem() {} },
    performance: { now: () => 0 },
    setTimeout, clearTimeout, setInterval, clearInterval,
    requestAnimationFrame: () => 1, cancelAnimationFrame() {},
    Math, Array, Number, Object, JSON, String, Map, Set, Float32Array, Int16Array, Date
  };
  ctxMock.window = ctxMock;
  const code = fs.readFileSync('pitch.js', 'utf8') + '\n' + html.split('<script>')[1].split('</script>')[0];
  vm.runInNewContext(code + `
    globalThis.__sub = subdivisionOffsets;
    globalThis.__sg = subClickGain;
    globalThis.__gap = isGapMuted;
    globalThis.__cf = clickFrames;
    globalThis.__voices = voices;
  `, ctxMock);

  assert.deepEqual(Array.from(ctxMock.__sub('1')), [0]);
  assert.deepEqual(Array.from(ctxMock.__sub('2')), [0, 0.5]);
  assert.equal(ctxMock.__sub('3').length, 3);
  assert.equal(ctxMock.__sub('4').length, 4);
  assert.equal(ctxMock.__sub('swing')[1], 2 / 3);
  assert.equal(ctxMock.__sub('5').length, 5);
  assert.ok(ctxMock.__sg() > 0);
  assert.equal(ctxMock.__gap(0, 1), false);
  assert.equal(ctxMock.__voices.length, 13);
  for (const sr of [44100, 48000]) {
    for (let i = 0; i < 13; i++) {
      for (const acc of [true, false]) {
        const f = ctxMock.__cf(i, acc, sr);
        assert.ok(f.every(Number.isFinite));
        assert.ok(f.every(x => Math.abs(x) <= 0.931));
      }
    }
  }
  console.log('✓ Pro Metronome tests passed (13 voices, 6 subdivisions, 44.1/48 kHz safety bounds)');
}

// 3. Backing track engine tests (band.js)
{
  // Use the same native realm as studio-tests.cjs. vm proxies on every Math and array access
  // caused timeouts on six 240-second render paths. Keep the original assertions and durations.
  const ctx = new Function(fs.readFileSync('band.js','utf8')+
    '\nreturn {__styles:styles,__chart:chart,__render:renderBand,__stems:renderBandStems}')();

  assert.equal(ctx.__styles.length, 24, 'Expected 24 backing track styles');
  assert.equal(ctx.__styles[18][0], 'Fusion');
  assert.equal(ctx.__styles[19][0], 'Neo-Soul');
  assert.equal(ctx.__styles[23][0], 'Lo-Fi Groove');
  for (let s = +(process.env.S0 || 0); s < +(process.env.S1 || ctx.__styles.length); s++) {
    for (const bpm of [90, 100, 110, 120, 130, 140]) {
      const c = ctx.__chart(s, 9, true, bpm);
      assert.equal(c.length, bpm);
      assert.ok(c.every(row => row.name && row.tones.length >= 3));
    }
  }

  // Test true 4-channel mute isolation
  const silent = new Int16Array(ctx.__render(18, 9, true, 120, 'auto', 0, 0, 0, 0), 44);
  let maxSilent = 0;
  for (let i = 0; i < silent.length; i += 257) maxSilent = Math.max(maxSilent, Math.abs(silent[i]));
  assert.equal(maxSilent, 0, 'All-muted render must be completely silent');

  const onlyDrums = new Int16Array(ctx.__render(18, 9, true, 120, 'auto', 0, 0, 1, 0), 44);
  let maxDrum = 0;
  for (let i = 0; i < onlyDrums.length; i += 64) maxDrum = Math.max(maxDrum, Math.abs(onlyDrums[i]));
  assert.ok(maxDrum > 1000, 'Drum-only stem must have strong signal');

  const onlyBass = new Int16Array(ctx.__render(18, 9, true, 120, 'auto', 0, 0, 0, 1), 44);
  let maxBass = 0;
  for (let i = 0; i < onlyBass.length; i += 64) maxBass = Math.max(maxBass, Math.abs(onlyBass[i]));
  assert.ok(maxBass > 1000, 'Bass-only stem must have strong signal');

  // Test default 24 kHz + optional 44.1 kHz & 48 kHz WAV exports
  for (const outRate of [24000, 44100, 48000]) {
    const wav = ctx.__render(0, 9, true, 120, 'auto', 1, 1, 1, 1, null, outRate);
    assert.equal(Buffer.from(wav, 0, 4).toString('ascii'), 'RIFF');
    const dv = new DataView(wav);
    assert.equal(dv.getUint32(24, true), outRate, `WAV sample rate header must be ${outRate}`);
    assert.equal(wav.byteLength, 44 + 4 * outRate * 240);
  }

  // Test seamless loop-edge micro-fade in stems
  const stems = ctx.__stems(0, 9, true, 120, 'auto', 4, null, null);
  for (const name of ['drumL', 'bassL', 'guitarL', 'guitarR', 'padL', 'padR']) {
    const arr = stems[name];
    assert.ok(arr[0] === 0, `${name} must start at zero for click-free loop`);
    assert.ok(arr[arr.length - 1] === 0, `${name} must end at zero for click-free loop`);
    assert.ok(Number.isFinite(arr[Math.floor(arr.length / 2)]));
  }
  console.log('✓ Backing Track tests passed (24 styles, mute isolation, 24/44.1/48 kHz WAV, click-free loop edges)');
}

// 4. External WAV/SFZ sample loader tests
{
  const SL = require('./sample-loader.js');
  const sfz = '<region> sample=Kick_Pro.wav key=36\n<region> sample=Snare_Main.wav key=38\n<region> sample=HH_Tight.wav key=42';
  const regs = SL.parseSFZ(sfz);
  assert.equal(regs.length, 3);
  assert.equal(SL.slotFromSFZRegion(regs[0]), 'kick');
  assert.equal(SL.slotFromSFZRegion(regs[1]), 'snare');
  assert.equal(SL.slotFromSFZRegion(regs[2]), 'hat');
  for (const inRate of [44100, 48000]) {
    const n = Math.round(inRate * 0.1);
    const tone = Float32Array.from({ length: n }, (_, i) => 0.6 * Math.sin(2 * Math.PI * 220 * i / inRate));
    const alias = Float32Array.from({ length: n }, (_, i) => 0.6 * Math.sin(2 * Math.PI * 16000 * i / inRate));
    const outTone = SL.resampleMono([tone], inRate, 24000);
    const outAlias = SL.resampleMono([alias], inRate, 24000);
    const rms = a => Math.sqrt(a.reduce((s, x) => s + x * x, 0) / a.length);
    assert.ok(rms(outAlias) < rms(outTone) * 0.25, `Anti-aliasing LPF must attenuate 16 kHz at ${inRate} Hz`);
  }
  SL.clear();
  console.log('✓ Sample Loader tests passed (SFZ parsing, 44.1/48 kHz anti-aliased Hermite resampling)');
}

// 5. Exercises library tests
{
  const ex = require('./exercises-data.js');
  assert.equal(ex.TECHNIQUES.length, 11);
  assert.equal(ex.LEVELS.length, 4);
  assert.equal(ex.EXERCISES.length, 220);
  const ids = new Set(ex.EXERCISES.map(e => e.id));
  assert.equal(ids.size, 220, 'All 220 exercise IDs must be unique');
  for (const e of ex.EXERCISES) {
    assert.equal(e.tab.length, 6, `${e.id} TAB must have 6 strings`);
    assert.equal(new Set(e.tab.map(l => l.length)).size, 1, `${e.id} TAB columns must align`);
    assert.ok(e.title.tr && e.title.en && e.desc.tr && e.desc.en);
    assert.ok(e.startBpm <= e.targetBpm);
    assert.ok(e.beats >= 1);
  }
  
  // Edge-case guards for pitch.js
  const { pitch } = require('./pitch.js');
  assert.equal(pitch(null, 44100), 0);
  assert.equal(pitch(new Float32Array(10), 44100), 0);
  assert.equal(pitch(new Float32Array(512), 0), 0);
  console.log(`✓ Exercises tests passed (${ex.EXERCISES.length} unique drills, 11 techniques, 4 levels)`);
}

// 6. Music theory tests
{
  const th = require('./theory-data.js');
  assert.equal(th.SCALES.length, 30);
  assert.equal(th.CHORDS.length, 24);
  assert.equal(th.TUNINGS.length, 6);
  assert.deepEqual(th.getScaleNotes(0, 'major'), [0, 2, 4, 5, 7, 9, 11]);
  assert.deepEqual(th.getChordNotes(0, 'maj', 1), [4, 7, 0]);
  const cDia = th.getDiatonicChords(0, 'major');
  assert.deepEqual(cDia.map(c => c.name), ['C', 'Dm', 'Em', 'F', 'G', 'Am', 'Bdim']);
  const compat = th.findCompatibleScales(0, 'maj7').map(s => s.id);
  assert.ok(compat.includes('major') && compat.includes('lydian'));
  console.log('✓ Music Theory tests passed (30 scales/modes, 24 chords, 6 tunings, chord-scale match)');
}
