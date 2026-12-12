import { motion } from 'framer-motion'
import { useState } from 'react'
import { ProjectCard } from '../components/ui/ProjectCard'
import { useProjectsStore } from '../store/projects'

export function ProjectsPage() {
  const [filtersOpen, setFiltersOpen] = useState(false)
  const projects = useProjectsStore((state) => state.projects)
  const activeTags = useProjectsStore((state) => state.activeTags)
  const toggleTag = useProjectsStore((state) => state.toggleTag)
  const clearTags = useProjectsStore((state) => state.clearTags)
  const showAll = activeTags.length === 0
  const getFilteredProjects = useProjectsStore((state) => state.getFilteredProjects)
  const getAllTags = useProjectsStore((state) => state.getAllTags)

  const filteredProjects = getFilteredProjects()
  const allTags = getAllTags()

  return (
    <div className="container mx-auto px-4 py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-center">Projetos</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 text-center mb-12">
          Conheça alguns dos meus trabalhos
        </p>

        {/* Filtros */}
        {projects.length > 0 && (
          <div className="mx-auto mb-12 max-w-4xl rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
            <button
              type="button"
              onClick={() => setFiltersOpen(!filtersOpen)}
              aria-expanded={filtersOpen}
              aria-controls="project-filters"
              className="flex min-h-11 w-full items-center justify-between gap-4 text-left font-semibold text-gray-800 dark:text-gray-100"
            >
              <span>Filtros <span className="ml-2 text-sm font-normal text-gray-600 dark:text-gray-400">{showAll ? 'Todas as tecnologias' : activeTags.join(', ')}</span></span>
              <span aria-hidden="true" className={`text-xl transition-transform ${filtersOpen ? 'rotate-180' : ''}`}>⌄</span>
            </button>
            <div id="project-filters" hidden={!filtersOpen}>
            <div className="flex flex-wrap justify-center gap-2 border-t border-gray-200 pt-4 dark:border-gray-700">
            <button
              onClick={clearTags}
              aria-pressed={showAll}
              className={`min-h-11 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                showAll
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              Todos
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                aria-pressed={activeTags.includes(tag)}
                className={`min-h-11 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeTags.includes(tag)
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                {tag}
              </button>
            ))}
            </div>
            </div>
          </div>
        )}

        {/* Grid de projetos */}
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              layout
            >
              <ProjectCard project={project} catalog />
            </motion.div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">
              {projects.length === 0 ? 'Projetos em preparação para apresentação.' : 'Nenhum projeto encontrado com os filtros selecionados.'}
            </p>
            {projects.length > 0 && (
              <button
                onClick={clearTags}
                className="mt-4 text-primary-600 dark:text-primary-400 hover:underline"
              >
                Ver todos os projetos
              </button>
            )}
          </div>
        )}
      </motion.div>
    </div>
  )
}
