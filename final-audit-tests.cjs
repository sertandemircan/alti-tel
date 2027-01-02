const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const HTML_PAGES = ['index.html', 'tabs.html', 'exercises.html', 'theory.html', 'ear.html', 'practice.html', 'settings.html', 'tonlar.html', 'privacy.html'];

// 1. CSP, Manifest, Safe-Area, Focus-Visible, Rel=noreferrer & Local Links across all 9 HTML pages
for (const page of HTML_PAGES) {
  const html = fs.readFileSync(page, 'utf8');
  assert.ok(html.includes('Content-Security-Policy'), `${page}: missing CSP meta tag`);
  assert.ok(html.includes('app.webmanifest'), `${page}: missing manifest link`);
  assert.ok(html.includes('viewport-fit=cover'), `${page}: missing viewport-fit=cover`);
  assert.ok(html.includes('focus-visible'), `${page}: missing :focus-visible style`);
  assert.ok(html.includes('-webkit-tap-highlight-color:transparent'), `${page}: missing tap-highlight reset`);

  if (!['privacy.html', 'practice.html'].includes(page)) {
    assert.doesNotMatch(html, /href="practice\.html[?#"]/, page+': obsolete Plan link');
    if (page !== 'settings.html') assert.match(html, /href="settings\.html"/, page+': missing Settings');
    assert.ok(html.includes('href="navigation.css"'), page+': missing shared navigation styling');
  }
  // Check inline scripts syntax
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  scripts.forEach((m, idx) => {
    new vm.Script(m[1], { filename: `${page}#script${idx}` });
  });

  // Check target="_blank" links include noreferrer
  const blanks = [...html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)];
  for (const m of blanks) {
    assert.ok(m[0].includes('noopener') && m[0].includes('noreferrer'), `${page}: target="_blank" missing noopener noreferrer: ${m[0]}`);
  }

  // Check local hrefs exist
  const hrefs = [...html.matchAll(/href="([^"#?]+)"/g)].map(m => m[1]);
  for (const h of hrefs) {
    if (/^(https?:|mailto:|tel:|javascript:)/.test(h) || h === './') continue;
    assert.ok(fs.existsSync(h), `${page}: broken local href "${h}"`);
  }

  if (page !== 'privacy.html') {
    assert.ok(html.includes('href="privacy.html"'), `${page}: missing privacy.html footer link`);
  }
  if (!['privacy.html', 'tonlar.html', 'practice.html'].includes(page)) {
    assert.ok(html.includes('href="tonlar.html"'), `${page}: missing static tonlar.html nav link`);
  }
}

// 2. XSS regression checks
const legacyHtml = fs.readFileSync("practice.html","utf8");
assert.ok(legacyHtml.includes("location.replace('exercises.html#routine')"), "old bookmarks should open exercises");
const practiceHtml = fs.readFileSync("practice.js","utf8");
assert.doesNotMatch(practiceHtml,/\.innerHTML\s*=/, "routine names and history must render as text");
assert.ok(!practiceHtml.includes("d.innerHTML='<span>'+l.date"), 'practice.js: unsafe log innerHTML');
assert.ok(!practiceHtml.includes("g.innerHTML='<b>'+it.name"), 'practice.js: unsafe routine innerHTML');
const exercisesHtml = fs.readFileSync('exercises.html', 'utf8');
assert.ok(!exercisesHtml.includes("h.innerHTML='<span>'+tx(e.title)"), 'exercises.html: unsafe title innerHTML');

// 3. GitHub Pages & PWA manifest + SW precache integrity
assert.ok(fs.existsSync('.nojekyll'), 'Missing .nojekyll');
assert.ok(fs.existsSync('.github/workflows/pages.yml'), 'Missing .github/workflows/pages.yml');
const manifest = JSON.parse(fs.readFileSync('app.webmanifest', 'utf8'));
assert.equal(manifest.start_url, './');
assert.equal(manifest.scope, './');
assert.equal(manifest.id, './');
const sw = fs.readFileSync('sw.js', 'utf8');
assert.ok(sw.includes("'privacy.html'"), 'sw.js missing privacy.html in precache');
assert.ok(sw.includes('/\\/tonlar\\.json$/'), 'Live catalog must bypass cache');
for(const file of ['tonlar.html','tonlar.js'])assert.ok(sw.includes("'"+file+"'"),file + ' must be available offline');
assert.ok(!sw.includes("'tonlar.json'"), 'Do not precache catalog');

// Keep offline assets, Pages deployment and Android WebView in sync.
const pages = fs.readFileSync('.github/workflows/pages.yml','utf8');
const android = fs.readFileSync('MainActivity.java','utf8');
for(const asset of ['practice.html','settings.html','practice.js','navigation.css','navigation.js']) {
  assert.ok(pages.split(/\s+/).includes(asset), asset+' missing from GitHub Pages');
  assert.ok(sw.includes("'"+asset+"'"), asset+' missing from offline bundle');
  assert.ok(android.includes('Map.entry("'+asset+'",'), asset+' missing from Android');
}
assert.ok(exercisesHtml.includes('id="routine"') && exercisesHtml.includes('src="practice.js"'));
const settingsHtml = fs.readFileSync('settings.html','utf8');
assert.ok(settingsHtml.includes('id="exportBtn"') && settingsHtml.includes('id="confirmRestore"'));
assert.ok(!exercisesHtml.includes('id="importFile"'), 'Settings alone should import backups');

// 4. Chord Diagram SVG Overflow Verification across all 1,728 combinations (6 tunings x 12 roots x 24 chords)
const theoryData = require('./theory-data.js');
const theoryHtml = fs.readFileSync('theory.html', 'utf8');
const solveMatch = theoryHtml.match(/function solveVoicing\([\s\S]*?\n\}/);
assert.ok(solveMatch, 'Could not extract solveVoicing from theory.html');
const solveVoicing = new Function('return ' + solveMatch[0])();
let overflowCount = 0;
let totalCombos = 0;
for (const tun of theoryData.TUNINGS) {
  for (let root = 0; root < 12; root++) {
    for (const ch of theoryData.CHORDS) {
      totalCombos++;
      const pcs = theoryData.getChordNotes(root, ch.id, 0);
      const frets = solveVoicing(root, pcs, tun);
      const posFrets = frets.filter(f => f > 0);
      const minF = posFrets.length ? Math.min(...posFrets) : 1;
      const maxF = posFrets.length ? Math.max(...posFrets) : 4;
      const baseFret = maxF > 4 ? Math.max(1, Math.min(minF, maxF - 3)) : 1;
      for (const f of posFrets) {
        const row = f - baseFret + 1;
        if (row < 1 || row > 4) overflowCount++;
      }
    }
  }
}
assert.equal(totalCombos, 1728);
assert.equal(overflowCount, 0, `Chord SVG overflow detected in ${overflowCount} fret dots`);

// 5. Post-Fix Audio Engineering Verification (band.js)
const bandSrc = fs.readFileSync('band.js', 'utf8');
const sandbox = { console, Math, Float32Array, Int16Array, Uint8Array, ArrayBuffer, DataView, Set, Map, Number, Array, Object, String, Boolean, isFinite, parseInt, parseFloat, atob: s => Buffer.from(s, 'base64').toString('binary') };
vm.createContext(sandbox);
vm.runInContext(bandSrc, sandbox);

function measureBuf(L, R) {
  let sumSq = 0, peak = 0, dcL = 0, clips = 0;
  for (let i = 0; i < L.length; i++) {
    const l = L[i], r = R[i];
    dcL += l;
    const al = Math.abs(l), ar = Math.abs(r);
    if (al > peak) peak = al;
    if (ar > peak) peak = ar;
    if (al >= 0.999 || ar >= 0.999) clips++;
    sumSq += 0.5 * (l * l + r * r);
  }
  const rmsDb = 20 * Math.log10(Math.sqrt(sumSq / L.length) + 1e-12);
  const peakDb = 20 * Math.log10(peak + 1e-12);
  return { rmsDb: +rmsDb.toFixed(2), peakDb: +peakDb.toFixed(2), dcL: +(dcL / L.length).toFixed(6), clips };
}

const stemsClassic = sandbox.renderBandStems(0, 9, true, 120, 'classic', 4, null, null, 24000, {});
const mDrum = measureBuf(stemsClassic.drumL, stemsClassic.drumR);
const mBass = measureBuf(stemsClassic.bassL, stemsClassic.bassR);
const mGtrClassic = measureBuf(stemsClassic.guitarL, stemsClassic.guitarR);
const mPad = measureBuf(stemsClassic.padL, stemsClassic.padR);

const stemsGlass = sandbox.renderBandStems(0, 9, true, 120, 'glass', 4, null, null, 24000, {});
const mGtrGlass = measureBuf(stemsGlass.guitarL, stemsGlass.guitarR);
const stemsCrunch = sandbox.renderBandStems(0, 9, true, 120, 'crunch', 4, null, null, 24000, {});
const mGtrCrunch = measureBuf(stemsCrunch.guitarL, stemsCrunch.guitarR);

assert.equal(mDrum.clips + mBass.clips + mGtrClassic.clips + mPad.clips, 0, 'Clipping detected in stems');
assert.ok(Math.abs(mDrum.dcL) < 0.0001, `Drum DC offset too high: ${mDrum.dcL}`);
assert.ok(Math.abs(mGtrClassic.rmsDb - mGtrGlass.rmsDb) < 2.2, `Glass vs Classic loudness gap too wide: ${mGtrClassic.rmsDb} vs ${mGtrGlass.rmsDb}`);

console.log('✓ Final Audit Tests PASSED:');
console.log('  - 9 HTML pages: CSP, manifest, safe-area, focus-visible, tap-highlight, noreferrer, 0 broken hrefs');
console.log('  - XSS sanitization verified (practice.js, exercises.html)');
console.log('  - 1,728 chord voicings verified: 0 SVG diagram overflows');
console.log(`  - Audio stems (Blues Rock 120 BPM): drum=${mDrum.rmsDb}dB (DC=${mDrum.dcL}), bass=${mBass.rmsDb}dB, gtr[classic=${mGtrClassic.rmsDb}dB, glass=${mGtrGlass.rmsDb}dB, crunch=${mGtrCrunch.rmsDb}dB], pad=${mPad.rmsDb}dB, 0 clips`);
