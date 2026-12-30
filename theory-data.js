// Altı Tel v2.0 — Music Theory Library (Scales, Modes, Chords, Inversions, Diatonic Harmony)
(function (root) {
const NOTES_SHARP = ['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
const NOTES_FLAT  = ['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B'];
const DEGREE_NAMES = ['1','♭2','2','♭3','3','4','♯4/♭5','5','♭6','6','♭7','7'];

const SCALES = [
  { id:'major', cat:'basic', tr:'Majör (İyonyen)', en:'Major (Ionian)', intervals:[0,2,4,5,7,9,11] },
  { id:'minor', cat:'basic', tr:'Doğal Minör (Eolyen)', en:'Natural Minor (Aeolian)', intervals:[0,2,3,5,7,8,10] },
  { id:'pent-min', cat:'pent', tr:'Minör Pentatonik', en:'Minor Pentatonic', intervals:[0,3,5,7,10] },
  { id:'pent-maj', cat:'pent', tr:'Majör Pentatonik', en:'Major Pentatonic', intervals:[0,2,4,7,9] },
  { id:'blues-min', cat:'pent', tr:'Blues (Minör)', en:'Minor Blues', intervals:[0,3,5,6,7,10] },
  { id:'blues-maj', cat:'pent', tr:'Blues (Majör)', en:'Major Blues', intervals:[0,2,3,4,7,9] },
  { id:'harm-min', cat:'minor', tr:'Armonik Minör', en:'Harmonic Minor', intervals:[0,2,3,5,7,8,11] },
  { id:'mel-min', cat:'minor', tr:'Melodik Minör', en:'Melodic Minor', intervals:[0,2,3,5,7,9,11] },
  { id:'dorian', cat:'mode', tr:'Doryen (Dorian)', en:'Dorian', intervals:[0,2,3,5,7,9,10] },
  { id:'phrygian', cat:'mode', tr:'Friyen (Phrygian)', en:'Phrygian', intervals:[0,1,3,5,7,8,10] },
  { id:'lydian', cat:'mode', tr:'Lidyen (Lydian)', en:'Lydian', intervals:[0,2,4,6,7,9,11] },
  { id:'mixolydian', cat:'mode', tr:'Miksolidyen (Mixolydian)', en:'Mixolydian', intervals:[0,2,4,5,7,9,10] },
  { id:'locrian', cat:'mode', tr:'Lokriyen (Locrian)', en:'Locrian', intervals:[0,1,3,5,6,8,10] },
  { id:'lydian-dom', cat:'adv', tr:'Lidyen Dominant', en:'Lydian Dominant', intervals:[0,2,4,6,7,9,10] },
  { id:'altered', cat:'adv', tr:'Altered (Super Locrian)', en:'Altered (Super Locrian)', intervals:[0,1,3,4,6,8,10] },
  { id:'phryg-dom', cat:'adv', tr:'Friyen Dominant (Hicaz)', en:'Phrygian Dominant', intervals:[0,1,4,5,7,8,10] },
  { id:'whole-tone', cat:'adv', tr:'Tam Ton (Whole Tone)', en:'Whole Tone', intervals:[0,2,4,6,8,10] },
  { id:'dim-hw', cat:'adv', tr:'Diminished (Yarım-Tam)', en:'Diminished (Half-Whole)', intervals:[0,1,3,4,6,7,9,10] },
  { id:'dim-wh', cat:'adv', tr:'Diminished (Tam-Yarım)', en:'Diminished (Whole-Half)', intervals:[0,2,3,5,6,8,9,11] },
  { id:'double-harm', cat:'adv', tr:'Çift Armonik (Double Harmonic)', en:'Double Harmonic', intervals:[0,1,4,5,7,8,11] },
  { id:'hungarian', cat:'adv', tr:'Macar Minör', en:'Hungarian Minor', intervals:[0,2,3,6,7,8,11] },
  { id:'hirajoshi', cat:'world', tr:'Hirajoshi (Japon)', en:'Hirajoshi (Japanese)', intervals:[0,2,3,7,8] },
  { id:'insen', cat:'world', tr:'In Sen (Japon)', en:'In Sen (Japanese)', intervals:[0,1,5,7,10] },
  { id:'iwato', cat:'world', tr:'Iwato (Japon)', en:'Iwato (Japanese)', intervals:[0,1,5,6,10] },
  { id:'neap-min', cat:'adv', tr:'Napoli Minör', en:'Neapolitan Minor', intervals:[0,1,3,5,7,8,11] },
  { id:'neap-maj', cat:'adv', tr:'Napoli Majör', en:'Neapolitan Major', intervals:[0,1,3,5,7,9,11] },
  { id:'persian', cat:'world', tr:'Pers (Persian)', en:'Persian', intervals:[0,1,4,5,6,8,11] },
  { id:'enigmatic', cat:'adv', tr:'Enigmatik', en:'Enigmatic', intervals:[0,1,4,6,8,10,11] },
  { id:'bebop-dom', cat:'jazz', tr:'Bebop Dominant', en:'Bebop Dominant', intervals:[0,2,4,5,7,9,10,11] },
  { id:'bebop-maj', cat:'jazz', tr:'Bebop Majör', en:'Bebop Major', intervals:[0,2,4,5,7,8,9,11] }
];

const CHORDS = [
  { id:'maj', tr:'Majör', en:'Major', suffix:'', intervals:[0,4,7] },
  { id:'min', tr:'Minör', en:'Minor', suffix:'m', intervals:[0,3,7] },
  { id:'dim', tr:'Diminished', en:'Diminished', suffix:'dim', intervals:[0,3,6] },
  { id:'aug', tr:'Augmented', en:'Augmented', suffix:'aug', intervals:[0,4,8] },
  { id:'5', tr:'Power Chord (5)', en:'Power Chord (5)', suffix:'5', intervals:[0,7] },
  { id:'maj7', tr:'Majör 7', en:'Major 7', suffix:'maj7', intervals:[0,4,7,11] },
  { id:'7', tr:'Dominant 7', en:'Dominant 7', suffix:'7', intervals:[0,4,7,10] },
  { id:'m7', tr:'Minör 7', en:'Minor 7', suffix:'m7', intervals:[0,3,7,10] },
  { id:'m7b5', tr:'Yarı Eksik (m7♭5)', en:'Half-Diminished (m7♭5)', suffix:'m7♭5', intervals:[0,3,6,10] },
  { id:'dim7', tr:'Diminished 7', en:'Diminished 7', suffix:'dim7', intervals:[0,3,6,9] },
  { id:'mmaj7', tr:'Minör Majör 7', en:'Minor Major 7', suffix:'mMaj7', intervals:[0,3,7,11] },
  { id:'6', tr:'Majör 6', en:'Major 6', suffix:'6', intervals:[0,4,7,9] },
  { id:'m6', tr:'Minör 6', en:'Minor 6', suffix:'m6', intervals:[0,3,7,9] },
  { id:'sus2', tr:'Sus2', en:'Sus2', suffix:'sus2', intervals:[0,2,7] },
  { id:'sus4', tr:'Sus4', en:'Sus4', suffix:'sus4', intervals:[0,5,7] },
  { id:'add9', tr:'Add9', en:'Add9', suffix:'add9', intervals:[0,4,7,2] },
  { id:'9', tr:'Dominant 9', en:'Dominant 9', suffix:'9', intervals:[0,4,7,10,2] },
  { id:'m9', tr:'Minör 9', en:'Minor 9', suffix:'m9', intervals:[0,3,7,10,2] },
  { id:'maj9', tr:'Majör 9', en:'Major 9', suffix:'maj9', intervals:[0,4,7,11,2] },
  { id:'7s9', tr:'Dominant 7♯9 (Hendrix)', en:'Dominant 7♯9 (Hendrix)', suffix:'7♯9', intervals:[0,4,7,10,3] },
  { id:'7b9', tr:'Dominant 7♭9', en:'Dominant 7♭9', suffix:'7♭9', intervals:[0,4,7,10,1] },
  { id:'7s5', tr:'Augmented 7 (7♯5)', en:'Augmented 7 (7♯5)', suffix:'7♯5', intervals:[0,4,8,10] },
  { id:'11', tr:'Dominant 11', en:'Dominant 11', suffix:'11', intervals:[0,4,7,10,5] },
  { id:'13', tr:'Dominant 13', en:'Dominant 13', suffix:'13', intervals:[0,4,7,10,9] }
];

const TUNINGS = [
  { id:'std', tr:'Standart (E A D G B E)', en:'Standard (E A D G B E)', midi:[64,59,55,50,45,40] },
  { id:'dropd', tr:'Drop D (D A D G B E)', en:'Drop D (D A D G B E)', midi:[64,59,55,50,45,38] },
  { id:'eb', tr:'Yarım Ton Pes (E♭)', en:'Half-Step Down (E♭)', midi:[63,58,54,49,44,39] },
  { id:'dropc', tr:'Drop C (C G C F A D)', en:'Drop C (C G C F A D)', midi:[62,57,53,48,43,36] },
  { id:'openg', tr:'Open G (D G D G B D)', en:'Open G (D G D G B D)', midi:[62,59,55,50,43,38] },
  { id:'dadgad', tr:'DADGAD', en:'DADGAD', midi:[62,57,55,50,45,38] }
];

const ROMAN = ['I','II','III','IV','V','VI','VII'];

function noteName(pc, flat=false) {
  return (flat ? NOTES_FLAT : NOTES_SHARP)[((pc % 12) + 12) % 12];
}

function getScaleNotes(rootPc, scaleId) {
  const sc = SCALES.find(s => s.id === scaleId) || SCALES[0];
  return sc.intervals.map(i => (rootPc + i) % 12);
}

function getChordNotes(rootPc, chordId, inversion=0) {
  const ch = CHORDS.find(c => c.id === chordId) || CHORDS[0];
  const pcs = ch.intervals.map(i => (rootPc + i) % 12);
  const inv = Math.max(0, Math.min(pcs.length - 1, inversion));
  return pcs.slice(inv).concat(pcs.slice(0, inv));
}

function getDiatonicChords(rootPc, scaleId, flat=false) {
  const sc = SCALES.find(s => s.id === scaleId);
  if (!sc || sc.intervals.length !== 7) return [];
  const iv = sc.intervals;
  return iv.map((deg, idx) => {
    const triad = [0,2,4].map(step => {
      const s = iv[(idx + step) % 7] + (idx + step >= 7 ? 12 : 0) - deg;
      return (s + 120) % 12;
    });
    const seventh = (iv[(idx + 6) % 7] + (idx + 6 >= 7 ? 12 : 0) - deg + 120) % 12;
    const isMin = triad[1] === 3;
    const isDim = triad[1] === 3 && triad[2] === 6;
    const isAug = triad[1] === 4 && triad[2] === 8;
    let q = isDim ? 'dim' : isAug ? 'aug' : isMin ? 'm' : '';
    let q7 = isDim ? (seventh === 9 ? 'dim7' : 'm7♭5') : isMin ? (seventh === 11 ? 'mMaj7' : 'm7') : (seventh === 11 ? 'maj7' : '7');
    const pc = (rootPc + deg) % 12;
    const roman = (isMin || isDim ? ROMAN[idx].toLowerCase() : ROMAN[idx]) + (isDim ? '°' : isAug ? '+' : '');
    const tones = [0,2,4,6].map(step => (rootPc + iv[(idx + step) % 7]) % 12);
    return {
      degree: idx + 1,
      roman,
      pc,
      name: noteName(pc, flat) + q,
      name7: noteName(pc, flat) + q7,
      triad: tones.slice(0, 3),
      tones
    };
  });
}

function findCompatibleScales(rootPc, chordId) {
  const ch = CHORDS.find(c => c.id === chordId) || CHORDS[0];
  const chSet = new Set(ch.intervals.map(i => (rootPc + i) % 12));
  return SCALES.filter(sc => {
    const scSet = new Set(sc.intervals.map(i => (rootPc + i) % 12));
    for (const p of chSet) if (!scSet.has(p)) return false;
    return true;
  });
}

const API = {
  NOTES_SHARP, NOTES_FLAT, DEGREE_NAMES, SCALES, CHORDS, TUNINGS,
  noteName, getScaleNotes, getChordNotes, getDiatonicChords, findCompatibleScales
};
if (typeof module !== 'undefined' && module.exports) module.exports = API;
else root.ALTITEL_THEORY = API;
})(typeof window !== 'undefined' ? window : globalThis);
