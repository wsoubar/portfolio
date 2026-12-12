import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Avatar } from '../components/ui/Avatar'
import { SkillIcon } from '../components/ui/SkillIcon'
import { useAbout } from '../hooks/useAbout'

export function AboutPage() {
  const about = useAbout()
  const experienceCards = about.experience.map((exp) => (
    <div key={exp.company + exp.period} className="border-l-2 border-accent/60 pl-5 sm:pl-6 dark:border-accent-light/70">
      <h3 className="text-xl font-semibold wrap-break-word">{exp.role}</h3>
      <p className="font-medium text-primary-600 wrap-break-word dark:text-primary-400">{exp.company}</p>
      <p className="mb-2 text-sm text-gray-600 dark:text-gray-400">{exp.period}</p>
      <p className="text-gray-600 dark:text-gray-400">{exp.description}</p>
    </div>
  ))

  return (
    <div className="container mx-auto px-4 pt-6 pb-12 sm:pt-8 sm:pb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Cover image + Avatar */}
        <div className="relative max-w-3xl mx-auto mb-6">
          <div className="h-24 sm:h-32 md:h-36 rounded-2xl overflow-hidden shadow-lg shadow-primary-900/15">
            <img
              src={about.coverImage}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2">
            <Avatar src={about.avatar} alt={about.name} size="md" className="sm:h-28 sm:w-28" />
          </div>
        </div>

        <div className="mb-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">{about.name}</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            {about.role}
          </p>
          <p className="mt-2 font-medium text-primary-700 dark:text-primary-300">{about.tagline}</p>
        </div>

        <section className="max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl font-bold tracking-tight mb-6">Minha História</h2>
          <div className="space-y-4 text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
            <p>Comecei a participar de decisões de arquitetura quando ainda trabalhava como desenvolvedor Java. Em um projeto que levava horas para compilar, ajudei a definir mudanças na arquitetura, entre elas a substituição de EJB 1.x por serviços.</p>
            <p>Ao longo da minha trajetória, assumi responsabilidades de liderança técnica em desenvolvimento e modernização. Liderei tecnicamente a migração de aplicações para o IBM WebSphere 9 e atuei na adequação de sistemas ao CNPJ alfanumérico.</p>
            <p>Hoje uso IA generativa no trabalho para apoiar a análise e a documentação, com revisão técnica dos resultados. Em paralelo, estudo engenharia de IA aplicada em projetos pessoais. Um deles é o Ragnar, que desenvolvi para responder a perguntas com base em documentos.</p>
            <Link
              to="/projetos/ragnar"
              className="inline-block rounded-sm font-semibold text-primary-700 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-500 dark:text-primary-300"
            >
              Conheça o projeto Ragnar
            </Link>
          </div>
        </section>

        {experienceCards.length > 0 && (
          <section className="max-w-3xl mx-auto mb-16">
            <h2 className="text-2xl font-bold tracking-tight mb-6">Experiência</h2>
            <div className="space-y-8">{experienceCards.slice(0, 3)}</div>
            {experienceCards.length > 3 && (
              <details className="mt-6">
                <summary className="w-fit cursor-pointer rounded-lg border border-gray-200 bg-white px-4 py-3 font-semibold text-primary-700 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-500 dark:border-gray-700 dark:bg-gray-800 dark:text-primary-300">
                  Ver trajetória completa
                </summary>
                <div className="mt-6 space-y-8">{experienceCards.slice(3)}</div>
              </details>
            )}
          </section>
        )}

        {/* Skills */}
        <section className="max-w-3xl mx-auto mb-16">
          <h2 className="text-2xl font-bold tracking-tight mb-6">Habilidades</h2>
          <div className="mb-8 rounded-2xl border border-primary-200 bg-primary-50 p-5 sm:p-6 dark:border-primary-800 dark:bg-primary-900/25">
            <h3 className="mb-4 text-xl font-semibold text-primary-800 dark:text-primary-200">
              Engenharia de IA generativa
            </h3>
            <ul className="grid gap-x-6 gap-y-3 text-gray-700 sm:grid-cols-2 dark:text-gray-200">
              {about.aiSkills.map((skill) => (
                <li key={skill} className="flex items-center gap-3">
                  <SkillIcon skill={skill} />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {about.skills.map((category) => (
              <div key={category.category}>
                <h3 className="text-lg font-semibold text-primary-600 dark:text-primary-400 mb-3 wrap-break-word">
                  {category.category}
                </h3>
                <ul className="space-y-2">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="text-gray-700 dark:text-gray-200 flex min-h-12 items-center gap-3 rounded-xl border border-gray-200 bg-white px-3 py-2 shadow-sm dark:border-gray-700 dark:bg-gray-800"
                    >
                      <SkillIcon skill={skill} />
                      <span className="min-w-0 wrap-break-word">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {about.education.length > 0 && (
          <section className="max-w-3xl mx-auto mb-16">
            <h2 className="text-2xl font-bold tracking-tight mb-6">Formação</h2>
            <div className="space-y-4">
              {about.education.map((edu, index) => (
                <div key={index} className="border-l-2 border-accent/60 pl-5 sm:pl-6 dark:border-accent-light/70">
                  <h3 className="text-xl font-semibold wrap-break-word">{edu.degree}</h3>
                  <p className="text-primary-600 dark:text-primary-400 font-medium">
                    {edu.institution}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{edu.period}</p>
                </div>
              ))}
            </div>
          </section>
        )}

      </motion.div>
    </div>
  )
}
