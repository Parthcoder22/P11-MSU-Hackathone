import React from 'react';
import type { AllocationLineItem, RepaymentEntry, ViabilityMetrics } from './utils/financialEngine';

interface DPRExportProps {
  applicantName: string;
  contactNumber: string;
  location: string;
  businessCategory: string;
  language: 'EN' | 'HI' | 'GU';
  financialSummary: {
    userContribution: number;
    effectiveContribution: number;
    equityShortfall: number;
    maxLoanEligibility: number;
    totalProjectSize: number;
    activeScheme: string;
    interestRate: number;
    tenureMonths: number;
    gracePeriodMonths: number;
    quarterlyInstallment: number;
    moratoriumMonthlyInterest: number;
    estimatedEMI: number;
    capexAmount: number;
    opexAmount: number;
    capexPercent: number;
    opexPercent: number;
    allocationBreakdown: AllocationLineItem[];
  };
  feasibilityReport: {
    marketReach?: { estimatedCustomers: number; catchmentRadiusKm: number; distributionChannels: string[] };
    opportunityAnalysis?: string[];
    swotAnalysis?: { strengths: string[]; weaknesses: string[]; opportunities: string[]; threats: string[] };
    localRisks?: { title: string; description: string; severity: string }[];
    competitorMapping?: { densityIndex: string; summary: string };
    pricingStrategy?: { suggestedPriceUnit: string; benchmarkPrice: string; localAvg?: string };
  };
  repaymentSchedule: RepaymentEntry[];
  viabilityMetrics: ViabilityMetrics;
  ragSources?: string[];
}

type DPRLang = 'EN' | 'HI' | 'GU';

interface DPRStrings {
  govt: string;
  ministry: string;
  coverTitle: string;
  preparedUnder: string;
  projectTitle: string;
  enterpriseUnit: string;
  applicant: string;
  defaultApplicant: string;
  location: string;
  scheme: string;
  totalProjectCost: string;
  reportLanguage: string;
  dateOfPrep: string;
  preparedUsing: string;
  portalName: string;
  aiAdvisoryPortal: string;
  coverDisclaimer: string;
  sec1Title: string;
  sec1_1: string;
  fullName: string;
  mobile: string;
  locLabel: string;
  proposedCategory: string;
  sec1_2: string;
  totalCost100: string;
  marginReq: string;
  capAdjPrefix: string;
  loanAmt90: string;
  activeScheme: string;
  interestRate: string;
  perAnnumReducing: string;
  tenure: string;
  months: string;
  years: string;
  moratoriumPeriod: string;
  interestOnly: string;
  mo: string;
  quarterlyInstallment: string;
  quarter: string;
  monthlyEmiEq: string;
  month: string;
  sec1_3: string;
  lineItem: string;
  type: string;
  share: string;
  amountRs: string;
  capexLabel: string;
  opexLabel: string;
  totalLabel: string;
  sec2Title: string;
  sec2_1: string;
  estCustomers: string;
  catchmentRadius: string;
  km: string;
  distChannels: string;
  defaultChannel: string;
  sec2_2: string;
  defaultOpp: string;
  sec2_3: string;
  strengths: string;
  weaknesses: string;
  opportunities: string;
  threats: string;
  defaultStrength: string;
  defaultWeakness: string;
  defaultOpportunity: string;
  defaultThreat: string;
  sec2_4: string;
  risk: string;
  description: string;
  severity: string;
  noRisks: string;
  sec2_5: string;
  competitorDensity: string;
  blockAssessment: string;
  defaultCompSummary: string;
  suggestedPricing: string;
  localAvg: string;
  ragRef: string;
  sec3Title: string;
  moratoriumSummaryLabel: string;
  interestOnlyShort: string;
  postMoratoriumDesc: string;
  totalInterestPayable: string;
  totalRepayment: string;
  thQuarter: string;
  thType: string;
  thPrincipal: string;
  thInterest: string;
  thTotal: string;
  thBalance: string;
  moratorium: string;
  repayment: string;
  sec4Title: string;
  sec4_1: string;
  estMonthlyRev: string;
  estMonthlyExp: string;
  netMonthlySurplus: string;
  sec4_2: string;
  expenseHead: string;
  estMonthlyCost: string;
  sec4_3: string;
  dscrValue: string;
  viabilityRating: string;
  breakEvenPeriod: string;
  notReachable: string;
  sec5Title: string;
  sec5_1: string;
  sr: string;
  docItem: string;
  status: string;
  checklist: string[];
  sec5_2: string;
  declarationPrefix: string;
  declarationSuffix: string;
  date: string;
  place: string;
  sigApplicant: string;
  sec5_3: string;
  officerName: string;
  designation: string;
  office: string;
  sigSeal: string;
  generatedBy: string;
  aiPlatformOn: string;
  helpline: string;
}

const DPR_TEXT: Record<DPRLang, DPRStrings> = {
  EN: {
    govt: 'Government of India',
    ministry: 'Concessional Credit & Rural Enterprise Advisory',
    coverTitle: 'DETAILED PROJECT REPORT',
    preparedUnder: 'Prepared under',
    projectTitle: 'Project Title',
    enterpriseUnit: 'Enterprise Unit',
    applicant: 'Applicant',
    defaultApplicant: 'Rural Micro-Entrepreneur',
    location: 'Location',
    scheme: 'Scheme',
    totalProjectCost: 'Total Project Cost',
    reportLanguage: 'Report Language',
    dateOfPrep: 'Date of Preparation',
    preparedUsing: 'Prepared using',
    portalName: 'Gramin Udyam Sahayak',
    aiAdvisoryPortal: 'AI Advisory Portal',
    coverDisclaimer: 'Hyper-Local Business Feasibility & Concessional Financial Structuring Plan',
    sec1Title: '1. Applicant Profile & Financial Structuring',
    sec1_1: '1.1 Applicant Information',
    fullName: 'Full Name',
    mobile: 'Mobile (Aadhaar-Linked)',
    locLabel: 'Location (Village / Block / District)',
    proposedCategory: 'Proposed Business Category',
    sec1_2: '1.2 Loan Structuring Summary',
    totalCost100: 'Total Project Cost (100%)',
    marginReq: 'Borrower Margin Contribution (Required)',
    capAdjPrefix: 'includes cap adjustment of',
    loanAmt90: 'Concessional Loan Amount (90% capped)',
    activeScheme: 'Active Scheme',
    interestRate: 'Interest Rate',
    perAnnumReducing: '% per annum (reducing balance)',
    tenure: 'Tenure',
    months: 'months',
    years: 'years',
    moratoriumPeriod: 'Moratorium Period',
    interestOnly: 'Interest only',
    mo: 'mo',
    quarterlyInstallment: 'Quarterly Installment (Post-Moratorium)',
    quarter: 'quarter',
    monthlyEmiEq: 'Monthly EMI Equivalent',
    month: 'month',
    sec1_3: '1.3 Itemized Fund Allocation (100% of Project Cost)',
    lineItem: 'Line Item',
    type: 'Type',
    share: 'Share',
    amountRs: 'Amount (₹)',
    capexLabel: 'Capital Expenditure (CapEx)',
    opexLabel: 'Working Capital (OpEx)',
    totalLabel: 'Total',
    sec2Title: '2. Hyper-Local Feasibility Report',
    sec2_1: '2.1 Market Reach Assessment',
    estCustomers: 'Estimated Local Customers',
    catchmentRadius: 'Catchment Radius',
    km: 'km',
    distChannels: 'Primary Distribution Channels',
    defaultChannel: 'Local Direct Sales',
    sec2_2: '2.2 Opportunity Analysis',
    defaultOpp: 'High regional demand',
    sec2_3: '2.3 SWOT Analysis',
    strengths: 'Strengths',
    weaknesses: 'Weaknesses',
    opportunities: 'Opportunities',
    threats: 'Threats',
    defaultStrength: 'Local resources',
    defaultWeakness: 'Infrastructure gaps',
    defaultOpportunity: 'Market growth',
    defaultThreat: 'Competition',
    sec2_4: '2.4 Localized Threats & Risk Assessment',
    risk: 'Risk',
    description: 'Description',
    severity: 'Severity',
    noRisks: 'No major localized risks identified.',
    sec2_5: '2.5 Competitor Mapping & Product Market Value',
    competitorDensity: 'Competitor Density',
    blockAssessment: 'Block Assessment',
    defaultCompSummary: 'Manageable competition',
    suggestedPricing: 'Suggested Pricing Benchmark',
    localAvg: 'Regional Local Average',
    ragRef: 'Knowledge Base References (RAG)',
    sec3Title: '3. Quarterly Repayment Schedule',
    moratoriumSummaryLabel: 'Moratorium Period',
    interestOnlyShort: 'interest-only',
    postMoratoriumDesc: 'Post-moratorium: Reducing-balance quarterly installments.',
    totalInterestPayable: 'Total Interest Payable',
    totalRepayment: 'Total Repayment',
    thQuarter: 'Quarter',
    thType: 'Type',
    thPrincipal: 'Principal (₹)',
    thInterest: 'Interest (₹)',
    thTotal: 'Total (₹)',
    thBalance: 'Balance (₹)',
    moratorium: 'Moratorium',
    repayment: 'Repayment',
    sec4Title: '4. Enterprise Viability & Operational Costs',
    sec4_1: '4.1 Monthly Unit Economics',
    estMonthlyRev: 'Estimated Monthly Revenue',
    estMonthlyExp: 'Estimated Monthly Operating Expenses',
    netMonthlySurplus: 'Net Monthly Surplus',
    sec4_2: '4.2 Itemized Monthly Operational Cost Breakdown',
    expenseHead: 'Expense Head',
    estMonthlyCost: 'Estimated Monthly Cost (₹)',
    sec4_3: '4.3 Debt Service Coverage Ratio (DSCR) & Break-Even',
    dscrValue: 'DSCR Value',
    viabilityRating: 'Viability Rating',
    breakEvenPeriod: 'Break-Even Period (incl. interest proxy)',
    notReachable: 'Not reachable at current margin',
    sec5Title: '5. Declaration & Bank Sanction Checklist',
    sec5_1: '5.1 Bank Sanction Checklist',
    sr: 'Sr.',
    docItem: 'Document / Verification Item',
    status: 'Status',
    checklist: [
      'Aadhaar Card (Original + Photocopy)',
      'PAN Card / Form 60',
      'Bank Passbook / Statement (6 months)',
      'Passport-size Photographs (3 nos.)',
      'Caste / Category Certificate (if applicable)',
      'Project Site Verification by Field Officer',
      'Quotation from Equipment / Machinery Supplier',
      'EDP / Skill Training Certificate',
      'Margin Money Receipt / Proof of Contribution',
      'NOC from Local Body / Gram Panchayat (if required)',
    ],
    sec5_2: "5.2 Applicant's Declaration",
    declarationPrefix: 'I,',
    declarationSuffix: 'hereby declare that the information provided in this Detailed Project Report is true and correct to the best of my knowledge.',
    date: 'Date',
    place: 'Place',
    sigApplicant: 'Signature of Applicant',
    sec5_3: '5.3 Recommending Officer',
    officerName: 'Name',
    designation: 'Designation',
    office: 'Office: District Industries Centre (DIC) / SCA / Bank Branch',
    sigSeal: 'Signature & Seal',
    generatedBy: 'Generated by',
    aiPlatformOn: 'AI-powered advisory platform on',
    helpline: 'National Rural Credit Helpline: 1800-180-1111',
  },
  HI: {
    govt: 'भारत सरकार',
    ministry: 'रियायती ऋण एवं ग्रामीण उद्यम परामर्श',
    coverTitle: 'विस्तृत परियोजना रिपोर्ट (DPR)',
    preparedUnder: 'योजना के अंतर्गत तैयार:',
    projectTitle: 'परियोजना का नाम',
    enterpriseUnit: 'उद्यम इकाई',
    applicant: 'आवेदक',
    defaultApplicant: 'ग्रामीण सूक्ष्म उद्यमी',
    location: 'स्थान',
    scheme: 'योजना',
    totalProjectCost: 'कुल परियोजना लागत',
    reportLanguage: 'रिपोर्ट की भाषा',
    dateOfPrep: 'तैयार करने की तिथि',
    preparedUsing: 'द्वारा तैयार:',
    portalName: 'ग्रामीण उद्यम सहायक',
    aiAdvisoryPortal: 'AI परामर्श पोर्टल',
    coverDisclaimer: 'स्थानीय व्यवसाय व्यवहार्यता एवं रियायती वित्तीय संरचना योजना',
    sec1Title: '1. आवेदक विवरण एवं वित्तीय संरचना',
    sec1_1: '1.1 आवेदक की जानकारी',
    fullName: 'पूरा नाम',
    mobile: 'मोबाइल नंबर (आधार से लिंक)',
    locLabel: 'स्थान (गाँव / ब्लॉक / जिला)',
    proposedCategory: 'प्रस्तावित व्यवसाय श्रेणी',
    sec1_2: '1.2 ऋण संरचना सारांश',
    totalCost100: 'कुल परियोजना लागत (100%)',
    marginReq: 'आवेदक का मार्जिन योगदान (आवश्यक)',
    capAdjPrefix: 'ऋण सीमा समायोजन सहित',
    loanAmt90: 'रियायती ऋण राशि (अधिकतम 90%)',
    activeScheme: 'सक्रिय योजना',
    interestRate: 'ब्याज दर',
    perAnnumReducing: '% वार्षिक (घटते शेष पर)',
    tenure: 'ऋण अवधि',
    months: 'माह',
    years: 'वर्ष',
    moratoriumPeriod: 'मोरेटोरियम (छूट) अवधि',
    interestOnly: 'केवल ब्याज',
    mo: 'माह',
    quarterlyInstallment: 'तिमाही किस्त (मोरेटोरियम के बाद)',
    quarter: 'तिमाही',
    monthlyEmiEq: 'मासिक किस्त (EMI) समतुल्य',
    month: 'माह',
    sec1_3: '1.3 मदवार व्यय विभाजन (कुल परियोजना लागत का 100%)',
    lineItem: 'व्यय मद',
    type: 'प्रकार',
    share: 'हिस्सा',
    amountRs: 'राशि (₹)',
    capexLabel: 'पूंजीगत व्यय (CapEx)',
    opexLabel: 'कार्यशील पूंजी (OpEx)',
    totalLabel: 'कुल योग',
    sec2Title: '2. स्थानीय व्यवसाय व्यवहार्यता रिपोर्ट',
    sec2_1: '2.1 बाज़ार पहुंच आकलन',
    estCustomers: 'अनुमानित स्थानीय ग्राहक',
    catchmentRadius: 'व्यापार क्षेत्र दायरा',
    km: 'किमी',
    distChannels: 'प्रमुख बिक्री एवं वितरण माध्यम',
    defaultChannel: 'स्थानीय सीधी बिक्री',
    sec2_2: '2.2 अवसर विश्लेषण',
    defaultOpp: 'क्षेत्रीय स्तर पर अच्छी मांग',
    sec2_3: '2.3 SWOT विश्लेषण',
    strengths: 'ताकत (Strengths)',
    weaknesses: 'कमज़ोरी (Weaknesses)',
    opportunities: 'अवसर (Opportunities)',
    threats: 'खतरे (Threats)',
    defaultStrength: 'स्थानीय संसाधनों की उपलब्धता',
    defaultWeakness: 'बुनियादी ढांचे की कमी',
    defaultOpportunity: 'बाज़ार में वृद्धि की संभावना',
    defaultThreat: 'स्थानीय प्रतिस्पर्धा',
    sec2_4: '2.4 स्थानीय जोखिम एवं चुनौती आकलन',
    risk: 'जोखिम',
    description: 'विवरण',
    severity: 'गंभीरता',
    noRisks: 'कोई प्रमुख स्थानीय जोखिम दर्ज नहीं है।',
    sec2_5: '2.5 प्रतिस्पर्धा मानचित्रण एवं बाज़ार मूल्य',
    competitorDensity: 'स्थानीय प्रतिस्पर्धा स्तर',
    blockAssessment: 'ब्लॉक स्तरीय आकलन',
    defaultCompSummary: 'संतुलित प्रतिस्पर्धा',
    suggestedPricing: 'सुझावित बिक्री मूल्य',
    localAvg: 'क्षेत्रीय औसत मूल्य',
    ragRef: 'सत्यापित सरकारी स्रोत (RAG)',
    sec3Title: '3. तिमाही ऋण पुनर्भुगतान अनुसूची',
    moratoriumSummaryLabel: 'मोरेटोरियम अवधि',
    interestOnlyShort: 'केवल ब्याज',
    postMoratoriumDesc: 'मोरेटोरियम के बाद: घटते शेष (reducing balance) पर तिमाही किस्तें।',
    totalInterestPayable: 'कुल देय ब्याज',
    totalRepayment: 'कुल पुनर्भुगतान राशि',
    thQuarter: 'तिमाही',
    thType: 'प्रकार',
    thPrincipal: 'मूलधन (₹)',
    thInterest: 'ब्याज (₹)',
    thTotal: 'कुल किस्त (₹)',
    thBalance: 'शेष मूलधन (₹)',
    moratorium: 'मोरेटोरियम',
    repayment: 'किस्त भुगतान',
    sec4Title: '4. उद्यम व्यवहार्यता एवं संचालन व्यय',
    sec4_1: '4.1 मासिक इकाई अर्थशास्त्र (Unit Economics)',
    estMonthlyRev: 'अनुमानित मासिक आय',
    estMonthlyExp: 'अनुमानित मासिक संचालन खर्च',
    netMonthlySurplus: 'शुद्ध मासिक बचत (Surplus)',
    sec4_2: '4.2 मदवार मासिक संचालन खर्च विवरण',
    expenseHead: 'खर्च का मद',
    estMonthlyCost: 'अनुमानित मासिक खर्च (₹)',
    sec4_3: '4.3 ऋण सेवा कवरेज अनुपात (DSCR) एवं ब्रेक-ईवन',
    dscrValue: 'DSCR मान',
    viabilityRating: 'व्यवहार्यता रेटिंग',
    breakEvenPeriod: 'ब्रेक-ईवन अवधि (ब्याज सहित)',
    notReachable: 'वर्तमान मार्जिन पर संभव नहीं',
    sec5Title: '5. घोषणा पत्र एवं बैंक स्वीकृति चेकलिस्ट',
    sec5_1: '5.1 बैंक स्वीकृति चेकलिस्ट',
    sr: 'क्र.',
    docItem: 'दस्तावेज़ / सत्यापन विवरण',
    status: 'स्थिति',
    checklist: [
      'Aadhaar कार्ड (मूल प्रति + फोटोकॉपी)',
      'PAN कार्ड / Form 60',
      'बैंक पासबुक / स्टेटमेंट (पिछले 6 माह)',
      'पासपोर्ट साइज फोटो (3 प्रतियां)',
      'जाति / श्रेणी प्रमाण पत्र (यदि लागू हो)',
      'फील्ड अधिकारी द्वारा कार्यस्थल सत्यापन',
      'मशीनरी / उपकरण आपूर्तिकर्ता का कोटेशन',
      'EDP / कौशल प्रशिक्षण प्रमाण पत्र',
      'मार्जिन मनी रसीद / योगदान प्रमाण',
      'स्थानीय निकाय / ग्राम पंचायत से NOC (यदि आवश्यक हो)',
    ],
    sec5_2: '5.2 आवेदक का घोषणा पत्र',
    declarationPrefix: 'मैं,',
    declarationSuffix: 'एतद्द्वारा घोषणा करता/करती हूँ कि इस विस्तृत परियोजना रिपोर्ट (DPR) में दी गई सभी जानकारी मेरी जानकारी और विश्वास के अनुसार सत्य एवं सही है।',
    date: 'तिथि',
    place: 'स्थान',
    sigApplicant: 'आवेदक के हस्ताक्षर',
    sec5_3: '5.3 अनुशंसा अधिकारी',
    officerName: 'नाम',
    designation: 'पदनाम',
    office: 'कार्यालय: जिला उद्योग केंद्र (DIC) / SCA / बैंक शाखा',
    sigSeal: 'हस्ताक्षर एवं मुहर',
    generatedBy: 'द्वारा जनित:',
    aiPlatformOn: 'AI-संचालित परामर्श पोर्टल, तिथि:',
    helpline: 'राष्ट्रीय ग्रामीण ऋण हेल्पलाइन: 1800-180-1111',
  },
  GU: {
    govt: 'ભારત સરકાર',
    ministry: 'રાહત ધિરાણ અને ગ્રામીણ ઉદ્યમ સલાહ',
    coverTitle: 'વિગતવાર પ્રોજેક્ટ અહેવાલ (DPR)',
    preparedUnder: 'યોજના હેઠળ તૈયાર:',
    projectTitle: 'પ્રોજેક્ટનું નામ',
    enterpriseUnit: 'ઉદ્યમ એકમ',
    applicant: 'અરજદાર',
    defaultApplicant: 'ગ્રામીણ સૂક્ષ્મ ઉદ્યમી',
    location: 'સ્થળ',
    scheme: 'યોજના',
    totalProjectCost: 'કુલ પ્રોજેક્ટ ખર્ચ',
    reportLanguage: 'અહેવાલની ભાષા',
    dateOfPrep: 'તૈયાર કર્યાની તારીખ',
    preparedUsing: 'દ્વારા તૈયાર:',
    portalName: 'ગ્રામીણ ઉદ્યમ સહાયક',
    aiAdvisoryPortal: 'AI સલાહ પોર્ટલ',
    coverDisclaimer: 'સ્થાનિક વ્યવસાય વ્યવહારિકતા અને રાહત નાણાકીય માળખાકીય યોજના',
    sec1Title: '1. અરજદારની વિગત અને નાણાકીય માળખું',
    sec1_1: '1.1 અરજદારની માહિતી',
    fullName: 'પૂરું નામ',
    mobile: 'મોબાઇલ નંબર (આધાર-લિંક)',
    locLabel: 'સ્થળ (ગામ / બ્લોક / જિલ્લો)',
    proposedCategory: 'સૂચિત વ્યવસાય શ્રેણી',
    sec1_2: '1.2 લોન માળખાકીય સારાંશ',
    totalCost100: 'કુલ પ્રોજેક્ટ ખર્ચ (100%)',
    marginReq: 'અરજદારનું માર્જિન યોગદાન (જરૂરી)',
    capAdjPrefix: 'લોન મર્યાદા સમાયોજન સહિત',
    loanAmt90: 'રાહત લોન રકમ (મહત્તમ 90%)',
    activeScheme: 'સક્રિય યોજના',
    interestRate: 'વ્યાજ દર',
    perAnnumReducing: '% વાર્ષિક (ઘટતી બાકી રકમ પર)',
    tenure: 'લોન મુદત',
    months: 'મહિના',
    years: 'વર્ષ',
    moratoriumPeriod: 'મોરેટોરિયમ (રાહત) અવધિ',
    interestOnly: 'ફક્ત વ્યાજ',
    mo: 'મહિનો',
    quarterlyInstallment: 'ત્રિમાસિક હપ્તો (મોરેટોરિયમ પછી)',
    quarter: 'ત્રિમાસિક',
    monthlyEmiEq: 'માસિક હપ્તો (EMI) સમકક્ષ',
    month: 'મહિનો',
    sec1_3: '1.3 વિગતવાર ખર્ચ વિભાજન (કુલ પ્રોજેક્ટ ખર્ચના 100%)',
    lineItem: 'ખર્ચની વિગત',
    type: 'પ્રકાર',
    share: 'હિસ્સો',
    amountRs: 'રકમ (₹)',
    capexLabel: 'મૂડી ખર્ચ (CapEx)',
    opexLabel: 'કાર્યશીલ મૂડી (OpEx)',
    totalLabel: 'કુલ સરવાળો',
    sec2Title: '2. સ્થાનિક વ્યવસાય વ્યવહારિકતા અહેવાલ',
    sec2_1: '2.1 બજાર પહોંચ મૂલ્યાંકન',
    estCustomers: 'અંદાજિત સ્થાનિક ગ્રાહકો',
    catchmentRadius: 'વ્યાપાર વિસ્તાર ત્રિજ્યા',
    km: 'કિમી',
    distChannels: 'મુખ્ય વેચાણ અને વિતરણ માધ્યમો',
    defaultChannel: 'સ્થાનિક સીધું વેચાણ',
    sec2_2: '2.2 તક વિશ્લેષણ',
    defaultOpp: 'પ્રાદેશિક સ્તરે સારી માંગ',
    sec2_3: '2.3 SWOT વિશ્લેષણ',
    strengths: 'શક્તિ (Strengths)',
    weaknesses: 'નબળાઈ (Weaknesses)',
    opportunities: 'તક (Opportunities)',
    threats: 'જોખમ (Threats)',
    defaultStrength: 'સ્થાનિક સંસાધનોની ઉપલબ્ધતા',
    defaultWeakness: 'માળખાકીય સુવિધાઓનો અભાવ',
    defaultOpportunity: 'બજાર વૃદ્ધિની તકો',
    defaultThreat: 'સ્થાનિક હરીફાઈ',
    sec2_4: '2.4 સ્થાનિક જોખમ અને પડકાર મૂલ્યાંકન',
    risk: 'જોખમ',
    description: 'વિગત',
    severity: 'તીવ્રતા',
    noRisks: 'કોઈ મોટું સ્થાનિક જોખમ નોંધાયેલ નથી.',
    sec2_5: '2.5 હરીફાઈ મૂલ્યાંકન અને બજાર મૂલ્ય',
    competitorDensity: 'સ્થાનિક હરીફાઈ સ્તર',
    blockAssessment: 'બ્લોક સ્તરીય મૂલ્યાંકન',
    defaultCompSummary: 'સંતુલિત હરીફાઈ',
    suggestedPricing: 'સૂચવેલ વેચાણ ભાવ',
    localAvg: 'પ્રાદેશિક સરેરાશ ભાવ',
    ragRef: 'ચકાસાયેલ સરકારી સ્ત્રોતો (RAG)',
    sec3Title: '3. ત્રિમાસિક લોન ચુકવણી પત્રક',
    moratoriumSummaryLabel: 'મોરેટોરિયમ અવધિ',
    interestOnlyShort: 'ફક્ત વ્યાજ',
    postMoratoriumDesc: 'મોરેટોરિયમ પછી: ઘટતી બાકી રકમ પર ત્રિમાસિક હપ્તા.',
    totalInterestPayable: 'કુલ ચૂકવવાપાત્ર વ્યાજ',
    totalRepayment: 'કુલ ચુકવણી રકમ',
    thQuarter: 'ત્રિમાસિક',
    thType: 'પ્રકાર',
    thPrincipal: 'મુદ્દલ (₹)',
    thInterest: 'વ્યાજ (₹)',
    thTotal: 'કુલ હપ્તો (₹)',
    thBalance: 'બાકી મુદ્દલ (₹)',
    moratorium: 'મોરેટોરિયમ',
    repayment: 'હપ્તા ચુકવણી',
    sec4Title: '4. ઉદ્યમ વ્યવહારિકતા અને સંચાલન ખર્ચ',
    sec4_1: '4.1 માસિક એકમ અર્થશાસ્ત્ર (Unit Economics)',
    estMonthlyRev: 'અંદાજિત માસિક આવક',
    estMonthlyExp: 'અંદાજિત માસિક સંચાલન ખર્ચ',
    netMonthlySurplus: 'ચોખ્ખી માસિક બચત (Surplus)',
    sec4_2: '4.2 વિગતવાર માસિક સંચાલન ખર્ચ',
    expenseHead: 'ખર્ચનું શીર્ષક',
    estMonthlyCost: 'અંદાજિત માસિક ખર્ચ (₹)',
    sec4_3: '4.3 દેવા ચુકવણી ક્ષમતા ગુણોત્તર (DSCR) અને બ્રેક-ઈવન',
    dscrValue: 'DSCR મૂલ્ય',
    viabilityRating: 'વ્યવહારિકતા રેટિંગ',
    breakEvenPeriod: 'બ્રેક-ઈવન અવધિ (વ્યાજ સહિત)',
    notReachable: 'વર્તમાન માર્જિન પર શક્ય નથી',
    sec5Title: '5. ઘોષણાપત્ર અને બેંક મંજૂરી ચેકલિસ્ટ',
    sec5_1: '5.1 બેંક મંજૂરી ચેકલિસ્ટ',
    sr: 'ક્રમ',
    docItem: 'દસ્તાવેજ / ચકાસણી વિગત',
    status: 'સ્થિતિ',
    checklist: [
      'Aadhaar કાર્ડ (મૂળ નકલ + ફોટોકોપી)',
      'PAN કાર્ડ / Form 60',
      'બેંક પાસબુક / સ્ટેટમેન્ટ (છેલ્લા 6 મહિના)',
      'પાસપોર્ટ સાઇઝના ફોટા (3 નંગ)',
      'જાતિ / વર્ગ પ્રમાણપત્ર (જો લાગુ પડતું હોય તો)',
      'ફિલ્ડ ઓફિસર દ્વારા સ્થળ ચકાસણી',
      'મશીનરી / સાધન સપ્લાયરનું ક્વોટેશન',
      'EDP / કૌશલ્ય તાલીમ પ્રમાણપત્ર',
      'માર્જિન મની રસીદ / યોગદાનનો પુરાવો',
      'સ્થાનિક સંસ્થા / ગ્રામ પંચાયત તરફથી NOC (જો જરૂરી હોય તો)',
    ],
    sec5_2: '5.2 અરજદારનું ઘોષણાપત્ર',
    declarationPrefix: 'હું,',
    declarationSuffix: 'આથી જાહેર કરું છું કે આ વિગતવાર પ્રોજેક્ટ અહેવાલ (DPR) માં આપવામાં આવેલી તમામ માહિતી મારી જાણ મુજબ સાચી અને સચોટ છે.',
    date: 'તારીખ',
    place: 'સ્થળ',
    sigApplicant: 'અરજદારની સહી',
    sec5_3: '5.3 ભલામણ અધિકારી',
    officerName: 'નામ',
    designation: 'હોદ્દો',
    office: 'કચેરી: જિલ્લા ઉદ્યોગ કેન્દ્ર (DIC) / SCA / બેંક શાખા',
    sigSeal: 'સહી અને સિક્કો',
    generatedBy: 'દ્વારા જનરેટ:',
    aiPlatformOn: 'AI-આધારિત સલાહ પોર્ટલ, તારીખ:',
    helpline: 'રાષ્ટ્રીય ગ્રામીણ ધિરાણ હેલ્પલાઇન: 1800-180-1111',
  },
};

const formatINR = (val: number | null | undefined): string => {
  const safeVal = typeof val === 'number' && Number.isFinite(val) ? val : 0;
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(safeVal);
};

const today = () =>
  new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' });

export default function DPRExport({
  applicantName,
  contactNumber,
  location,
  businessCategory,
  language,
  financialSummary: fs,
  feasibilityReport: fr,
  repaymentSchedule,
  viabilityMetrics: vm,
  ragSources = [],
}: DPRExportProps) {
  const t = DPR_TEXT[language] || DPR_TEXT.EN;
  const safeSchedule = Array.isArray(repaymentSchedule) ? repaymentSchedule : [];
  const safeAllocation = Array.isArray(fs?.allocationBreakdown) ? fs.allocationBreakdown : [];
  const safeExpenseBreakdown = Array.isArray(vm?.monthlyExpenseBreakdown) ? vm.monthlyExpenseBreakdown : [];
  const safeRagSources = Array.isArray(ragSources) ? ragSources.filter(Boolean) : [];
  const safeChannels =
    Array.isArray(fr?.marketReach?.distributionChannels) && fr.marketReach.distributionChannels.length > 0
      ? fr.marketReach.distributionChannels
      : [t.defaultChannel];
  const safeOpportunities =
    Array.isArray(fr?.opportunityAnalysis) && fr.opportunityAnalysis.length > 0
      ? fr.opportunityAnalysis
      : [t.defaultOpp];
  const safeStrengths =
    Array.isArray(fr?.swotAnalysis?.strengths) && fr.swotAnalysis.strengths.length > 0
      ? fr.swotAnalysis.strengths
      : [t.defaultStrength];
  const safeWeaknesses =
    Array.isArray(fr?.swotAnalysis?.weaknesses) && fr.swotAnalysis.weaknesses.length > 0
      ? fr.swotAnalysis.weaknesses
      : [t.defaultWeakness];
  const safeSwotOpps =
    Array.isArray(fr?.swotAnalysis?.opportunities) && fr.swotAnalysis.opportunities.length > 0
      ? fr.swotAnalysis.opportunities
      : [t.defaultOpportunity];
  const safeThreats =
    Array.isArray(fr?.swotAnalysis?.threats) && fr.swotAnalysis.threats.length > 0
      ? fr.swotAnalysis.threats
      : [t.defaultThreat];
  const safeRisks = Array.isArray(fr?.localRisks) ? fr.localRisks : [];

  const totalInterest = safeSchedule.reduce((s, q) => s + (Number.isFinite(q?.interestPaid) ? q.interestPaid : 0), 0);
  const safeLoanEligibility = Number.isFinite(fs?.maxLoanEligibility) ? fs.maxLoanEligibility : 0;
  const safeDscr = typeof vm?.dscr === 'number' && Number.isFinite(vm.dscr) ? vm.dscr : 0;
  const safeTenureMonths = Number.isFinite(fs?.tenureMonths) ? fs.tenureMonths : 0;
  const safeYears = Math.round(safeTenureMonths / 12);
  const safeCustomers =
    typeof fr?.marketReach?.estimatedCustomers === 'number' && Number.isFinite(fr.marketReach.estimatedCustomers)
      ? fr.marketReach.estimatedCustomers.toLocaleString('en-IN')
      : '1,250';
  const safeRadius =
    typeof fr?.marketReach?.catchmentRadiusKm === 'number' && Number.isFinite(fr.marketReach.catchmentRadiusKm)
      ? fr.marketReach.catchmentRadiusKm
      : 5;

  return (
    <div id="dpr-export-container" className="dpr-container hidden print:block">
      {/* ═══════════════ PAGE 1: COVER PAGE ═══════════════ */}
      <div className="dpr-page">
        <div className="dpr-cover">
          <div className="dpr-cover-header">
            <p className="dpr-cover-govt">{t.govt}</p>
            <p className="dpr-cover-ministry">{t.ministry}</p>
            <hr className="dpr-hr" />
            <h1 className="dpr-cover-title">{t.coverTitle}</h1>
            <p className="dpr-cover-subtitle">({t.preparedUnder} {fs?.activeScheme || '—'})</p>
          </div>

          <div className="dpr-cover-body">
            <table className="dpr-cover-table">
              <tbody>
                <tr><td className="dpr-label">{t.projectTitle}</td><td className="dpr-value">{businessCategory || '—'} {t.enterpriseUnit}</td></tr>
                <tr><td className="dpr-label">{t.applicant}</td><td className="dpr-value">{applicantName || t.defaultApplicant}</td></tr>
                <tr><td className="dpr-label">{t.location}</td><td className="dpr-value">{location || '—'}</td></tr>
                <tr><td className="dpr-label">{t.scheme}</td><td className="dpr-value">{fs?.activeScheme || '—'}</td></tr>
                <tr><td className="dpr-label">{t.totalProjectCost}</td><td className="dpr-value">₹{formatINR(fs?.totalProjectSize)}</td></tr>
                <tr><td className="dpr-label">{t.reportLanguage}</td><td className="dpr-value">{language === 'HI' ? 'Hindi (हिंदी)' : language === 'GU' ? 'Gujarati (ગુજરાતી)' : 'English'}</td></tr>
                <tr><td className="dpr-label">{t.dateOfPrep}</td><td className="dpr-value">{today()}</td></tr>
              </tbody>
            </table>
          </div>

          <div className="dpr-cover-footer">
            <p>{t.preparedUsing} <strong>{t.portalName}</strong> {t.aiAdvisoryPortal}</p>
            <p className="dpr-disclaimer">{t.coverDisclaimer}</p>
          </div>
        </div>
      </div>

      {/* ═══════════════ PAGE 2: APPLICANT PROFILE & FINANCIAL STRUCTURING ═══════════════ */}
      <div className="dpr-page">
        <h2 className="dpr-section-title">{t.sec1Title}</h2>

        <h3 className="dpr-subsection">{t.sec1_1}</h3>
        <table className="dpr-table">
          <tbody>
            <tr><td className="dpr-label">{t.fullName}</td><td>{applicantName || '—'}</td></tr>
            <tr><td className="dpr-label">{t.mobile}</td><td>+91 {contactNumber || '—'}</td></tr>
            <tr><td className="dpr-label">{t.locLabel}</td><td>{location || '—'}</td></tr>
            <tr><td className="dpr-label">{t.proposedCategory}</td><td>{businessCategory || '—'}</td></tr>
          </tbody>
        </table>

        <h3 className="dpr-subsection">{t.sec1_2}</h3>
        <table className="dpr-table">
          <tbody>
            <tr><td className="dpr-label">{t.totalCost100}</td><td className="dpr-value-bold">₹{formatINR(fs?.totalProjectSize)}</td></tr>
            <tr>
              <td className="dpr-label">{t.marginReq}</td>
              <td>
                ₹{formatINR(fs?.effectiveContribution)}
                {(fs?.equityShortfall || 0) > 0 ? ` (${t.capAdjPrefix} ₹${formatINR(fs?.equityShortfall)})` : ' (10%)'}
              </td>
            </tr>
            <tr><td className="dpr-label">{t.loanAmt90}</td><td className="dpr-value-bold">₹{formatINR(safeLoanEligibility)}</td></tr>
            <tr><td className="dpr-label">{t.activeScheme}</td><td>{fs?.activeScheme || '—'}</td></tr>
            <tr><td className="dpr-label">{t.interestRate}</td><td>{fs?.interestRate ?? 0}{t.perAnnumReducing}</td></tr>
            <tr><td className="dpr-label">{t.tenure}</td><td>{safeTenureMonths} {t.months} ({safeYears} {t.years})</td></tr>
            <tr><td className="dpr-label">{t.moratoriumPeriod}</td><td>{fs?.gracePeriodMonths ?? 0} {t.months} ({t.interestOnly}: ₹{formatINR(fs?.moratoriumMonthlyInterest)}/{t.mo})</td></tr>
            <tr><td className="dpr-label">{t.quarterlyInstallment}</td><td className="dpr-value-bold">₹{formatINR(fs?.quarterlyInstallment)} / {t.quarter}</td></tr>
            <tr><td className="dpr-label">{t.monthlyEmiEq}</td><td>₹{formatINR(fs?.estimatedEMI)} / {t.month}</td></tr>
          </tbody>
        </table>

        <h3 className="dpr-subsection">{t.sec1_3}</h3>
        <table className="dpr-table">
          <thead>
            <tr>
              <th>{t.lineItem}</th>
              <th>{t.type}</th>
              <th>{t.share}</th>
              <th>{t.amountRs}</th>
            </tr>
          </thead>
          <tbody>
            {safeAllocation.map((item, idx) => (
              <tr key={idx}>
                <td>{item?.label || '—'}</td>
                <td>{item?.category === 'CAPEX' ? t.capexLabel : t.opexLabel}</td>
                <td>{item?.percent ?? 0}%</td>
                <td>₹{formatINR(item?.amount)}</td>
              </tr>
            ))}
            <tr>
              <td className="dpr-label">{t.totalLabel} (CapEx {fs?.capexPercent ?? 0}% / OpEx {fs?.opexPercent ?? 0}%)</td>
              <td>—</td>
              <td><strong>100%</strong></td>
              <td className="dpr-value-bold">₹{formatINR(fs?.totalProjectSize)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* ═══════════════ PAGE 3: FEASIBILITY REPORT ═══════════════ */}
      <div className="dpr-page">
        <h2 className="dpr-section-title">{t.sec2Title}</h2>

        <h3 className="dpr-subsection">{t.sec2_1}</h3>
        <table className="dpr-table">
          <tbody>
            <tr><td className="dpr-label">{t.estCustomers}</td><td>{safeCustomers}+</td></tr>
            <tr><td className="dpr-label">{t.catchmentRadius}</td><td>{safeRadius} {t.km}</td></tr>
            <tr>
              <td className="dpr-label">{t.distChannels}</td>
              <td>{safeChannels.join('; ')}</td>
            </tr>
          </tbody>
        </table>

        <h3 className="dpr-subsection">{t.sec2_2}</h3>
        <ol className="dpr-list">
          {safeOpportunities.map((opp, idx) => (
            <li key={idx}>{opp}</li>
          ))}
        </ol>

        <h3 className="dpr-subsection">{t.sec2_3}</h3>
        <table className="dpr-table dpr-swot-table">
          <thead><tr><th>{t.strengths}</th><th>{t.weaknesses}</th></tr></thead>
          <tbody>
            <tr>
              <td><ul>{safeStrengths.map((s, i) => <li key={i}>{s}</li>)}</ul></td>
              <td><ul>{safeWeaknesses.map((w, i) => <li key={i}>{w}</li>)}</ul></td>
            </tr>
          </tbody>
          <thead><tr><th>{t.opportunities}</th><th>{t.threats}</th></tr></thead>
          <tbody>
            <tr>
              <td><ul>{safeSwotOpps.map((o, i) => <li key={i}>{o}</li>)}</ul></td>
              <td><ul>{safeThreats.map((th, i) => <li key={i}>{th}</li>)}</ul></td>
            </tr>
          </tbody>
        </table>

        <h3 className="dpr-subsection">{t.sec2_4}</h3>
        <table className="dpr-table">
          <thead><tr><th>{t.risk}</th><th>{t.description}</th><th>{t.severity}</th></tr></thead>
          <tbody>
            {safeRisks.length > 0 ? (
              safeRisks.map((r, idx) => (
                <tr key={idx}>
                  <td className="dpr-label">{r?.title || '—'}</td>
                  <td>{r?.description || '—'}</td>
                  <td><strong>{r?.severity || '—'}</strong></td>
                </tr>
              ))
            ) : (
              <tr><td colSpan={3}>{t.noRisks}</td></tr>
            )}
          </tbody>
        </table>

        <h3 className="dpr-subsection">{t.sec2_5}</h3>
        <table className="dpr-table">
          <tbody>
            <tr><td className="dpr-label">{t.competitorDensity}</td><td>{fr?.competitorMapping?.densityIndex || 'LOW'}</td></tr>
            <tr><td className="dpr-label">{t.blockAssessment}</td><td>{fr?.competitorMapping?.summary || t.defaultCompSummary}</td></tr>
            <tr><td className="dpr-label">{t.suggestedPricing}</td><td>{fr?.pricingStrategy?.benchmarkPrice || '—'} {fr?.pricingStrategy?.suggestedPriceUnit || ''}</td></tr>
            <tr><td className="dpr-label">{t.localAvg}</td><td>{fr?.pricingStrategy?.localAvg || '—'}</td></tr>
          </tbody>
        </table>

        {safeRagSources.length > 0 && (
          <p className="dpr-note">{t.ragRef}: {safeRagSources.join(', ')}</p>
        )}
      </div>

      {/* ═══════════════ PAGE 4: REPAYMENT SCHEDULE ═══════════════ */}
      <div className="dpr-page">
        <h2 className="dpr-section-title">{t.sec3Title}</h2>
        <p className="dpr-note">
          {t.moratoriumSummaryLabel}: {fs?.gracePeriodMonths ?? 0} {t.months} ({t.interestOnlyShort}). {t.postMoratoriumDesc}{' '}
          {t.totalInterestPayable}: ₹{formatINR(totalInterest)} | {t.totalRepayment}: ₹{formatINR(safeLoanEligibility + totalInterest)}.
        </p>

        <table className="dpr-table dpr-repayment-table">
          <thead>
            <tr>
              <th>{t.thQuarter}</th>
              <th>{t.thType}</th>
              <th>{t.thPrincipal}</th>
              <th>{t.thInterest}</th>
              <th>{t.thTotal}</th>
              <th>{t.thBalance}</th>
            </tr>
          </thead>
          <tbody>
            {safeSchedule.map((entry) => (
              <tr key={entry.quarter} className={entry.type === 'MORATORIUM' ? 'dpr-moratorium-row' : ''}>
                <td>Q{entry.quarter}</td>
                <td>{entry.type === 'MORATORIUM' ? t.moratorium : t.repayment}</td>
                <td>{entry.principalPaid === 0 ? '—' : formatINR(entry.principalPaid)}</td>
                <td>{formatINR(entry.interestPaid)}</td>
                <td>{formatINR(entry.totalPayment ?? entry.principalPaid + entry.interestPaid)}</td>
                <td>{formatINR(entry.balance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ═══════════════ PAGE 5: VIABILITY & UNIT ECONOMICS ═══════════════ */}
      <div className="dpr-page">
        <h2 className="dpr-section-title">{t.sec4Title}</h2>

        <h3 className="dpr-subsection">{t.sec4_1}</h3>
        <table className="dpr-table">
          <tbody>
            <tr><td className="dpr-label">{t.estMonthlyRev}</td><td className="dpr-value-bold">₹{formatINR(vm?.estimatedMonthlyRevenue)}</td></tr>
            <tr><td className="dpr-label">{t.estMonthlyExp}</td><td>₹{formatINR(vm?.estimatedMonthlyExpenses)}</td></tr>
            <tr><td className="dpr-label">{t.netMonthlySurplus}</td><td className="dpr-value-bold">₹{formatINR(vm?.netMonthlySurplus)}</td></tr>
            <tr><td className="dpr-label">{t.monthlyEmiEq}</td><td>₹{formatINR(fs?.estimatedEMI)}</td></tr>
          </tbody>
        </table>

        <h3 className="dpr-subsection">{t.sec4_2}</h3>
        <table className="dpr-table">
          <thead><tr><th>{t.expenseHead}</th><th>{t.estMonthlyCost}</th></tr></thead>
          <tbody>
            {safeExpenseBreakdown.map((item, idx) => (
              <tr key={idx}>
                <td className="dpr-label">{item?.label || '—'}</td>
                <td>₹{formatINR(item?.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3 className="dpr-subsection">{t.sec4_3}</h3>
        <table className="dpr-table">
          <tbody>
            <tr><td className="dpr-label">{t.dscrValue}</td><td className="dpr-value-bold">{safeDscr.toFixed(2)}</td></tr>
            <tr><td className="dpr-label">{t.viabilityRating}</td><td className="dpr-value-bold">{vm?.viabilityRating || '—'}</td></tr>
            <tr>
              <td className="dpr-label">{t.breakEvenPeriod}</td>
              <td>{vm?.breakEvenMonths === 999 || !Number.isFinite(vm?.breakEvenMonths) ? t.notReachable : `${vm.breakEvenMonths} ${t.months}`}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* ═══════════════ PAGE 6: DECLARATION & BANK CHECKLIST ═══════════════ */}
      <div className="dpr-page">
        <h2 className="dpr-section-title">{t.sec5Title}</h2>

        <h3 className="dpr-subsection">{t.sec5_1}</h3>
        <table className="dpr-table">
          <thead><tr><th>{t.sr}</th><th>{t.docItem}</th><th>{t.status}</th></tr></thead>
          <tbody>
            {t.checklist.map((item, idx) => (
              <tr key={idx}>
                <td>{idx + 1}</td>
                <td>{item}</td>
                <td>☐</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3 className="dpr-subsection">{t.sec5_2}</h3>
        <div className="dpr-declaration">
          <p>
            {t.declarationPrefix} <strong>{applicantName || '___________________________'}</strong>, {t.declarationSuffix}
          </p>
          <div className="dpr-signature-block">
            <div><p>{t.date}: {today()}</p><p>{t.place}: {location || '—'}</p></div>
            <div><p className="dpr-sig-line">_____________________________</p><p>{t.sigApplicant}</p></div>
          </div>
        </div>

        <h3 className="dpr-subsection">{t.sec5_3}</h3>
        <div className="dpr-declaration">
          <div className="dpr-signature-block">
            <div>
              <p>{t.officerName}: _____________________________</p>
              <p>{t.designation}: _____________________________</p>
              <p>{t.office}</p>
            </div>
            <div><p className="dpr-sig-line">_____________________________</p><p>{t.sigSeal}</p></div>
          </div>
        </div>

        <div className="dpr-footer-note">
          <p>{t.generatedBy} <strong>{t.portalName}</strong> {t.aiPlatformOn} {today()}.</p>
          <p>{t.helpline}</p>
        </div>
      </div>
    </div>
  );
}
