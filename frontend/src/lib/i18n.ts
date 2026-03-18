import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// This is a placeholder for language detection. 
// In a real app, you might use i18next-browser-languagedetector.
const getInitialLanguage = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('language') || 'en';
  }
  return 'en';
};

import en from '../translations/en.json';
import ta from '../translations/ta.json';
import hi from '../translations/hi.json';
import te from '../translations/te.json';
import kn from '../translations/kn.json';

const resources = {
  en: { translation: en },
  ta: { translation: ta },
  hi: { translation: hi },
  te: { translation: te },
  kn: { translation: kn },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: getInitialLanguage(),
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
