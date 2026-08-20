import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import de from './locales/de'
import en from './locales/en'

const STORAGE_KEY = 'keksshop-language'
const storedLanguage = window.localStorage.getItem(STORAGE_KEY)

void i18n.use(initReactI18next).init({
  resources: {
    de: { translation: de },
    en: { translation: en },
  },
  lng: storedLanguage ?? 'de',
  fallbackLng: 'de',
  interpolation: { escapeValue: false },
})

i18n.on('languageChanged', (language) => {
  window.localStorage.setItem(STORAGE_KEY, language)
  document.documentElement.lang = language
})

document.documentElement.lang = storedLanguage ?? 'de'

export default i18n
