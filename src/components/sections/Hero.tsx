import { motion, useReducedMotion } from 'framer-motion'
import { Button } from '../ui/Button'
import { Avatar } from '../ui/Avatar'
import { useAbout } from '../../hooks/useAbout'

export function Hero() {
  const about = useAbout()
  const reduceMotion = useReducedMotion()

  return (
    <section className="relative overflow-hidden pt-10 pb-6 sm:pt-16 sm:pb-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-primary-100/70 to-transparent dark:from-primary-900/30" />
      <div className="relative container mx-auto px-4">
        <motion.div
          className="relative mx-auto grid max-w-5xl items-center gap-8 overflow-hidden rounded-3xl border border-white/80 bg-white/90 px-6 py-10 text-center shadow-xl shadow-primary-900/10 sm:px-10 sm:py-14 md:grid-cols-[1fr_auto] md:gap-12 md:px-14 md:text-left dark:border-gray-700 dark:bg-gray-800/95 dark:shadow-black/30"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-primary-100/70 blur-3xl dark:bg-primary-800/30" />
          <div className="relative order-2 min-w-0 md:order-1">
            <h1 className="mb-4 py-1 text-3xl font-bold leading-[1.25] tracking-tight text-primary-700 sm:text-5xl md:text-5xl lg:text-6xl dark:text-primary-300">
              {about.name}
            </h1>
            <p className="mb-3 text-xl font-semibold leading-snug text-gray-800 sm:text-2xl dark:text-gray-100">
              Arquiteto de Sistemas
            </p>
            <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg md:mx-0 dark:text-gray-300">
              Lidero a modernização de sistemas legados e uso IA generativa para apoiar a análise técnica e as decisões de arquitetura. Em projetos pessoais, estudo engenharia de IA aplicada.
            </p>
            <div className="flex flex-wrap justify-center gap-3 md:justify-start">
              <Button href="/projetos" variant="primary" newTab={false} className="justify-center shadow-lg shadow-primary-600/25">
                Ver Projetos
              </Button>
              <Button href="/contato" variant="secondary" className="justify-center shadow-md shadow-gray-900/10 dark:shadow-black/25">
                Entrar em Contato
              </Button>
            </div>
          </div>
          <div className="relative order-1 mx-auto rounded-full bg-gradient-to-br from-accent-light via-white to-primary-600 p-1.5 shadow-xl shadow-primary-900/20 md:order-2 dark:via-gray-800 dark:shadow-black/40">
            <Avatar src={about.avatar} alt={about.name} size="lg" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
