import { useNavigate, useLocation } from 'react-router-dom'
import { translations, LANGS } from '../../i18n/translations'

export function useLang() {
  const navigate = useNavigate()
  const location = useLocation()

  // Extract lang from path: /ru/about → 'ru'
  const pathParts = location.pathname.split('/').filter(Boolean)
  const lang = LANGS.includes(pathParts[0]) ? pathParts[0] : 'ru'
  const t = translations[lang]

  const switchLang = (newLang) => {
    const rest = pathParts.slice(1).join('/')
    const newPath = `/${newLang}${rest ? '/' + rest : ''}`
    navigate(newPath)
  }

  const resolveCMS = (val) => {
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      if (val[lang] !== undefined) return val[lang]
      if (val.ru !== undefined) return val.ru
      if (val.en !== undefined) return val.en
    }
    return val
  }

  return { lang, t, resolveCMS, switchLang }
}
