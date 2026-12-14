import { englishProjects } from '../data/projects.en-US'
import { tagLabel, useLocale } from '../i18n/locale'
import { ProjectImage } from '../components/ui/ProjectImage'
import { RagnarDecision, RagnarGlossary } from '../components/sections/RagnarGlossary'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { englishProjectCases, projectCases } from '../data/projectCases'
import { useProjectsStore } from '../store/projects'

export function ProjectDetailPage() {
  const { locale, copy, paths } = useLocale()
  const { id } = useParams<{ id: string }>()
  const projects = useProjectsStore((state) => state.projects)
  const originalProject = projects.find((p) => p.id === id)

  if (!originalProject) {
    return (
      <div className="container mx-auto px-4 py-12 sm:py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">{copy.notFound}</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          {copy.missingProject}
        </p>
        <Link
          to={paths.projects}
          className="text-primary-600 dark:text-primary-400 hover:underline"
        >
          {copy.backProjectsArrow}
        </Link>
      </div>
    )
  }

  const project = locale === 'en-US'
    ? { ...originalProject, ...englishProjects[originalProject.id] }
    : originalProject
  const projectCase = (locale === 'en-US' ? englishProjectCases : projectCases)[project.id]
  const isRagnar = project.id === 'ragnar'

  return (
    <div className="container mx-auto px-4 py-8 sm:py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto"
      >
        <Link
          to={paths.projects}
          className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 mb-5 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          {copy.backProjects}
        </Link>

        <header className="mb-5">
          <div className="relative mb-4 overflow-hidden rounded-2xl">
            <ProjectImage project={project} compact />
            <div className="absolute inset-0 flex items-center bg-linear-to-r from-black/90 via-black/75 via-80% to-transparent px-4 sm:via-65% sm:px-6">
              <h1 className="max-w-4/5 text-2xl font-bold tracking-tight text-white wrap-anywhere sm:max-w-2/3 sm:text-4xl">
                {project.title}
              </h1>
            </div>
          </div>
          {project.year && <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{project.year}</p>}
          <p className="text-xl text-gray-600 dark:text-gray-400">{project.description}</p>
          {(project.liveUrl || project.repoUrl) && (
            <div className="mt-4 flex flex-wrap gap-3">
              {project.liveUrl && (
                <Button href={project.liveUrl} variant="primary">
                  <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  {copy.viewDemo}
                </Button>
              )}
              {project.repoUrl && (
                <Button href={project.repoUrl} variant={project.liveUrl ? 'secondary' : 'primary'}>
                  <svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  {copy.viewCode}
                </Button>
              )}
            </div>
          )}
        </header>

        {projectCase ? (
          <section aria-labelledby="project-case-heading" className="mb-6 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 dark:border-gray-700 dark:bg-gray-800">
            <h2 id="project-case-heading" className="mb-4 text-2xl font-bold tracking-tight">{copy.caseStudy}</h2>
            <div className="space-y-5 text-gray-700 dark:text-gray-300">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <h3 className="mb-1 font-semibold text-gray-900 dark:text-gray-100">{copy.problem}</h3>
                  <p>{projectCase.problem}</p>
                </div>
                <div>
                  <h3 className="mb-1 font-semibold text-gray-900 dark:text-gray-100">{copy.decision}</h3>
                  <p>{isRagnar ? <RagnarDecision text={projectCase.decision} /> : projectCase.decision}</p>
                </div>
              </div>
              <div>
                <h3 className="mb-2 font-semibold text-gray-900 dark:text-gray-100">{copy.howItWorks}</h3>
                <ol className="list-decimal space-y-1 pl-5">
                  {projectCase.steps.map((step) => <li key={step}>{step}</li>)}
                </ol>
              </div>
              <div className="border-t border-gray-200 pt-4 dark:border-gray-700">
                <h3 className="mb-1 font-semibold text-gray-900 dark:text-gray-100">{copy.evidence}</h3>
                <p>{projectCase.evidence}</p>
                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                  {projectCase.sources.map(({ label, url }) => (
                    <li key={url}>
                      <a href={url} className="inline-flex min-h-11 items-center font-medium text-primary-700 underline underline-offset-4 dark:text-primary-300">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ) : (
          <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6 dark:border-gray-700 dark:bg-gray-800">
            <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-400">{project.longDescription}</p>
          </div>
        )}

        {project.tags.length > 0 && (
          <section aria-labelledby="project-stack-heading">
            <h2 id="project-stack-heading" className="mb-3 text-xl font-bold tracking-tight">{copy.technologies}</h2>
            <ul className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li key={tag}><Badge variant="primary">{tagLabel(tag, locale)}</Badge></li>
              ))}
            </ul>
          </section>
        )}

        {isRagnar && <RagnarGlossary />}

        <Link
          to={paths.projects}
          className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 mt-8 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          {copy.backProjects}
        </Link>
      </motion.div>
    </div>
  )
}
