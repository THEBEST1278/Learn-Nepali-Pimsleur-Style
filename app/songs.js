// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Nepali), en (meaning), gloss: [English, Nepali] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: "aaa",
    title: "मन, मान",
    titleEn: "The a and aa chant",
    artist: "A chant · written for this app",
    source: '',
    video: '',
    about: "Nepali's short a is nearly the u of cut; aa is the open a of father. The two make different words, so chant them: a small tap for the short one, a wide open hand for aa.",
    sections: [
      { name: "Chant", lines: [
        { th: "मन, मान", en: "heart, honour", gloss: [["heart", "मन"], ["honour", "मान"]] },
        { th: "कम, काम", en: "less, work", gloss: [["less", "कम"], ["work", "काम"]] },
        { th: "दल, दाल", en: "a team, lentils", gloss: [["a team", "दल"], ["lentils", "दाल"]] },
        { th: "बस, बास", en: "a bus, a night's lodging", gloss: [["a bus", "बस"], ["lodging", "बास"]] },
      ] },
    ],
    words: [
      { id: "song-daal", en: "lentils", th: "दाल।" },
      { id: "song-kam", en: "less", th: "कम।" },
    ],
  },
  {
    id: "ghaam",
    title: "घाम पानी",
    titleEn: "Sun and rain",
    artist: "Nursery rhyme · traditional",
    source: yt("घाम पानी घाम पानी स्यालको बिहे"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "When it rains while the sun shines, Nepali children shout this one: somewhere a jackal is getting married, and look who has come.",
    sections: [
      { name: "Rhyme", lines: [
        { th: "घाम पानी, घाम पानी,", en: "Sun and rain, sun and rain,", gloss: [["Sun", "घाम"], ["rain", "पानी"]] },
        { th: "स्यालको बिहे!", en: "the jackal's wedding!", gloss: [["the jackal's", "स्यालको"], ["wedding", "बिहे"]] },
        { th: "कुकुर जन्ती,", en: "The dog is a wedding guest,", gloss: [["dog", "कुकुर"], ["wedding guest", "जन्ती"]] },
        { th: "बिरालो बाहुन!", en: "the cat is the priest!", gloss: [["cat", "बिरालो"], ["priest", "बाहुन"]] },
      ] },
    ],
    words: [
      { id: "song-jackal", en: "a jackal", th: "स्याल।" },
      { id: "song-dog", en: "a dog", th: "कुकुर।" },
      { id: "song-cat", en: "a cat", th: "बिरालो।" },
      { id: "song-wedding", en: "a wedding", th: "बिहे।" },
    ],
  },
  {
    id: "tara",
    title: "तारा बाजी लै लै",
    titleEn: "Tara baji, lai lai",
    artist: "Baby rhyme · traditional",
    source: yt("तारा बाजी लै लै मामा आए घोडा"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Said to a baby sitting on your knees, holding both hands and swinging them. The mother's brother comes on a horse, with his wife in a carried chair. The first line is only for the sound.",
    sections: [
      { name: "Rhyme", lines: [
        { th: "तारा बाजी लै लै,", en: "Tara baji, lai lai,", gloss: [["Tara", "तारा"], ["baji", "बाजी"], ["lai lai", "लै लै"]] },
        { th: "मामा आए घोडा,", en: "uncle came on a horse,", gloss: [["uncle", "मामा"], ["came", "आए"], ["a horse", "घोडा"]] },
        { th: "माइजू आइन् डोली!", en: "aunt came in a litter!", gloss: [["aunt", "माइजू"], ["came", "आइन्"], ["a litter", "डोली"]] },
      ] },
    ],
    words: [
      { id: "song-horse", en: "a horse", th: "घोडा।" },
      { id: "song-uncle-came", en: "uncle came", th: "मामा आए।" },
    ],
  },
  {
    id: "deusi",
    title: "देउसी रे",
    titleEn: "Deusi re",
    artist: "Song of Tihar · traditional",
    source: yt("देउसी रे भैलो तिहार"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "At Tihar, the feast of lights, groups of friends go from house to house at night. One calls a line, everybody answers deusi re, and the family brings out sweets, fruit and money. These are the opening calls.",
    sections: [
      { name: "Calls", lines: [
        { th: "ए, भन भन भाइ हो, देउसी रे!", en: "Hey, say it, brothers, deusi re!", gloss: [["Hey", "ए"], ["say it", "भन"], ["brothers", "भाइ"], ["deusi re", "देउसी रे"]] },
        { th: "रातो माटो, देउसी रे!", en: "Red earth, deusi re!", gloss: [["Red", "रातो"], ["earth", "माटो"], ["deusi re", "देउसी रे"]] },
        { th: "चिप्लो बाटो, देउसी रे!", en: "a slippery path, deusi re!", gloss: [["slippery", "चिप्लो"], ["path", "बाटो"], ["deusi re", "देउसी रे"]] },
        { th: "लड्दै पड्दै, देउसी रे!", en: "falling and tumbling, deusi re!", gloss: [["falling", "लड्दै"], ["tumbling", "पड्दै"], ["deusi re", "देउसी रे"]] },
        { th: "आएका हामी, देउसी रे!", en: "we have come, deusi re!", gloss: [["we", "हामी"], ["have come", "आएका"], ["deusi re", "देउसी रे"]] },
      ] },
    ],
    words: [
      { id: "song-earth", en: "earth, soil", th: "माटो।" },
      { id: "song-slippery", en: "slippery", th: "चिप्लो।" },
      { id: "song-we", en: "we", th: "हामी।" },
    ],
  },
  {
    id: "bhajan",
    title: "परमेश्वर मेरो गोठालो",
    titleEn: "Psalm 23",
    artist: "Psalm 23 · in plain Nepali, written for this course",
    source: '',
    video: '',
    about: "The Lord is my shepherd, in simple words of today. A गोठालो looks after cows, goats and sheep, and in the hills everyone knows one. Read slowly, and let each phrase rest.",
    sections: [
      { name: "Verses 1 and 2", lines: [
        { th: "परमेश्वर मेरो गोठालो हुनुहुन्छ,", en: "God is my shepherd,", gloss: [["God", "परमेश्वर"], ["is", "हुनुहुन्छ"], ["my", "मेरो"], ["shepherd", "गोठालो"]] },
        { th: "मलाई केही कमी छैन।", en: "I lack nothing.", gloss: [["I", "मलाई"], ["lack", "कमी"], ["nothing", "केही"]] },
        { th: "हरियो चौरमा आराम दिनुहुन्छ,", en: "He gives rest in a green meadow,", gloss: [["He gives", "दिनुहुन्छ"], ["rest", "आराम"], ["green", "हरियो"], ["meadow", "चौरमा"]] },
        { th: "शान्त पानीको छेउमा लैजानुहुन्छ।", en: "He leads me beside quiet water.", gloss: [["He leads", "लैजानुहुन्छ"], ["beside", "छेउमा"], ["quiet", "शान्त"], ["water", "पानीको"]] },
      ] },
    ],
    words: [
      { id: "song-shepherd", en: "a shepherd, a cowherd", th: "गोठालो।" },
      { id: "song-meadow", en: "a meadow", th: "चौर।" },
      { id: "song-quiet", en: "quiet, calm", th: "शान्त।" },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
