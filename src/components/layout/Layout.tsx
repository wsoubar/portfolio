import { useEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'

export function Layout() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (navigationType !== 'POP' && mainRef.current) mainRef.current.scrollTop = 0
  }, [pathname, navigationType])

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-gray-50 dark:bg-gray-900 text-[#233344] dark:text-gray-100">
      <Header />
      <main ref={mainRef} tabIndex={0} className="min-h-0 flex-1 overflow-y-auto">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
