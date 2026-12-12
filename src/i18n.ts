import { Language } from './types';

export const ASSETS = {
  damageFlood1: '/src/assets/images/damage_flood_rice_bags_1797053396314.jpg',
  damageFlood2: '/src/assets/images/damage_flood_shelves_1797053396101.jpg',
  purchaseBillSample: '/src/assets/images/purchase_bill_gst_invoice_1797053397019.jpg',
};

export function formatINR(amount: number): string {
  return '₹' + Math.round(Math.abs(amount)).toLocaleString('en-IN');
}

export function formatCompactLakh(amount: number): string {
  const lakhs = amount / 100000;
  return `₹${lakhs.toFixed(1)}L`;
}

export interface LocalizedStrings {
  tagline: string;
  demoData: string;
  welcomeHeading: string;
  welcomeSub: string;
  startBtn: string;
  disclaimerWelcome: string;
  greeting: string;
  estimatedStock: string;
  insuredStock: string;
  insuredAmount: string;
  stockProofWithBills: string;
  billsVerified: string;
  viewProof: string;
  shopServices: string;
  checkMyCover: string;
  addABill: string;
  updateStock: string;
  reportALoss: string;
  activePolicyDemo: string;
  fireFloodStock: string;
  reviewBtn: string;
  navHome: string;
  navStockProof: string;
  navClaim: string;
  tellUsTitle: string;
  speakOrType: string;
  voicePrompt: string;
  listeningDemo: string;
  pausedPrompt: string;
  suggestCover: string;
  coverSuggestionsTitle: string;
  recommendedForShop: string;
  optionalAddons: string;
  continueToStockProof: string;
  stockProofTitle: string;
  increaseCover: string;
  addBill: string;
  addPurchaseBillTitle: string;
  scanGstBill: string;
  looksRightAdd: string;
  updateStockTitle: string;
  saveStockUpdate: string;
  reportLossTitle: string;
  speakOrPhotos: string;
  whatHappened: string;
  describeLoss: string;
  damagePhotos: string;
  affectedItems: string;
  buildClaimFile: string;
  claimReviewTitle: string;
  checkBeforeSending: string;
  confirmSendClaim: string;
  claimSubmittedTitle: string;
  claimTimeline: string;
  backToHome: string;
  appStatesTitle: string;
}

export const COPY: Record<Language, LocalizedStrings> = {
  hi: {
    tagline: 'Har Dukaan Ki Digital Suraksha',
    demoData: 'Demo data',
    welcomeHeading: 'अपनी दुकान को सुरक्षित करें',
    welcomeSub: 'स्टॉक का हिसाब, बिलों की सुरक्षा और आसान क्लेम सहायता।',
    startBtn: 'शुरू करें / Start',
    disclaimerWelcome: 'Merchant Ecosystem Concept · Indicative guidance only',
    greeting: 'नमस्ते रमेश जी',
    estimatedStock: 'अनुमानित स्टॉक',
    insuredStock: 'बीमित स्टॉक',
    insuredAmount: 'बीमित राशि',
    stockProofWithBills: 'बिलों के साथ स्टॉक प्रमाण',
    billsVerified: 'बिल सत्यापित',
    viewProof: 'प्रमाण देखें →',
    shopServices: 'दुकान सेवाएं',
    checkMyCover: 'मेरा कवर जांचें',
    addABill: 'बिल जोड़ें',
    updateStock: 'स्टॉक अपडेट करें',
    reportALoss: 'नुकसान दर्ज करें',
    activePolicyDemo: 'सक्रिय पॉलिसी (Demo)',
    fireFloodStock: 'आग, बाढ़ और स्टॉक',
    reviewBtn: 'देखें',
    navHome: 'होम',
    navStockProof: 'स्टॉक प्रूफ',
    navClaim: 'क्लेम',
    tellUsTitle: 'दुकान के बारे में बताएं',
    speakOrType: 'अपनी भाषा में बोलें या लिखें',
    voicePrompt: 'बोलकर बताएं — आपकी दुकान में क्या सामान है और कितने लोग काम करते हैं।',
    listeningDemo: 'सुन रहे हैं (Demo) · रोकने के लिए माइक दबाएं',
    pausedPrompt: 'रुका हुआ · बोलने के लिए माइक दबाएं या नीचे लिखें',
    suggestCover: 'कवर सुझाव देखें',
    coverSuggestionsTitle: 'कवर सुझाव',
    recommendedForShop: 'आपकी दुकान के लिए सुझाव',
    optionalAddons: 'वैकल्पिक अतिरिक्त कवर',
    continueToStockProof: 'स्टॉक प्रूफ पर जाएं',
    stockProofTitle: 'स्टॉक प्रूफ',
    increaseCover: 'कवर बढ़ाएं',
    addBill: 'बिल जोड़ें',
    addPurchaseBillTitle: 'खरीद बिल जोड़ें',
    scanGstBill: 'थोक GST बिल स्कैन करें',
    looksRightAdd: 'सही है: स्टॉक खाते में जोड़ें',
    updateStockTitle: 'स्टॉक अपडेट करें',
    saveStockUpdate: 'स्टॉक अपडेट सहेजें',
    reportLossTitle: 'नुकसान की रिपोर्ट',
    speakOrPhotos: 'बोलें या नुकसान की फोटो जोड़ें',
    whatHappened: 'क्या हुआ?',
    describeLoss: 'नुकसान का विवरण दें',
    damagePhotos: 'नुकसान की फोटो',
    affectedItems: 'प्रभावित सामान',
    buildClaimFile: 'क्लेम फाइल बनाएं',
    claimReviewTitle: 'क्लेम फाइल समीक्षा',
    checkBeforeSending: 'भेजने से पहले विवरण जांचें',
    confirmSendClaim: 'पुष्टि करें और क्लेम भेजें',
    claimSubmittedTitle: 'क्लेम फाइल भेजी गई',
    claimTimeline: 'क्लेम स्थिति',
    backToHome: 'होम पर वापस जाएं',
    appStatesTitle: 'ऐप स्टेट्स और फॉलबैक',
  },
  mr: {
    tagline: 'Har Dukaan Ki Digital Suraksha',
    demoData: 'Demo data',
    welcomeHeading: 'तुमचे दुकान सुरक्षित करा',
    welcomeSub: 'स्टॉकची नोंद, बिलांचा पुरावा आणि सोपी विमा मदत.',
    startBtn: 'सुरू करा / Start',
    disclaimerWelcome: 'Merchant Ecosystem Concept · Indicative guidance only',
    greeting: 'नमस्कार रमेश जी',
    estimatedStock: 'अंदाजे स्टॉक',
    insuredStock: 'विमा उतरवलेला स्टॉक',
    insuredAmount: 'विमा रक्कम',
    stockProofWithBills: 'बिलांसह स्टॉक पुरावा',
    billsVerified: 'बिले तपासली',
    viewProof: 'पुरावा पहा →',
    shopServices: 'दुकान सेवा',
    checkMyCover: 'कव्हर तपासा',
    addABill: 'बिल जोडा',
    updateStock: 'स्टॉक अपडेट करा',
    reportALoss: 'नुकसान नोंदवा',
    activePolicyDemo: 'सक्रिय पॉलिसी (Demo)',
    fireFloodStock: 'आग, पूर आणि स्टॉक',
    reviewBtn: 'तपासा',
    navHome: 'होम',
    navStockProof: 'स्टॉक प्रूफ',
    navClaim: 'क्लेम',
    tellUsTitle: 'दुकानाबद्दल सांगा',
    speakOrType: 'तुमच्या भाषेत बोला किंवा लिहा',
    voicePrompt: 'बोलून सांगा — तुमच्या दुकानात कोणता माल आहे आणि किती मदतनीस आहेत.',
    listeningDemo: 'ऐकत आहे (Demo) · थांबवण्यासाठी माइक दाबा',
    pausedPrompt: 'थांबले · बोलण्यासाठी माइक दाबा किंवा खाली लिहा',
    suggestCover: 'कव्हर सुचवा',
    coverSuggestionsTitle: 'कव्हर सूचना',
    recommendedForShop: 'तुमच्या दुकानासाठी शिफारस',
    optionalAddons: 'ऐच्छिक अतिरिक्त कव्हर',
    continueToStockProof: 'स्टॉक प्रूफवर जा',
    stockProofTitle: 'स्टॉक प्रूफ',
    increaseCover: 'कव्हर वाढवा',
    addBill: 'बिल जोडा',
    addPurchaseBillTitle: 'खरेदी बिल जोडा',
    scanGstBill: 'होलसेल GST बिल स्कॅन करा',
    looksRightAdd: 'बरोबर आहे: स्टॉक खात्यात जोडा',
    updateStockTitle: 'स्टॉक अपडेट करा',
    saveStockUpdate: 'स्टॉक अपडेट जतन करा',
    reportLossTitle: 'नुकसान नोंदवा',
    speakOrPhotos: 'बोला किंवा नुकसानाचे फोटो जोडा',
    whatHappened: 'काय झाले?',
    describeLoss: 'नुकसानाचे वर्णन करा',
    damagePhotos: 'नुकसानाचे फोटो',
    affectedItems: 'बाधित माल',
    buildClaimFile: 'क्लेम फाइल तयार करा',
    claimReviewTitle: 'क्लेम फाइल तपासणी',
    checkBeforeSending: 'पाठवण्यापूर्वी तपशील तपासा',
    confirmSendClaim: 'खात्री करा आणि क्लेम पाठवा',
    claimSubmittedTitle: 'क्लेम फाइल पाठवली',
    claimTimeline: 'क्लेम टप्पे',
    backToHome: 'होमवर परत जा',
    appStatesTitle: 'अ‍ॅप स्टेट्स आणि फॉलबॅक',
  },
  en: {
    tagline: 'Har Dukaan Ki Digital Suraksha',
    demoData: 'Demo data',
    welcomeHeading: 'Protect your shop with confidence',
    welcomeSub: 'Track stock value, save purchase bills, and prepare clear claims.',
    startBtn: 'Start',
    disclaimerWelcome: 'Merchant Ecosystem Concept · Indicative guidance only',
    greeting: 'नमस्ते रमेश जी',
    estimatedStock: 'Estimated stock',
    insuredStock: 'Insured stock',
    insuredAmount: 'Insured amount',
    stockProofWithBills: 'Stock proof with bills',
    billsVerified: 'bills verified',
    viewProof: 'View proof →',
    shopServices: 'Shop Services',
    checkMyCover: 'Check my cover',
    addABill: 'Add a bill',
    updateStock: 'Update stock',
    reportALoss: 'Report a loss',
    activePolicyDemo: 'Active Policy (Demo)',
    fireFloodStock: 'Fire, Flood & Stock',
    reviewBtn: 'Review',
    navHome: 'Home',
    navStockProof: 'Stock Proof',
    navClaim: 'Claim',
    tellUsTitle: 'Tell Us About Your Shop',
    speakOrType: 'Speak or type in your language',
    voicePrompt: 'बोलकर बताएं — आपकी दुकान में क्या सामान है और कितने लोग काम करते हैं।',
    listeningDemo: 'Listening (Demo) · Tap mic to pause',
    pausedPrompt: 'Paused · Tap mic to speak or type below',
    suggestCover: 'Suggest Cover',
    coverSuggestionsTitle: 'Cover Suggestions',
    recommendedForShop: 'Recommended for your shop',
    optionalAddons: 'Optional Add-ons',
    continueToStockProof: 'Continue to Stock Proof',
    stockProofTitle: 'Stock Proof',
    increaseCover: 'Increase cover',
    addBill: 'Add bill',
    addPurchaseBillTitle: 'Add Purchase Bill',
    scanGstBill: 'Scan wholesale GST bill',
    looksRightAdd: 'Looks right: add to stock ledger',
    updateStockTitle: 'Update Stock',
    saveStockUpdate: 'Save Stock Update',
    reportLossTitle: 'Report a Loss',
    speakOrPhotos: 'Speak or add damage photos',
    whatHappened: 'What happened?',
    describeLoss: 'Describe the loss',
    damagePhotos: 'Damage Photos',
    affectedItems: 'Affected Items',
    buildClaimFile: 'Build claim file',
    claimReviewTitle: 'Claim File Review',
    checkBeforeSending: 'Check details before sending',
    confirmSendClaim: 'Confirm & Send Claim File',
    claimSubmittedTitle: 'Claim File Submitted',
    claimTimeline: 'Claim Timeline',
    backToHome: 'Back to Home',
    appStatesTitle: 'App States & Fallbacks',
  },
};
