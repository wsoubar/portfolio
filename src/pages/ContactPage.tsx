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
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-12">
          {socials.length > 0
            ? 'Para conversar sobre desenvolvimento de aplicações web, utilize um dos canais abaixo.'
            : 'Os canais de contato serão disponibilizados em breve.'}
        </p>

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

        {email && (
          <div className="mt-10 rounded-2xl border border-primary-100 bg-primary-50/60 p-5 sm:p-8 dark:border-gray-700 dark:bg-gray-900/50">
            <h2 className="text-2xl font-bold mb-4">Prefere email?</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Você pode me enviar uma mensagem diretamente para:
            </p>
            <a
              href={email.url}
              className="break-all text-lg sm:text-2xl text-primary-600 dark:text-primary-400 font-semibold hover:underline"
            >
              {emailAddress}
            </a>
          </div>
        )}
      </motion.div>
    </div>
  )
}
