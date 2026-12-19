// All page text lives here, so a tenant (school, NGO, company) can override parts of it.
// Hindi comes first on the page; `en` is the short English line under it.
// Model numbers are AnuLM v16 measurements on an Android phone (OPPO); keep them in step with the model card.

export const HF_URL = "https://huggingface.co/toonist/AnuLM-Omni-400M";

// Newest model folder on Hugging Face. The update-notification button compares against it.
export const MODEL_VERSION = "v17";

// Page sections in their default order; a tenant may pick and reorder them.
export const SECTIONS = ["how", "features", "privacy", "model", "community"];

export const heroFacts = ["मुफ़्त", "बिना इंटरनेट", "CBSE · बिहार बोर्ड", "हिंदी · English · Hinglish"];

export const howSteps = [
  {
    icon: "book",
    hi: "अपनी किताब जोड़ो",
    en: "Add your own book",
    text: "किताब के पेज स्कैन करो या PDF चुनो। किताब फ़ोन में ही रहती है।",
  },
  {
    icon: "chat",
    hi: "अनु उसी किताब से पढ़ाती है",
    en: "अनु teaches from that book",
    text: "हर जवाब के साथ पेज नंबर, ताकि बच्चा किताब खोलकर खुद देख सके।",
  },
  {
    icon: "spark",
    hi: "क्विज़, सारांश और हिंट",
    en: "Quizzes, summaries and hints",
    text: "अनु सवाल पूछती है, और अटकने पर हिंट देती है, सीधा जवाब नहीं।",
  },
];

export const features = [
  {
    id: "book",
    icon: "book",
    hi: "अपनी किताब से पढ़ाई",
    en: "Learn from your own book",
    text: "जो किताब स्कूल में चलती है, अनु वही पढ़ाती है: पाठ समझाना, कठिन शब्द, उदाहरण, और हर बात के साथ पेज नंबर।",
    main: true,
  },
  {
    id: "quiz",
    icon: "spark",
    hi: "क्विज़ और सारांश",
    en: "Quizzes and summaries",
    text: "हर पाठ के बाद छोटे सवाल और एक पन्ने का सारांश।",
  },
  {
    id: "copy",
    icon: "camera",
    hi: "कॉपी की जाँच",
    en: "Copy check from a photo",
    text: "कॉपी की फ़ोटो लो, अनु बताती है क्या सही है और क्या सुधारना है।",
  },
  {
    id: "speak",
    icon: "mic",
    hi: "बोलकर अभ्यास",
    en: "Voice and pronunciation",
    text: "बोलकर पूछो या पढ़कर सुनाओ, अनु गलत बोले गए शब्द पकड़ती है।",
  },
  {
    id: "english",
    icon: "abc",
    hi: "English सीखो",
    en: "Learn English from Hindi",
    text: "हिंदी से अंग्रेज़ी, छोटे पाठ और बोलने का अभ्यास।",
  },
  {
    id: "todo",
    icon: "list",
    hi: "रोज़ का काम",
    en: "Daily to-do",
    text: "आज क्या पढ़ना है, लिखो और टिक करते चलो।",
  },
];

export const audience = ["CBSE", "बिहार बोर्ड", "Android फ़ोन और टैबलेट", "iPhone बाद में"];

export const privacyPoints = [
  { icon: "user", hi: "कोई अकाउंट नहीं", en: "No account", text: "न नाम, न फ़ोन नंबर, न लॉगिन।" },
  { icon: "offline", hi: "पढ़ाई बिना इंटरनेट", en: "Studies offline", text: "मॉडल फ़ोन के अंदर चलता है, डेटा पैक खत्म हो तब भी।" },
  { icon: "shield", hi: "सब कुछ फ़ोन पर", en: "Stays on the phone", text: "किताब, फ़ोटो, आवाज़ और प्रगति फ़ोन से बाहर नहीं जाती।" },
];

export const stats = [
  { big: "~400M", en: "Parameters", hi: "फ़ोन के लिए बना छोटा मॉडल" },
  { big: "508 MB", en: "Whole model on the phone", hi: "पूरा मॉडल, फ़ोन के CPU पर" },
  { big: "98.9%", en: "Reasoning, validation set", hi: "तर्क वाले जाँच-सवाल सही" },
  { big: "0.67 s", en: "Pronunciation check", hi: "एक वाक्य की जाँच" },
];

export const stack = [
  "~400M MoE model",
  "ExecuTorch on CPU",
  "Kotlin agent loop",
  "Tool calling",
  "On-device memory",
  "Local vector search",
  "Hindi · English · Hinglish",
];

export const useCases = [
  { icon: "help", hi: "ऐप के अंदर हिंदी मदद", en: "In-app Hindi help" },
  { icon: "shield", hi: "संदिग्ध SMS पर चेतावनी", en: "Scam SMS warning" },
  { icon: "mic", hi: "बोलकर फ़ील्ड रिपोर्ट", en: "Voice field reports" },
];

export const helpWays = [
  { hi: "शिक्षक", en: "Teachers", text: "सवाल लिखिए, अनु के जवाब जाँचिए" },
  { hi: "हिंदी और बोलियों का डेटा", en: "Hindi and dialect data", text: "खुले लाइसेंस वाला हिंदी, भोजपुरी, मैथिली डेटा" },
  { hi: "अपने फ़ोन पर टेस्ट", en: "Test on your phone", text: "Android फ़ोन पर चलाकर बताइए कितना तेज़ है" },
  { hi: "गलत जवाब बताइए", en: "Report wrong answers", text: "हर गलती से मॉडल सुधरता है" },
  { hi: "अनुवाद", en: "Translate", text: "ऐप को अपनी भाषा में लाइए" },
  { hi: "कोड", en: "Kotlin and on-device ML", text: "agent loop, ExecuTorch, tests" },
];
