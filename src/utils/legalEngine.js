import { sanitizeInput } from './security';

export function detectCaseCategory(text = '') {
  const lower = text.toLowerCase();

  const policeKeywords = [
    'fir', 'police', 'thana', 'थाना', 'पुलिस', 'रिपोर्ट', 'मना', 'refus',
    'daroga', 'दरोगा', 'sho', 'inaction', 'nahi likh', 'नहीं लिख', 'लिखवाने',
    'पोलीस', 'कாவல்', 'পুলিশ',
  ];

  const consumerKeywords = [
    'product', 'defective', 'refund', 'warranty', 'shopkeeper', 'shop',
    'dukandar', 'दुकान', 'सामान', 'खराब', 'रिफंड', 'वापस', 'बिल', 'bill',
    'broken', 'screen', 'smartphone', 'phone liya', 'consumer', 'replace',
    'exchange', 'गारंटी', 'वस्तू', 'பொருள்', 'পণ্য',
  ];

  const cyberKeywords = [
    'upi', 'fraud', 'scam', 'gpay', 'phonepe', 'paytm', 'otp', 'qr', 'bank',
    'debited', 'kat gaye', 'कट गए', 'फ्रॉड', 'ठगी', 'धोखाधड़ी', 'लिंक',
    'link', 'cyber', 'साइबर', 'खाते से', 'फसवणूक', 'மோசடி', 'প্রতারণা',
  ];

  const theftCrimeKeywords = [
    'chori', 'chor', 'stolen', 'theft', 'robbery', 'snatch', 'loot',
    'चोरी', 'चोर', 'चोरा', 'लूट', 'छीन', 'गाड़ी चोरी', 'बाइक चोरी',
    'marpeet', 'मारपीट', 'dhamki', 'धमकी', 'assault', 'threat', 'attack',
  ];

  const hasPolice = policeKeywords.some((kw) => lower.includes(kw));
  const hasTheftCrime = theftCrimeKeywords.some((kw) => lower.includes(kw));
  const hasConsumer = consumerKeywords.some((kw) => lower.includes(kw));
  const hasCyber = cyberKeywords.some((kw) => lower.includes(kw));

  if (hasPolice) return 'police_refusal';
  if (hasTheftCrime && !hasCyber) return 'theft_crime';
  if (hasConsumer && !hasCyber) return 'consumer_dispute';
  if (hasCyber) return 'upi_fraud';
  if (hasTheftCrime) return 'theft_crime';
  if (hasConsumer) return 'consumer_dispute';
  return 'upi_fraud';
}

function normalizeEngineLang(lang) {
  if (lang === 'en') return 'en';
  if (lang === 'hinglish') return 'hinglish';
  return 'hi';
}

export function getFollowUpQuestions(category, lang) {
  const eLang = normalizeEngineLang(lang);
  const questionsByLang = {
    hi: {
      common: [
        {
          id: 'dateTime',
          label: 'घटना की तारीख और समय क्या था?',
          placeholder: 'जैसे: 28 नवंबर, शाम 6:30 बजे',
        },
        {
          id: 'stationCity',
          label: 'नजदीकी पुलिस स्टेशन (थाना) और शहर का नाम?',
          placeholder: 'जैसे: कोतवाली थाना, पटना / जयपुर',
        },
      ],
      upi_fraud: [
        {
          id: 'amount',
          label: 'कितने रुपये का नुकसान हुआ और किस बैंक/UPI से?',
          placeholder: 'जैसे: ₹18,500 (SBI / PhonePe)',
        },
        {
          id: 'reference',
          label: 'UTR / ट्रांज़ैक्शन ID या फ्रॉड करने वाले का नंबर?',
          placeholder: 'जैसे: UTR 432198765432 / मो. 98XXXXXXXX',
        },
      ],
      police_refusal: [
        {
          id: 'amount',
          label: 'कितने रुपये की ठगी हुई या किस अपराध की FIR थी?',
          placeholder: 'जैसे: ₹24,000 ऑनलाइन UPI फ्रॉड',
        },
        {
          id: 'reference',
          label: 'जिस अधिकारी ने FIR से मना किया उनका नाम/पद (यदि पता हो)?',
          placeholder: 'जैसे: ड्यूटी ऑफिसर / थाना प्रभारी',
        },
      ],
      consumer_dispute: [
        {
          id: 'amount',
          label: 'सामान का नाम, कीमत और बिल की तारीख?',
          placeholder: 'जैसे: स्मार्टफोन ₹14,000 (बिल नं. 452)',
        },
        {
          id: 'reference',
          label: 'दुकान या कंपनी का नाम और पता?',
          placeholder: 'जैसे: श्री गणेश इलेक्ट्रॉनिक्स, मेन मार्केट',
        },
      ],
      theft_crime: [
        {
          id: 'amount',
          label: 'क्या चोरी हुआ और उसकी अनुमानित कीमत?',
          placeholder: 'जैसे: मोबाइल फोन / बाइक (कीमत ₹25,000)',
        },
        {
          id: 'reference',
          label: 'IMEI नंबर / गाड़ी नंबर / घटना स्थल व कोई संदिग्ध?',
          placeholder: 'जैसे: IMEI 3548... / मेन बाजार के पास',
        },
      ],
    },
    en: {
      common: [
        {
          id: 'dateTime',
          label: 'Date and approximate time of the incident?',
          placeholder: 'e.g., 28 Nov 2026, around 6:30 PM',
        },
        {
          id: 'stationCity',
          label: 'Nearest Police Station & City name?',
          placeholder: 'e.g., Civil Lines Police Station, Jaipur',
        },
      ],
      upi_fraud: [
        {
          id: 'amount',
          label: 'Amount lost & Bank / UPI app name?',
          placeholder: 'e.g., ₹18,500 via SBI / PhonePe',
        },
        {
          id: 'reference',
          label: 'Transaction / UTR ID or fraudster phone number?',
          placeholder: 'e.g., UTR 432198765432 / +91 98XXXXXXXX',
        },
      ],
      police_refusal: [
        {
          id: 'amount',
          label: 'Amount lost or main offence you tried to report?',
          placeholder: 'e.g., ₹24,000 Online UPI Fraud',
        },
        {
          id: 'reference',
          label: 'Officer name / designation who refused (if known)?',
          placeholder: 'e.g., Duty Officer / SHO',
        },
      ],
      consumer_dispute: [
        {
          id: 'amount',
          label: 'Product name, price paid & invoice/bill date?',
          placeholder: 'e.g., Smartphone ₹14,000 (Invoice #452)',
        },
        {
          id: 'reference',
          label: 'Shop / Seller / Brand name & address?',
          placeholder: 'e.g., Ganesh Electronics, Main Market',
        },
      ],
      theft_crime: [
        {
          id: 'amount',
          label: 'What was stolen & estimated value?',
          placeholder: 'e.g., Mobile Phone / Bike (₹25,000)',
        },
        {
          id: 'reference',
          label: 'IMEI / Vehicle No. / Spot & CCTV details?',
          placeholder: 'e.g., IMEI 3548... / Near Bus Stand',
        },
      ],
    },
    hinglish: {
      common: [
        {
          id: 'dateTime',
          label: 'Ghatna ki tarikh (date) aur time kya tha?',
          placeholder: 'Jaise: 28 Nov, shaam 6:30 baje',
        },
        {
          id: 'stationCity',
          label: 'Najdeeki Police Station (Thana) aur City ka naam?',
          placeholder: 'Jaise: Kotwali Thana, Indore',
        },
      ],
      upi_fraud: [
        {
          id: 'amount',
          label: 'Kitne rupaye gaye aur kaunsa Bank / UPI app tha?',
          placeholder: 'Jaise: ₹18,500 (SBI / PhonePe)',
        },
        {
          id: 'reference',
          label: 'UTR / Transaction ID ya fraudster ka phone number?',
          placeholder: 'Jaise: UTR 432198765432 / 98XXXXXXXX',
        },
      ],
      police_refusal: [
        {
          id: 'amount',
          label: 'Kitne rupaye ka fraud hua ya kis baat ki FIR thi?',
          placeholder: 'Jaise: ₹24,000 Online UPI Fraud',
        },
        {
          id: 'reference',
          label: 'Jis officer ne FIR se mana kiya unka naam/post (agar pata ho)?',
          placeholder: 'Jaise: Duty Officer / SHO',
        },
      ],
      consumer_dispute: [
        {
          id: 'amount',
          label: 'Product ka naam, keemat aur bill ki tarikh?',
          placeholder: 'Jaise: Smartphone ₹14,000 (Bill #452)',
        },
        {
          id: 'reference',
          label: 'Dukaan ya company ka naam aur pata?',
          placeholder: 'Jaise: Ganesh Electronics, Main Market',
        },
      ],
      theft_crime: [
        {
          id: 'amount',
          label: 'Kya chori hua aur uski keemat kitni thi?',
          placeholder: 'Jaise: Mobile Phone / Bike (₹25,000)',
        },
        {
          id: 'reference',
          label: 'IMEI / Gaadi number / Jagah aur CCTV details?',
          placeholder: 'Jaise: IMEI 3548... / Main Market ke paas',
        },
      ],
    },
  };

  const set = questionsByLang[eLang] || questionsByLang.en;
  return [...set.common, ...(set[category] || set.upi_fraud)];
}

export function getEvidenceChecklist(category, lang) {
  const eLang = normalizeEngineLang(lang);
  const lists = {
    hi: {
      upi_fraud: [
        'UPI पेमेंट / ट्रांज़ैक्शन का स्क्रीनशॉट',
        'बैंक से आया पैसा कटने का SMS',
        'ठग का मोबाइल नंबर / कॉल रिकॉर्डिंग',
        'बैंक स्टेटमेंट की कॉपी',
      ],
      police_refusal: [
        'थाने जाने की तारीख व समय का विवरण',
        'असली अपराध (UPI फ्रॉड आदि) का सबूत',
        '1930 / cybercrime.gov.in की पावती',
        'लिखित शिकायत की दो प्रतियाँ',
      ],
      consumer_dispute: [
        'पक्का GST बिल / इनवॉइस की कॉपी',
        'खराब सामान की फोटो / वीडियो',
        'दुकानदार से WhatsApp चैट या कॉल रिकॉर्ड',
        'वारंटी / गारंटी कार्ड',
      ],
      theft_crime: [
        'चोरी हुए सामान का बिल / RC (गाड़ी) / IMEI नंबर',
        'आस-पास के CCTV कैमरे की फुटेज / तारीख व समय',
        '112 पर की गई कॉल का रिकॉर्ड',
        'चश्मदीद गवाह का नाम व नंबर (यदि कोई हो)',
      ],
    },
    en: {
      upi_fraud: [
        'UPI Payment / Transaction Screenshot (with UTR)',
        'Bank Debit Alert SMS Screenshot',
        'Fraudster Phone Number / Call Log',
        'Bank Account Statement Copy',
      ],
      police_refusal: [
        'Timestamp & Details of Police Station Visit',
        'Primary Offence Proof (UPI / Bank Statement)',
        '1930 / cybercrime.gov.in Acknowledgement',
        'Signed Written Complaint Copy',
      ],
      consumer_dispute: [
        'Original Tax / GST Invoice Copy',
        'Photos / Video of Defective Product',
        'WhatsApp Chat / Refusal Proof from Seller',
        'Warranty / Guarantee Card',
      ],
      theft_crime: [
        'Purchase Bill / Vehicle RC / Mobile IMEI Number',
        'Nearby CCTV Camera Location & Time',
        '112 Emergency Call Log / Screenshot',
        'Eyewitness Contact Details (if any)',
      ],
    },
    hinglish: {
      upi_fraud: [
        'UPI Transaction Screenshot (UTR number ke saath)',
        'Bank SMS (Paise katne ka message)',
        'Fraudster ka Phone Number / Call Recording',
        'Bank Statement ki Copy',
      ],
      police_refusal: [
        'Thane jaane ki Date aur Time ka record',
        'Asli fraud ka proof (UPI / Bank SMS)',
        '1930 / cybercrime.gov.in complaint number',
        'Written complaint ki signed copy',
      ],
      consumer_dispute: [
        'Pakka GST Bill / Invoice ki copy',
        'Kharab product ki Photo / Video',
        'Dukandar se WhatsApp chat ya call record',
        'Warranty / Guarantee Card',
      ],
      theft_crime: [
        'Chori hue samaan ka Bill / RC / IMEI number',
        'Aas-paas ke CCTV camera ki location aur time',
        '112 emergency call ka screenshot',
        'Gawah (eyewitness) ka naam aur number',
      ],
    },
  };
  return (lists[eLang] || lists.en)[category] || lists.en.upi_fraud;
}

export function computeRiskAssessment(category, lang) {
  const eLang = normalizeEngineLang(lang);
  const assessments = {
    hi: {
      upi_fraud: {
        score: 94,
        level: 'CRITICAL — गोल्डन आवर अलर्ट',
        badgeColor: 'bg-red-600 text-white',
        summary: 'पैसे कटने के पहले 1–2 घंटे सबसे अहम हैं। तुरंत 1930 पर कॉल करने से रकम फ्रीज़ हो सकती है।',
        timeline: [
          'अभी (0–15 मिनट): 1930 पर कॉल करें और बैंक कस्टमर केयर से खाता/UPI ब्लॉक कराएँ।',
          'आज: cybercrime.gov.in पर स्क्रीनशॉट के साथ ऑनलाइन रिपोर्ट दर्ज करें।',
          '3 दिन के भीतर: अपने बैंक ब्रांच में लिखित विवाद पत्र (Dispute Form) जमा करें।',
        ],
      },
      police_refusal: {
        score: 88,
        level: 'HIGH — तत्काल SP/DCP एस्केलेशन',
        badgeColor: 'bg-orange-600 text-white',
        summary: 'BNSS धारा 173 के तहत पुलिस Zero FIR से मना नहीं कर सकती। तुरंत SP/DCP को भेजें।',
        timeline: [
          'अभी: नीचे दिया गया शिकायत पत्र कॉपी या प्रिंट करें।',
          'आज: थाने के SHO को लिखित में दें और रिसीविंग स्टैम्प लें (या 1930 पर कॉल करें)।',
          'यदि मना करें: यही पत्र रजिस्टर्ड डाक से जिला SP / DCP को BNSS 173(4) के तहत भेजें।',
        ],
      },
      consumer_dispute: {
        score: 72,
        level: 'MODERATE-HIGH — उपभोक्ता अधिकार',
        badgeColor: 'bg-amber-600 text-white',
        summary: 'पक्के बिल के साथ आप 100% रिफंड या बदलाव के हकदार हैं।',
        timeline: [
          'आज: 1915 (राष्ट्रीय उपभोक्ता हेल्पलाइन) पर कॉल करें।',
          '48 घंटे में: दुकानदार को नीचे दिया गया नोटिस WhatsApp/लिखित में भेजें।',
          '7 दिन में समाधान न होने पर: edaakhil.nic.in पर ऑनलाइन केस दर्ज करें।',
        ],
      },
      theft_crime: {
        score: 86,
        level: 'HIGH — तुरंत FIR व सबूत सुरक्षित करें',
        badgeColor: 'bg-red-600 text-white',
        summary: 'चोरी या अपराध में पहले 24 घंटे सबसे ज़रूरी हैं — CCTV मिटने से पहले पुलिस को सूचना दें।',
        timeline: [
          'अभी (0–15 मिनट): 112 पर कॉल करें; मोबाइल चोरी हो तो SIM बंद कराएँ और ceir.gov.in पर IMEI ब्लॉक करें।',
          'आज: नजदीकी थाने में जाकर नीचे दिया गया आवेदन दें और FIR की मुफ्त कॉपी (BNSS 173(2)) लें।',
          'यदि थाना टालमटोल करे: यही आवेदन Speed Post से SP / DCP को भेजें (BNSS 173(4))।',
        ],
      },
    },
    en: {
      upi_fraud: {
        score: 94,
        level: 'CRITICAL — Golden Hour Alert',
        badgeColor: 'bg-red-600 text-white',
        summary: 'The first 1–2 hours are critical to freeze stolen funds in the scammer’s account.',
        timeline: [
          'Next 15 mins: Dial 1930 immediately & alert your bank to lock UPI.',
          'Today: Upload UTR & screenshots at cybercrime.gov.in.',
          'Within 3 working days: Submit written dispute at your bank branch (RBI Zero Liability).',
        ],
      },
      police_refusal: {
        score: 88,
        level: 'HIGH — Escalate Under BNSS 173(4)',
        badgeColor: 'bg-orange-600 text-white',
        summary: 'Police cannot refuse Zero FIR on jurisdiction grounds under BNSS Section 173.',
        timeline: [
          'Now: Print or copy the formal Zero FIR letter below.',
          'Today: Submit to SHO & ask for a stamped acknowledgement (also dial 1930 if cyber fraud).',
          'If still refused: Send directly to SP / DCP via Registered Post under BNSS 173(4).',
        ],
      },
      consumer_dispute: {
        score: 72,
        level: 'MODERATE-HIGH — Strong Refund Claim',
        badgeColor: 'bg-amber-600 text-white',
        summary: 'With a valid bill, Consumer Protection Act 2019 strongly protects your refund right.',
        timeline: [
          'Today: Call National Consumer Helpline 1915.',
          'Within 48 hours: Share the formal notice below with the seller on WhatsApp/written.',
          'If unresolved in 7 days: File online at consumerhelpline.gov.in / e-Jagriti.',
        ],
      },
      theft_crime: {
        score: 86,
        level: 'HIGH — File FIR & Secure CCTV Immediately',
        badgeColor: 'bg-red-600 text-white',
        summary: 'The first 24 hours are vital in theft/assault cases before CCTV footage overwrites.',
        timeline: [
          'Next 15 mins: Dial 112; if a phone was stolen, block SIM & block IMEI on ceir.gov.in.',
          'Today: Submit the formal FIR letter below at the police station and collect your free FIR copy (BNSS 173(2)).',
          'If police delay: Send the same letter via Speed Post to SP / DCP under BNSS 173(4).',
        ],
      },
    },
    hinglish: {
      upi_fraud: {
        score: 94,
        level: 'CRITICAL — Golden Hour Alert',
        badgeColor: 'bg-red-600 text-white',
        summary: 'Fraud ke pehle 1–2 ghante sabse zaroori hain. Turant 1930 par call karne se paise freeze ho sakte hain.',
        timeline: [
          'Abhi (0–15 min): 1930 par call karein aur apne bank ko inform karein.',
          'Aaj: cybercrime.gov.in par screenshot ke saath complaint upload karein.',
          '3 din ke andar: Bank branch mein written dispute letter jama karein.',
        ],
      },
      police_refusal: {
        score: 88,
        level: 'HIGH — SP/DCP Escalation Zaroori',
        badgeColor: 'bg-orange-600 text-white',
        summary: 'BNSS Section 173 ke तहत police Zero FIR likhne se mana nahi kar sakti.',
        timeline: [
          'Abhi: Niche diya gaya formal letter print ya copy karein.',
          'Aaj: SHO ko dein aur receiving stamp lein (cyber case mein 1930 par bhi call karein).',
          'Agar phir bhi mana karein: Registered Post se SP/DCP ko bhejein (BNSS 173(4)).',
        ],
      },
      consumer_dispute: {
        score: 72,
        level: 'MODERATE-HIGH — Consumer Protection',
        badgeColor: 'bg-amber-600 text-white',
        summary: 'Pakke bill ke saath aapko refund ya replacement milne ka poora kanooni haq hai.',
        timeline: [
          'Aaj: 1915 (Consumer Helpline) par call karein.',
          '48 ghante mein: Dukandar ko yeh formal notice WhatsApp par bhejein.',
          '7 din mein hal na ho toh: consumerhelpline.gov.in par online complaint karein.',
        ],
      },
      theft_crime: {
        score: 86,
        level: 'HIGH — Turant FIR aur CCTV Save Karein',
        badgeColor: 'bg-red-600 text-white',
        summary: 'Chori ya crime ke pehle 24 ghante sabse zaroori hain — CCTV delete hone se pehle report karein.',
        timeline: [
          'Abhi (0–15 min): 112 par call karein; phone chori ho toh SIM block aur ceir.gov.in par IMEI block karein.',
          'Aaj: Thane mein niche diya gaya FIR letter dein aur free FIR copy (BNSS 173(2)) lein.',
          'Agar police mana kare: Registered Post se SP/DCP ko bhejein (BNSS 173(4)).',
        ],
      },
    },
  };

  return (assessments[eLang] || assessments.en)[category];
}

export function getDosAndDonts(category, lang) {
  const eLang = normalizeEngineLang(lang);
  const data = {
    hi: {
      upi_fraud: {
        dos: [
          'तुरंत 1930 पर कॉल करें और बैंक से अपना UPI/खाता अस्थायी रूप से ब्लॉक कराएँ।',
          'UTR नंबर, ट्रांज़ैक्शन स्क्रीनशॉट और ठग का नंबर सुरक्षित रखें।',
          '3 दिन के भीतर बैंक में लिखित शिकायत (Dispute Form) देकर रिसीविंग लें।',
        ],
        donts: [
          'गूगल से मिले किसी अनजान "कस्टमर केयर" नंबर पर दोबारा कॉल न करें।',
          'रिफंड पाने के नाम पर कोई नया OTP, PIN या AnyDesk/TeamViewer ऐप डाउनलोड न करें।',
          'पैसे जाने के बाद इंतजार न करें — हर मिनट कीमती है।',
        ],
      },
      police_refusal: {
        dos: [
          'थाने में लिखित शिकायत की 2 कॉपी ले जाएँ और दूसरी कॉपी पर मुहर (Receiving Stamp) लगवाएँ।',
          'यदि थाना मना करे तो Speed Post से जिला SP/DCP को भेजें और डाक की रसीद संभालें।',
          'BNSS धारा 173(1) के तहत Zero FIR लिखने का शांत लेकिन पक्का अनुरोध करें।',
        ],
        donts: [
          'थाने में बिना रिसीविंग लिए खाली हाथ वापस न आएँ और न ही बहस/झगड़ा करें।',
          '"मामला दूसरे इलाके का है" कहकर टालने पर हार न मानें।',
        ],
      },
      consumer_dispute: {
        dos: [
          'पक्का GST बिल, वारंटी कार्ड और खराब सामान की साफ़ फोटो/वीडियो संभाल कर रखें।',
          '1915 पर कॉल करें और दुकानदार को लिखित WhatsApp/ईमेल नोटिस भेजें।',
        ],
        donts: [
          'दुकानदार को मूल (Original) बिल कभी वापस न दें — हमेशा फोटोकॉपी दें।',
          'बिना पक्की रसीद के सामान रिपेयर के लिए न छोड़ें।',
        ],
      },
      theft_crime: {
        dos: [
          'तुरंत 112 पर कॉल करें ताकि समय और स्थान का सरकारी रिकॉर्ड बन जाए।',
          'आस-पास की दुकानों/घरों के CCTV कैमरों की फुटेज तुरंत मोबाइल में सेव करें।',
          'मोबाइल चोरी होने पर SIM बंद कराएँ और ceir.gov.in पर IMEI ब्लॉक करें।',
        ],
        donts: [
          'चोरी सिर्फ "गुमशुदगी (Missing Report)" में न लिखवाएँ — साफ "चोरी (Theft / BNS 303)" की FIR माँगें।',
          'चोरी के सबूत या घटना स्थल से छेड़छाड़ न करें।',
        ],
      },
    },
    en: {
      upi_fraud: {
        dos: [
          'Immediately call 1930 and ask your bank to freeze/block your compromised UPI/account.',
          'Save the UTR number, payment screenshot, and fraudster’s phone number.',
          'Submit a written dispute at your bank branch within 3 working days.',
        ],
        donts: [
          'Never search Google for customer care numbers or install AnyDesk/screen-sharing apps.',
          'Never enter your UPI PIN or OTP to "receive" a refund.',
        ],
      },
      police_refusal: {
        dos: [
          'Carry 2 copies of your written complaint and get a stamped receipt on your copy.',
          'If refused, send via Speed Post to the SP/DCP under BNSS Sec 173(4).',
        ],
        donts: [
          'Do not leave the police station without a written acknowledgement.',
          'Do not accept "wrong jurisdiction" as a valid refusal — Zero FIR is mandatory.',
        ],
      },
      consumer_dispute: {
        dos: [
          'Keep your original GST invoice, warranty card, and defect photos/videos safe.',
          'Call 1915 and send a written notice on WhatsApp/email.',
        ],
        donts: [
          'Never hand over your original bill to the shopkeeper — give a photocopy.',
          'Do not leave the product for repair without a signed job-sheet.',
        ],
      },
      theft_crime: {
        dos: [
          'Dial 112 immediately to create an official timestamped emergency record.',
          'Request nearby shops/houses to save CCTV footage before it overwrites.',
          'If a phone was stolen, block the SIM and block IMEI at ceir.gov.in.',
        ],
        donts: [
          'Do not settle for a "Lost/Missing Article" report when it was actual Theft (BNS Sec 303).',
          'Do not disturb the crime scene before police inspection if major property is stolen.',
        ],
      },
    },
    hinglish: {
      upi_fraud: {
        dos: [
          'Turant 1930 par call karein aur bank se UPI/account block karayein.',
          'UTR number, screenshot aur fraudster ka number save rakhein.',
          '3 din ke andar bank mein written dispute form dekar receiving lein.',
        ],
        donts: [
          'Refund ke naam par koi OTP, UPI PIN ya AnyDesk app na dalein.',
          'Google se anjaan customer care number par call na karein.',
        ],
      },
      police_refusal: {
        dos: [
          'Written complaint ki 2 copy le jayein aur apni copy par receiving stamp lagwayein.',
          'Mana karein toh Speed Post se SP/DCP ko bhejein (BNSS Sec 173(4)).',
        ],
        donts: [
          'Bina receiving liye khali haath thane se wapas na aayein.',
          '"Hamare area ka case nahi hai" bolne par haar na maanein — Zero FIR aapka haq hai.',
        ],
      },
      consumer_dispute: {
        dos: [
          'Pakka GST bill, warranty card aur kharab product ki photo/video safe rakhein.',
          '1915 par call karein aur seller ko WhatsApp/email notice bhejein.',
        ],
        donts: [
          'Original bill kabhi dukandar ko wapas na dein — hamesha photocopy dein.',
          'Bina slip/job-sheet liye product repair ke liye na chhodein.',
        ],
      },
      theft_crime: {
        dos: [
          'Turant 112 par call karein taaki police record ban jaye.',
          'Aas-paas ke CCTV camera ki footage delete hone se pehle phone mein save karein.',
          'Phone chori ho toh SIM band karayein aur ceir.gov.in par IMEI block karein.',
        ],
        donts: [
          'Chori ko sirf "Gumshudgi (Missing)" mein na likhwayein — BNS 303 ke तहत Theft FIR maangein.',
          'Saboot ya jagah se chhed-chhad na karein.',
        ],
      },
    },
  };
  return (data[eLang] || data.en)[category] || data.en.upi_fraud;
}

export function generateLegalAnalysis(
  rawText,
  answers,
  lang,
  user = null,
  selectedEvidence = []
) {
  const text = sanitizeInput(rawText);
  const category = detectCaseCategory(text);
  const eLang = normalizeEngineLang(lang);

  const dateTime = sanitizeInput(answers.dateTime) || '[Date & Time of Incident]';
  const stationCity = sanitizeInput(answers.stationCity) || '[Police Station & City Name]';
  const amount = sanitizeInput(answers.amount) || '[Amount / Product Details]';
  const reference = sanitizeInput(answers.reference) || '[Transaction ID / Shop / Officer Details]';
  const todayStr = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const applicantName = user?.name ? sanitizeInput(user.name) : '[आपका पूरा नाम / Your Name]';
  const applicantPhone = user?.phone ? sanitizeInput(user.phone) : '[मोबाइल नंबर / Phone]';
  const applicantEmail = user?.email ? sanitizeInput(user.email) : '';

  const categories = {
    hi: {
      upi_fraud: 'साइबर फ्रॉड और UPI ठगी (Cyber Fraud / UPI Scam)',
      police_refusal: 'पुलिस द्वारा FIR से इनकार / साइबर फ्रॉड (Police Inaction & Refusal to File FIR)',
      consumer_dispute: 'उपभोक्ता विवाद / खराब उत्पाद (Consumer Dispute & Defective Product)',
      theft_crime: 'चोरी / आपराधिक घटना (Theft / Criminal Offence — BNS 303)',
    },
    en: {
      upi_fraud: 'Cyber Fraud / Online UPI Scam',
      police_refusal: 'Police Inaction / Refusal to Register FIR (with Cyber Fraud)',
      consumer_dispute: 'Consumer Dispute / Defective Product & Refund Denial',
      theft_crime: 'Theft / Criminal Offence (BNS Section 303)',
    },
    hinglish: {
      upi_fraud: 'Cyber Fraud / Online UPI Scam',
      police_refusal: 'Police Inaction / FIR Likhne se Mana (with Cyber Fraud)',
      consumer_dispute: 'Consumer Dispute / Defective Product & No Refund',
      theft_crime: 'Chori / Criminal Case (Theft — BNS Section 303)',
    },
  };

  const rightsContent = {
    hi: {
      upi_fraud: [
        {
          law: 'राष्ट्रीय साइबर क्राइम हेल्पलाइन 1930 और cybercrime.gov.in',
          detail:
            'फ्रॉड के पहले 1–2 घंटे ("गोल्डन आवर") में 1930 पर कॉल करने से ठग के बैंक खाते में पैसे तुरंत फ्रीज़ किए जा सकते हैं।',
        },
        {
          law: 'BNSS धारा 173 (जीरो FIR और अनिवार्य पंजीकरण)',
          detail:
            'भारतीय नागरिक सुरक्षा संहिता (BNSS) की धारा 173 के तहत आप देश के किसी भी थाने में "Zero FIR" दर्ज करा सकते हैं, चाहे घटना कहीं भी हुई हो।',
        },
        {
          law: 'RBI ज़ीरो-लायबिलिटी सर्कुलर (Zero Liability Protection)',
          detail:
            'यदि आप 3 कार्य-दिवसों के भीतर अपने बैंक को अनधिकृत डिजिटल लेनदेन की सूचना देते हैं, तो बैंक जांच के बाद आपका नुकसान सीमित करने के लिए बाध्य है।',
        },
      ],
      police_refusal: [
        {
          law: 'BNSS धारा 173(1) — Zero FIR का अधिकार',
          detail:
            'कोई भी थाना प्रभारी क्षेत्राधिकार (jurisdiction) का बहाना बनाकर FIR लिखने से मना नहीं कर सकता। उन्हें Zero FIR दर्ज कर संबंधित थाने को भेजना अनिवार्य है।',
        },
        {
          law: 'BNSS धारा 173(4) — SP / DCP से सीधी शिकायत',
          detail:
            'यदि थाना प्रभारी FIR दर्ज करने से मना करते हैं, तो आप लिखित शिकायत सीधे पुलिस अधीक्षक (SP/DCP) को रजिस्टर्ड डाक या व्यक्तिगत रूप से दे सकते हैं।',
        },
        {
          law: 'राष्ट्रीय साइबर हेल्पलाइन 1930 और e-FIR',
          detail:
            'आप बिना थाने जाए 1930 पर कॉल करके या cybercrime.gov.in पर ऑनलाइन शिकायत दर्ज कर सकते हैं, जिससे तुरंत बैंक खाता फ्रीज़ होता है।',
        },
      ],
      consumer_dispute: [
        {
          law: 'उपभोक्ता संरक्षण अधिनियम 2019 (Consumer Protection Act, 2019 — धारा 2(9))',
          detail:
            'खराब सामान बेचने या रिफंड/बदलाव से मना करने पर आपको कानूनी तौर पर रिफंड, नया सामान और मुआवज़ा पाने का पूरा अधिकार है।',
        },
        {
          law: 'राष्ट्रीय उपभोक्ता हेल्पलाइन 1915 (NCH / e-Jagriti पोर्टल)',
          detail:
            'आप टोल-फ्री नंबर 1915 पर कॉल करके या consumerhelpline.gov.in पर घर बैठे बिना वकील के शिकायत दर्ज कर सकते हैं।',
        },
        {
          law: 'BNSS धारा 173 (यदि जानबूझकर धोखाधड़ी हुई हो)',
          detail:
            'यदि दुकानदार ने नकली सामान बेचा या जानबूझकर ठगी की है, तो आप नजदीकी थाने में धोखाधड़ी की शिकायत भी दर्ज करा सकते हैं।',
        },
      ],
      theft_crime: [
        {
          law: 'BNS धारा 303 / 305 (चोरी का अपराध — पहले IPC 379/380)',
          detail:
            'चोरी एक संज्ञेय (Cognizable) अपराध है जिसमें पुलिस को तुरंत FIR दर्ज कर जांच और बरामदगी करनी होती है।',
        },
        {
          law: 'BNSS धारा 173 (अनिवार्य FIR, Zero FIR और मुफ्त कॉपी)',
          detail:
            'आप किसी भी थाने में Zero FIR दर्ज करा सकते हैं और कानून के तहत आपको FIR की एक कॉपी बिल्कुल मुफ्त मिलनी चाहिए।',
        },
        {
          law: 'आपातकालीन 112 एवं CEIR पोर्टल (ceir.gov.in)',
          detail:
            'मोबाइल चोरी होने पर FIR नंबर से ceir.gov.in पर फोन का IMEI ब्लॉक करने से चोर फोन का इस्तेमाल नहीं कर सकता।',
        },
      ],
    },
    en: {
      upi_fraud: [
        {
          law: 'National Cyber Crime Helpline 1930 & cybercrime.gov.in',
          detail:
            'Calling 1930 immediately helps freeze the fraudster’s receiving bank account before the stolen money is withdrawn.',
        },
        {
          law: 'BNSS Section 173 (Mandatory FIR & Zero FIR)',
          detail:
            'Under Bharatiya Nagarik Suraksha Sanhita (BNSS) Section 173, police must register a Zero FIR at any police station regardless of where the scammer is located.',
        },
        {
          law: 'RBI Zero-Liability Circular & Bank Dispute',
          detail:
            'Reporting unauthorized electronic transactions to your bank within 3 working days protects your rights and initiates a formal chargeback/dispute.',
        },
      ],
      police_refusal: [
        {
          law: 'BNSS Section 173(1) — Right to Zero FIR',
          detail:
            'Police cannot refuse to register an FIR citing jurisdiction limits. They are legally bound to record a Zero FIR and transfer it to the concerned station.',
        },
        {
          law: 'BNSS Section 173(4) — Escalation to SP / DCP',
          detail:
            'If the Station House Officer (SHO) refuses to file your FIR, you can send your written complaint directly to the Superintendent of Police (SP/DCP).',
        },
        {
          law: 'National Cyber Helpline 1930 & cybercrime.gov.in',
          detail:
            'You do not need to wait for local police: dial 1930 or file online at cybercrime.gov.in to freeze the fraudulent transaction immediately.',
        },
      ],
      consumer_dispute: [
        {
          law: 'Consumer Protection Act, 2019 (Section 2(9) Rights)',
          detail:
            'You have the legal right to seek replacement, full refund, and compensation for defective goods or unfair trade practices.',
        },
        {
          law: 'National Consumer Helpline 1915 & e-Jagriti / E-Daakhil',
          detail:
            'File a free complaint by calling 1915 or online at consumerhelpline.gov.in without needing a lawyer.',
        },
        {
          law: 'BNSS Section 173 (Criminal Cheating Remedy)',
          detail:
            'If the seller knowingly sold counterfeit goods or committed deliberate fraud, you can also file a police complaint under BNSS Section 173.',
        },
      ],
      theft_crime: [
        {
          law: 'BNS Section 303 / 305 (Theft — replaces IPC 379/380)',
          detail:
            'Theft is a cognizable offence; police are legally bound to register an FIR immediately and investigate recovery.',
        },
        {
          law: 'BNSS Section 173 (Mandatory Zero FIR & Free Copy)',
          detail:
            'You can register a Zero FIR at any police station and are entitled to a free copy of the FIR under BNSS Sec 173(2).',
        },
        {
          law: 'Emergency 112 & CEIR IMEI Blocking (ceir.gov.in)',
          detail:
            'If a mobile phone was stolen, block its IMEI on ceir.gov.in using your FIR/complaint number so it cannot be misused.',
        },
      ],
    },
    hinglish: {
      upi_fraud: [
        {
          law: 'National Cyber Helpline 1930 & cybercrime.gov.in',
          detail:
            'Fraud ke turant baad 1930 par call karne se fraudster ke bank account mein paise freeze ho sakte hain.',
        },
        {
          law: 'BNSS Section 173 (Zero FIR ka Adhikar)',
          detail:
            'Naye kanoon BNSS Section 173 ke तहत aap kisi bhi najdeeki thane mein Zero FIR likhwa sakte hain — area ki koi rok nahi hai.',
        },
        {
          law: 'RBI Zero-Liability Rule (Bank Protection)',
          detail:
            '3 working days ke andar apne bank ko inform karne par aapki zimmedari kam hoti hai aur bank ko dispute raise karna padta hai.',
        },
      ],
      police_refusal: [
        {
          law: 'BNSS Section 173(1) — Police FIR se Mana Nahi Kar Sakti',
          detail:
            'Koi bhi police station "hamare area ka case nahi hai" bolkar FIR se mana nahi kar sakta. Unhe Zero FIR likhni hi hogi.',
        },
        {
          law: 'BNSS Section 173(4) — SP / DCP ko Seedhi Shikayat',
          detail:
            'Agar SHO FIR likhne se mana karein, toh aap apni written complaint seedhe SP (Superintendent of Police) ya DCP ko bhej sakte hain.',
        },
        {
          law: 'National Cyber Helpline 1930 & cybercrime.gov.in',
          detail:
            'Thane ke chakkar lagane ke saath-saath turant 1930 par call karein taaki fraudster ka account freeze ho sake.',
        },
      ],
      consumer_dispute: [
        {
          law: 'Consumer Protection Act, 2019 (Section 2(9))',
          detail:
            'Kharab product dene ya refund se mana karne par aapko kanooni taur par replacement, full refund aur harjana maangne ka haq hai.',
        },
        {
          law: 'National Consumer Helpline 1915 & e-Jagriti Portal',
          detail:
            'Aap bina wakeel ke 1915 par call karke ya consumerhelpline.gov.in par online complaint file kar sakte hain.',
        },
        {
          law: 'BNSS Section 173 (Agar Jaan-boojhkar Dhokhadhadi Hui Ho)',
          detail:
            'Agar dukandar ne nakli maal diya ya cheating ki hai, toh aap najdeeki thane mein bhi complaint de sakte hain.',
        },
      ],
      theft_crime: [
        {
          law: 'BNS Section 303 / 305 (Chori ka Kanoon)',
          detail:
            'Chori ek gambhir (cognizable) apradh hai — police ko turant FIR likhkar jaanch aur samaan baramad karne ki koshish karni hogi.',
        },
        {
          law: 'BNSS Section 173 (Zero FIR aur Free FIR Copy)',
          detail:
            'Aap kisi bhi najdeeki thane mein Zero FIR likhwa sakte hain aur aapko FIR ki muft copy milne ka poora haq hai.',
        },
        {
          law: '112 Emergency & CEIR Portal (ceir.gov.in)',
          detail:
            'Phone chori hone par FIR number se ceir.gov.in par IMEI block karein taaki chor phone na chala sake.',
        },
      ],
    },
  };

  const draft = buildFormalLetter({
    category,
    lang: eLang,
    text,
    dateTime,
    stationCity,
    amount,
    reference,
    todayStr,
    applicantName,
    applicantPhone,
    applicantEmail,
    selectedEvidence,
  });

  return {
    category,
    categoryLabel: (categories[eLang] || categories.en)[category],
    rights: (rightsContent[eLang] || rightsContent.en)[category],
    risk: computeRiskAssessment(category, eLang),
    dosAndDonts: getDosAndDonts(category, eLang),
    evidenceOptions: getEvidenceChecklist(category, eLang),
    draft,
  };
}

function buildFormalLetter({
  category,
  lang,
  text,
  dateTime,
  stationCity,
  amount,
  reference,
  todayStr,
  applicantName,
  applicantPhone,
  applicantEmail,
  selectedEvidence,
}) {
  const enclosuresBlock =
    selectedEvidence.length > 0
      ? `\n${lang === 'hi' ? 'संलग्न सबूत (Enclosures)' : 'Enclosures Attached'}:\n${selectedEvidence
          .map((item, i) => `${i + 1}. ${item}`)
          .join('\n')}\n`
      : '';

  const sigBlock =
    lang === 'hi'
      ? `भवदीय,
नाम: ${applicantName}
मोबाइल नंबर: ${applicantPhone}${applicantEmail ? `\nईमेल: ${applicantEmail}` : ''}
पता: [आपका पूरा पता]
हस्ताक्षर: ___________________`
      : `Yours faithfully,
Name: ${applicantName}
Phone: ${applicantPhone}${applicantEmail ? `\nEmail: ${applicantEmail}` : ''}
Address: [Your Address]
Signature: ___________________`;

  if (category === 'consumer_dispute') {
    if (lang === 'hi') {
      return `सेवा में,
जिला उपभोक्ता विवाद प्रतितोष आयोग / राष्ट्रीय उपभोक्ता हेल्पलाइन (1915)
शहर: ${stationCity}
दिनांक: ${todayStr}

विषय: खराब उत्पाद की बिक्री और रिफंड/बदलाव से इनकार के विरुद्ध औपचारिक शिकायत (उपभोक्ता संरक्षण अधिनियम, 2019)

महोदय/महोदया,

मैं आपका ध्यान निम्नलिखित उपभोक्ता शिकायत की ओर आकर्षित करना चाहता/चाहती हूँ:

1. घटना एवं खरीद विवरण:
- उत्पाद एवं राशि: ${amount}
- दिनांक व समय: ${dateTime}
- विक्रेता / दुकान का विवरण: ${reference}

2. समस्या का विवरण:
${text}

3. अनुरोधित कार्रवाई:
उपभोक्ता संरक्षण अधिनियम, 2019 की धारा 2(9) के तहत, कृपया विक्रेता को खराब उत्पाद को तुरंत बदलने या पूरी राशि (ब्याज सहित) वापस करने तथा मानसिक/आर्थिक परेशानी का उचित मुआवज़ा देने का निर्देश दें।
${enclosuresBlock}
${sigBlock}`;
    }

    return `To,
The President, District Consumer Disputes Redressal Commission /
National Consumer Helpline (1915)
City: ${stationCity}
Date: ${todayStr}

Subject: Formal Consumer Complaint for Defective Product & Refusal of Refund under Consumer Protection Act, 2019

Respected Sir/Madam,

I am writing to file a formal complaint against the seller/service provider for supplying a defective product and refusing a rightful refund/replacement:

1. Purchase & Incident Details:
- Product & Amount Paid: ${amount}
- Date & Time: ${dateTime}
- Seller / Shop Details: ${reference}

2. Statement of Facts:
${text}

3. Requested Action:
Under the Consumer Protection Act, 2019 (Section 2(9)), I respectfully request that the seller be directed to immediately provide a full refund or defect-free replacement along with appropriate compensation for harassment and loss.
${enclosuresBlock}
${sigBlock}`;
  }

  if (category === 'police_refusal') {
    if (lang === 'hi') {
      return `सेवा में,
थाना प्रभारी (SHO) — ${stationCity}
(प्रतिलिपि: पुलिस अधीक्षक / SP महोदय, BNSS धारा 173(4) के अंतर्गत)
दिनांक: ${todayStr}

विषय: BNSS धारा 173 के तहत संज्ञेय अपराध / साइबर फ्रॉड की Zero FIR दर्ज करने हेतु औपचारिक आवेदन

महोदय/महोदया,

मैं आपके संज्ञान में लाना चाहता/चाहती हूँ कि मेरे साथ हुए अपराध की रिपोर्ट दर्ज कराने के लिए मैं थाने आया/आई था, परंतु मेरी FIR दर्ज करने से इनकार किया गया।

1. घटना का विवरण:
- दिनांक व समय: ${dateTime}
- पुलिस स्टेशन व शहर: ${stationCity}
- नुकसान की राशि / अपराध: ${amount}
- संबंधित अधिकारी / ट्रांज़ैक्शन संदर्भ: ${reference}

2. शिकायत का विवरण:
${text}

3. कानूनी प्रावधान एवं अनुरोधित कार्रवाई:
भारतीय नागरिक सुरक्षा संहिता (BNSS), 2023 की धारा 173(1) के तहत क्षेत्राधिकार की परवाह किए बिना Zero FIR दर्ज करना अनिवार्य है। कृपया तुरंत मेरी FIR दर्ज कर राष्ट्रीय साइबर हेल्पलाइन (1930) से समन्वय कर फ्रॉड की राशि फ्रीज़ करने की कार्रवाई करें।
${enclosuresBlock}
${sigBlock}`;
    }

    return `To,
The Station House Officer (SHO) / Cyber Crime Cell
Police Station: ${stationCity}
(Copy to: Superintendent of Police / DCP under BNSS Section 173(4))
Date: ${todayStr}

Subject: Formal Request for Immediate Registration of Zero FIR under BNSS Section 173 & Cyber Fraud Action

Respected Sir/Madam,

I respectfully submit this formal complaint regarding a cognizable offence / cyber fraud, and request immediate registration of an FIR under Section 173 of the Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023:

1. Incident Details:
- Date & Time: ${dateTime}
- Police Station & City: ${stationCity}
- Amount / Offence: ${amount}
- Reference / Officer / Transaction ID: ${reference}

2. Statement of Incident:
${text}

3. Requested Action:
As per BNSS Section 173(1), police cannot refuse FIR registration on jurisdictional grounds and must record a Zero FIR. Kindly register my FIR immediately, provide a free copy of the FIR, and coordinate with National Cyber Crime Helpline 1930 to freeze the fraudulent funds.
${enclosuresBlock}
${sigBlock}`;
  }

  if (category === 'theft_crime') {
    if (lang === 'hi') {
      return `सेवा में,
थाना प्रभारी (SHO)
थाना एवं शहर: ${stationCity}
दिनांक: ${todayStr}

विषय: BNS धारा 303 एवं BNSS धारा 173 के अंतर्गत चोरी की FIR दर्ज करने हेतु आवेदन

महोदय/महोदया,

मैं आपके संज्ञान में निम्नलिखित चोरी / आपराधिक घटना की रिपोर्ट दर्ज कराना चाहता/चाहती हूँ:

1. घटना का विवरण:
- चोरी हुआ सामान व अनुमानित कीमत: ${amount}
- घटना की दिनांक व समय: ${dateTime}
- IMEI / गाड़ी नंबर / घटना स्थल व CCTV विवरण: ${reference}
- नजदीकी थाना व शहर: ${stationCity}

2. घटना का विवरण:
${text}

3. अनुरोधित कार्रवाई:
कृपया भारतीय न्याय संहिता (BNS) की धारा 303 एवं BNSS धारा 173 के तहत तुरंत मेरी FIR दर्ज करें, मुझे FIR की निःशुल्क प्रति प्रदान करें, तथा आसपास के CCTV फुटेज की जांच कर चोरी हुए सामान की बरामदगी की कार्रवाई करें।
${enclosuresBlock}
${sigBlock}`;
    }

    return `To,
The Station House Officer (SHO)
Police Station: ${stationCity}
Date: ${todayStr}

Subject: Formal Complaint for Registration of Theft FIR under BNS Section 303 & BNSS Section 173

Respected Sir/Madam,

I respectfully submit this complaint to report an incident of theft / criminal offence and request immediate registration of an FIR:

1. Incident Details:
- Stolen Property & Estimated Value: ${amount}
- Date & Time of Incident: ${dateTime}
- IMEI / Vehicle No. / Spot & CCTV Details: ${reference}
- Police Station & City: ${stationCity}

2. Statement of Incident:
${text}

3. Requested Action:
Kindly register an FIR under Section 303 of the Bharatiya Nyaya Sanhita (BNS), 2023 and Section 173 of BNSS, provide me a free copy of the FIR under BNSS Section 173(2), preserve nearby CCTV footage, and initiate recovery of the stolen property.
${enclosuresBlock}
${sigBlock}`;
  }

  if (lang === 'hi') {
    return `सेवा में,
थाना प्रभारी (SHO) / साइबर क्राइम सेल
थाना एवं शहर: ${stationCity}
दिनांक: ${todayStr}

विषय: ऑनलाइन UPI फ्रॉड के संबंध में BNSS धारा 173 एवं हेल्पलाइन 1930 के तहत FIR दर्ज करने हेतु आवेदन

महोदय/महोदया,

मैं ऑनलाइन UPI धोखाधड़ी की निम्नलिखित घटना की रिपोर्ट दर्ज कराना चाहता/चाहती हूँ:

1. घटना का विवरण:
- दिनांक व समय: ${dateTime}
- नुकसान की राशि व बैंक/UPI: ${amount}
- UTR / ट्रांज़ैक्शन ID / संदिग्ध नंबर: ${reference}
- नजदीकी थाना व शहर: ${stationCity}

2. घटना का पूरा विवरण:
${text}

3. अनुरोधित कार्रवाई:
कृपया BNSS धारा 173 के तहत मेरी शिकायत (Zero FIR / साइबर FIR) तुरंत दर्ज करें, राष्ट्रीय साइबर क्राइम हेल्पलाइन 1930 के माध्यम से संबंधित खाते को फ्रीज़ करें और मेरी राशि वापस दिलाने की आवश्यक कानूनी कार्रवाई करें।
${enclosuresBlock}
${sigBlock}`;
  }

  return `To,
The Station House Officer (SHO) / Cyber Crime Cell
Police Station: ${stationCity}
Date: ${todayStr}

Subject: Formal Complaint Regarding Online UPI Fraud — Request for FIR under BNSS Section 173 & Action via Helpline 1930

Respected Sir/Madam,

I am writing to report an incident of unauthorized online UPI financial fraud and request immediate legal action:

1. Incident Details:
- Date & Time: ${dateTime}
- Amount Lost & Bank/UPI: ${amount}
- Transaction / UTR ID / Suspect Contact: ${reference}
- Nearest Police Station & City: ${stationCity}

2. Statement of Incident:
${text}

3. Requested Action:
Kindly register my complaint immediately under BNSS Section 173 (including Zero FIR if applicable), coordinate with National Cyber Crime Helpline 1930 to freeze the fraudster's account, and initiate recovery of my hard-earned money.
${enclosuresBlock}
${sigBlock}`;
}
