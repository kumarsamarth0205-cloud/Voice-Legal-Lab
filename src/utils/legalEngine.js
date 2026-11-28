/**
 * Client-side legal intake analyzer for Indian citizens.
 * Classifies spoken/written issues into Cyber Fraud, Police Inaction / Refusal to File FIR,
 * or Consumer Dispute, and generates localized legal rights + ready-to-submit complaint drafts.
 */

export function detectCaseCategory(text = '') {
  const lower = text.toLowerCase();

  const policeKeywords = [
    'fir',
    'police',
    'thana',
    'थाना',
    'पुलिस',
    'रिपोर्ट',
    'मना',
    'refus',
    'daroga',
    'दरोगा',
    'sho',
    'inaction',
    'nahi likh',
    'नहीं लिख',
    'लिखवाने',
  ];

  const consumerKeywords = [
    'product',
    'defective',
    'refund',
    'warranty',
    'shopkeeper',
    'shop',
    'dukandar',
    'दुकान',
    'सामान',
    'खराब',
    'रिफंड',
    'वापस',
    'बिल',
    'bill',
    'broken',
    'screen',
    'smartphone',
    'phone liya',
    'consumer',
    'replace',
    'exchange',
    'गारंटी',
  ];

  const cyberKeywords = [
    'upi',
    'fraud',
    'scam',
    'gpay',
    'phonepe',
    'paytm',
    'otp',
    'qr',
    'bank',
    'debited',
    'kat gaye',
    'कट गए',
    'फ्रॉड',
    'ठगी',
    'धोखाधड़ी',
    'लिंक',
    'link',
    'cyber',
    'साइबर',
    'खाते से',
  ];

  const hasPolice = policeKeywords.some((kw) => lower.includes(kw));
  const hasConsumer = consumerKeywords.some((kw) => lower.includes(kw));
  const hasCyber = cyberKeywords.some((kw) => lower.includes(kw));

  if (hasPolice) return 'police_refusal';
  if (hasConsumer && !hasCyber) return 'consumer_dispute';
  if (hasCyber) return 'upi_fraud';
  if (hasConsumer) return 'consumer_dispute';
  return 'upi_fraud';
}

export function getFollowUpQuestions(category, lang) {
  const questionsByLang = {
    hi: {
      common: [
        {
          id: 'dateTime',
          label: 'घटना की तारीख और समय क्या था?',
          placeholder: 'जैसे: 27 नवंबर, शाम 6:30 बजे',
        },
        {
          id: 'stationCity',
          label: 'नजदीकी पुलिस स्टेशन (थाना) और शहर का नाम?',
          placeholder: 'जैसे: कोतवाली थाना, जयपुर',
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
    },
    en: {
      common: [
        {
          id: 'dateTime',
          label: 'Date and approximate time of the incident?',
          placeholder: 'e.g., 27 Nov 2026, around 6:30 PM',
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
    },
    hinglish: {
      common: [
        {
          id: 'dateTime',
          label: 'Ghatna ki tarikh (date) aur time kya tha?',
          placeholder: 'Jaise: 27 Nov, shaam 6:30 baje',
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
    },
  };

  const set = questionsByLang[lang] || questionsByLang.en;
  return [...set.common, ...(set[category] || set.upi_fraud)];
}

export function generateLegalAnalysis(text, answers, lang) {
  const category = detectCaseCategory(text);
  const dateTime = answers.dateTime?.trim() || '[Date & Time of Incident]';
  const stationCity = answers.stationCity?.trim() || '[Police Station & City Name]';
  const amount = answers.amount?.trim() || '[Amount / Product Details]';
  const reference = answers.reference?.trim() || '[Transaction ID / Shop / Officer Details]';
  const todayStr = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const categories = {
    hi: {
      upi_fraud: 'साइबर फ्रॉड और UPI ठगी (Cyber Fraud / UPI Scam)',
      police_refusal: 'पुलिस द्वारा FIR से इनकार / साइबर फ्रॉड (Police Inaction & Refusal to File FIR)',
      consumer_dispute: 'उपभोक्ता विवाद / खराब उत्पाद (Consumer Dispute & Defective Product)',
    },
    en: {
      upi_fraud: 'Cyber Fraud / Online UPI Scam',
      police_refusal: 'Police Inaction / Refusal to Register FIR (with Cyber Fraud)',
      consumer_dispute: 'Consumer Dispute / Defective Product & Refund Denial',
    },
    hinglish: {
      upi_fraud: 'Cyber Fraud / Online UPI Scam',
      police_refusal: 'Police Inaction / FIR Likhne se Mana (with Cyber Fraud)',
      consumer_dispute: 'Consumer Dispute / Defective Product & No Refund',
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
            'आप टोल-फ्री नंबर 1915 पर कॉल करके या edaakhil.nic.in / consumerhelpline.gov.in पर घर बैठे बिना वकील के शिकायत दर्ज कर सकते हैं।',
        },
        {
          law: 'BNSS धारा 173 (यदि जानबूझकर धोखाधड़ी हुई हो)',
          detail:
            'यदि दुकानदार ने नकली सामान बेचा या जानबूझकर ठगी की है, तो आप नजदीकी थाने में धोखाधड़ी की शिकायत भी दर्ज करा सकते हैं।',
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
    },
  };

  const draft = buildFormalLetter({
    category,
    lang,
    text,
    dateTime,
    stationCity,
    amount,
    reference,
    todayStr,
  });

  return {
    category,
    categoryLabel: (categories[lang] || categories.en)[category],
    rights: (rightsContent[lang] || rightsContent.en)[category],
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
}) {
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
${text.trim()}

3. अनुरोधित कार्रवाई:
उपभोक्ता संरक्षण अधिनियम, 2019 की धारा 2(9) के तहत, कृपया विक्रेता को खराब उत्पाद को तुरंत बदलने या पूरी राशि (ब्याज सहित) वापस करने तथा मानसिक/आर्थिक परेशानी का उचित मुआवज़ा देने का निर्देश दें।

भवदीय,
नाम: [आपका पूरा नाम]
मोबाइल नंबर: [आपका मोबाइल नंबर]
पता: [आपका पूरा पता]
हस्ताक्षर: ___________________`;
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
${text.trim()}

3. Requested Action:
Under the Consumer Protection Act, 2019 (Section 2(9)), I respectfully request that the seller be directed to immediately provide a full refund or defect-free replacement along with appropriate compensation for harassment and loss.

Yours faithfully,
Name: [Your Full Name]
Phone: [Your Mobile Number]
Address: [Your Address]
Signature: ___________________`;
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
${text.trim()}

3. कानूनी प्रावधान एवं अनुरोधित कार्रवाई:
भारतीय नागरिक सुरक्षा संहिता (BNSS), 2023 की धारा 173(1) के तहत क्षेत्राधिकार की परवाह किए बिना Zero FIR दर्ज करना अनिवार्य है। कृपया तुरंत मेरी FIR दर्ज कर राष्ट्रीय साइबर हेल्पलाइन (1930) से समन्वय कर फ्रॉड की राशि फ्रीज़ करने की कार्रवाई करें।

भवदीय,
नाम: [आपका पूरा नाम]
मोबाइल नंबर: [आपका मोबाइल नंबर]
पता: [आपका पूरा पता]
हस्ताक्षर: ___________________`;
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
${text.trim()}

3. Requested Action:
As per BNSS Section 173(1), police cannot refuse FIR registration on jurisdictional grounds and must record a Zero FIR. Kindly register my FIR immediately, provide a free copy of the FIR, and coordinate with National Cyber Crime Helpline 1930 to freeze the fraudulent funds.

Yours faithfully,
Name: [Your Full Name]
Phone: [Your Mobile Number]
Address: [Your Address]
Signature: ___________________`;
  }

  // Default: upi_fraud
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
${text.trim()}

3. अनुरोधित कार्रवाई:
कृपया BNSS धारा 173 के तहत मेरी शिकायत (Zero FIR / साइबर FIR) तुरंत दर्ज करें, राष्ट्रीय साइबर क्राइम हेल्पलाइन 1930 के माध्यम से संबंधित खाते को फ्रीज़ करें और मेरी राशि वापस दिलाने की आवश्यक कानूनी कार्रवाई करें।

भवदीय,
नाम: [आपका पूरा नाम]
मोबाइल नंबर: [आपका मोबाइल नंबर]
पता: [आपका पूरा पता]
हस्ताक्षर: ___________________`;
  }

  return `To,
The Station House Officer (SHO) / Cyber Crime Cell
Police Station & City: ${stationCity}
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
${text.trim()}

3. Requested Action:
Kindly register my complaint immediately under BNSS Section 173 (including Zero FIR if applicable), coordinate with National Cyber Crime Helpline 1930 to freeze the fraudster's account, and initiate recovery of my hard-earned money.

Yours faithfully,
Name: [Your Full Name]
Phone: [Your Mobile Number]
Address: [Your Address]
Signature: ___________________`;
}
