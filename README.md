# Learn Nepali by Ear

*सुन्दै सुन्दै नेपाली सिकौँ*

A free, audio-first course in **spoken Nepali**, the everyday language of Kathmandu, the hills and the trails,
learned **by listening and speaking, with no reading required at the start**. **Every phrase comes with a
pronunciation guide in English letters**: *मेरो नाम* is *mero naam*. *a* is the u of cut, *aa* the a of father, and capitals
are said with the tongue further back (*T*, *D*).

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw: the same method and
the same engine, made for Nepali.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Letters.** The Devanagari script, a group of letters at a time, a few minutes a day.
4. **A few minutes, when you can: Listen › Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

- **The pronunciation guide** is made from the Devanagari by `app/lang.js`, so there is nothing to keep in step by
  hand. The rules know that the last *a* is silent in things (*घर* ghar) and said in verbs and little words (*छैन*
  chhaina, *तर* tara): see `KEEP` and `KEPT`. Words that break the rules, and the ones where *व* is said b (*विचार*
  bichaar), are listed in `SAID`.
- **a and aa** matter: *मन* man is the heart, *मान* maan honour. **Letters › a and aa** shows where the open aa is in a
  word, pairs that differ only by it, and the sounds that surprise a beginner; **Listen › a or aa** trains the ear.
- **Letters** ([app/letters.js](app/letters.js)): 51 cards in 7 groups: the vowels with their signs, the
  consonants, the ones with a puff of air, the ones further back, and letters that join. **Read** shows phrases you
  know by ear in Devanagari.
- **Listen › Tricky sounds:** 14 pairs one sound apart: a puff of air or none (*ताल* / *थाल*), *t d* or *T D* (*दाल* /
  *डाल*), through the nose or not (*बास* / *बाँस*), *a* or *aa* (*कम* / *काम*).

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Nepali → English) and *How do you say…?* (English → Nepali).
- **Polite and friendly.** With people you don't know, *तपाईं*; with friends and children, *तिमी*. Each meaning says
  which one a phrase is.
- **A man and a woman** say the same words about themselves. Strangers are called by family names, and those change:
  *दाइ*, older brother, to a man; *दिदी*, older sister, to a woman.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Word families and stories** (Words › Families): *बार*, a day of the week, in the days named for the moon, the sun
  and the planets; *लाग्यो*, it struck me, in hunger, sleep, fear and sunshine; *हिमाल*, the home of snow.
- **Songs:** a chant of a and aa, the rhyme *घाम पानी* (the jackal's wedding), the baby rhyme *तारा बाजी*, the opening
  calls of *देउसी* from Tihar, and Psalm 23:1–2 in plain Nepali, written for this course.

### The voices

Microsoft's Nepali neural voices, Sagar (called Ramesh here) and Hemkala (Sita), made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 30** and **A2, Units 31 to 36**: 559 phrases, 36 conversations, 144 new sentences for
  listening, 5 songs, 51 letter cards, 14 sound pairs, 40 word stories and 9 word families.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Nepali the engine needs: voices, sound rules, pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          the Letters tab
app/tones.js            a and aa, the sound cards and the pairs for Tricky sounds
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/write.js             the letters to write by hand (Letters › Write); licences in docs/licenses
app/trace.js             the pad they are written on, and how it checks them (tools/check_write.js)
app/etymology.js        word stories and word families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
tools/ne.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

```js
I('i-want-tea', 'I want tea', 'मलाई चिया चाहियो।', 'Literally: to me, tea is needed.'),
I('excuse-me', 'excuse me!', '{>दाइ|दिदी}!'),   // to a man | to a woman
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Words and Help tabs link to it. To
build it yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
