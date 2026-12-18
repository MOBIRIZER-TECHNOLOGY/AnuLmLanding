// All page text lives here, so a tenant (school, NGO, company) can override parts of it.
// Numbers are AnuLM v16 measurements; keep them in step with the model card.

export const HF_URL = "https://huggingface.co/toonist/AnuLM-Omni-400M";

export const stats = [
  { big: "98.9%", en: "Validation reasoning", hi: "तर्क वाले सवाल सही" },
  { big: "87%", en: "Tool choice", hi: "सही टूल चुनना" },
  { big: "508 MB", en: "Whole model, on the phone", hi: "पूरा मॉडल फ़ोन के अंदर" },
  { big: "0.67 s", en: "Pronunciation check per sentence", hi: "एक वाक्य की जाँच" },
];

export const bars = [
  { label: "Reasoning · तर्क", v: 98.9 },
  { label: "Tool choice, all · सभी भाषाएँ", v: 87 },
  { label: "Tool choice, Hinglish", v: 72 },
];

export const features = [
  {
    id: "copy",
    icon: "camera",
    en: "Copy check from a photo",
    hi: "कॉपी की फ़ोटो लो, AnuLM जाँचकर हिंदी में बताता है कि क्या सही है और क्या सुधारना है।",
    main: true,
  },
  {
    id: "scan",
    icon: "page",
    en: "Page scan",
    hi: "किताब का पेज स्कैन करो, AnuLM उसे पढ़कर समझाता है।",
  },
  {
    id: "speak",
    icon: "mic",
    en: "Pronunciation check",
    hi: "अंग्रेज़ी बोलो, AnuLM गलत बोले गए शब्द पकड़ता है।",
  },
  {
    id: "english",
    icon: "abc",
    en: "English सीखो",
    hi: "हिंदी से अंग्रेज़ी, छोटे पाठ और बोलने का अभ्यास।",
  },
  {
    id: "todo",
    icon: "list",
    en: "To-do",
    hi: "रोज़ का पढ़ाई का काम लिखो और टिक करते चलो।",
  },
];

export const steps = [
  { icon: "camera", en: "Photo or voice", hi: "बच्चा फ़ोटो लेता है या बोलता है" },
  { icon: "chip", en: "AnuLM on the phone", hi: "फ़ोन के CPU पर ही जाँच" },
  { icon: "chat", en: "Answer in Hindi", hi: "जवाब हिंदी में, उसी पल" },
];

export const stack = [
  "~400M MoE model",
  "ExecuTorch on CPU",
  "Own Kotlin agent loop, LangGraph-style",
  "Tool calling",
  "On-device memory",
  "Local vector search",
  "Hindi · English · Hinglish",
];

export const useCases = [
  {
    icon: "help",
    en: "In-app Hindi help",
    hi: "आपके ऐप के अंदर हिंदी में मदद, बिना इंटरनेट के।",
  },
  {
    icon: "shield",
    en: "Scam SMS warning",
    hi: "संदिग्ध SMS पर हिंदी में चेतावनी, फ़ोन पर ही।",
  },
  {
    icon: "mic",
    en: "Field staff voice reports",
    hi: "फ़ील्ड स्टाफ़ बोलकर रिपोर्ट भरे, बाद में sync करे।",
  },
];

export const helpWays = [
  { en: "Hindi and dialect data", hi: "खुले लाइसेंस वाला हिंदी, भोजपुरी, मैथिली डेटा" },
  { en: "Test on your Android phone", hi: "अपने फ़ोन पर चलाकर बताइए कितना तेज़ है" },
  { en: "Translate the app", hi: "ऐप को अपनी भाषा में लाइए" },
  { en: "Teachers", hi: "सवाल लिखिए, जवाबों की जाँच कीजिए" },
  { en: "Kotlin and on-device ML", hi: "agent loop, ExecuTorch, tests" },
  { en: "Report wrong answers", hi: "गलत जवाब दिखे तो बताइए, मॉडल सुधरेगा" },
];
