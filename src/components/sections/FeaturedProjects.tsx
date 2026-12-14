import { useLocale } from '../../i18n/locale'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ProjectCard } from '../ui/ProjectCard'
import { useProjectsStore } from '../../store/projects'

export function FeaturedProjects() {
  const { copy, paths } = useLocale()
  const projects = useProjectsStore((state) => state.projects)
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 2)

  return (
    <section className="pt-6 pb-8 sm:pt-8 sm:pb-12">
      <div className="mx-auto max-w-5xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-9 text-center">{copy.featured}</h2>

          {featuredProjects.length === 0 && (
            <p className="text-center text-gray-600 dark:text-gray-400 mb-12">{copy.comingProjects}</p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              >
                <ProjectCard project={project} catalog />
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to={paths.projects}
              className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium transition-colors"
            >
              {copy.allProjects}
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
