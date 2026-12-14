import { alternatePath, useLocale } from '../../i18n/locale'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { ThemeToggle } from '../ui/ThemeToggle'
import { useAbout } from '../../hooks/useAbout'

export function Header() {
  const { locale, copy, paths } = useLocale()
  const { pathname, search, hash } = useLocation()
  const targetLocale = locale === 'pt-BR' ? 'en-US' : 'pt-BR'
  const about = useAbout()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header onKeyDown={(event) => { if (event.key === 'Escape') setMenuOpen(false) }} className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200/80 dark:border-gray-700 shadow-sm shadow-gray-900/5">
      <div className="container mx-auto px-4 py-2">
        <div className="flex min-h-16 flex-wrap items-center justify-between gap-x-2 gap-y-3 sm:min-h-11 md:flex-nowrap md:gap-6">
          <Link to={paths.home} onClick={() => setMenuOpen(false)} className="min-w-0 flex-1 md:flex-none text-base lg:text-lg font-bold tracking-tight text-gray-900 dark:text-gray-100">
            {about.name}
          </Link>

          <nav id="navegacao-principal" aria-label={copy.mainNav} onClick={() => setMenuOpen(false)} className={`${menuOpen ? 'flex' : 'hidden'} order-last w-full flex-col items-stretch gap-1 rounded-xl bg-gray-50 p-2 dark:bg-gray-800 text-sm sm:text-base md:order-none md:ml-auto md:flex md:w-auto md:flex-row md:items-center md:gap-2 md:bg-transparent md:p-0 dark:md:bg-transparent`}>
            <NavLink
              to={paths.home}
              end
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 md:px-2 lg:px-3 font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-gray-700 dark:hover:text-white'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to={paths.about}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 md:px-2 lg:px-3 font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-gray-700 dark:hover:text-white'
                }`
              }
            >
              {copy.about}
            </NavLink>
            <NavLink
              to={paths.projects}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 md:px-2 lg:px-3 font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-gray-700 dark:hover:text-white'
                }`
              }
            >
              {copy.projects}
            </NavLink>
            <NavLink
              to={paths.contact}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 md:px-2 lg:px-3 font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-gray-700 dark:hover:text-white'
                }`
              }
            >
              {copy.contact}
            </NavLink>
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <Link
              to={{ pathname: alternatePath(pathname, locale), search, hash }}
              hrefLang={targetLocale}
              aria-label={copy.switchLanguage}
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-11 items-center rounded-lg px-2 text-xs font-semibold text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800"
            >
              {targetLocale === 'en-US' ? 'EN-US' : 'PT-BR'}
            </Link>
            <ThemeToggle />
          </div>
          <button
            type="button"
            aria-label={menuOpen ? copy.closeMenu : copy.openMenu}
            aria-expanded={menuOpen}
            aria-controls="navegacao-principal"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-900 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700 md:hidden"
          >
            <svg aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24">
              {menuOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
