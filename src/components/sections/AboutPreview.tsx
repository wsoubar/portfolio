import { useLocale } from '../../i18n/locale'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAbout } from '../../hooks/useAbout'

export function AboutPreview() {
  const { copy, paths } = useLocale()
  const about = useAbout()

  return (
    <section className="border-y border-gray-200/80 bg-white py-14 sm:py-20 dark:border-gray-700 dark:bg-gray-800/50">
      <div className="container mx-auto px-4">
        <motion.div
          className="mx-auto max-w-4xl md:grid md:grid-cols-[12rem_1fr] md:gap-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold tracking-tight mb-6 md:text-3xl">{copy.aboutMe}</h2>

          <div>
            <div className="space-y-4 text-gray-600 dark:text-gray-300 text-base sm:text-lg leading-relaxed">
              {about.bio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7">
              <Link
                to={paths.about}
                className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium transition-colors"
              >
                {copy.aboutMore}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
