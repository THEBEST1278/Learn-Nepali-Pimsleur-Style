// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Nepali, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["मेरो नाम मीना हो।", "My name is Mina."], ["म सन्चै छु, धन्यवाद।", "I'm fine, thank you."], ["नमस्ते, तपाईंलाई कस्तो छ?", "Hello, how are you?"], ["ल, फेरि भेटौँला!", "Right, we'll meet again!"]),
  S("getting-by", ["मलाई थाहा छैन, माफ गर्नुहोस्।", "I don't know, sorry."], ["म नेपाली बुझ्छु।", "I understand Nepali."], ["फेरि भन्नुहोस् न।", "Please say it again."], ["यो अङ्ग्रेजीमा के हो?", "What is this in English?"]),
  S("numbers", ["पाँच वटा स्याउ।", "Five apples."], ["हामी चार जना छौँ।", "There are four of us."], ["म पचास वर्षको भएँ।", "I'm fifty years old."], ["दुई हजार तीन सय।", "Two thousand three hundred."]),
  S("money", ["{>दाइ|दिदी}, चिया कति हो?", "Excuse me, how much is the tea?"], ["यो धेरै महँगो छ।", "This is very expensive."], ["मसँग कार्ड छैन।", "I don't have a card."], ["यहाँ एटीएम छ?", "Is there an ATM here?"]),
  S("want-have-can", ["मलाई चिया चाहिँदैन।", "I don't want tea."], ["मसँग पैसा र समय छैन।", "I have no money and no time."], ["यहाँ बस्न मिल्छ?", "May I sit here?"], ["म आज जानुपर्छ।", "I have to go today."]),
  S("question-words", ["त्यहाँ को छ?", "Who is there?"], ["घर कहिले जानुहुन्छ?", "When are you going home?"], ["किन थाहा छैन?", "Why don't you know?"], ["मीनाको घर कहाँ हो?", "Where is Mina from?"]),
  S("cafe", ["दुइटा दूध चिया दिनुहोस् न।", "Two milk teas, please."], ["चिया अलि तातो छ।", "The tea is a little hot."], ["{>दाइ|दिदी}, अर्को चिया दिनुहोस् न।", "Excuse me, another tea, please."], ["मोमो पिरो छ?", "Are the momos spicy?"]),
  S("food", ["म माछा खान्नँ।", "I don't eat fish."], ["मलाई दही मन पर्छ।", "I like yoghurt."], ["भात पुग्यो?", "Was the rice enough?"], ["अचार छ?", "Is there pickle?"]),
  S("market", ["यो रातो कति हो?", "How much is this red one?"], ["अलि लामो छ?", "Is there a longer one?"], ["आधा किलो गोलभेँडा दिनुहोस्।", "Give me half a kilo of tomatoes."], ["पसल बन्द भयो।", "The shop has closed."]),
  S("directions", ["बैंक दायाँ छ।", "The bank is on the right."], ["{>दाइ|दिदी}, होटल टाढा छ?", "Excuse me, is the hotel far?"], ["सीधा जानुहोस्, अनि दायाँ।", "Go straight on, and then right."], ["मन्दिर स्कुलको अगाडि छ।", "The temple is in front of the school."]),
  S("transport", ["यो बस पाटन जान्छ?", "Does this bus go to Patan?"], ["दुइटा टिकट कति हो?", "How much are two tickets?"], ["बस आएन।", "The bus hasn't come."], ["{>दाइ|दिदी}, ट्याक्सी कहाँ छ?", "Excuse me, where is a taxi?"]),
  S("airport", ["मेरो पासपोर्ट कहाँ छ?", "Where is my passport?"], ["म एक हप्ता बस्छु।", "I'll stay one week."], ["म परिवारसँग आएको।", "I came with my family."], ["मलाई ट्याक्सी चाहियो।", "I need a taxi."]),
  S("hotel", ["दुई रातको लागि कोठा छ?", "Do you have a room for two nights?"], ["मेरो चाबी कहाँ छ?", "Where is my key?"], ["कोठामा तातो पानी छैन।", "There's no hot water in the room."], ["कोठा सफा छ।", "The room is clean."]),
  S("about-you", ["म काठमाडौँमा बस्छु।", "I live in Kathmandu."], ["मेरो श्रीमान शिक्षक हो।", "My husband is a teacher."], ["नेपाली सिक्दै हुनुहुन्छ?", "Are you learning Nepali?"], ["मेरो दिदी लन्डनमा बस्छ।", "My older sister lives in London."]),
  S("family", ["मेरो दाइको दुई जना छोरा छन्।", "My older brother has two sons."], ["उहाँ मेरो हजुरबुबा हो।", "This is my grandpa."], ["बहिनी छ?", "Do you have a younger sister?"], ["मेरो आमाको घर पोखरा हो।", "My mum is from Pokhara."]),
  S("free-time", ["तिमीलाई नाच्न आउँछ?", "Can you dance?"], ["शनिबार म फुटबल खेल्छु।", "On Saturday I play football."], ["मलाई घुम्न मन पर्छ।", "I like travelling."], ["भोलि घुम्न जाऊँ!", "Let's go for a walk tomorrow!"]),
  S("days", ["भोलि शनिबार हो।", "Tomorrow is Saturday."], ["आइतबार म काम गर्छु।", "On Sunday I work."], ["हिजो बिदा थियो।", "Yesterday was a holiday."], ["शुक्रबार बेलुका भेटौँ!", "Let's meet on Friday evening!"]),
  S("telling-time", ["पाँच बज्यो।", "It's five o'clock."], ["फिल्म आठ बजे हो।", "The film is at eight."], ["म बीस मिनेटमा आउँछु।", "I'll come in twenty minutes."], ["साढे एघार।", "Half past eleven."]),
  S("weather", ["भोलि मौसम राम्रो हुन्छ।", "Tomorrow the weather will be good."], ["आज पानी पर्दैन।", "It won't rain today."], ["यहाँ हिउँ पर्दैन।", "It doesn't snow here."], ["मेरो छाता कहाँ छ?", "Where is my umbrella?"]),
  S("feelings", ["किन दुःख लाग्यो?", "Why are you sad?"], ["आज धेरै थकाइ लाग्यो।", "I'm very tired today."], ["तिमीलाई डर लाग्छ?", "Are you scared?"], ["गाउँको याद आयो।", "I miss the village."]),
  S("health", ["टाउको दुख्छ?", "Does your head hurt?"], ["मेरो हात दुख्यो।", "My hand hurts."], ["औषधि चाहियो।", "I need medicine."], ["आज ठिक छु।", "I'm better today."]),
  S("phone", ["भोलि मलाई फोन गर।", "Call me tomorrow."], ["मेसेज पठाऊ न।", "Send me a message."], ["मेरो फोन कहाँ छ?", "Where is my phone?"], ["मीना घरमा छैन।", "Mina is not at home."]),
  S("city", ["यहाँ अस्पताल कहाँ छ?", "Where is there a hospital here?"], ["काठमाडौँ ठूलो सहर हो।", "Kathmandu is a big city."], ["पुल नजिकै छ।", "The bridge is near."], ["मन्दिर धेरै पुरानो छ।", "The temple is very old."]),
  S("faith", ["म हरेक दिन बाइबल पढ्छु।", "I read the Bible every day."], ["भगवान माया हो।", "God is love."], ["सँगै प्रार्थना गरौँ।", "Let's pray together."], ["परिवारलाई क्रिसमसको शुभकामना!", "Merry Christmas to the family!"]),
  S("reactions", ["मलाई त्यस्तो लाग्दैन।", "I don't think so."], ["कति राम्रो खबर!", "What good news!"], ["तिम्रो कुरा ठिक होला।", "Maybe you're right."], ["साँच्चै थाहा छैन?", "You really don't know?"]),
  S("home", ["आमा भान्सामा हुनुहुन्छ।", "Mum is in the kitchen."], ["अझ चिया खानुहुन्छ?", "Will you have more tea?"], ["खाना धेरै मिठो थियो।", "The food was delicious."], ["ढोका बन्द गर न।", "Close the door, please."]),
  S("problems", ["फोन चलेन।", "The phone isn't working."], ["मेरो चाबी हरायो।", "I've lost my key."], ["मद्दत गर्नुहोस्!", "Help!"], ["केही समस्या छैन।", "There's no problem at all."]),
  S("opinions", ["यो धेरै महत्त्वपूर्ण छैन।", "It isn't very important."], ["नेपाली गाह्रो छैन।", "Nepali isn't difficult."], ["यो साँचो हो।", "This is true."], ["तिमीलाई के लाग्छ?", "What do you think?"]),
  S("work", ["मेरो साथी अमेरिकाबाट आएको।", "My friend is from America."], ["भोलि म काम गर्दिनँ।", "I'm not working tomorrow."], ["मिटिङ दस बजे हो।", "The meeting is at ten."], ["मलाई नयाँ कम्प्युटर चाहियो।", "I need a new computer."]),
  S("describing", ["नयाँ गाडी राम्रो छ।", "The new car is nice."], ["पानी चिसो छ।", "The water is cold."], ["त्यो घर धेरै पुरानो छ।", "That house is very old."], ["मलाई नीलो रङ मन पर्छ।", "I like the colour blue."]),
  S("past", ["हिजो पानी पर्‍यो।", "It rained yesterday."], ["तिमी कहाँ थियौ?", "Where were you?"], ["मैले सगरमाथा देखेँ।", "I saw Everest."], ["मैले चिया खाइनँ।", "I didn't have tea."]),
  S("future", ["भोलि म काम गर्छु।", "I'll work tomorrow."], ["अर्को वर्ष म नेपाल जान्छु।", "Next year I'm going to Nepal."], ["आइतबार आउँछौ?", "Will you come on Sunday?"], ["हामी यहाँ पर्खन्छौँ।", "We'll wait here."]),
  S("doing-now", ["म चिया खाँदै छु।", "I'm drinking tea."], ["बच्चाहरू सुतिरहेका छन्।", "The children are sleeping."], ["तिमी के पढ्दै छौ?", "What are you reading?"], ["अहिले बोल्न मिल्दैन।", "I can't talk now."]),
  S("comparing", ["यो चिया राम्रो छ।", "This tea is better."], ["मेरो भाइ बुबा भन्दा अग्लो छ।", "My younger brother is taller than dad."], ["बस भन्दा ट्याक्सी छिटो जान्छ।", "A taxi goes faster than a bus."], ["सबैभन्दा राम्रो मोमो कहाँ छ?", "Where are the best momos?"]),
  S("connectors", ["आउन मन छ, तर समय छैन।", "I want to come, but there's no time."], ["भोक र तिर्खा लाग्यो।", "I'm hungry and thirsty."], ["समय भयो भने फोन गर।", "If you have time, call me."], ["पानी परेकोले म आइनँ।", "I didn't come because it rained."]),
  S("story", ["एक दिन म नेपाल जान्छु।", "One day I'll go to Nepal."], ["अन्त्यमा राम्रो भयो।", "In the end it was good."], ["त्यसपछि हामी घर गयौँ।", "After that we went home."], ["यो लामो कथा हो।", "It's a long story."]),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
