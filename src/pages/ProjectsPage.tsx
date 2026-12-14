import { tagLabel, useLocale } from '../i18n/locale'
import { motion } from 'framer-motion'
import { useRef, useState } from 'react'
import { ProjectCard } from '../components/ui/ProjectCard'
import { useProjectsStore } from '../store/projects'

const primaryTags = ['IA generativa', 'RAG', 'Java', 'Spring Boot', 'React', 'TypeScript']
const searchLimit = 8

function normalizeSearch(text: string, locale: string) {
  return text.trim().toLocaleLowerCase(locale).normalize('NFD').replace(/\p{Diacritic}/gu, '')
}

const filterButtonClass =
  'min-h-11 rounded-full px-4 py-2 text-sm font-medium transition-colors aria-pressed:bg-primary-600 aria-pressed:text-white aria-pressed:dark:bg-primary-300 aria-pressed:dark:text-primary-900 bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600'

export function ProjectsPage() {
  const { locale, copy } = useLocale()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [tagSearch, setTagSearch] = useState('')
  const filterToggle = useRef<HTMLButtonElement>(null)
  const projects = useProjectsStore((state) => state.projects)
  const activeTags = useProjectsStore((state) => state.activeTags)
  const toggleTag = useProjectsStore((state) => state.toggleTag)
  const clearTags = useProjectsStore((state) => state.clearTags)
  const showAll = activeTags.length === 0
  const getFilteredProjects = useProjectsStore((state) => state.getFilteredProjects)
  const getAllTags = useProjectsStore((state) => state.getAllTags)

  const filteredProjects = getFilteredProjects()
  const allTags = getAllTags()
  const query = normalizeSearch(tagSearch, locale)
  const suggestions = [...new Set([...primaryTags.filter((tag) => allTags.includes(tag)), ...allTags])]
    .slice(0, primaryTags.length)
  const matchingTags = query
    ? allTags.filter((tag) => normalizeSearch(tagLabel(tag, locale), locale).includes(query))
    : []
  const exactMatch = matchingTags.find((tag) => normalizeSearch(tagLabel(tag, locale), locale) === query)
  const visibleTags = query
    ? [...new Set(exactMatch ? [exactMatch, ...matchingTags] : matchingTags)].slice(0, searchLimit)
    : suggestions
  const resultCount = filteredProjects.length

  function resetFilters() {
    clearTags()
    setTagSearch('')
  }

  return (
    <div className="container mx-auto px-4 py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-center">{copy.projects}</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 text-center mb-6">
          {copy.catalogIntro}
        </p>

        {projects.length > 0 && (
          <div className="mx-auto mb-6 max-w-7xl">
            <div className="rounded-2xl border border-gray-200 bg-white px-4 py-2 shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <div className="flex flex-wrap items-center justify-between gap-x-4">
                <button
                  ref={filterToggle}
                  type="button"
                  onClick={() => setFiltersOpen((open) => !open)}
                  aria-expanded={filtersOpen}
                  aria-controls="project-filters"
                  className="inline-flex min-h-11 items-center gap-2 rounded-md font-semibold text-gray-800 dark:text-gray-100"
                >
                  {copy.filters}
                  <span aria-hidden="true" className={`text-xl transition-transform ${filtersOpen ? 'rotate-180' : ''}`}>⌄</span>
                </button>
                <p role="status" className="py-2 text-sm text-gray-600 dark:text-gray-400">
                  {copy.results(resultCount)}
                </p>
              </div>

              <div id="project-filters" hidden={!filtersOpen}>
                <div className="space-y-3 border-t border-gray-200 py-3 dark:border-gray-700">
                  <label htmlFor="project-tag-search" className="block text-sm font-medium text-gray-800 dark:text-gray-100">
                    {copy.searchTechnology}
                  </label>
                  <input
                    id="project-tag-search"
                    type="search"
                    value={tagSearch}
                    onChange={(event) => setTagSearch(event.target.value)}
                    placeholder={copy.searchExample}
                    className="min-h-11 w-full rounded-lg border border-gray-300 bg-white px-3 text-base text-gray-900 placeholder:text-gray-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 sm:max-w-sm dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-400"
                  />
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={resetFilters} aria-pressed={showAll} className={filterButtonClass}>
                      {copy.all}
                    </button>
                    {visibleTags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleTag(tag)}
                        aria-pressed={activeTags.includes(tag)}
                        className={filterButtonClass}
                      >
                        {tagLabel(tag, locale)}
                      </button>
                    ))}
                  </div>
                  {query && matchingTags.length === 0 && (
                    <p className="text-sm text-gray-600 dark:text-gray-400">{copy.noTechnologies}</p>
                  )}
                  {matchingTags.length > searchLimit && (
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {copy.searchSummary(searchLimit, matchingTags.length)}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {!showAll && (
              <ul aria-label={copy.selectedFilters} className="mt-3 flex flex-wrap gap-2">
                {activeTags.map((tag) => (
                  <li key={tag}>
                    <button
                      type="button"
                      aria-label={copy.removeFilter(tagLabel(tag, locale))}
                      onClick={() => {
                        toggleTag(tag)
                        filterToggle.current?.focus()
                      }}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-3 text-sm font-medium text-primary-800 hover:bg-primary-100 dark:border-primary-600 dark:bg-primary-900 dark:text-primary-200 dark:hover:bg-primary-800"
                    >
                      {tagLabel(tag, locale)}
                      <span aria-hidden="true" className="text-base">×</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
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
              {projects.length === 0 ? copy.comingProjects : copy.noResults}
            </p>
            {projects.length > 0 && (
              <button
                onClick={resetFilters}
                className="mt-4 text-primary-600 dark:text-primary-400 hover:underline"
              >
                {copy.allProjects}
              </button>
            )}
          </div>
        )}
      </motion.div>
    </div>
  )
}
