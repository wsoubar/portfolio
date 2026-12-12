import { motion } from 'framer-motion'
import { SocialLink } from '../components/ui/SocialIcon'
import { useSocials } from '../hooks/useAbout'

export function ContactPage() {
  const socials = useSocials()
  const email = socials.find((social) => social.url.startsWith('mailto:'))
  const otherSocials = socials.filter((social) => !social.url.startsWith('mailto:'))
  const emailAddress = email?.url.slice(7).split('?')[0]

  return (
    <div className="container mx-auto px-4 py-12 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-2xl rounded-3xl border border-gray-200 bg-white px-5 py-10 text-center shadow-xl shadow-primary-900/5 sm:px-12 sm:py-14 dark:border-gray-700 dark:bg-gray-800 dark:shadow-black/20"
      >
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Vamos conversar?</h1>
        <p className="mb-8 text-lg text-gray-600 dark:text-gray-400 sm:text-xl">
          {socials.length > 0
            ? 'Entre em contato para conversar sobre arquitetura de sistemas, modernização de aplicações e IA generativa aplicada.'
            : 'Os canais de contato serão disponibilizados em breve.'}
        </p>

        {email && (
          <a
            href={email.url}
            className="mb-6 inline-flex min-h-11 max-w-full items-center justify-center rounded-xl bg-primary-700 px-5 py-3 text-center font-semibold text-white wrap-anywhere hover:bg-primary-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-600 dark:bg-primary-400 dark:text-gray-950 dark:hover:bg-primary-300"
          >
            {emailAddress}
          </a>
        )}

        <div className="flex flex-wrap justify-center gap-4">
          {otherSocials.map((social, index) => (
            <motion.div
              key={social.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <SocialLink social={social} />
            </motion.div>
          ))}
        </div>

      </motion.div>
    </div>
  )
}
