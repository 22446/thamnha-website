import en from "./i18n/locales/en.json";
import ar from "./i18n/locales/ar.json";

export default defineI18nConfig(() => ({
  legacy: false,
  locale: 'ar',
  messages: {
    ar: {
      ...ar
    },
    en: {
      ...en
    }
  }
}))