# Checking the Nepali: a guide for native speakers

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches everyday spoken Nepali: *तपाईं* with strangers, *तिमी* with friends, and the English words people really use. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*मेरो नाम* → *mero naam*). It is made by rules in [app/lang.js](../app/lang.js): if a word comes out wrong, add it to the `SAID` table there.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The Letters tab** in [app/letters.js](../app/letters.js) and [app/tones.js](../app/tones.js): the key words, how
  each sound is described for an English speaker, and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js).
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `eaten` | *भात खानुभयो?*: still a greeting between neighbours? |
| `excuse-me` | *दाइ* and *दिदी* to a stranger of about your own age: fine? |
| `goodbye` | *ल, म गएँ है!*: to someone you hardly know too? |
| `how-old` | *तपाईं कति वर्षको हुनुभयो?* to a woman as well? |
| `i-want-tea` | *चाहियो* or *चाहिन्छ* in a shop? |
| `make-less` | *अलि मिलाउनुहोस् न*: what you would say in a market? |
| `tourist` | *म घुम्न आएको*: natural at the airport desk? |
| `married` | *मेरो बिहे भयो*, or *म विवाहित हुँ*? |
| `leave-me` | *मलाई नछुनुहोस्!*: is it strong enough? |
| `help` | *गुहार!*: what people really shout? |
| `will-go` | *जानेछु*: too bookish? Is *जान्छु* enough? |
| `god-willing`, `god-bless`, `thank-god` | The faith unit: *भगवानको इच्छा भए*, *भगवानले तपाईंलाई आशिष दिऊन्*, *भगवानको कृपा!* Is it fair to everyone, and is it what believers say? |
| `story-over` | *सुन्नेलाई सुनको माला, भन्नेलाई फूलको माला*: explained rightly? |
| the last *a* in the guide | is any word missing its *a*, or keeping one it shouldn't? See `KEEP` and `KEPT` in app/lang.js. |
| *व* | w or b for every word: any wrong? |
| `ghaam`, `tara` (songs) | The rhymes: the words as children say them? There are several versions. |
| `deusi` (song) | The calls as they are sung where you live? |
| `bhajan` | Psalm 23 in our own plain words, not from a printed Bible: is it natural and faithful? |
