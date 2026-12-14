import { tagLabel, useLocale } from '../../i18n/locale'
import { englishProjects } from '../../data/projects.en-US'
import { ProjectImage } from './ProjectImage'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Badge } from '../ui/Badge'
import type { Project } from '../../types'

interface ProjectCardProps {
  project: Project
  catalog?: boolean
}

export function ProjectCard({ project: originalProject, catalog = false }: ProjectCardProps) {
  const { locale, paths } = useLocale()
  const project = locale === 'en-US'
    ? { ...originalProject, ...englishProjects[originalProject.id] }
    : originalProject
  const tags = (
    <>
      {project.tags.slice(0, 3).map((tag) => (
        <Badge key={tag} variant="default">
          {tagLabel(tag, locale)}
        </Badge>
      ))}
      {project.tags.length > 3 && (
        <Badge variant="default">+{project.tags.length - 3}</Badge>
      )}
    </>
  )

  return (
    <motion.div
      className="group relative h-full overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition-shadow hover:shadow-xl hover:shadow-primary-900/10 dark:border-gray-700 dark:bg-gray-800 dark:hover:shadow-black/25"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Link to={`${paths.projects}/${project.id}`} className="block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-primary-600">
        {catalog ? (
          <div className="flex h-full flex-col gap-3 p-4">
            <div className="relative overflow-hidden rounded-lg">
              <ProjectImage project={project} catalog />
              <div className="absolute inset-0 grid place-items-center bg-linear-to-b from-transparent via-black/65 to-transparent px-3">
                <h3 className="text-center text-lg font-bold tracking-tight text-white">
                  {project.title}
                </h3>
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <p className="min-w-0 flex-1 line-clamp-4 text-sm leading-5 text-gray-600 dark:text-gray-300">{project.description}</p>
              {project.year && <span className="shrink-0 text-xs tabular-nums text-gray-500 dark:text-gray-400">{project.year}</span>}
            </div>
            <div className="mt-auto flex flex-wrap gap-1.5">{tags}</div>
          </div>
        ) : (
          <>
            <div className="relative overflow-hidden aspect-video bg-gray-100 dark:bg-gray-700">
              <ProjectImage project={project} />
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
                {project.year && <span>{project.year}</span>}
              </div>

              <h3 className="text-xl font-bold tracking-tight mb-2 text-gray-900 dark:text-gray-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                {project.title}
              </h3>

              <p className="text-gray-600 dark:text-gray-300 mb-5 leading-relaxed line-clamp-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {tags}
              </div>
            </div>
          </>
        )}
      </Link>
    </motion.div>
  )
}
