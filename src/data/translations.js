export const LANGUAGES = [
  { id: 'hi', label: 'हिंदी', subLabel: 'Hindi', speechLang: 'hi-IN' },
  { id: 'en', label: 'English', subLabel: 'English', speechLang: 'en-IN' },
  { id: 'hinglish', label: 'Hinglish', subLabel: 'Hindi + Eng', speechLang: 'hi-IN' },
  { id: 'bho', label: 'भोजपुरी', subLabel: 'Bhojpuri', speechLang: 'hi-IN' },
  { id: 'bgc', label: 'हरियाणवी', subLabel: 'Haryanvi', speechLang: 'hi-IN' },
  { id: 'mr', label: 'मराठी', subLabel: 'Marathi', speechLang: 'mr-IN' },
  { id: 'ta', label: 'தமிழ்', subLabel: 'Tamil', speechLang: 'ta-IN' },
  { id: 'bn', label: 'বাংলা', subLabel: 'Bengali', speechLang: 'bn-IN' },
];

const BASE_HI = {
  appTitle: 'Voice Legal Help',
  badge: 'Voice First Legal AI powered by AWS and Wispr Flow',
  badgeSub: 'सुरक्षित और मुफ्त कानूनी सहायता • भारतीय नागरिकों के लिए',
  wisprHint: 'Wispr Flow से बिना टाइप किए बोलें या नीचे Mic बटन दबाएँ',
  intakeHeading: 'बोलिए, क्या हुआ?',
  intakeSubheading: 'Mic दबाइए और अपनी भाषा में बोलिए, हिंदी में।',
  intakeHelper: 'अपनी समस्या अपने शब्दों में बोलें या नीचे लिखें',
  tapToSpeak: 'बोलने के लिए Mic दबाएँ',
  listening: 'सुन रहे हैं... बोलिए',
  tapToStop: 'रोकने के लिए फिर दबाएँ',
  transcriptLabel: 'आपकी बात (आप इसे बदल या सुधार सकते हैं):',
  transcriptPlaceholder: 'यहाँ आपकी आवाज़ का टेक्स्ट दिखेगा... या आप खुद भी टाइप कर सकते हैं।',
  clearText: 'साफ़ करें',
  demoHeading: 'उदाहरण के लिए नीचे दिए गए केस आज़माएँ:',
  chips: [
    { id: 'upi_fraud', label: 'ऑनलाइन UPI फ्रॉड' },
    { id: 'police_refusal', label: 'UPI फ्रॉड - पुलिस FIR नहीं लिख रही' },
    { id: 'consumer_dispute', label: 'खराब सामान और रिफंड नहीं मिल रहा' },
    { id: 'theft_crime', label: 'मेरा सामान / फोन / बाइक चोरी हो गई' },
  ],
  followUpTitle: 'सही शिकायत पत्र बनाने के लिए कुछ ज़रूरी जानकारी:',
  followUpSubtitle: 'बोलकर (मिनी Mic) या टाइप करके जवाब दें (जो पता न हो उसे खाली छोड़ सकते हैं)',
  miniMicHint: 'बोलें',
  miniMicListening: 'सुन रहा है...',
  generateBtn: 'मेरे कानूनी अधिकार और शिकायत पत्र बनाएँ',
  outputHeading: 'आपका कानूनी विश्लेषण और शिकायत पत्र',
  section1Title: '1. केस की श्रेणी (Case Category)',
  section2Title: '2. आपके 3 मुख्य कानूनी अधिकार',
  section3Title: '3. जमा करने के लिए तैयार औपचारिक शिकायत पत्र',
  copyBtn: 'टेक्स्ट कॉपी करें',
  copiedBtn: 'कॉपी हो गया!',
  whatsappBtn: 'WhatsApp पर शेयर करें',
  printBtn: 'प्रिंट / PDF सेव करें',
  listenBtn: 'Listen, आवाज़ में सुनें',
  stopListenBtn: 'रोकें',
  saveCaseBtn: 'केस सेव करें',
  savedCaseBtn: 'सेव हो गया!',
  speechUnsupported: 'आपके ब्राउज़र में वॉइस टाइपिंग उपलब्ध नहीं है। कृपया नीचे बॉक्स में टाइप करें या डेमो बटन दबाएँ।',
  micDenied: 'माइक्रोफ़ोन की अनुमति नहीं मिली। कृपया ब्राउज़र सेटिंग्स में Mic की अनुमति दें या नीचे टाइप करें।',
  disclaimerTitle: 'ज़रूरी सूचना (Disclaimer):',
  disclaimerText: 'Voice Legal Help केवल कानूनी जानकारी और शिकायत का ड्राफ्ट तैयार करने में मदद करता है। यह औपचारिक कानूनी प्रतिनिधित्व या वकील की सलाह का विकल्प नहीं है। आपात स्थिति में तुरंत 112 या साइबर क्राइम हेल्पलाइन 1930 पर कॉल करें।',
  emptyWarning: 'कृपया पहले Mic से अपनी समस्या बोलें, लिखें या कोई उदाहरण चुनें।',
  triageTitle: 'तत्काल प्राथमिकता और एक्शन प्लान (Risk & Golden Hour)',
  evidenceTitle: 'सबूत चेकलिस्ट (जो आपके पास हो, चुनें — पत्र में अपने आप जुड़ जाएगा)',
};

const BASE_EN = {
  appTitle: 'Voice Legal Help',
  badge: 'Voice First Legal AI powered by AWS and Wispr Flow',
  badgeSub: 'Safe & Free Legal Aid • For Indian Citizens',
  wisprHint: 'Dictate hands-free with Wispr Flow in any box or tap the built-in Mic',
  intakeHeading: 'बोलिए, क्या हुआ? — Tell Us What Happened',
  intakeSubheading: 'Tap the mic and tell us what happened in your own words.',
  intakeHelper: 'Mic दबाइए और अपनी भाषा में बोलिए — Speak or type your issue below',
  tapToSpeak: 'Tap Mic to Speak',
  listening: 'Listening... Speak now',
  tapToStop: 'Tap again to stop',
  transcriptLabel: 'Your Statement (tap to edit or fix any word):',
  transcriptPlaceholder: 'Your spoken words will appear here live... or you can type your issue directly.',
  clearText: 'Clear',
  demoHeading: 'Or try a real-life example scenario:',
  chips: [
    { id: 'upi_fraud', label: 'Online UPI Fraud' },
    { id: 'police_refusal', label: 'UPI Fraud & Police Refusing FIR' },
    { id: 'consumer_dispute', label: 'Defective Product & No Refund' },
    { id: 'theft_crime', label: 'Theft / Stolen Phone or Bike' },
  ],
  followUpTitle: 'Quick Details for a Stronger Complaint:',
  followUpSubtitle: 'Answer by typing or tapping the mini mic next to any question',
  miniMicHint: 'Speak',
  miniMicListening: 'Listening...',
  generateBtn: 'Generate My Legal Rights & Complaint Draft',
  outputHeading: 'Your Legal Rights & Ready Complaint',
  section1Title: '1. Case Category',
  section2Title: '2. Your 3 Key Legal Rights',
  section3Title: '3. Ready-to-Submit Formal Complaint Letter',
  copyBtn: 'Copy Text',
  copiedBtn: 'Copied!',
  whatsappBtn: 'Share on WhatsApp',
  printBtn: 'Print / Save PDF',
  listenBtn: 'Listen, आवाज़ में सुनें',
  stopListenBtn: 'Stop Audio',
  saveCaseBtn: 'Save to My Cases',
  savedCaseBtn: 'Saved!',
  speechUnsupported: 'Voice recognition is not supported in this browser. Please type in the box below or tap a demo scenario.',
  micDenied: 'Microphone permission was denied. Please allow mic access in your browser settings or type below.',
  disclaimerTitle: 'Important Disclaimer:',
  disclaimerText: 'Voice Legal Help provides legal information and complaint draft assistance only. It is not formal legal representation or a substitute for a qualified advocate. In an emergency, call 112 or National Cyber Helpline 1930 immediately.',
  emptyWarning: 'Please speak into the mic, type your issue, or select a demo scenario first.',
  triageTitle: 'Urgency Triage & Golden Hour Action Plan',
  evidenceTitle: 'Evidence Checklist (Select what you have — auto-added to letter)',
};

export const UI_TEXT = {
  hi: BASE_HI,
  en: BASE_EN,
  hinglish: {
    ...BASE_EN,
    badgeSub: 'Safe & Free Legal Help • Aam Nagrikon ke Liye',
    intakeHeading: 'बोलिए, क्या हुआ? (Boliye, Kya Hua?)',
    intakeSubheading: 'Mic dabaiye aur apni bhasha mein boliye — Hindi ya Hinglish mein.',
    intakeHelper: 'Tap the mic and tell us what happened in your own words',
    tapToSpeak: 'Bolne ke liye Mic Dabayein',
    listening: 'Sun rahe hain... Boliye',
    tapToStop: 'Rokne ke liye dubara dabayein',
    transcriptLabel: 'Aapki Baat (aap isey edit ya theek kar sakte hain):',
    transcriptPlaceholder: 'Yahan aapki aawaz ka text aayega... ya aap khud bhi type kar sakte hain.',
    clearText: 'Clear Karein',
    demoHeading: 'Test karne ke liye niche diye demo chips try karein:',
    chips: [
      { id: 'upi_fraud', label: 'Online UPI Fraud' },
      { id: 'police_refusal', label: 'UPI Fraud - Police FIR Nahi Likh Rahi' },
      { id: 'consumer_dispute', label: 'Defective Product & No Refund' },
    ],
    followUpTitle: 'Complaint Letter ke liye Thodi Aur Jaankari:',
    followUpSubtitle: 'Mini Mic se bolkar ya type karke jawab dein',
    miniMicHint: 'Bolein',
    miniMicListening: 'Sun raha hai...',
    outputHeading: 'Aapke Kanooni Adhikar aur Complaint Draft',
    section1Title: '1. Case Category (Mamle ki Shreni)',
    section2Title: '2. Aapke 3 Mukhya Kanooni Adhikar',
    section3Title: '3. Jama Karne ke Liye Taiyaar Formal Complaint Letter',
    listenBtn: 'Listen, आवाज़ में सुनें',
    wisprHint: 'Wispr Flow se bina type kiye bolein ya built-in Mic dabayein',
    saveCaseBtn: 'Case Save Karein',
    savedCaseBtn: 'Save Ho Gaya!',
    triageTitle: 'Urgency Meter & Golden Hour Action Plan',
    evidenceTitle: 'Saboot Checklist (Jo aapke paas hai tick karein)',
    disclaimerTitle: 'Zaroori Soochna (Disclaimer):',
    disclaimerText: 'Voice Legal Help sirf legal information aur complaint draft banane mein madad karta hai. Yeh formal legal representation nahi hai. Emergency mein turant 112 ya Cyber Helpline 1930 par call karein.',
  },
  bho: {
    ...BASE_HI,
    badgeSub: 'सुरक्षित आ मुफ्त कानूनी मदद • हमनी के भाषा में',
    intakeHeading: 'बोलिए, का भईल?',
    intakeSubheading: 'Mic दबाईं आ आपन बात भोजपुरी भा हिंदी में बोलीं।',
    intakeHelper: 'आपन परेशानी खुल के बोलीं भा नीचे लिख दीं',
    tapToSpeak: 'बोले खातिर Mic दबाईं',
    listening: 'सुनत बानी... बोलीं',
    transcriptLabel: 'रउआ बात (चाहीं त सुधार सकत बानी):',
    demoHeading: 'उदाहरण खातिर नीचे वाला केस दबा के देखीं:',
    chips: [
      { id: 'upi_fraud', label: 'ऑनलाइन UPI ठगी (फ्रॉड)' },
      { id: 'police_refusal', label: 'UPI फ्रॉड - पुलिस FIR ना लिखत बिया' },
      { id: 'consumer_dispute', label: 'खराब सामान आ पईसा वापस ना मिलल' },
    ],
    followUpTitle: 'शिकायत पत्र खातिर कुछ ज़रूरी बात बताईं:',
    generateBtn: 'हमार कानूनी अधिकार आ शिकायत पत्र बनाईं',
    triageTitle: 'जरूरी प्राथमिकता आ तुरंत करे वाला काम',
    evidenceTitle: 'सबूत के लिस्ट (जवन बा ओकरा पर टिक करीं)',
  },
  bgc: {
    ...BASE_HI,
    badgeSub: 'सुरक्षित अर मुफ्त कानूनी मदद • हरियाणवी में',
    intakeHeading: 'बोलो, के होया?',
    intakeSubheading: 'Mic दबाओ अर अपनी बोली में बताओ, के दिक्कत आई।',
    intakeHelper: 'अपनी बात खुल के बोलो या नीचे लिख दो',
    tapToSpeak: 'बोलण खातिर Mic दबाओ',
    listening: 'सुण रहे सां... बोलो',
    transcriptLabel: 'थारी बात (चाहो तो ठीक कर सको हो):',
    demoHeading: 'टेस्ट करण खातिर नीचे आले केस आज़माओ:',
    chips: [
      { id: 'upi_fraud', label: 'ऑनलाइन UPI धोखाधड़ी' },
      { id: 'police_refusal', label: 'UPI फ्रॉड - पुलिस FIR नी लिख रही' },
      { id: 'consumer_dispute', label: 'खराब सामान अर रिफंड नी मिल्या' },
    ],
    followUpTitle: 'पक्की दरखास्त खातिर थोड़ी और जानकारी दो:',
    generateBtn: 'म्हारे कानूनी हक अर दरखास्त तैयार करो',
    triageTitle: 'तुरंत करण आले काम अर रिस्क लेवल',
    evidenceTitle: 'सबूत की लिस्ट (जो थारे धोरै सै टिक करो)',
  },
  mr: {
    ...BASE_HI,
    badgeSub: 'सुरक्षित आणि मोफत कायदेशीर मदत • भारतीय नागरिकांसाठी',
    intakeHeading: 'बोला, काय झालं?',
    intakeSubheading: 'Mic दाबा आणि तुमच्या मराठी भाषेत बोला.',
    intakeHelper: 'तुमची समस्या स्वतःच्या शब्दांत बोला किंवा खाली लिहा',
    tapToSpeak: 'बोलण्यासाठी Mic दाबा',
    listening: 'ऐकत आहोत... बोला',
    transcriptLabel: 'तुमचे म्हणणे (तुम्ही ते दुरुस्त करू शकता):',
    demoHeading: 'चाचणीसाठी खालीलपैकी एक उदाहरण निवडा:',
    chips: [
      { id: 'upi_fraud', label: 'ऑनलाईन UPI फसवणूक' },
      { id: 'police_refusal', label: 'UPI फसवणूक - पोलीस FIR घेत नाहीत' },
      { id: 'consumer_dispute', label: 'खराब वस्तू आणि पैसे परत नाहीत' },
    ],
    followUpTitle: 'तक्रार पत्रासाठी काही महत्त्वाची माहिती:',
    generateBtn: 'माझे कायदेशीर हक्क आणि तक्रार पत्र तयार करा',
    triageTitle: 'तातडीची पातळी आणि कृती आराखडा',
    evidenceTitle: 'पुराव्यांची यादी (जे तुमच्याकडे आहे ते निवडा)',
  },
  ta: {
    ...BASE_EN,
    badgeSub: 'பாதுகாப்பான & இலவச சட்ட உதவி • இந்திய குடிமக்களுக்கு',
    intakeHeading: 'சொல்லுங்கள், என்ன நடந்தது?',
    intakeSubheading: 'Mic-ஐ அழுத்தி உங்கள் தமிழில் பேசுங்கள்.',
    intakeHelper: 'உங்கள் பிரச்சனையை உங்கள் சொந்த வார்த்தைகளில் பேசுங்கள் அல்லது கீழே எழுதுங்கள்',
    tapToSpeak: 'பேச Mic-ஐ அழுத்தவும்',
    listening: 'கேட்கிறது... இப்போது பேசுங்கள்',
    demoHeading: 'உதாரணத்திற்கு கீழே உள்ள ஒன்றை முயற்சிக்கவும்:',
    chips: [
      { id: 'upi_fraud', label: 'ஆன்லைன் UPI மோசடி' },
      { id: 'police_refusal', label: 'UPI மோசடி - போலீஸ் FIR மறுப்பு' },
      { id: 'consumer_dispute', label: 'பழுதான பொருள் & பணம் திரும்ப இல்லை' },
    ],
    generateBtn: 'எனது சட்ட உரிமைகள் & புகார் கடிதத்தை உருவாக்கு',
  },
  bn: {
    ...BASE_EN,
    badgeSub: 'নিরাপদ ও বিনামূল্যে আইনি সহায়তা • ভারতীয় নাগরিকদের জন্য',
    intakeHeading: 'বলুন, কী হয়েছে?',
    intakeSubheading: 'Mic চাপুন এবং আপনার বাংলা ভাষায় বলুন।',
    intakeHelper: 'আপনার সমস্যা নিজের ভাষায় বলুন অথবা নিচে লিখুন',
    tapToSpeak: 'কথা বলতে Mic চাপুন',
    listening: 'শুনছি... বলুন',
    demoHeading: 'পরীক্ষা করার জন্য নিচের একটি উদাহরণ বেছে নিন:',
    chips: [
      { id: 'upi_fraud', label: 'অনলাইন UPI প্রতারণা' },
      { id: 'police_refusal', label: 'UPI প্রতারণা - পুলিশ FIR নিচ্ছে না' },
      { id: 'consumer_dispute', label: 'ত্রুটিপূর্ণ পণ্য ও টাকা ফেরত না দেওয়া' },
    ],
    generateBtn: 'আমার আইনি অধিকার ও অভিযোগপত্র তৈরি করুন',
  },
};

export const DEMO_STORIES = {
  hi: {
    upi_fraud:
      'कल शाम मेरे फोन पर एक अनजान नंबर से कॉल आया। उन्होंने कहा कि मेरा बिजली बिल अपडेट नहीं है और एक UPI लिंक भेजा। जैसे ही मैंने 10 रुपये भेजे, मेरे SBI खाते से तुरंत 18,500 रुपये कट गए। अब वह नंबर बंद आ रहा है।',
    police_refusal:
      'दो दिन पहले मेरे साथ 24,000 रुपये का ऑनलाइन UPI फ्रॉड हुआ। मैं अपने नजदीकी थाने में रिपोर्ट लिखवाने गया, लेकिन पुलिस वाले कह रहे हैं कि यह मामला दूसरे इलाके का है और साइबर सेल जाओ, हम FIR नहीं लिखेंगे।',
    consumer_dispute:
      'मैंने पिछले हफ्ते एक दुकान से 14,000 रुपये का नया स्मार्टफोन खरीदा था। घर लाने के दो दिन बाद ही उसकी स्क्रीन बंद हो गई और फोन गर्म होकर बंद हो जाता है। दुकानदार अब न तो फोन बदल रहा है और न ही पैसे वापस कर रहा है।',
    theft_crime:
      'आज सुबह बाजार से मेरी मोटरसाइकिल और जेब से 22,000 रुपये का मोबाइल फोन चोरी हो गया है। पास की दुकान में CCTV कैमरा लगा हुआ है। मुझे तुरंत पुलिस में चोरी की FIR लिखवानी है।',
  },
  en: {
    upi_fraud:
      'Yesterday evening I received a call claiming my electricity connection would be cut unless I paid a small verification fee via a UPI link. As soon as I entered my UPI PIN for 10 rupees, 18,500 rupees was debited from my bank account immediately. The caller has switched off their phone.',
    police_refusal:
      'Two days ago I lost 24,000 rupees in an online UPI scam. When I went to my local police station to file an FIR, the officer refused to register my complaint, saying it falls under another jurisdiction and told me to go somewhere else.',
    consumer_dispute:
      'Last week I bought a new smartphone for 14,000 rupees from a local electronics shop with a valid GST bill. Within two days the screen stopped working and it overheats. Now the shopkeeper is refusing both a replacement and a refund.',
    theft_crime:
      'Today morning my motorcycle and mobile phone worth 22,000 rupees were stolen from the main market. There is a CCTV camera at a nearby shop. I need to file a theft FIR immediately.',
  },
  hinglish: {
    upi_fraud:
      'Kal shaam mere phone par ek unknown number se call aaya. Unhone kaha bijli bill update karna hai aur ek UPI link bheja. Jaise hi maine 10 rupaye ke liye PIN dala, mere bank account se turant 18,500 rupaye kat gaye. Ab woh number switch off aa raha hai.',
    police_refusal:
      'Do din pehle mere saath 24,000 rupaye ka online UPI fraud hua. Jab main apne local police station mein FIR likhwane gaya, toh thane ke officer ne FIR likhne se mana kar diya aur kaha ki yeh hamare area ka case nahi hai.',
    consumer_dispute:
      'Maine pichle hafte ek local shop se 14,000 rupaye ka naya phone liya tha bill ke saath. Do din mein hi screen kharab ho gayi. Ab dukandar na toh phone replace kar raha hai aur na hi refund de raha hai.',
  },
  bho: {
    upi_fraud:
      'काल्ह साँझ के हमरा फोन पर एगो अनजान नंबर से कॉल आईल। ऊ कहलन कि बिजली बिल अपडेट करे के बा आ एगो UPI लिंक भेजले। जइसहीं हम 10 रुपिया वाला पिन डलनी, हमरा खाता से तुरंत 18,500 रुपिया कट गईल।',
    police_refusal:
      'दू दिन पहिले हमरा साथे 24,000 रुपिया के ऑनलाइन UPI फ्रॉड भईल। जब हम अपना थाना में FIR लिखवावे गईनी त दरोगा जी कहलन कि ई हमरा इलाका के मामला ना ह, हम FIR ना लिखब।',
    consumer_dispute:
      'हम पिछला हफ्ता एगो दुकान से 14,000 रुपिया के नया फोन खरीदनी। दुए दिन में स्क्रीन खराब हो गईल। अब दुकानदार ना फोन बदलत बा आ ना पईसा वापस करत बा।',
  },
  bgc: {
    upi_fraud:
      'काल शाम नै मेरे फोन पै एक अनजाण नंबर तै कॉल आया। वे बोले बिजली का बिल अपडेट करण खातिर UPI लिंक पै 10 रुपये भेजो। ज्यूं ही पिन घाल्या, मेरे खाते तै 18,500 रुपये कट गे।',
    police_refusal:
      'दो दिन पहल्यां मेरे साथ 24,000 रुपये का ऑनलाइन UPI फ्रॉड होया। जब मैं थाने में FIR लिखवाण गया तो पुलिस आले बोले यो म्हारे इलाके का केस कोनी, हम रिपोर्ट नी लिखते।',
    consumer_dispute:
      'मने पिछले हफ्ते दुकान तै 14,000 रुपये का नया फोन लिया था। दो दिन में ही स्क्रीन खराब होगी। इब दुकानदार ना तो फोन बदलता अर ना ही रुपये वापस देवे।',
  },
  mr: {
    upi_fraud:
      'काल संध्याकाळी माझ्या फोनवर एका अनोळखी नंबरवरून कॉल आला. वीज बिल अपडेट करण्यासाठी त्यांनी UPI लिंक पाठवली. मी पिन टाकताच माझ्या खात्यातून १८,५०० रुपये कट झाले.',
    police_refusal:
      'दोन दिवसांपूर्वी माझी २४,००० रुपयांची ऑनलाइन UPI फसवणूक झाली. मी पोलीस स्टेशनमध्ये FIR नोंदवायला गेलो, पण पोलिसांनी आमच्या हद्दीत येत नाही सांगून तक्रार घेण्यास नकार दिला.',
    consumer_dispute:
      'मी गेल्या आठवड्यात एका दुकानातून १४,००० रुपयांचा नवीन स्मार्टफोन घेतला. दोनच दिवसांत त्याची स्क्रीन बंद पडली. आता दुकानदार फोन बदलून देत नाही आणि पैसेही परत करत नाही.',
  },
  ta: {
    upi_fraud:
      'நேற்று மாலை தெரியாத எண்ணிலிருந்து மின்சார பில் அப்டேட் செய்ய வேண்டும் என்று UPI லிங்க் அனுப்பினார்கள். PIN போட்டவுடன் என் வங்கிக் கணக்கிலிருந்து 18,500 ரூபாய் எடுக்கப்பட்டது.',
    police_refusal:
      'இரண்டு நாட்களுக்கு முன்பு ஆன்லைன் UPI மோசடியில் 24,000 ரூபாய் இழந்தேன். காவல் நிலையத்தில் FIR பதிவு செய்யச் சென்றபோது போலீசார் மறுத்துவிட்டனர்.',
    consumer_dispute:
      'கடந்த வாரம் கடையில் 14,000 ரூபாய்க்கு புதிய போன் வாங்கினேன். இரண்டு நாட்களில் திரை பழுதாகிவிட்டது. கடைக்காரர் பணத்தைத் திரும்பத் தர மறுக்கிறார்.',
  },
  bn: {
    upi_fraud:
      'গতকাল সন্ধ্যায় একটি অজানা নম্বর থেকে ফোন করে বিদ্যুৎ বিল আপডেটের নামে UPI লিংক পাঠায়। পিন দেওয়ার সাথে সাথেই আমার ব্যাংক অ্যাকাউন্ট থেকে ১৮,৫০০ টাকা কেটে নেওয়া হয়।',
    police_refusal:
      'দুই দিন আগে আমার সাথে ২৪,০০০ টাকার অনলাইন UPI প্রতারণা হয়েছে। থানায় FIR করতে গেলে পুলিশ এলাকা আলাদা বলে অভিযোগ নিতে অস্বীকার করে।',
    consumer_dispute:
      'গত সপ্তাহে দোকান থেকে ১৪,০০০ টাকার একটি নতুন স্মার্টফোন কিনেছিলাম। দুই দিনের মধ্যেই স্ক্রিন নষ্ট হয়ে গেছে। এখন দোকানদার ফোন বদলাচ্ছে না বা টাকা ফেরত দিচ্ছে না।',
  },
};
