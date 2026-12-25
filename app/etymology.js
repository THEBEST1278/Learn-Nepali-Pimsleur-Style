// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// Nepali builds words from pieces, many of them from Sanskrit, and borrows freely from Persian, Arabic,
// Portuguese and English: धन्य, blessed, and वाद, saying, give धन्यवाद, thank you; डाक, the post, and घर,
// a house, give डाकघर, a post office. Once you know the pieces, many long words come apart.
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Nepali or source word, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course.
// The stories are the ones Nepali teachers tell; for some, scholars know an older, more complicated
// history. Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "नमस्ते": { en: "hello", parts: [["नमः", null, "a bow (Sanskrit)"], ["ते", null, "to you"]], note: "I bow to you. The hands say the same as the word." },
  "नमस्कार": { en: "hello, with respect", parts: [["नमः", null, "a bow (Sanskrit)"], ["कार", null, "a doing"]], note: "The making of a bow." },
  "धन्यवाद": { en: "thank you", parts: [["धन्य", null, "blessed, fortunate"], ["वाद", null, "a saying"]], note: "A saying of blessing." },
  "शुभकामना": { en: "good wishes", parts: [["शुभ", null, "good, blessed"], ["कामना", null, "a wish"]] },
  "हिमाल": { en: "a snow mountain", parts: [["हिम", null, "snow"], ["आलय", null, "a home (Sanskrit)"]], note: "The home of snow: English borrowed the same word for the Himalaya." },
  "सगरमाथा": { en: "Everest", parts: [["सगर", null, "the sky"], ["माथा", null, "a forehead, a head"]], note: "The forehead in the sky. The name was made in the 1960s; the Sherpas call the mountain Chomolungma." },
  "वर्षायाम": { en: "the rainy season", parts: [["वर्षा", null, "rain"], ["याम", null, "a season"]] },
  "हजुरबुबा": { en: "grandpa", parts: [["हजुर", null, "sir, an honoured person"], ["बुबा", null, "dad"]] },
  "हजुरआमा": { en: "grandma", parts: [["हजुर", null, "an honoured person"], ["आमा", null, "mum"]] },
  "मामाघर": { en: "a mother's brother's house", parts: [["मामा", null, "a mother's brother"], ["घर", null, "a house"]] },
  "दाजुभाइ": { en: "brothers", parts: [["दाजु", null, "an older brother"], ["भाइ", null, "a younger brother"]] },
  "दिदीबहिनी": { en: "sisters", parts: [["दिदी", null, "an older sister"], ["बहिनी", null, "a younger sister"]] },
  "छोराछोरी": { en: "children", parts: [["छोरा", null, "a son"], ["छोरी", null, "a daughter"]] },
  "परिवार": { en: "a family", parts: [["परि", null, "around"], ["वार", null, "a covering (Sanskrit)"]], note: "The people around you." },
  "विद्यार्थी": { en: "a student", parts: [["विद्या", null, "knowledge"], ["अर्थी", null, "one who seeks"]], note: "One who seeks knowledge." },
  "शाकाहारी": { en: "a vegetarian", parts: [["शाक", null, "vegetables, greens"], ["आहारी", null, "an eater"]] },
  "तरकारी": { en: "vegetables, a curry", parts: [["तर", null, "fresh, moist (Persian)"]], note: "From Persian, with many words of the kitchen." },
  "आइतबार": { en: "Sunday", parts: [["आइत", null, "the sun (Sanskrit aditya)"], ["बार", null, "a day of the week"]], note: "The sun's day." },
  "सोमबार": { en: "Monday", parts: [["सोम", null, "the moon"], ["बार", null, "a day of the week"]], note: "The moon's day." },
  "मङ्गलबार": { en: "Tuesday", parts: [["मङ्गल", null, "Mars"], ["बार", null, "a day of the week"]] },
  "बुधबार": { en: "Wednesday", parts: [["बुध", null, "Mercury"], ["बार", null, "a day of the week"]] },
  "बिहीबार": { en: "Thursday", parts: [["बिही", null, "Jupiter (from Sanskrit brihaspati)"], ["बार", null, "a day of the week"]] },
  "शुक्रबार": { en: "Friday", parts: [["शुक्र", null, "Venus"], ["बार", null, "a day of the week"]] },
  "शनिबार": { en: "Saturday", parts: [["शनि", null, "Saturn"], ["बार", null, "a day of the week"]] },
  "साढे": { en: "and a half", parts: [["स", null, "with"], ["आढे", null, "a half (Sanskrit ardha)"]], note: "With a half." },
  "अस्पताल": { en: "a hospital", parts: [["hospital", null, "(English, from Portuguese)"]] },
  "शौचालय": { en: "a toilet", parts: [["शौच", null, "being clean"], ["आलय", null, "a home, a place"]], note: "A place for being clean." },
  "पासपोर्ट": { en: "a passport", parts: [["passport", null, "(English)"]] },
  "झोलुङ्गे": { en: "swinging, of a bridge", parts: [["झुल्नु", null, "to swing"]] },
  "फलफूल": { en: "fruit", parts: [["फल", null, "a fruit"], ["फूल", null, "a flower"]], note: "Fruit and flower together: Nepali loves such pairs." },
  "सागसब्जी": { en: "vegetables", parts: [["साग", null, "greens"], ["सब्जी", null, "vegetables"]] },
  "दरबार": { en: "a palace", parts: [["दरबार", null, "a king's court (Persian)"]], note: "The same word as the English durbar." },
  "बजार": { en: "a market", parts: [["बाजार", null, "a market: the older spelling, from Persian"]], note: "English borrowed it too: bazaar." },
  "औषधि": { en: "medicine", parts: [["औषधि", null, "a healing plant (Sanskrit)"]] },
  "प्रहरी": { en: "the police", parts: [["प्रहर", null, "a watch of the day"], ["ई", null, "one who"]], note: "One who keeps the watch." },
  "परमेश्वर": { en: "God, the highest Lord", parts: [["परम", null, "highest"], ["ईश्वर", null, "Lord"]] },
  "एकादेशमा": { en: "once upon a time", parts: [["एक", null, "one"], ["देश", null, "a country"], ["मा", null, "in"]], note: "In one country." },
  "विदेश": { en: "abroad", parts: [["वि", null, "away"], ["देश", null, "a country"]] },
  "बिसौनी": { en: "a resting place, a bus stop", parts: [["बिसाउनु", null, "to put down a load, to rest"]] },
  "नराम्रो": { en: "bad", parts: [["न", null, "not"], ["राम्रो", null, "good"]] },
};

// Word families: one piece, many words. Shown on the Words page.
window.ROOTS = [
  { root: "बार", en: "a day of the week", words: [["आइतबार", null, "Sunday"], ["सोमबार", null, "Monday"], ["मङ्गलबार", null, "Tuesday"], ["बुधबार", null, "Wednesday"], ["बिहीबार", null, "Thursday"], ["शुक्रबार", null, "Friday"], ["शनिबार", null, "Saturday"]] },
  { root: "घर", en: "a house", words: [["घर", null, "a house, home"], ["मामाघर", null, "a mother's brother's house"], ["पुस्तकघर", null, "a book house, a library"], ["घरबेटी", null, "a landlord"]] },
  { root: "आलय", en: "a home, a place", words: [["हिमाल", null, "the home of snow"], ["शौचालय", null, "a toilet"], ["विद्यालय", null, "a school, a home of knowledge"], ["पुस्तकालय", null, "a library"]] },
  { root: "हजुर", en: "an honoured person", words: [["हजुर", null, "yes? sir, madam"], ["हजुरबुबा", null, "grandpa"], ["हजुरआमा", null, "grandma"]] },
  { root: "लाग्यो", en: "it struck me", words: [["भोक लाग्यो", null, "I’m hungry"], ["तिर्खा लाग्यो", null, "I’m thirsty"], ["निन्द्रा लाग्यो", null, "I’m sleepy"], ["थकाइ लाग्यो", null, "I’m tired"], ["डर लाग्यो", null, "I’m scared"], ["रुघा लाग्यो", null, "I have a cold"], ["घाम लाग्यो", null, "the sun is out"]] },
  { root: "न-", en: "not", words: [["छैन", null, "there isn’t"], ["होइन", null, "it isn’t"], ["नराम्रो", null, "bad"], ["नगर", null, "don’t do it! (to a friend)"], ["नजाऊ", null, "don’t go! (to a friend)"]] },
  { root: "यस्तो, त्यस्तो, कस्तो", en: "like this, like that, like what?", words: [["यो", null, "this"], ["त्यो", null, "that"], ["यहाँ", null, "here"], ["त्यहाँ", null, "there"], ["कहाँ", null, "where"], ["यस्तो", null, "like this"], ["त्यस्तो", null, "like that"], ["कस्तो", null, "like what"]] },
  { root: "words from English", en: "heard every day", words: [["बस", null, "a bus"], ["टिकट", null, "a ticket"], ["फोन", null, "a phone"], ["होटल", null, "a hotel, an eating house"], ["मिटिङ", null, "a meeting"], ["ब्याट्री", null, "a battery"]] },
  { root: "English cousins", en: "the same old words", words: [["नाम", null, "a name"], ["दुई", null, "two"], ["तीन", null, "three"], ["छ", null, "six"], ["नयाँ", null, "new"], ["नौ", null, "nine"], ["दाँत", null, "a tooth"], ["को", null, "who"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
