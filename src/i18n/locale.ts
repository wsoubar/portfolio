import { createContext, useContext } from 'react'
import { messages } from './messages'

export type Locale = 'pt-BR' | 'en-US'

export const LocaleContext = createContext<Locale>('pt-BR')

export const paths = {
  'pt-BR': { home: '/', about: '/sobre', projects: '/projetos', contact: '/contato' },
  'en-US': { home: '/en', about: '/en/about', projects: '/en/projects', contact: '/en/contact' },
}

export function alternatePath(pathname: string, locale: Locale) {
  const source = paths[locale]
  const target = paths[locale === 'pt-BR' ? 'en-US' : 'pt-BR']
  const path = pathname.replace(/\/$/, '') || '/'
  const normalized = path.toLowerCase()
  const page = (Object.keys(source) as (keyof typeof source)[]).find((key) => source[key] === normalized)
  if (page) return target[page]
  if (normalized.startsWith(source.projects + '/')) return target.projects + path.slice(source.projects.length)
  return target.home
}

export function useLocale() {
  const locale = useContext(LocaleContext)
  return { locale, copy: messages[locale], paths: paths[locale] }
}

export function tagLabel(tag: string, locale: Locale) {
  return tag === 'IA generativa' && locale === 'en-US' ? 'Generative AI' : tag
}
