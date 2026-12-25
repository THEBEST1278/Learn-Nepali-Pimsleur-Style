// Devanagari, the script of Nepali (देवनागरी), for the Letters tab. It is written left to right, hanging from a
// line along the top. Each consonant letter carries a short a (क is ka); any other vowel after a consonant is a
// sign around it: का kaa, कि ki, के ke, कु ku. A vowel at the start of a word or syllable has its own letter
// (आ, इ, ए…).
//
// Each item is one letter, or one vowel with its letter and its sign.
//   th      – the letter (and its sign), shown big on screen; its forms are separated by a space
//   name    – what the Nepali voice says for it
//   rom     – the name in the guide's letters (from app/lang.js)
//   kind    – 'vowel', 'cons', 'breath', 'curl', 'dot', 'join' or 'mark'
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – a word with it {th, en}
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th.split(' ')[0], th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: "vowels1", title: "Letters 1 · a, aa, i, u",
        items: [
          S("vowel", "अ", "अ", "a", "अ is a short a, nearly the u of cut. Every consonant letter already carries it, so after a consonant it has no sign", ex("अब", "now, from now on")),
          S("vowel", "आ ा", "आ", "aa", "आ is an open aa, as in father. After a consonant it is the sign ा, a standing line: का kaa", ex("आमा", "mum")),
          S("vowel", "इ ि", "इ", "i", "इ is i, as in ink. Its sign ि is written before the consonant but said after it: कि ki", ex("दिन", "a day")),
          S("vowel", "ई ी", "ई", "i", "ई is the same i. It is called the long i, but in Nepali it is said just like इ; only the spelling is different. Its sign ी comes after the consonant", ex("पानी", "water, rain")),
          S("vowel", "उ ु", "उ", "u", "उ is u, as in put. Its sign ु hangs below: कु ku", ex("दुई", "two")),
          S("vowel", "ऊ ू", "ऊ", "u", "ऊ is the same u, called the long one. Its sign ू hangs below, open the other way", ex("दूध", "milk")),
        ],
      },
      {
        key: "vowels2", title: "Letters 2 · e, ai, o, au and the nose",
        items: [
          S("vowel", "ए े", "ए", "e", "ए is e, as in bed, a little longer. Its sign े sits on top: के ke", ex("एक", "one")),
          S("vowel", "ऐ ै", "ऐ", "ai", "ऐ is ai: a and i said together quickly. Its sign ै has two strokes on top: कै kai", ex("पैसा", "money")),
          S("vowel", "ओ ो", "ओ", "o", "ओ is o, as in go without the glide to w. Its sign ो is the aa line with a stroke on top: को ko", ex("ढोका", "a door")),
          S("vowel", "औ ौ", "औ", "au", "औ is au: a and u said together quickly. Its sign ौ is the aa line with two strokes: कौ kau", ex("औषधि", "medicine")),
          S("mark", "ँ", "चन्द्रबिन्दु", "ⁿ", "The moon with a dot, ँ, sends the vowel through the nose: पाँच paaⁿch, five. The guide writes a small ⁿ; don't say an n", ex("गाउँ", "a village")),
          S("mark", "ं", "शिरबिन्दु", "ng", "The dot alone, ं, is a nasal before another letter, often ng. In तपाईं, the polite you, it is only a vowel through the nose", ex("संसार", "the world")),
          S("vowel", "ऋ ृ", "ऋ", "ri", "ऋ is said ri. It is found in words from Sanskrit: कृपा kripaa, grace", ex("कृपा", "grace, mercy")),
        ],
      },
      {
        key: "cons1", title: "Letters 3 · First consonants",
        items: [
          S("cons", "क", "क", "k", "क is k, without the puff of air English puts after it. On its own it is ka", ex("काम", "work")),
          S("cons", "ग", "ग", "g", "ग is g, as in go", ex("गीत", "a song")),
          S("cons", "त", "त", "t", "त is t with the tongue against the back of the top teeth, softer than English t", ex("तीन", "three")),
          S("cons", "द", "द", "d", "द is d with the tongue against the back of the top teeth", ex("दस", "ten")),
          S("cons", "न", "न", "n", "न is n", ex("नाम", "a name")),
          S("cons", "म", "म", "m", "म is m. On its own, म ma is a word: I", ex("मासु", "meat")),
          S("cons", "प", "प", "p", "प is p, without a puff of air", ex("पसल", "a shop")),
          S("cons", "ब", "ब", "b", "ब is b. Don't mix it up with व, which has no line through it", ex("बाटो", "a road, a path")),
        ],
      },
      {
        key: "cons2", title: "Letters 4 · More consonants",
        items: [
          S("cons", "च", "च", "ch", "च is ch, said with the tongue at the teeth, so it is close to ts", ex("चिया", "tea")),
          S("cons", "ज", "ज", "j", "ज is j, said with the tongue at the teeth, so it is close to dz", ex("जाडो", "cold weather")),
          S("cons", "य", "य", "y", "य is y, as in yes", ex("यहाँ", "here")),
          S("cons", "र", "र", "r", "र is r, a quick tap of the tongue tip, as in Spanish pero. On its own, र ra is a word: and", ex("रातो", "red")),
          S("cons", "ल", "ल", "l", "ल is l, with the tongue tip forward, as in leaf. On its own, ल la says: right, OK", ex("लामो", "long")),
          S("cons", "व", "व", "w", "व is w. In many words from Sanskrit it is said b: वर्ष barsha, a year; विचार bichaar, an idea", ex("हावा", "wind, air")),
          S("cons", "स", "स", "s", "स is s", ex("साथी", "a friend")),
          S("cons", "श ष", "श", "sh", "श and ष are written for sh, but most people simply say s for all three", ex("शनिबार", "Saturday")),
          S("cons", "ह", "ह", "h", "ह is h, said softly. Between two vowels it nearly disappears", ex("हिमाल", "a snow mountain")),
        ],
      },
      {
        key: "breath", title: "Letters 5 · With a puff of air",
        items: [
          S("breath", "ख", "ख", "kh", "ख is k with a puff of air: kh. Not the ch of loch", ex("खाना", "food, a meal")),
          S("breath", "घ", "घ", "gh", "घ is g with a breathy puff: gh", ex("घर", "a house, home")),
          S("breath", "छ", "छ", "chh", "छ is ch with a puff of air. On its own it is two words: छ, there is, and छ, six", ex("छाता", "an umbrella")),
          S("breath", "झ", "झ", "jh", "झ is j with a breathy puff: jh", ex("झ्याल", "a window")),
          S("breath", "थ", "थ", "th", "थ is the soft t with a puff of air: th. Never the th of think", ex("थकाइ", "tiredness")),
          S("breath", "ध", "ध", "dh", "ध is the soft d with a breathy puff: dh. Never the th of this", ex("धेरै", "many, very")),
          S("breath", "फ", "फ", "ph", "फ is p with a puff of air. In quick talk it comes close to f", ex("फूल", "a flower")),
          S("breath", "भ", "भ", "bh", "भ is b with a breathy puff: bh", ex("भात", "cooked rice")),
        ],
      },
      {
        key: "curl", title: "Letters 6 · Tongue curled back",
        items: [
          S("curl", "ट", "ट", "T", "ट is t with the tongue tip a little further back, on the ridge behind the teeth: close to an English t. The guide writes it T", ex("टाढा", "far")),
          S("curl", "ठ", "ठ", "Th", "ठ is that T with a puff of air: Th", ex("ठूलो", "big")),
          S("curl", "ड", "ड", "D", "ड is d further back: D. Between vowels it is a quick flap, like the tt of American butter", ex("डर", "fear")),
          S("curl", "ढ", "ढ", "Dh", "ढ is that D with a breathy puff: Dh", ex("ढिलो", "late, slow")),
          S("curl", "ण", "ण", "n", "ण has a curl in the books, but in Nepali it is simply n", ex("अण्डा", "an egg")),
        ],
      },
      {
        key: "join", title: "Letters 7 · Letters that join",
        items: [
          S("mark", "्", "हलन्त", "no a", "The sign ् under a letter takes its a away, so it joins the next letter. Most often a letter simply loses its upright stroke and leans on the next: स्त st, न्य ny", ex("नमस्ते", "hello")),
          S("join", "क्ष", "क्ष", "ksh", "क्ष is k and sh joined. Many people say chhya", ex("शिक्षक", "a teacher")),
          S("join", "त्र", "त्र", "tr", "त्र is t and r joined: tr. An r after a letter is a small slanting stroke at its foot", ex("मात्र", "only")),
          S("join", "ज्ञ", "ज्ञ", "gy", "ज्ञ is said gy: ज्ञान gyaan, knowledge", ex("ज्ञान", "knowledge")),
          S("join", "श्र", "श्र", "shr", "श्र is sh and r joined: shr", ex("श्रीमती", "a wife; Mrs")),
          S("join", "द्य", "द्य", "dy", "द्य is d and y joined: dy", ex("विद्यार्थी", "a student")),
          S("join", "र्", "र्", "r", "An r before another letter is a little hook on top of that letter: गर्छु garchhu, I do", ex("पर्छ", "falls; must")),
          S("join", "र्‍य", "र्‍य", "ry", "Before y, that r can also be a small sickle on the left, as in पर्‍यो paryo, fell", ex("पर्‍यो", "fell; it rained")),
        ],
      },
    ],
  };

  // The names and the examples in the guide's letters come from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
