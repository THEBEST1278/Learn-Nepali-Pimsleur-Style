// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Nepali, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["खुला छ", null, "Open"],
    ["आज बन्द छ", null, "Closed today"],
    ["बाहिर जाने बाटो", null, "Exit"],
    ["शौचालय", null, "Toilet"],
    ["औषधि पसल", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Sita introduces herself", kind: "An introduction", lines: [
    ["नमस्ते! मेरो नाम सीता हो।", null, "Hello! My name is Sita."],
    ["म काठमाडौँमा बस्छु।", null, "I live in Kathmandu."],
    ["म तीस वर्षको भएँ, म शिक्षक हुँ।", null, "I'm thirty, and I'm a teacher."],
    ["मेरो बिहे भयो, दुई जना छोराछोरी छन्।", null, "I'm married and I have two children."],
    ["मलाई गीत मन पर्छ।", null, "I like songs."],
  ], questions: [
    ["How old is Sita?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["नमस्ते! माफ गर, ढिलो भयो।", null, "Hi! Sorry, I'm late."],
    ["धेरै पानी पर्दै छ।", null, "It's raining a lot."],
    ["म बसमा छु।", null, "I'm on the bus."],
    ["म दस मिनेटमा क्याफेमा आउँछु।", null, "I'll be at the café in ten minutes."],
    ["धेरै भोक लाग्यो! फेरि भेटौँला!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["बजार जाऊ न।", null, "Please go to the market."],
    ["हामीलाई रोटी, दूध र अण्डा चाहियो।", null, "We need bread, milk and eggs."],
    ["अनि एक किलो गोलभेँडा।", null, "And a kilo of tomatoes."],
    ["माछा नकिन, धेरै महँगो छ।", null, "Don't buy fish: it's too expensive."],
    ["धन्यवाद! बेलुका भेटौँला।", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Pokhara", kind: "A message", lines: [
    ["नमस्ते! म अहिले पोखरामा छु।", null, "Hi! I'm in Pokhara now."],
    ["म यहाँ पहिलो चोटि आएको, कस्तो राम्रो!", null, "This is my first time here, and it's very beautiful."],
    ["म हिजो सङ्ग्रहालय गएँ।", null, "Yesterday I went to the museum."],
    ["खाना धेरै मिठो छ, अनि सस्तो छ।", null, "The food is very good, and it's cheap."],
    ["भोलि पानी पर्छ, त्यसैले म होटलमा बस्छु।", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["तिम्रो याद आयो!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["नमस्ते, नानी! आज कस्तो छ?", null, "Hello, my dear! How are you today?"],
    ["आमाले भन्नुभयो, तिमीलाई ज्वरो आयो।", null, "Your mum says you have a fever."],
    ["चिया खाऊ अनि धेरै सुत।", null, "Drink tea and sleep a lot."],
    ["भोलि काममा नजाऊ।", null, "Don't go to work tomorrow."],
    ["म तिम्रो लागि प्रार्थना गर्छु।", null, "I'm praying for you."],
    ["चाँडै निको होऊ! भगवानले तिमीलाई आशिष दिऊन्!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["एक दिन मीना बजार गई।", null, "One day Mina went to the market."],
    ["अचानक उसले भनी: \"मेरो पर्स कहाँ छ?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["उसलाई धेरै चिन्ता लाग्यो।", null, "She was very worried."],
    ["एक जना मान्छेले भन्यो: \"यो पर्स तपाईंको हो?\"", null, "A man said: “Is this your wallet?”"],
    ["\"हो! धन्यवाद!\" मीनाले भनी।", null, "“Yes! Thank you!” said Mina."],
    ["अन्त्यमा ऊ खुसी भई। \"भगवानको कृपा!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Mina go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
