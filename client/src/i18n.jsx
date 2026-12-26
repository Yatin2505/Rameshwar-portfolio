import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import strings from "./strings.json";

/* UI strings that did not exist on the old static pages */
const extra = {
  "ui.skip": { hi: "मुख्य सामग्री पर जाएँ", en: "Skip to main content" },
  "ui.menu": { hi: "मेन्यू", en: "Menu" },
  "ui.closeMenu": { hi: "मेन्यू बंद करें", en: "Close menu" },
  "ui.langLabel": { hi: "भाषा बदलें", en: "Change language" },
  "ui.langToEn": { hi: "भाषा बदलें: अंग्रेज़ी में देखें", en: "Switch language: view in English" },
  "ui.langToHi": { hi: "भाषा बदलें: हिंदी में देखें", en: "Switch language: view in Hindi" },
  "ui.navLabel": { hi: "मुख्य मेन्यू", en: "Main menu" },
  "ui.footerNav": { hi: "फुटर लिंक", en: "Footer links" },
  "ui.top": { hi: "ऊपर जाएँ", en: "Back to top" },
  "ui.loading": { hi: "लोड हो रहा है", en: "Loading" },
  "ui.errorTitle": { hi: "सामग्री लोड नहीं हो सकी", en: "Could not load content" },
  "ui.errorText": { hi: "कृपया कुछ देर बाद फिर कोशिश करें।", en: "Please try again in a moment." },
  "ui.retry": { hi: "फिर कोशिश करें", en: "Try again" },
  "ui.all": { hi: "सभी", en: "All" },
  "ui.viewPhoto": { hi: "फोटो बड़ी करके देखें", en: "View photo larger" },
  "ui.closePhoto": { hi: "फोटो बंद करें", en: "Close photo" },
  "ui.prev": { hi: "पिछली फोटो", en: "Previous photo" },
  "ui.next": { hi: "अगली फोटो", en: "Next photo" },
  "ui.source": { hi: "स्रोत", en: "Source" },
  "ui.visitPost": { hi: "पूरी पोस्ट Instagram पर देखें", en: "View the full post on Instagram" },
  "ui.notFoundTitle": { hi: "यह पृष्ठ नहीं मिला", en: "Page not found" },
  "ui.notFoundText": { hi: "जो पृष्ठ आप खोज रहे हैं वह उपलब्ध नहीं है।", en: "The page you are looking for is not available." },
  "ui.home": { hi: "मुख्य पृष्ठ पर जाएँ", en: "Go to the home page" },
  "ui.galleryHint": { hi: "फोटो पर क्लिक करके बड़ा देखें", en: "Click a photo to view it larger" },
  "hero.chip1.lbl": { hi: "सोशल मीडिया परिवार", en: "Social media family" },
  "hero.chip2.lbl": { hi: "हाल की गतिविधियाँ", en: "Recent updates" },
  "hero.chip3.num": { hi: "भाजपा", en: "BJP" },
  "hero.chip3.lbl": { hi: "कार्यकर्ता", en: "Karyakarta" },
  "ui.updatesFilters": { hi: "गतिविधि के प्रकार", en: "Update categories" },
  "ui.galleryFilters": { hi: "गैलरी श्रेणियाँ", en: "Gallery categories" },
  "ui.readSource": { hi: "पूरी खबर पढ़ें", en: "Read the full report" },
  "updates.sourceNote": {
    hi: "हर गतिविधि की जानकारी उसकी मूल Instagram पोस्ट या समाचार स्रोत से जोड़ी गई है।",
    en: "Every update links to its original Instagram post or news source.",
  },
  "c.social.v": { hi: "Instagram और Facebook पर जुड़ें", en: "Connect on Instagram and Facebook" },
};

const dict = { ...strings, ...extra };
const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("rk_portfolio_lang") === "en" ? "en" : "hi";
    } catch {
      return "hi";
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("rk_portfolio_lang", lang);
    } catch {
      /* storage can be blocked; the page still works */
    }
  }, [lang]);

  const t = useCallback(
    (key, fallback) => {
      const row = dict[key];
      return (row && row[lang]) || (row && row.hi) || fallback || key;
    },
    [lang]
  );

  const toggle = useCallback(() => setLang((l) => (l === "hi" ? "en" : "hi")), []);

  const value = useMemo(() => ({ lang, setLang, toggle, t }), [lang, toggle, t]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

/* Pick a field from a { hi, en } object sent by the API */
export function pick(obj, lang) {
  if (!obj) return "";
  return obj[lang] ?? obj.hi ?? "";
}

const MONTHS_EN = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const MONTHS_HI = [
  "जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून",
  "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर",
];

export function formatDate(iso, lang) {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  const day = d.getDate();
  const month = (lang === "hi" ? MONTHS_HI : MONTHS_EN)[d.getMonth()];
  const year = d.getFullYear();
  return lang === "hi" ? `${day} ${month} ${year}` : `${day} ${month} ${year}`;
}
