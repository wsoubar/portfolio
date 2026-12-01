import { useAbout } from '../../hooks/useAbout'
import { SocialLink } from '../ui/SocialIcon'
import { useSocials } from '../../hooks/useAbout'

export function Footer() {
  const about = useAbout()
  const socials = useSocials()

  return (
    <footer className="mt-auto border-t border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-950">
      <div className="container mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center text-sm leading-relaxed text-gray-600 md:text-left dark:text-gray-400">
            © {new Date().getFullYear()} {about.name}. Todos os direitos reservados.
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
