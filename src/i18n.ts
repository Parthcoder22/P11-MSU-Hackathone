// =============================================================================
// Gramin Udyam Sahayak – Multilingual Dictionary (EN / HI / GU)
// =============================================================================

export type AppLanguage = 'EN' | 'HI' | 'GU';

export const UI_TEXT: Record<string, Record<AppLanguage, string>> = {
  // Header
  appSubtitle: {
    EN: 'Government Concessional Credit & Advisory Portal',
    HI: 'सरकारी रियायती ऋण एवं व्यवसाय परामर्श पोर्टल',
    GU: 'સરકારી રાહત ધિરાણ અને વ્યવસાય સલાહ પોર્ટલ',
  },
  trackApp: {
    EN: 'Track Status',
    HI: 'स्थिति देखें',
    GU: 'સ્થિતિ જુઓ',
  },

  // Input panel
  calcModeMargin: {
    EN: 'I Have Margin Cash',
    HI: 'मेरे पास मार्जिन राशि है',
    GU: 'મારી પાસે માર્જિન રકમ છે',
  },
  calcModeProject: {
    EN: 'Reverse: Target Project Size',
    HI: 'रिवर्स: लक्ष्य परियोजना लागत',
    GU: 'રિવર્સ: લક્ષ્ય પ્રોજેક્ટ ખર્ચ',
  },
  locationLabel: {
    EN: 'Location (Village / Block / District)',
    HI: 'स्थान (गाँव / ब्लॉक / जिला)',
    GU: 'સ્થળ (ગામ / બ્લોક / જિલ્લો)',
  },
  locationPlaceholder: {
    EN: 'Enter Village / Block / District',
    HI: 'गाँव / ब्लॉक / जिला दर्ज करें',
    GU: 'ગામ / બ્લોક / જિલ્લો દાખલ કરો',
  },
  pinPlaceholder: {
    EN: 'PIN',
    HI: 'पिन',
    GU: 'પિન',
  },
  lookupBtn: {
    EN: 'Find',
    HI: 'खोजें',
    GU: 'શોધો',
  },
  marginLabel: {
    EN: 'Available Margin Capital (10%)',
    HI: 'उपलब्ध मार्जिन पूंजी (10%)',
    GU: 'ઉપલબ્ધ માર્જિન મૂડી (10%)',
  },
  targetProjectLabel: {
    EN: 'Target Project Cost (100%)',
    HI: 'लक्ष्य परियोजना लागत (100%)',
    GU: 'લક્ષ્ય પ્રોજેક્ટ ખર્ચ (100%)',
  },
  categoryLabel: {
    EN: 'Business Category',
    HI: 'व्यवसाय की श्रेणी',
    GU: 'વ્યવસાયની શ્રેણી',
  },
  customCategoryOption: {
    EN: 'Other / Custom Business...',
    HI: 'अन्य / अपना व्यवसाय...',
    GU: 'અન્ય / પોતાનો વ્યવસાય...',
  },
  customCategoryPlaceholder: {
    EN: 'e.g., Poultry Farm, Beauty Parlor, Bike Repair',
    HI: 'जैसे: मुर्गी पालन, ब्यूटी पार्लर, बाइक रिपेयर',
    GU: 'દા.ત., મરઘાં પાલન, બ્યુટી પાર્લર, બાઈક રિપેર',
  },
  generateBtn: {
    EN: 'Generate Feasibility & Financial Plan',
    HI: 'व्यवहार्यता एवं वित्तीय योजना बनाएं',
    GU: 'વ્યવહારિકતા અને નાણાકીય યોજના બનાવો',
  },
  generatingBtn: {
    EN: 'Generating Plan...',
    HI: 'योजना तैयार हो रही है...',
    GU: 'યોજના તૈયાર થઈ રહી છે...',
  },

  // Financial badges
  yourContribution: {
    EN: 'Your Margin Contribution',
    HI: 'आपका मार्जिन योगदान',
    GU: 'તમારું માર્જિન યોગદાન',
  },
  loanEligibility: {
    EN: 'Max Loan Eligibility (90%)',
    HI: 'अधिकतम ऋण पात्रता (90%)',
    GU: 'મહત્તમ લોન પાત્રતા (90%)',
  },
  totalProjectSize: {
    EN: 'Total Feasible Project Size',
    HI: 'कुल संभावित परियोजना आकार',
    GU: 'કુલ સંભવિત પ્રોજેક્ટ કદ',
  },
  shortfallTitle: {
    EN: 'Additional Equity Needed Due to Loan Cap',
    HI: 'ऋण सीमा के कारण अतिरिक्त मार्जिन राशि आवश्यक',
    GU: 'લોન મર્યાદાને કારણે વધારાની માર્જિન રકમ જરૂરી',
  },
  exceededTitle: {
    EN: 'Project Exceeds SCA Concessional Limits (₹50 Lakh)',
    HI: 'परियोजना SCA रियायती सीमा (₹50 लाख) से अधिक है',
    GU: 'પ્રોજેક્ટ SCA રાહત મર્યાદા (₹50 લાખ) કરતાં વધુ છે',
  },
  exceededDesc: {
    EN: 'Term Loan concessional financing is capped at ₹45 Lakh (on a ₹50 Lakh project). Consider CGTMSE, PMEGP, or Stand-Up India for larger projects.',
    HI: 'टर्म लोन रियायती वित्तपोषण ₹45 लाख (₹50 लाख की परियोजना पर) तक सीमित है। बड़ी परियोजनाओं के लिए CGTMSE, PMEGP या Stand-Up India योजना पर विचार करें।',
    GU: 'ટર્મ લોન રાહત ધિરાણ ₹45 લાખ (₹50 લાખના પ્રોજેક્ટ પર) સુધી મર્યાદિત છે. મોટા પ્રોજેક્ટ માટે CGTMSE, PMEGP અથવા Stand-Up India યોજનાનો વિચાર કરો.',
  },

  // Active scheme card
  activeScheme: {
    EN: 'Active Scheme',
    HI: 'सक्रिय योजना',
    GU: 'સક્રિય યોજના',
  },
  repaymentSummary: {
    EN: 'Repayment Summary',
    HI: 'ऋण पुनर्भुगतान सारांश',
    GU: 'લોન ચુકવણી સારાંશ',
  },
  interestRate: {
    EN: 'Interest Rate',
    HI: 'ब्याज दर',
    GU: 'વ્યાજ દર',
  },
  gracePeriod: {
    EN: 'Moratorium Period',
    HI: 'ऋण स्थगन (मोरेटोरियम) अवधि',
    GU: 'મોરેટોરિયમ (રાહત) અવધિ',
  },
  moratoriumInterest: {
    EN: 'Moratorium Interest / mo',
    HI: 'मोरेटोरियम अवधि में मासिक ब्याज',
    GU: 'મોરેટોરિયમ દરમિયાન માસિક વ્યાજ',
  },
  estEmi: {
    EN: 'Post-Moratorium EMI',
    HI: 'मोरेटोरियम के बाद मासिक किस्त (EMI)',
    GU: 'મોરેટોરિયમ પછી માસિક હપ્તો (EMI)',
  },
  quarterlyInstallment: {
    EN: 'Quarterly Installment',
    HI: 'तिमाही किस्त',
    GU: 'ત્રિમાસિક હપ્તો',
  },
  tenure: {
    EN: 'Total Tenure',
    HI: 'कुल ऋण अवधि',
    GU: 'કુલ લોન મુદત',
  },
  allocationSplit: {
    EN: 'Project Allocation Split (100% Cost)',
    HI: 'परियोजना व्यय विभाजन (100% लागत)',
    GU: 'પ્રોજેક્ટ ખર્ચ વિભાજન (100% ખર્ચ)',
  },
  months: {
    EN: 'Months',
    HI: 'माह',
    GU: 'મહિના',
  },
  years: {
    EN: 'yrs',
    HI: 'वर्ष',
    GU: 'વર્ષ',
  },

  // Feasibility report
  reportTitle: {
    EN: 'Hyper-Local Feasibility & Advisory Report',
    HI: 'स्थानीय व्यवसाय व्यवहार्यता एवं परामर्श रिपोर्ट',
    GU: 'સ્થાનિક વ્યવસાય વ્યવહારિકતા અને સલાહ અહેવાલ',
  },
  aiLive: { EN: 'AI LIVE', HI: 'AI लाइव', GU: 'AI લાઇવ' },
  baseTemplate: { EN: 'BASE TEMPLATE', HI: 'बेस टेम्पलेट', GU: 'બેઝ ટેમ્પલેટ' },
  listen: { EN: 'Listen', HI: 'सुनें', GU: 'સાંભળો' },
  stop: { EN: 'Stop', HI: 'रोकें', GU: 'રોકો' },
  loadingReport: {
    EN: 'Generating Hyper-Local Feasibility & Financial Plan...',
    HI: 'स्थानीय व्यवहार्यता एवं वित्तीय योजना तैयार की जा रही है...',
    GU: 'સ્થાનિક વ્યવહારિકતા અને નાણાકીય યોજના તૈયાર થઈ રહી છે...',
  },
  loadingSub: {
    EN: 'Retrieving government DPR chunks (RAG), checking APMC prices & nearby competitors',
    HI: 'सरकारी DPR दस्तावेज़ (RAG), मंडी (APMC) भाव और नज़दीकी प्रतिस्पर्धियों की जांच की जा रही है',
    GU: 'સરકારી DPR દસ્તાવેજો (RAG), મંડી (APMC) ભાવ અને નજીકના હરીફોની તપાસ થઈ રહી છે',
  },
  estCustomers: {
    EN: 'Est. Local Customers',
    HI: 'अनुमानित स्थानीय ग्राहक',
    GU: 'અંદાજિત સ્થાનિક ગ્રાહકો',
  },
  distChannels: {
    EN: 'Primary Distribution Channels',
    HI: 'प्रमुख बिक्री एवं वितरण माध्यम',
    GU: 'મુખ્ય વેચાણ અને વિતરણ માધ્યમો',
  },
  opportunities: {
    EN: 'Opportunity Analysis',
    HI: 'अवसर विश्लेषण',
    GU: 'તક વિશ્લેષણ',
  },
  swotTitle: {
    EN: 'SWOT Analysis (Tailored to Budget)',
    HI: 'SWOT विश्लेषण (आपके बजट अनुसार)',
    GU: 'SWOT વિશ્લેષણ (તમારા બજેટ મુજબ)',
  },
  strengths: { EN: 'Strengths', HI: 'ताकत (S)', GU: 'શક્તિ (S)' },
  weaknesses: { EN: 'Weaknesses', HI: 'कमज़ोरी (W)', GU: 'નબળાઈ (W)' },
  oppsShort: { EN: 'Opportunities', HI: 'अवसर (O)', GU: 'તક (O)' },
  threats: { EN: 'Threats', HI: 'खतरे (T)', GU: 'જોખમ (T)' },
  localRisks: {
    EN: 'Localized Threats & Risks',
    HI: 'स्थानीय जोखिम एवं चुनौतियाँ',
    GU: 'સ્થાનિક જોખમો અને પડકારો',
  },
  competitorDensity: {
    EN: 'Competitor Density',
    HI: 'स्थानीय प्रतिस्पर्धा स्तर',
    GU: 'સ્થાનિક હરીફાઈ સ્તર',
  },
  pricingBenchmark: {
    EN: 'Suggested Pricing & Market Value',
    HI: 'सुझावित मूल्य एवं बाज़ार भाव',
    GU: 'સૂચવેલ ભાવ અને બજાર મૂલ્ય',
  },
  localAvg: {
    EN: 'Local Avg',
    HI: 'स्थानीय औसत',
    GU: 'સ્થાનિક સરેરાશ',
  },
  ragSources: {
    EN: 'Verified Sources & DPR Citations',
    HI: 'सत्यापित स्रोत एवं DPR संदर्भ',
    GU: 'ચકાસાયેલ સ્ત્રોતો અને DPR સંદર્ભો',
  },
  alternativesTitle: {
    EN: 'Alternative High-Potential Businesses for Your Location & Budget',
    HI: 'आपके स्थान और बजट के लिए अन्य उपयुक्त व्यवसाय',
    GU: 'તમારા સ્થળ અને બજેટ માટે અન્ય શ્રેષ્ઠ વ્યવસાયો',
  },
  switchTo: {
    EN: 'Explore',
    HI: 'चुनें',
    GU: 'પસંદ કરો',
  },

  // Footer
  downloadDpr: {
    EN: 'Download Official DPR',
    HI: 'आधिकारिक DPR डाउनलोड करें',
    GU: 'સત્તાવાર DPR ડાઉનલોડ કરો',
  },
  proceedLoan: {
    EN: 'Proceed to Loan Application',
    HI: 'ऋण आवेदन के लिए आगे बढ़ें',
    GU: 'લોન અરજી માટે આગળ વધો',
  },

  // Modals
  applyFor: {
    EN: 'Apply for',
    HI: 'आवेदन करें:',
    GU: 'અરજી કરો:',
  },
  fullName: {
    EN: 'Applicant Full Name',
    HI: 'आवेदक का पूरा नाम',
    GU: 'અરજદારનું પૂરું નામ',
  },
  mobileLabel: {
    EN: 'Aadhaar-Linked Mobile Number',
    HI: 'आधार से लिंक मोबाइल नंबर',
    GU: 'આધાર-લિંક મોબાઇલ નંબર',
  },
  cancel: { EN: 'Cancel', HI: 'रद्द करें', GU: 'રદ કરો' },
  confirmApply: { EN: 'Confirm & Apply', HI: 'पुष्टि करें और आवेदन दें', GU: 'પુષ્ટિ કરો અને અરજી કરો' },
  submitting: { EN: 'Submitting...', HI: 'आवेदन जमा हो रहा है...', GU: 'અરજી સબમિટ થઈ રહી છે...' },

  // Chat
  askAiTitle: {
    EN: 'AI Business Advisor Chat',
    HI: 'AI व्यवसाय सलाहकार चैट',
    GU: 'AI વ્યવસાય સલાહકાર ચેટ',
  },
  askAiPlaceholder: {
    EN: 'Ask anything about your plan, subsidy, risks, pricing...',
    HI: 'अपनी योजना, सब्सिडी, जोखिम या मूल्य के बारे में कुछ भी पूछें...',
    GU: 'તમારી યોજના, સબસિડી, જોખમ અથવા ભાવ વિશે કંઈપણ પૂછો...',
  },
  send: { EN: 'Send', HI: 'भेजें', GU: 'મોકલો' },

  // Tracker
  trackerTitle: {
    EN: 'Track Application Status & Saved Plans',
    HI: 'आवेदन स्थिति एवं सहेजी गई योजनाएं',
    GU: 'અરજી સ્થિતિ અને સાચવેલી યોજનાઓ',
  },
  checkStatus: {
    EN: 'Check Status',
    HI: 'स्थिति जांचें',
    GU: 'સ્થિતિ તપાસો',
  },
  close: { EN: 'Close', HI: 'बंद करें', GU: 'બંધ કરો' },
};

export function tr(key: string, lang: AppLanguage): string {
  return UI_TEXT[key]?.[lang] || UI_TEXT[key]?.EN || key;
}

function cleanSpeechValue(val?: string | null): string {
  if (typeof val !== 'string') return '';
  return val.replace(/\s+/g, ' ').trim();
}

function stripTrailingPunctuation(val: string): string {
  return val.replace(/[.।,;:!?]+$/g, '').trim();
}

function cleanSpeechList(items?: (string | null | undefined)[]): string[] {
  if (!Array.isArray(items)) return [];
  return items
    .map((item) => stripTrailingPunctuation(cleanSpeechValue(item)))
    .filter(Boolean);
}

function finishSentence(sentence: string, endMark: '.' | '।'): string {
  const cleaned = sentence.replace(/[.।]+$/g, '').trim();
  return cleaned ? `${cleaned}${endMark}` : '';
}

export function buildSpeechText(params: {
  lang: AppLanguage;
  businessCategory: string;
  location: string;
  customers: string;
  opportunities: string[];
  swot: { s: string; w: string; o: string; t: string };
  risks: string[];
  benchmarkPrice: string;
  benchmarkUnit: string;
  loanAmount: string;
  emiAmount: string;
  activeScheme: string;
}): string {
  const { lang } = params;
  const category = stripTrailingPunctuation(cleanSpeechValue(params.businessCategory));
  const loc = stripTrailingPunctuation(cleanSpeechValue(params.location));
  const cust = stripTrailingPunctuation(cleanSpeechValue(params.customers));
  const opps = cleanSpeechList(params.opportunities).slice(0, 2);
  const riskList = cleanSpeechList(params.risks).slice(0, 2);
  const swotS = stripTrailingPunctuation(cleanSpeechValue(params.swot?.s));
  const swotW = stripTrailingPunctuation(cleanSpeechValue(params.swot?.w));
  const swotO = stripTrailingPunctuation(cleanSpeechValue(params.swot?.o));
  const swotT = stripTrailingPunctuation(cleanSpeechValue(params.swot?.t));
  const price = stripTrailingPunctuation(cleanSpeechValue(params.benchmarkPrice));
  const unit = stripTrailingPunctuation(cleanSpeechValue(params.benchmarkUnit));
  const loan = stripTrailingPunctuation(cleanSpeechValue(params.loanAmount));
  const emi = stripTrailingPunctuation(cleanSpeechValue(params.emiAmount));
  const scheme = stripTrailingPunctuation(cleanSpeechValue(params.activeScheme));

  const sentences: string[] = [];

  if (lang === 'HI') {
    if (loc && category) {
      sentences.push(finishSentence(`${loc} में ${category} के लिए व्यवसाय व्यवहार्यता रिपोर्ट`, '।'));
    } else if (category) {
      sentences.push(finishSentence(`${category} के लिए व्यवसाय व्यवहार्यता रिपोर्ट`, '।'));
    } else if (loc) {
      sentences.push(finishSentence(`${loc} के लिए व्यवसाय व्यवहार्यता रिपोर्ट`, '।'));
    }
    if (cust) {
      sentences.push(finishSentence(`अनुमानित स्थानीय ग्राहक ${cust} हैं`, '।'));
    }
    if (opps.length > 0) {
      sentences.push(finishSentence(`प्रमुख अवसर: ${opps.join(', ')}`, '।'));
    }
    const swotParts = [
      swotS ? `ताकत ${swotS}` : '',
      swotW ? `कमज़ोरी ${swotW}` : '',
      swotO ? `अवसर ${swotO}` : '',
      swotT ? `खतरा ${swotT}` : '',
    ].filter(Boolean);
    if (swotParts.length > 0) {
      sentences.push(finishSentence(`SWOT विश्लेषण: ${swotParts.join(', ')}`, '।'));
    }
    if (riskList.length > 0) {
      sentences.push(finishSentence(`प्रमुख जोखिम: ${riskList.join(', ')}`, '।'));
    }
    if (price) {
      sentences.push(finishSentence(`सुझावित मूल्य ${price}${unit ? ` ${unit}` : ''} है`, '।'));
    }
    if (scheme) {
      sentences.push(finishSentence(`पात्र योजना ${scheme} है`, '।'));
    }
    if (loan) {
      sentences.push(finishSentence(`अधिकतम ऋण पात्रता ${loan} रुपये है`, '।'));
    }
    if (emi) {
      sentences.push(finishSentence(`मोरेटोरियम के बाद अनुमानित मासिक किस्त लगभग ${emi} रुपये है`, '।'));
    }
    return sentences.filter(Boolean).join(' ');
  }

  if (lang === 'GU') {
    if (loc && category) {
      sentences.push(finishSentence(`${loc} માં ${category} માટે વ્યવસાય વ્યવહારિકતા અહેવાલ`, '.'));
    } else if (category) {
      sentences.push(finishSentence(`${category} માટે વ્યવસાય વ્યવહારિકતા અહેવાલ`, '.'));
    } else if (loc) {
      sentences.push(finishSentence(`${loc} માટે વ્યવસાય વ્યવહારિકતા અહેવાલ`, '.'));
    }
    if (cust) {
      sentences.push(finishSentence(`અંદાજિત સ્થાનિક ગ્રાહકો ${cust} છે`, '.'));
    }
    if (opps.length > 0) {
      sentences.push(finishSentence(`મુખ્ય તકો: ${opps.join(', ')}`, '.'));
    }
    const swotParts = [
      swotS ? `શક્તિ ${swotS}` : '',
      swotW ? `નબળાઈ ${swotW}` : '',
      swotO ? `તક ${swotO}` : '',
      swotT ? `જોખમ ${swotT}` : '',
    ].filter(Boolean);
    if (swotParts.length > 0) {
      sentences.push(finishSentence(`SWOT વિશ્લેષણ: ${swotParts.join(', ')}`, '.'));
    }
    if (riskList.length > 0) {
      sentences.push(finishSentence(`મુખ્ય જોખમો: ${riskList.join(', ')}`, '.'));
    }
    if (price) {
      sentences.push(finishSentence(`સૂચવેલ ભાવ ${price}${unit ? ` ${unit}` : ''} છે`, '.'));
    }
    if (scheme) {
      sentences.push(finishSentence(`પાત્ર યોજના ${scheme} છે`, '.'));
    }
    if (loan) {
      sentences.push(finishSentence(`મહત્તમ લોન પાત્રતા ${loan} રૂપિયા છે`, '.'));
    }
    if (emi) {
      sentences.push(finishSentence(`મોરેટોરિયમ પછી અંદાજિત માસિક હપ્તો આશરે ${emi} રૂપિયા છે`, '.'));
    }
    return sentences.filter(Boolean).join(' ');
  }

  if (loc && category) {
    sentences.push(finishSentence(`Feasibility report for ${category} in ${loc}`, '.'));
  } else if (category) {
    sentences.push(finishSentence(`Feasibility report for ${category}`, '.'));
  } else if (loc) {
    sentences.push(finishSentence(`Feasibility report for ${loc}`, '.'));
  }
  if (cust) {
    sentences.push(finishSentence(`Estimated local customers: ${cust}`, '.'));
  }
  if (opps.length > 0) {
    sentences.push(finishSentence(`Top opportunities include ${opps.join(', ')}`, '.'));
  }
  const swotParts = [
    swotS ? `strength is ${swotS}` : '',
    swotW ? `weakness is ${swotW}` : '',
    swotO ? `opportunity is ${swotO}` : '',
    swotT ? `threat is ${swotT}` : '',
  ].filter(Boolean);
  if (swotParts.length > 0) {
    sentences.push(finishSentence(`SWOT summary: ${swotParts.join('; ')}`, '.'));
  }
  if (riskList.length > 0) {
    sentences.push(finishSentence(`Key risks include ${riskList.join(', ')}`, '.'));
  }
  if (price) {
    sentences.push(finishSentence(`Suggested pricing is ${price}${unit ? ` ${unit}` : ''}`, '.'));
  }
  if (scheme) {
    sentences.push(finishSentence(`Eligible scheme is ${scheme}`, '.'));
  }
  if (loan) {
    sentences.push(finishSentence(`Maximum loan eligibility is ${loan} rupees`, '.'));
  }
  if (emi) {
    sentences.push(finishSentence(`Estimated monthly EMI after moratorium is ${emi} rupees`, '.'));
  }
  return sentences.filter(Boolean).join(' ');
}
