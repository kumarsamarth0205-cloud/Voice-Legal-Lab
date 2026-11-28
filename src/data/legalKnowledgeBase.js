/**
 * Comprehensive A-to-Z Indian Legal Knowledge Base for everyday citizens.
 * Covers: Applicable Laws & Sections (BNS/BNSS/Acts), Regulatory Authorities (RBI/Cyber/NCH/NALSA),
 * Exact Lawyer Type, Exact Court Hierarchy, and Step-by-Step Citizen Procedure.
 */

export const LEGAL_DOMAINS = [
  {
    id: 'upi_fraud',
    icon: 'Smartphone',
    title: {
      hi: 'UPI / बैंक / ऑनलाइन फ्रॉड',
      en: 'UPI / Bank / Online Fraud',
      hinglish: 'UPI / Bank / Online Fraud',
    },
    laws: {
      hi: 'IT Act धारा 66C/66D (पहचान व ऑनलाइन धोखाधड़ी), BNS धारा 318 (धोखाधड़ी/चीटिंग), RBI Zero-Liability सर्कुलर 2017',
      en: 'IT Act Sec 66C/66D (Identity Theft & Online Cheating), BNS Sec 318 (Cheating), RBI Zero-Liability Circular',
      hinglish: 'IT Act Sec 66C/66D, BNS Sec 318 (Cheating), RBI Zero-Liability Circular',
    },
    authority: {
      hi: '1) राष्ट्रीय साइबर हेल्पलाइन 1930 व cybercrime.gov.in  2) आपका बैंक (3 दिन में लिखित शिकायत)  3) RBI बैंकिंग लोकपाल (cms.rbi.org.in — अगर बैंक 30 दिन में मदद न करे)',
      en: '1) National Cyber Helpline 1930 & cybercrime.gov.in  2) Your Bank Branch (within 3 days)  3) RBI Ombudsman (cms.rbi.org.in if bank fails in 30 days)',
      hinglish: '1) Cyber Helpline 1930 & cybercrime.gov.in  2) Apna Bank (3 din mein)  3) RBI Ombudsman (cms.rbi.org.in)',
    },
    lawyer: {
      hi: 'साइबर क्राइम वकील (Cyber Crime Advocate) — यदि पैसे कम हैं तो NALSA/DLSA हेल्पलाइन 15100 से 100% मुफ्त सरकारी वकील लें।',
      en: 'Cyber Crime Advocate — Or get a 100% FREE Government Advocate via NALSA Legal Aid Helpline 15100.',
      hinglish: 'Cyber Crime Advocate — Ya NALSA Helpline 15100 se 100% FREE Govt Lawyer lein.',
    },
    court: {
      hi: 'न्यायिक मजिस्ट्रेट प्रथम श्रेणी (JMFC / CJM कोर्ट) — पुलिस चार्जशीट के बाद या BNSS धारा 175(3) के तहत।',
      en: 'Judicial Magistrate First Class (JMFC / CJM Court) — after Police/Cyber Cell charge sheet or under BNSS 175(3).',
      hinglish: 'Judicial Magistrate (JMFC / CJM Court) — Cyber Cell chargesheet ke baad.',
    },
    procedure: {
      hi: [
        'पहले 1–2 घंटे में 1930 पर कॉल कर ठग का खाता फ्रीज़ कराएँ।',
        'बैंक में जाकर लिखित में Transaction Dispute Form जमा करें।',
        '30 दिन में बैंक पैसे न लौटाए तो cms.rbi.org.in (RBI लोकपाल) पर मुफ्त शिकायत करें।',
      ],
      en: [
        'Call 1930 within 1–2 hours to freeze the fraudster’s bank account.',
        'Submit a written Transaction Dispute Form at your bank branch.',
        'If bank does not resolve in 30 days, file free complaint at cms.rbi.org.in (RBI Ombudsman).',
      ],
      hinglish: [
        'Pehle 1–2 ghante mein 1930 par call karke account freeze karayein.',
        'Bank mein written Transaction Dispute Form jama karein.',
        '30 din mein hal na ho toh cms.rbi.org.in (RBI Ombudsman) par complain karein.',
      ],
    },
  },
  {
    id: 'police_refusal',
    icon: 'ShieldAlert',
    title: {
      hi: 'पुलिस FIR न लिखे / थाने से भगा दे',
      en: 'Police Refusing FIR / Harassment',
      hinglish: 'Police FIR Nahi Likh Rahi',
    },
    laws: {
      hi: 'BNSS धारा 173(1) (अनिवार्य Zero FIR), BNSS धारा 173(4) (SP/DCP को शिकायत), BNSS धारा 175(3) (मजिस्ट्रेट से FIR का आदेश), BNS धारा 199 (लोक सेवक द्वारा कर्तव्य की अवहेलना)',
      en: 'BNSS Sec 173(1) (Mandatory Zero FIR), BNSS Sec 173(4) (SP Escalation), BNSS Sec 175(3) (Magistrate Order for FIR)',
      hinglish: 'BNSS Sec 173(1) (Zero FIR), BNSS Sec 173(4) (SP ko shikayat), BNSS Sec 175(3) (Magistrate order)',
    },
    authority: {
      hi: '1) थाना प्रभारी (SHO)  2) जिला पुलिस अधीक्षक (SP / DCP) — रजिस्टर्ड डाक से  3) राज्य पुलिस शिकायत प्राधिकरण / मानवाधिकार आयोग',
      en: '1) Station House Officer (SHO)  2) Superintendent of Police (SP / DCP) via Registered Post  3) Judicial Magistrate',
      hinglish: '1) SHO  2) District SP / DCP (Registered Post se)  3) Judicial Magistrate',
    },
    lawyer: {
      hi: 'क्रिमिनल वकील (Criminal Advocate) — मजिस्ट्रेट कोर्ट में BNSS 175(3) की अर्ज़ी लगाने के लिए (या 15100 पर मुफ्त कानूनी सहायता)।',
      en: 'Criminal Advocate — to file a BNSS Sec 175(3) application before the Magistrate (or call 15100 for free legal aid).',
      hinglish: 'Criminal Advocate — Magistrate ke paas BNSS 175(3) application ke liye (ya 15100 par free lawyer).',
    },
    court: {
      hi: 'नजदीकी न्यायिक मजिस्ट्रेट (JMFC / ACJM / CJM कोर्ट) — मजिस्ट्रेट पुलिस को FIR दर्ज करने का सीधा आदेश दे सकते हैं।',
      en: 'Nearest Judicial Magistrate Court (JMFC / CJM) — Magistrate can directly order police to register an FIR.',
      hinglish: 'Najdeeki Magistrate Court (JMFC / CJM) — Magistrate police ko FIR ka order de sakte hain.',
    },
    procedure: {
      hi: [
        'थाने में लिखित शिकायत की 2 कॉपी ले जाएँ और रिसीविंग स्टैम्प माँगें।',
        'थाना मना करे तो वही पत्र Speed Post से SP / DCP को भेजें।',
        'फिर भी FIR न हो तो वकील के ज़रिए Magistrate Court में BNSS 175(3) की अर्ज़ी दें।',
      ],
      en: [
        'Take 2 copies of your written complaint to the station and ask for a stamped receipt.',
        'If refused, send the complaint via Speed Post to the SP / DCP.',
        'If still no action, file a BNSS Sec 175(3) petition before the Magistrate Court.',
      ],
      hinglish: [
        'Thane mein written complaint ki 2 copy le jayein aur receiving maangein.',
        'Mana karein toh Speed Post se SP / DCP ko bhejein.',
        'Phir bhi na ho toh Magistrate Court mein BNSS 175(3) ki arzi lagayein.',
      ],
    },
  },
  {
    id: 'consumer_dispute',
    icon: 'ShoppingBag',
    title: {
      hi: 'खराब सामान / कस्टमर केयर / रिफंड',
      en: 'Defective Product / Customer Care / Refund',
      hinglish: 'Kharab Samaan / Customer Care / Refund',
    },
    laws: {
      hi: 'उपभोक्ता संरक्षण अधिनियम 2019 (धारा 2(9) उपभोक्ता अधिकार, धारा 35 शिकायत), MRP व पैकेज्ड कमोडिटीज़ नियम',
      en: 'Consumer Protection Act, 2019 (Sec 2(9) Consumer Rights, Sec 35 Filing Complaint), Legal Metrology Act',
      hinglish: 'Consumer Protection Act, 2019 (Sec 2(9) & Sec 35), Legal Metrology Act',
    },
    authority: {
      hi: '1) राष्ट्रीय उपभोक्ता हेल्पलाइन 1915 (NCH)  2) consumerhelpline.gov.in  3) edaakhil.nic.in (ऑनलाइन केस, बिना वकील के)',
      en: '1) National Consumer Helpline 1915  2) consumerhelpline.gov.in  3) edaakhil.nic.in (Online filing without lawyer)',
      hinglish: '1) Consumer Helpline 1915  2) consumerhelpline.gov.in  3) edaakhil.nic.in',
    },
    lawyer: {
      hi: 'कंज्यूमर वकील (Consumer Rights Advocate) — ₹5 लाख तक के केस में आप खुद बिना वकील के भी लड़ सकते हैं (फीस भी ₹0)।',
      en: 'Consumer Rights Advocate — For claims up to ₹5 Lakh, you can argue yourself without a lawyer (zero court fee).',
      hinglish: 'Consumer Advocate — ₹5 Lakh tak ke case mein aap bina wakeel ke bhi lad sakte hain.',
    },
    court: {
      hi: 'जिला उपभोक्ता विवाद प्रतितोष आयोग (District Consumer Commission) — ₹50 लाख तक के मामले; ₹50L–₹2Cr राज्य आयोग।',
      en: 'District Consumer Disputes Redressal Commission (claims up to ₹50 Lakh); State Commission (₹50L–₹2Cr).',
      hinglish: 'District Consumer Commission (₹50 Lakh tak ke cases).',
    },
    procedure: {
      hi: [
        'बिल, वारंटी कार्ड और खराब सामान की फोटो/वीडियो संभाल कर रखें।',
        '1915 पर कॉल करें या कस्टमर केयर को लिखित ईमेल/नोटिस भेजें।',
        '15 दिन में रिफंड न मिले तो edaakhil.nic.in पर जिला उपभोक्ता आयोग में केस डालें।',
      ],
      en: [
        'Preserve your GST invoice, warranty card, and defect photos/videos.',
        'Call 1915 or send a written email/notice to the seller & customer care.',
        'If unresolved in 15 days, file a case online at edaakhil.nic.in.',
      ],
      hinglish: [
        'Pakka bill, warranty card aur kharab item ki photo/video save rakhein.',
        '1915 par call karein ya company customer care ko written notice bhejein.',
        '15 din mein refund na mile toh edaakhil.nic.in par case file karein.',
      ],
    },
  },
  {
    id: 'family_divorce',
    icon: 'Users',
    title: {
      hi: 'तलाक / घरेलू हिंसा / भरण-पोषण (Divorce)',
      en: 'Divorce / Domestic Violence / Maintenance',
      hinglish: 'Divorce / Family / Gharelu Hinsa',
    },
    laws: {
      hi: 'हिंदू विवाह अधिनियम 1955 (धारा 13 तलाक / धारा 13B आपसी सहमति), घरेलू हिंसा अधिनियम 2005 (PWDVA), BNSS धारा 144 (भरण-पोषण / Maintenance)',
      en: 'Hindu Marriage Act 1955 (Sec 13 / 13B Mutual Divorce), Domestic Violence Act 2005, BNSS Sec 144 (Maintenance)',
      hinglish: 'Hindu Marriage Act 1955 (Sec 13/13B), Domestic Violence Act 2005, BNSS Sec 144 (Maintenance)',
    },
    authority: {
      hi: '1) महिला हेल्पलाइन 181 / वन स्टॉप सेंटर (सखी)  2) महिला थाना  3) जिला विधिक सेवा प्राधिकरण (DLSA 15100 — महिलाओं को मुफ्त वकील)',
      en: '1) Women Helpline 181 / One Stop Centre  2) Mahila Thana  3) NALSA/DLSA 15100 (Free lawyer for women)',
      hinglish: '1) Women Helpline 181  2) Mahila Thana  3) DLSA 15100 (Women ke liye free lawyer)',
    },
    lawyer: {
      hi: 'फैमिली व डिवोर्स वकील (Family & Divorce Lawyer) — सभी महिलाओं और गरीब नागरिकों को सरकार की ओर से मुफ्त वकील मिलता है।',
      en: 'Family & Divorce Lawyer — Women and eligible citizens are entitled to a 100% free lawyer via DLSA (15100).',
      hinglish: 'Family & Divorce Lawyer — Mahilaon ko DLSA (15100) se 100% free wakeel milta hai.',
    },
    court: {
      hi: 'परिवार न्यायालय (Family Court) — तलाक, बच्चों की कस्टडी और भरण-पोषण; मजिस्ट्रेट कोर्ट — घरेलू हिंसा (DV Act) के मामले।',
      en: 'Family Court (Divorce, Custody & Maintenance) and Judicial Magistrate Court (Domestic Violence Act orders).',
      hinglish: 'Family Court (Divorce & Maintenance) aur Magistrate Court (Domestic Violence).',
    },
    procedure: {
      hi: [
        'हिंसा या खतरे की स्थिति में तुरंत 181 या 112 पर कॉल करें।',
        'आपसी सहमति से तलाक (13B) या एकतरफा केस के लिए Family Court में याचिका लगाएँ।',
        'खर्चे (Maintenance) के लिए BNSS धारा 144 के तहत तुरंत अंतरिम राहत माँगें।',
      ],
      en: [
        'In case of violence or threat, immediately call 181 or 112.',
        'File for Mutual Divorce (Sec 13B) or contested relief in the Family Court.',
        'Claim monthly financial support under BNSS Sec 144 (replaces CrPC 125).',
      ],
      hinglish: [
        'Hinsa ya khatre mein turant 181 ya 112 par call karein.',
        'Mutual divorce ya maintenance ke liye Family Court mein petition daalein.',
        'Kharch ke liye BNSS Sec 144 ke तहत interim maintenance maangein.',
      ],
    },
  },
  {
    id: 'criminal_assault',
    icon: 'Gavel',
    title: {
      hi: 'मारपीट / धमकी / चोरी / क्रिमिनल केस',
      en: 'Assault / Threat / Theft / Criminal Case',
      hinglish: 'Marpeet / Dhamki / Chori / Criminal Case',
    },
    laws: {
      hi: 'BNS धारा 115 (मारपीट/चोट), BNS धारा 351 (जान से मारने की धमकी), BNS धारा 303 (चोरी), BNSS धारा 173 (FIR) व धारा 482 (अग्रिम ज़मानत)',
      en: 'BNS Sec 115 (Hurt/Assault), BNS Sec 351 (Criminal Intimidation), BNS Sec 303 (Theft), BNSS Sec 482 (Anticipatory Bail)',
      hinglish: 'BNS Sec 115 (Assault), BNS Sec 351 (Threat), BNS Sec 303 (Theft), BNSS Sec 482 (Bail)',
    },
    authority: {
      hi: '1) पुलिस आपातकालीन 112  2) नजदीकी पुलिस थाना (FIR व मेडिकल MLC)  3) जिला पुलिस अधीक्षक (SP)',
      en: '1) Police Emergency 112  2) Nearest Police Station (FIR + Govt Hospital MLC)  3) District SP',
      hinglish: '1) Police 112  2) Najdeeki Thana (FIR + Medical MLC)  3) District SP',
    },
    lawyer: {
      hi: 'क्रिमिनल वकील (Criminal Defense / Prosecution Advocate) — ज़मानत (Bail), FIR रद्द कराने या मुकदमा लड़ने के लिए।',
      en: 'Criminal Advocate — for Bail, trial defense, or assisting prosecution in Magistrate / Sessions Court.',
      hinglish: 'Criminal Advocate — Bail, FIR ya trial ladne ke liye.',
    },
    court: {
      hi: 'मजिस्ट्रेट कोर्ट (JMFC — 3 साल तक की सजा वाले केस) और सेशन कोर्ट (Sessions Court — गंभीर अपराध व अग्रिम ज़मानत)।',
      en: 'Magistrate Court (JMFC — offences up to 3–7 yrs) & Sessions Court (serious offences & Anticipatory Bail).',
      hinglish: 'Magistrate Court (chhote cases) aur Sessions Court (bade crimes aur Bail).',
    },
    procedure: {
      hi: [
        'चोट लगने पर तुरंत सरकारी अस्पताल में MLC (मेडिकल रिपोर्ट) बनवाएँ।',
        'थाने में FIR दर्ज कराएँ और FIR की मुफ्त कॉपी (BNSS 173(2)) लें।',
        'गिरफ्तारी का डर हो तो क्रिमिनल वकील से Sessions Court में Anticipatory Bail लगवाएँ।',
      ],
      en: [
        'If injured, get an immediate Medical Legal Certificate (MLC) at a Govt hospital.',
        'Register an FIR and collect your free FIR copy under BNSS Sec 173(2).',
        'Consult a Criminal Advocate for Bail / Anticipatory Bail in Sessions Court if needed.',
      ],
      hinglish: [
        'Chot lagne par turant Govt Hospital mein MLC banwayein.',
        'Thane mein FIR likhwa kar free copy (BNSS 173(2)) lein.',
        'Zaroorat padne par Criminal Lawyer se Sessions Court mein Bail lagwayein.',
      ],
    },
  },
  {
    id: 'property_rent',
    icon: 'Home',
    title: {
      hi: 'ज़मीन / मकान / किरायेदार विवाद',
      en: 'Land / Property / Tenant Dispute',
      hinglish: 'Zameen / Makaan / Kirayedar Vivad',
    },
    laws: {
      hi: 'संपत्ति अंतरण अधिनियम 1882, राज्य किराया नियंत्रण कानून (Rent Control Act), विशिष्ट अनुतोष अधिनियम 1963 (कब्ज़ा व स्टे ऑर्डर), BNS धारा 329 (अतिक्रमण)',
      en: 'Transfer of Property Act 1882, State Rent Control Act, Specific Relief Act 1963 (Injunction/Stay), BNS Sec 329 (Trespass)',
      hinglish: 'Transfer of Property Act, Rent Control Act, Specific Relief Act (Stay Order), BNS Sec 329',
    },
    authority: {
      hi: '1) तहसीलदार / SDM / राजस्व अधिकारी (खेती की ज़मीन व खसरा-खतौनी के लिए)  2) रेरा (RERA — बिल्डर फ्रॉड)  3) पुलिस (जबरन कब्ज़ा होने पर)',
      en: '1) Tehsildar / SDM / Revenue Office (agricultural land)  2) State RERA (builder disputes)  3) Police (forcible trespass)',
      hinglish: '1) Tehsildar / SDM (zameen ke liye)  2) RERA (builder fraud)  3) Police (kabza hone par)',
    },
    lawyer: {
      hi: 'सिविल व प्रॉपर्टी वकील (Civil & Property Advocate) — स्टे ऑर्डर (Injunction), रजिस्ट्री जांच या किरायेदार खाली कराने के लिए।',
      en: 'Civil & Property Advocate — for Stay Orders (Injunction), title suits, or eviction.',
      hinglish: 'Civil & Property Advocate — Stay order, registry check ya kabza hatwane ke liye.',
    },
    court: {
      hi: 'सिविल जज (जूनियर/सीनियर डिवीजन) / जिला न्यायालय (District Civil Court) व राजस्व मामले SDM/कलेक्टर कोर्ट में।',
      en: 'Civil Judge (Junior/Senior Division) / District Civil Court; Revenue Courts (SDM/Collector) for agricultural land.',
      hinglish: 'District Civil Court (makaan/plot) aur SDM / Revenue Court (kheti ki zameen).',
    },
    procedure: {
      hi: [
        'रजिस्ट्री, खसरा-खतौनी, बिजली बिल और रेंट एग्रीमेंट की कॉपी इकट्ठा करें।',
        'कोई जबरन कब्ज़ा करे तो 112 पर कॉल करें और Civil Court से तुरंत Stay Order लें।',
        'परिवार में बंटवारे के लिए लोक अदालत (Lok Adalat) में बिना खर्च समझौता कर सकते हैं।',
      ],
      en: [
        'Gather Sale Deed (Registry), Khasra/Khatauni, tax receipts, or Rent Agreement.',
        'If someone trespasses, call 112 and seek an urgent Stay Order (Injunction) in Civil Court.',
        'Use Lok Adalat for fast, zero-fee family property settlements.',
      ],
      hinglish: [
        'Registry, Khatauni aur Rent Agreement ke papers ikattha karein.',
        'Zabardasti kabza ho toh 112 par call karein aur Civil Court se Stay Order lein.',
        'Family batware ke liye Lok Adalat mein bina kharch samjhauta kar sakte hain.',
      ],
    },
  },
  {
    id: 'labor_salary',
    icon: 'Briefcase',
    title: {
      hi: 'सैलरी न मिलना / नौकरी फ्रॉड',
      en: 'Unpaid Salary / Job Fraud',
      hinglish: 'Salary Nahi Mili / Job Fraud',
    },
    laws: {
      hi: 'वेतन संदाय अधिनियम 1936 (Payment of Wages Act), औद्योगिक विवाद अधिनियम, BNS धारा 318 (फर्जी नौकरी का झांसा व ठगी)',
      en: 'Payment of Wages Act 1936, Industrial Disputes Act 1947, BNS Sec 318 (Fake Job Cheating)',
      hinglish: 'Payment of Wages Act 1936, Industrial Disputes Act, BNS Sec 318 (Job Fraud)',
    },
    authority: {
      hi: '1) जिला श्रम आयुक्त (Labor Commissioner) / samadhan.labour.gov.in  2) पुलिस थाना (यदि नौकरी के नाम पर पैसे ठगे गए हों)',
      en: '1) District Labor Commissioner / samadhan.labour.gov.in  2) Police Station (if money taken for fake job)',
      hinglish: '1) District Labor Commissioner / samadhan.labour.gov.in  2) Police Thana (fake job fraud)',
    },
    lawyer: {
      hi: 'लेबर व सर्विस मैटर वकील (Labor & Employment Advocate) — बकाया वेतन व गलत तरीके से निकालने के खिलाफ।',
      en: 'Labor & Employment Advocate — for unpaid wages, wrongful termination, and PF/gratuity claims.',
      hinglish: 'Labor & Employment Advocate — ruki hui salary ya galat termination ke liye.',
    },
    court: {
      hi: 'लेबर कोर्ट (Labor Court) / औद्योगिक अधिकरण, या बकाया राशि के लिए सिविल कोर्ट (Summary Suit)।',
      en: 'Labor Court / Industrial Tribunal, or Civil Court (Summary Recovery Suit).',
      hinglish: 'Labor Court / Industrial Tribunal ya Civil Court.',
    },
    procedure: {
      hi: [
        'ऑफर लेटर, अटेंडेंस, सैलरी स्लिप और WhatsApp/ईमेल चैट सेव करें।',
        'कंपनी को बकाया वेतन के लिए लिखित ईमेल या Legal Notice भेजें।',
        'जिला श्रम आयुक्त (Labor Commissioner) ऑफिस में मुफ्त शिकायत दर्ज करें।',
      ],
      en: [
        'Save offer letter, attendance logs, bank statements, and WhatsApp/email chats.',
        'Send a written demand email or Legal Notice to the employer.',
        'File a free wage recovery complaint before the District Labor Commissioner.',
      ],
      hinglish: [
        'Offer letter, attendance aur WhatsApp chats save karein.',
        'Company ko ruki salary ke liye written email ya Legal Notice bhejein.',
        'District Labor Commissioner office mein free complaint file karein.',
      ],
    },
  },
];

export function mapCategoryToDomainId(category, transcript = '') {
  const lower = transcript.toLowerCase();
  if (/divorce|तलाक|शादी|domestic|दहेज|husband|wife|पत्नी|पति|maintenance|भरण/.test(lower)) {
    return 'family_divorce';
  }
  if (/marpeet|मारपीट|चोरी|theft|dhamki|धमकी|assault|bail|ज़मानत|murder|attack/.test(lower)) {
    return 'criminal_assault';
  }
  if (/land|zameen|ज़मीन|मकान|property|rent|किराया|कब्ज़ा|tenant|plot/.test(lower)) {
    return 'property_rent';
  }
  if (/salary|सैलरी|वेतन|job|नौकरी|employer|कंपनी ने निकाल/.test(lower)) {
    return 'labor_salary';
  }
  if (category === 'police_refusal') return 'police_refusal';
  if (category === 'consumer_dispute') return 'consumer_dispute';
  return 'upi_fraud';
}
