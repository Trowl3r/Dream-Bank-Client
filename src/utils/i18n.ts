import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import de from "@/locales/de.json";
import en from "@/locales/en.json";

i18n.use(initReactI18next).init({
  lng: "de", // default language
  fallbackLng: "en", // fallback language
  resources: {
    en: { translation: en },
    de: { translation: de },
  },
  interpolation: {
    escapeValue: false, // React already escapes
  },
  react: {
    useSuspense: false, // optional, no <Suspense> needed
  },
});

export default i18n;
