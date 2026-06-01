import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./en.json";
import ar from "./ar.json";

const savedLng = localStorage.getItem("lng") || "en";

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
    },
    lng: savedLng,
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
  });

// Apply document direction and language code helper
const updateHTMLDirection = (lng: string) => {
  if (typeof document !== "undefined") {
    document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lng;
  }
};

updateHTMLDirection(savedLng);

// Store changes on event triggers
i18n.on("languageChanged", (lng) => {
  localStorage.setItem("lng", lng);
  updateHTMLDirection(lng);
});

export default i18n;
