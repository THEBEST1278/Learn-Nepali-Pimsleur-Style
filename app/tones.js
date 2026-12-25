// a and aa, and the tricky sounds of Nepali, for the page a and aa (Letters › a and aa), Listen › a or aa, and
// Listen › Tricky sounds.
//
// Nepali has a short a (nearly the u of cut) and an open aa (the a of father), and the difference makes the
// word: मन man is the heart, मान maan honour. i and u have two letters each, but one sound. The pages here draw
// a word syllable by syllable with its aa raised; a word with exactly one aa goes into the ear drill, which
// asks where it is. (In the code, "long" means: has the open aa.)
//
//   check(word)        a word's syllables, which have aa, and where the aa is (if only one)
//   CHART              words of two and three syllables, by where their one aa is
//   CONTRASTS          pairs that differ only in a or aa, for the page and the ear drill
//   CHANGES            sounds that are not said the way a beginner would guess, with examples
//   SOUNDS, KINDS      pairs of words one sound apart, for Listen › Tricky sounds
//
// Have a native speaker check every word here (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  const LIST = ['1', '2', '3', '4'];
  const ORD = { 1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth' };
  const LABEL = { 1: 'aa 1st', 2: 'aa 2nd', 3: 'aa 3rd', 4: 'aa 4th' };
  const SHORT = { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th' };
  const TONE_NAMES = { 1: 'long-first', 2: 'long-second', 3: 'long-third', 4: 'long-fourth' };
  const TONE_HOW = { 1: 'the first syllable has the open aa', 2: 'the second syllable has the open aa', 3: 'the third syllable has the open aa', 4: 'the fourth syllable has the open aa' };
  const peak = x => `M2 13 L${x - 3} 13 L${x - 3} 3 L${x + 3} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(6), 2: peak(10), 3: peak(15), 4: peak(19) };

  // A word, syllable by syllable. Null for anything that is not one word.
  function check(word) {
    const w = String(word || '').replace(LANG.notLetters, '');
    if (!w || /[^\u0900-\u0963\u0970-\u097F\u200D]/.test(w)) return null;
    const parts = LANG.syllables(w);
    const n = parts.length;
    const longs = parts.map((s, i) => (s.long ? i : -1)).filter(i => i >= 0);
    const k = longs.length === 1 ? longs[0] : -1;
    const syls = parts.map(s => ({ ch: s.ch, text: s.text, tone: s.long ? 'hi' : 'lo', stressed: s.long, drop: false }));
    const tone = k >= 0 && n > 1 ? String(k + 1) : null;
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    a.sound = LANG.word(w);
    const list = syls.map(s => s.text).join('·');
    a.why = n < 2
      ? `One syllable, ${parts[0].long ? 'with the open aa' : 'without aa'}: said ${a.sound}.`
      : longs.length === 0
        ? `${n} syllables (${list}), none with aa: said ${a.sound}.`
        : longs.length === 1
          ? `${n} syllables (${list}): the ${ORD[k + 1]}, ${syls[k].text}, has the open aa. Said ${a.sound}.`
          : `${n} syllables (${list}): ${longs.map(i => syls[i].text).join(' and ')} have the open aa. Said ${a.sound}.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 syllables', '3 syllables'],
    cols: [
      { key: '1', label: '1st', sub: 'aa first' },
      { key: '2', label: '2nd', sub: 'aa second' },
      { key: '3', label: '3rd', sub: 'aa third' },
    ],
    rows: {
      '2 syllables': { 1: [W('चामल', null, 'raw rice'), W('पानी', null, 'water')], 2: [W('बिहान', null, 'morning'), W('किताब', null, 'a book')], 3: [] },
      '3 syllables': { 1: [W('माथिल्लो', null, 'upper')], 2: [W('बिहानै', null, 'early in the morning'), W('विचारले', null, 'by an idea')], 3: [W('शनिबार', null, 'Saturday'), W('परिवार', null, 'a family')] },
    },
  };

  // Words that differ only in the length of one vowel. The ear drill plays one and asks which.
  const CONTRASTS = [
    { key: 'man', title: 'मन, मान', note: 'man, with the u of cut: the heart. maan, with the a of father: honour.', words: [W('मन', null, 'the heart, the mind'), W('मान', null, 'honour, respect')] },
    { key: 'kam', title: 'कम, काम', note: 'kam, less; kaam, work.', words: [W('कम', null, 'less, few'), W('काम', null, 'work')] },
    { key: 'dal', title: 'दल, दाल', note: 'dal, a team; daal, lentils, the word on every menu.', words: [W('दल', null, 'a team, a party'), W('दाल', null, 'lentils')] },
    { key: 'bas', title: 'बस, बास', note: 'bas, a bus; baas, a place to sleep on the way.', words: [W('बस', null, 'a bus'), W('बास', null, 'a lodging for the night')] },
    { key: 'kal', title: 'कल, काल', note: 'kal, a tap; kaal, time.', words: [W('कल', null, 'a tap, a machine'), W('काल', null, 'time, an age; death')] },
  ];

  // Sounds a beginner would guess wrong. Shown on the a and aa page, one card each.
  const CHANGES = [
    { key: 'end-a', title: 'The a at the end: said, or not', note: 'Every consonant letter carries a short a. At the end of a thing it is not said: घर is ghar, भात bhaat. At the end of a verb it is: छ is chha, there is; हुन्छ hunchha, OK; छैन chhaina, there isn’t. Little words keep it too: र ra, and; तर tara, but; अब aba, now.',
      words: [W('घर', null, 'a house'), W('भात', null, 'cooked rice'), W('छ', null, 'there is'), W('हुन्छ', null, 'OK'), W('छैन', null, 'there isn’t'), W('तर', null, 'but')] },
    { key: 'mid-a', title: 'No a in the middle', note: 'In the middle of a word the short a often drops: सरकार is sarkaar, रातको raatko.',
      words: [W('तरकारी', null, 'vegetables, a curry'), W('रातको', null, 'of the night'), W('सगरमाथा', null, 'Everest'), W('मतलब', null, 'meaning')] },
    { key: 'ii', title: 'One i, one u', note: 'Nepali writes two i’s, इ and ई, and two u’s, उ and ऊ, but says them the same. You only need to know which one when you write.',
      words: [W('दिन', null, 'a day'), W('तीन', null, 'three'), W('दुई', null, 'two'), W('दूध', null, 'milk')] },
    { key: 'nose', title: 'Through the nose', note: 'The moon-dot ँ sends the vowel through the nose. Hold your nose while you say it: if the sound changes, you have it.',
      words: [W('पाँच', null, 'five'), W('यहाँ', null, 'here'), W('गाउँ', null, 'a village'), W('म गएँ', null, 'I went')] },
    { key: 'puff', title: 'h after a letter is a puff of air', note: 'kh, gh, chh, jh, th, dh, ph and bh are single sounds with a puff of breath: hold your hand in front of your mouth and feel it. th is never the th of think, and ph is a p with a puff.',
      words: [W('खाना', null, 'food'), W('घर', null, 'a house'), W('छाता', null, 'an umbrella'), W('भाइ', null, 'a younger brother'), W('फूल', null, 'a flower')] },
    { key: 'curl', title: 'Two kinds of t and d', note: 'त and द (t, d) touch the back of the top teeth. ट and ड (T, D) are further back, close to the English ones: the guide writes them as capitals.',
      words: [W('तातो', null, 'hot'), W('टाढा', null, 'far'), W('दस', null, 'ten'), W('डर', null, 'fear')] },
    { key: 'v', title: 'व is w, and often b', note: 'In everyday words व is w: हावा haawaa, wind. In words from Sanskrit it is mostly said b, whatever the spelling: विचार bichaar, an idea; वर्ष barsha, a year; विद्यार्थी bidyaarthi, a student.',
      words: [W('हावा', null, 'wind'), W('विचार', null, 'an idea'), W('वर्ष', null, 'a year'), W('विश्वास', null, 'faith, trust')] },
    { key: 'sh', title: 'Three letters, one s', note: 'श, ष and स are written for sh, sh and s, but most people say s for all of them. The guide writes sh where the spelling does; both are understood.',
      words: [W('शनिबार', null, 'Saturday'), W('औषधि', null, 'medicine'), W('साथी', null, 'a friend')] },
    { key: 'h', title: 'The soft h', note: 'Between vowels ह is hardly heard in quick talk: महिना, a month, is nearly maina, and पहिले, before, nearly paila.',
      words: [W('महिना', null, 'a month'), W('पहिले', null, 'before'), W('बिहान', null, 'morning')] },
    { key: 'spoken', title: 'Spoken quickly', note: 'The polite ending -नुहुन्छ is long on paper and short in the mouth: जानुहुन्छ is nearly jaanunchha. Say it all at first; it will get shorter by itself.',
      words: [W('जानुहुन्छ', null, 'you go (politely)'), W('खानुहुन्छ', null, 'you eat (politely)'), W('गर्नुहोस्', null, 'please do')] },
    { key: 'na', title: 'Little words at the end', note: 'Nepali puts feeling into tiny words at the end: न makes a request friendly, नि says of course, है asks for a yes, र shows surprise.',
      words: [W('दिनुहोस् न', null, 'please give'), W('हुन्छ नि', null, 'of course'), W('पक्का है', null, 'promise?'), W('हो र', null, 'is that so?')] },
  ];

  // Pairs one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'kaam', kind: 'breath', title: 'काम or खाम', words: [W('काम', null, 'work'), W('खाम', null, 'an envelope')] },
    { key: 'kana', kind: 'breath', title: 'काना or खाना', words: [W('काना', null, 'blind in one eye'), W('खाना', null, 'food')] },
    { key: 'taal', kind: 'breath', title: 'ताल or थाल', words: [W('ताल', null, 'a lake'), W('थाल', null, 'a big plate')] },
    { key: 'daan', kind: 'breath', title: 'दान or धान', words: [W('दान', null, 'a gift, alms'), W('धान', null, 'rice in the field')] },
    { key: 'paal', kind: 'breath', title: 'पल or फल', words: [W('पल', null, 'a moment'), W('फल', null, 'a fruit')] },
    { key: 'baat', kind: 'breath', title: 'बात or भात', words: [W('बात', null, 'a talk'), W('भात', null, 'cooked rice')] },
    { key: 'chaal', kind: 'breath', title: 'चाल or छाल', words: [W('चाल', null, 'a movement'), W('छाल', null, 'a wave; bark')] },
    { key: 'taar', kind: 'curl', title: 'ताल or टाल', words: [W('ताल', null, 'a lake'), W('टाल', null, 'a stack; put it off')] },
    { key: 'daal', kind: 'curl', title: 'दाल or डाल', words: [W('दाल', null, 'lentils'), W('डाल', null, 'a branch')] },
    { key: 'saat', kind: 'curl', title: 'सात or साट', words: [W('सात', null, 'seven'), W('साट', null, 'swap!')] },
    { key: 'baas', kind: 'nose', title: 'बास or बाँस', words: [W('बास', null, 'a lodging'), W('बाँस', null, 'bamboo')] },
    { key: 'ak', kind: 'aa', title: 'मन or मान', words: [W('मन', null, 'the heart'), W('मान', null, 'honour')] },
    { key: 'ak2', kind: 'aa', title: 'कम or काम', words: [W('कम', null, 'less'), W('काम', null, 'work')] },
    { key: 'ak3', kind: 'aa', title: 'दल or दाल', words: [W('दल', null, 'a team'), W('दाल', null, 'lentils')] },
  ];
  const KINDS = { breath: 'puff or no puff', curl: 't d or T D', nose: 'nose or not', aa: 'a or aa' };

  // A word with no single aa: what to call it instead of a pattern.
  const tagFor = a => {
    const longs = a.syls.filter(x => x.stressed).length;
    if (a.syls.length < 2) return longs ? 'aa' : 'no aa';
    return longs ? `${longs} aa` : 'no aa';
  };
  const api = { tagFor, check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
