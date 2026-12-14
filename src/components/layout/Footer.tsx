import { useLocale } from '../../i18n/locale'
import { useAbout } from '../../hooks/useAbout'
import { SocialLink } from '../ui/SocialIcon'
import { useSocials } from '../../hooks/useAbout'

export function Footer() {
  const { copy } = useLocale()
  const about = useAbout()
  const socials = useSocials()

  return (
    <footer className="shrink-0 border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)] dark:border-gray-700 dark:bg-gray-950">
      <div className="container mx-auto px-4 py-2">
        <div className="flex flex-col items-center justify-between gap-1 sm:flex-row sm:gap-4">
          <div className="text-center text-xs leading-snug text-gray-600 sm:text-left dark:text-gray-400">
            © {new Date().getFullYear()} {about.name}. {copy.rights}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {socials.map((social) => (
              <SocialLink key={social.label} social={social} />
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
