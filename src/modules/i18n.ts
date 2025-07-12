import type { App } from 'vue'
import type { Locale } from 'vue-i18n'
import { createI18n } from 'vue-i18n'

export const i18n = createI18n({
  legacy: false,
})

const localesMap = Object.fromEntries(
  Object.entries(import.meta.glob('../locales/*.yml')).map(([path, loadLocale]) => [
    path.match(/([\w-]*)\.yml$/)?.[1],
    loadLocale,
  ]),
) as Record<Locale, () => Promise<{ default: Record<string, string> }>>

const loadedLanguages: string[] = []

function setI18nLanguage(lang: Locale) {
  i18n.global.locale.value = lang
  if (typeof document !== 'undefined') document.querySelector('html')?.setAttribute('lang', lang)
  return lang
}

export async function loadLanguageAsync(lang: string): Promise<Locale> {
  // 如果是相同的语言
  if (i18n.global.locale.value === lang) return setI18nLanguage(lang)

  // 如果已经加载过语言
  if (loadedLanguages.includes(lang)) return setI18nLanguage(lang)

  // 如果没有加载过语言
  const messages = await localesMap[lang]()

  i18n.global.setLocaleMessage(lang, messages.default)
  loadedLanguages.push(lang)
  return setI18nLanguage(lang)
}

export async function install(app: App<Element>) {
  app.use(i18n)
  await loadLanguageAsync('zh')
}
