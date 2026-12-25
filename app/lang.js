// The language this app teaches. Everything the engine (app.js) needs to know about Nepali is here.
//
// The pronunciation guide is made here from the Devanagari, so there is nothing to keep in step by hand:
//   a is short, nearly the u of cut; aa is open, as in father; i, u, e and o have one length each;
//   h after a consonant is a puff of air: kh, gh, chh, th, dh, ph, bh (th is never the th of think);
//   a capital is said with the tongue further back: T, Th, D, Dh; ⁿ is a vowel said through the nose.
// The short a that every consonant carries is not said at the end of a thing (घर ghar), but it is at the end of
// a verb and of little words (छ chha, छैन chhaina, तर tara): the rule KEEP and the list KEPT. It often drops in
// the middle of a word too (तरकारी tarkaari). व is w, but b in many words from Sanskrit: those are in SAID.
(function () {
  const VIRAMA = '\u094D', NUKTA = '\u093C', ANUSVARA = '\u0902', CANDRA = '\u0901', VISARGA = '\u0903';
  // Consonants: the guide, and whether it is a labial (an anusvara before it is m).
  const CONS = {
    'क': 'k', 'ख': 'kh', 'ग': 'g', 'घ': 'gh', 'ङ': 'n',
    'च': 'ch', 'छ': 'chh', 'ज': 'j', 'झ': 'jh', 'ञ': 'n',
    'ट': 'T', 'ठ': 'Th', 'ड': 'D', 'ढ': 'Dh', 'ण': 'n',
    'त': 't', 'थ': 'th', 'द': 'd', 'ध': 'dh', 'न': 'n',
    'प': 'p', 'फ': 'ph', 'ब': 'b', 'भ': 'bh', 'म': 'm',
    'य': 'y', 'र': 'r', 'ल': 'l', 'व': 'w', 'श': 'sh', 'ष': 'sh', 'स': 's', 'ह': 'h',
  };
  // With a nukta (the dot below): sounds from Persian, Arabic and English, and the flapped ड़ ढ़.
  const NUKTA_CONS = { 'क': 'q', 'ख': 'kh', 'ग': 'gh', 'ज': 'z', 'फ': 'ph', 'ड': 'R', 'ढ': 'Rh', 'य': 'y' };
  const LABIAL = new Set(['प', 'फ', 'ब', 'भ', 'म']);
  // Vowels: the letter on its own, and the mark (matra) it is after a consonant.
  const VOWEL = { 'अ': 'a', 'आ': 'aa', 'इ': 'i', 'ई': 'i', 'उ': 'u', 'ऊ': 'u', 'ऋ': 'ri', 'ए': 'e', 'ऐ': 'ai', 'ओ': 'o', 'औ': 'au', 'ऑ': 'aw', 'ऍ': 'æ', 'ॲ': 'æ' };
  const MATRA = { 'ा': 'aa', 'ि': 'i', 'ी': 'i', 'ु': 'u', 'ू': 'u', 'ृ': 'ri', 'े': 'e', 'ै': 'ai', 'ो': 'o', 'ौ': 'au', 'ॉ': 'aw', 'ॅ': 'æ' };
  const LONG = new Set(['aa']);   // the open aa: what the page a and aa and its drill are about
  // Words not said the way the rule says, written as said (key: the word; value: the guide).
  const SAID = {
    'एटीएम': 'e-Ti-em', 'नगर': 'nagara', 'समस्या': 'samasyaa', 'तैपनि': 'taipani', 'सुतिरहेको': 'sutiraheko', 'सुतिरहेका': 'sutirahekaa',
    'पर्खिरहेको': 'parkhiraheko', 'विश्वास': 'biswaas', 'वर्ष': 'barsha', 'वर्षको': 'barshako', 'वर्षायाम': 'barshaayaam',
    'विद्यार्थी': 'bidyaarthi', 'विद्यालय': 'bidyaalaya', 'विदेशमा': 'bideshmaa', 'विदेश': 'bidesh', 'विचार': 'bichaar', 'विचारले': 'bichaarle', 'व्यस्त': 'byasta',
    'वाचा': 'baachaa', 'वाद': 'baad', 'विद्या': 'bidyaa', 'वर्षा': 'barshaa', 'बैंक': 'baink', 'माइजू': 'maaiju', 'आवर': 'aawar', 'पावर': 'paawar',
    'संसार': 'samsaar', 'महत्त्वपूर्ण': 'mahatwapurna', 'दुःख': 'dukkha', 'हुस्सु': 'hussu', 'तपाईंको': 'tapaaiⁿko', 'होल्ड': 'hold', 'एम्बुलेन्स': 'embulens',
    'डलर': 'Dalar', 'मिनेटमा': 'mineTmaa', 'मिनेट': 'mineT', 'पासपोर्ट': 'paasporT', 'एयरपोर्ट': 'eyarporT', 'कार्ड': 'kaarD', 'चर्च': 'charch',
    'आशिष': 'aashish', 'पुस्तकालय': 'pustakaalaya', 'आलय': 'aalaya', 'समय': 'samaya', 'अन्त्य': 'antya', 'परिवारलाई': 'pariwaarlaai', 'जुजु': 'juju',
    'पोखरा': 'pokharaa', 'पोखराको': 'pokharaako', 'पोखरामा': 'pokharaamaa', 'पोखरी': 'pokhari', 'पासवर्ड': 'paaswarD', 'नेटवर्क': 'neTwark', 'पर्स': 'pars', 'फिल्म': 'philm', 'ख्रीष्ट': 'khrishT', 'आमेन': 'aamen',
    'हजुरआमा': 'hajur-aamaa', 'दिदीबहिनी': 'didibahini', 'कसरी': 'kasari', 'प्रहरी': 'prahari', 'बच्चाहरू': 'bachchaaharu', 'त्यसपछि': 'tyaspachhi', 'दिनपछि': 'dinpachhi',
    'परमेश्वर': 'parameshwar', 'शुभकामना': 'shubhakaamanaa', 'कामना': 'kaamanaa', 'योजना': 'yojanaa', 'औषधि': 'aushadhi', 'शौचालय': 'shauchaalaya', 'श्रीमती': 'shrimati', 'पुस्तकघर': 'pustakghar', 'भोक': 'bhok', 'धन्य': 'dhanya', 'क्रिसमसको': 'krismasko', 'दसैँको': 'dasaiⁿko', 'शिक्षक': 'shikshak', 'स्वरमा': 'swarmaa', 'अनिल': 'anil',
    'रमेश': 'ramesh', 'मङ्गलबार': 'mangalbaar', 'मङ्गल': 'mangal', 'झोलुङ्गे': 'jholunge', 'चितवन': 'chitwan', 'चितवनमा': 'chitwanmaa', 'सबैभन्दा': 'sabaibhandaa', 'कम्प्युटर': 'kampyuTar',
  };
  // The short a at the end is said in verbs: छैन chhaina, होइन hoina, भएन bhaena, चाहिँदैन chaahiⁿdaina, आउँछ aauⁿchha…
  const KEEP = /(ै|इ|ए|े|सकि|पुगे|गर्दि)न$|छ$/;
  // …and in these little words and commands.
  const KEPT = new Set(['म', 'र', 'न', 'ल', 'छ', 'अब', 'तर', 'किन', 'त', 'पर', 'जब', 'यस', 'गर', 'भन', 'आज', 'उठ', 'सय', 'अझ', 'शुभ', 'जय', 'जान', 'खान', 'गाउन', 'पकाउन', 'आउन']);
  const NFD = s => s.normalize('NFD');
  const isCons = c => c in CONS;

  // A word as a list of sounds: consonants and vowels, each with the Devanagari it comes from.
  //   { t: 'C', r: 'k', src } · { t: 'V', r: 'a', inherent, nasal, src }
  function segments(w) {
    const out = [], ch = [...NFD(w).replace(/\u200D/g, '')];
    for (let i = 0; i < ch.length; i++) {
      const c = ch[i];
      if (isCons(c)) {
        let r = CONS[c], src = c;
        if (ch[i + 1] === NUKTA) { r = NUKTA_CONS[c] || r; src += NUKTA; i++; }
        out.push({ t: 'C', r, src, base: c });
        const n = ch[i + 1];
        if (n === VIRAMA) { out[out.length - 1].src += VIRAMA; i++; }
        else if (n in MATRA) { out.push({ t: 'V', r: MATRA[n], src: n }); i++; }
        else out.push({ t: 'V', r: 'a', inherent: true, src: '' });
      } else if (c in VOWEL) out.push({ t: 'V', r: VOWEL[c], src: c, initial: true });
      else if (c === ANUSVARA || c === CANDRA) {
        const v = [...out].reverse().find(s => s.t === 'V');
        if (v) { v.nasal = c; v.src += c; }
      } else if (c === VISARGA) out.push({ t: 'C', r: 'h', src: c });
      else if (c === '-') out.push({ t: '-', r: '-', src: '-' });
    }
    // An anusvara before a consonant is that consonant's n (or m before p, b, m); elsewhere the vowel is nasal.
    out.forEach((s, i) => {
      if (s.t !== 'V' || !s.nasal) return;
      const next = out[i + 1], solid = next && next.t === 'C';
      s.ncons = s.nasal === ANUSVARA && solid && !s.src.startsWith('ई');   // (तपाईंलाई: only through the nose)
      s.r2 = s.r + (s.ncons ? (LABIAL.has(next.base) ? 'm' : 'n') : 'ⁿ');
    });
    // The silent a. At the end of a word of two vowels or more (kept after two consonants: हुन्छ hunchha,
    // मात्र maatra; and in verbs and little words, KEEP and KEPT), then from the right, wherever it stands
    // between a vowel and a consonant on one side and a consonant and a vowel on the other.
    out.forEach((s, i) => { if (s.base === 'ङ' && !/^[kg]/.test(out[i + 1]?.r || '')) s.r = 'ng'; });   // रङ rang, but अङ्ग anga
    const V = out.filter(s => s.t === 'V');
    const last = out[out.length - 1];
    if (last && last.inherent && !last.nasal && V.length > 1) {
      const c1 = out[out.length - 2], c0 = out[out.length - 3];
      const cluster = c0 && c0.t === 'C' && c1 && c1.t === 'C';
      if (!cluster && !KEEP.test(NFD(w)) && !KEPT.has(NFD(w))) last.gone = true;
    }
    const live = s => s && s.t === 'V' && !s.gone;
    for (let i = out.length - 2; i >= 2; i--) {
      const s = out[i];
      if (!s.inherent || s.gone || s.nasal) continue;
      const j = i + 2;
      if (out[i - 1].t === 'C' && live(out[i - 2]) && !out[i - 2].ncons && out[i + 1]?.t === 'C' && out[i + 1].r !== 'y' && live(out[j])) s.gone = true;   // (not before y: भयो bhayo)
    }
    return out;
  }
  const said = s => (s.t === 'V' ? (s.gone ? '' : s.r2 || s.r) : s.r);

  // One word in the guide's letters.
  function word(w) {
    const key = NFD(w);
    if (SAID[key] != null) return SAID[key];
    // each part of a joined word on its own: कौन-सा kaun-saa
    if (key.includes('-')) return key.split('-').map(p => (p ? word(p) : '')).join('-');
    const seg = segments(key);
    let out = '';
    seg.forEach((s, i) => {
      let r = said(s);
      // two vowels side by side are said one after the other: छोराआमा chhoraa-aamaa
      if (s.t === 'V' && s.initial && i > 0 && !/^[iueo]/.test(r)) r = '-' + r;
      out += r;
    });
    return out;
  }

  // Syllables of a word as said: [{ ch, text, long }] (ch in Devanagari, text in the guide).
  function syllables(w) {
    const seg = segments(w).filter(s => s.t !== '-');
    const sounds = seg.filter(s => s.t === 'C' || !s.gone);
    const vi = sounds.map((s, i) => (s.t === 'V' ? i : -1)).filter(i => i >= 0);
    if (!vi.length) return [{ ch: w, text: word(w), long: false }];
    const groups = vi.map(() => []);
    // consonants between two vowels: one goes to the next syllable, the rest close the one before
    let k = 0;
    sounds.forEach((s, i) => {
      if (s.t === 'V') { groups[k].push(s); k++; return; }
      const nextV = vi.find(v => v > i);
      if (nextV == null) { groups[groups.length - 1].push(s); return; }
      const prevV = [...vi].reverse().find(v => v < i);
      if (prevV == null) { groups[k].push(s); return; }
      const run = nextV - prevV - 1, pos = i - prevV; // 1-based place in the run of consonants
      if (pos === run) groups[k].push(s); else groups[k - 1].push(s);
    });
    // The Devanagari of each syllable: each sound's own letters; the gone a's have none.
    const srcOf = new Map();
    seg.forEach(s => srcOf.set(s, s.src));
    return groups.map(g => {
      const v = g.find(s => s.t === 'V');
      return { ch: g.map(s => srcOf.get(s)).join(''), text: g.map(said).join(''), long: !!v && (LONG.has(v.r) || !!v.nasal && LONG.has(v.r)) };
    });
  }

  const LETTER = '\u0900-\u0963\u0970-\u097F\u200D';   // (200D: the joiner in पर्‍यो)
  const WORD = new RegExp(`[${LETTER}]+(?:-[${LETTER}]+)*`, 'g');

  const api = {
    code: 'ne',
    bcp47: 'ne-NP',
    name: 'Nepali',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Sagar and Hemkala, until native
    // recordings replace them).
    speakers: { male: 'Ramesh', female: 'Sita' },
    testPhrase: 'नमस्ते! तपाईंलाई कस्तो छ?',
    // Anything that is not part of a word: Devanagari letters and marks are, and a hyphen inside a word.
    notLetters: new RegExp(`[^${LETTER}-]`, 'g'),
    wordRe: new RegExp(`[${LETTER}]`),
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Speech recognition: compare without the dot below, the moon-dot, punctuation or spaces.
    speechNorm: s => NFD(s).replace(/\u093C/g, '').replace(/\u0901/g, '\u0902').replace(/[\s.,!?…'"“”:;()—–।-]/g, ''),
    syncUrl: 'https://learn-nepali-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` are the letter of the card `it` (one true / false per
    // character). A card's th lists its forms, separated by spaces (आ ा: the letter and its vowel mark).
    part(it, text) {
      const t = [...NFD(text)], marks = new Array(t.length).fill(false);
      const forms = (it.marks || NFD(it.th).replace(/\u25CC/g, '').split(/\s+/)).filter(Boolean).map(f => [...NFD(f)]);
      for (const f of forms) for (let i = 0; i + f.length <= t.length; i++) {
        if (f.every((c, j) => t[i + j] === c)) {
          // a consonant card does not light a consonant with a dot below (ज is not ज़), nor the dot alone
          if (f.length === 1 && isCons(f[0]) && t[i + 1] === NUKTA) continue;
          for (let j = 0; j < f.length; j++) marks[i + j] = true;
        }
      }
      return marks;
    },

    // The Letters tab: Devanagari.
    letters: {
      tab: 'Letters',
      kinds: { vowel: 'vowel', matra: 'vowel sign', cons: 'letter', breath: 'letter', curl: 'letter', dot: 'letter', join: 'letter group', mark: 'sign' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which ${k} makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} letters and signs, a few new ones each round`,
      spoken: false,
      today: 'Five minutes on the Devanagari letters.',
    },

    // The pronunciation guide: one unit per word.
    romanize(text) {
      return NFD(text).replace(WORD, word).replace(/।/g, '.').replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself (Devanagari has no capitals).
    wordKey(text, from, to) {
      return NFD(text.slice(from, to)).replace(api.notLetters, '').replace(/^-+|-+$/g, '');
    },
    syllables,
    word,
    segments,

    // In Nepali people call each other by family names, which change with who is spoken to: {>दाइ|दिदी}, older
    // brother (to a man) or older sister (to a woman). The speaker's own words change only for the name.
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
