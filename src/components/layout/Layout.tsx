import { useEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'

export function Layout() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()
  const mainRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (navigationType !== 'POP' && mainRef.current) mainRef.current.scrollTop = 0
  }, [pathname, navigationType])

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-gray-50 dark:bg-gray-900 text-[#233344] dark:text-gray-100">
      <Header />
      <div ref={mainRef} tabIndex={0} className="flex min-h-0 flex-1 flex-col overflow-y-auto">
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  )
}
