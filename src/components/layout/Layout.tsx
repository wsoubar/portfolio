import { LocaleContext } from '../../i18n/locale'
import { messages } from '../../i18n/messages'
import { useEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'

export function Layout() {
  const { pathname } = useLocation()
  const locale = /^\/en(?:\/|$)/i.test(pathname) ? 'en-US' : 'pt-BR'
  const copy = messages[locale]
  const navigationType = useNavigationType()
  const scrollRef = useRef<HTMLDivElement>(null)
  const mainRef = useRef<HTMLElement>(null)
  const previousPath = useRef(pathname)

  useEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    if (navigationType !== 'POP' && scrollRef.current) scrollRef.current.scrollTop = 0
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname, navigationType])

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = copy.pageTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.description)
  }, [locale, copy])

  return (
    <LocaleContext.Provider value={locale}>
      <div className="flex h-dvh flex-col overflow-hidden bg-gray-50 dark:bg-gray-900 text-[#233344] dark:text-gray-100">
        <a
          href="#conteudo"
          onClick={(event) => {
            event.preventDefault()
            mainRef.current?.focus()
            if (scrollRef.current) scrollRef.current.scrollTop = 0
          }}
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-2 focus-visible:left-2 focus-visible:z-50 focus-visible:rounded-lg focus-visible:bg-primary-800 focus-visible:px-4 focus-visible:py-3 focus-visible:font-semibold focus-visible:text-white"
        >
          {copy.skip}
        </a>
        <Header />
        <div ref={scrollRef} className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          <main id="conteudo" ref={mainRef} tabIndex={-1} className="flex-1">
            <Outlet />
          </main>
          <Footer />
        </div>
      </div>
    </LocaleContext.Provider>
  )
}
