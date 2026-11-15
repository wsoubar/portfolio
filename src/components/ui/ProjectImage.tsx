import type { Project } from '../../types'

export function ProjectImage({ project }: { project: Project }) {
  return project.image ? (
    <img src={project.image} alt={project.title} className="w-full aspect-video object-cover" />
  ) : (
    <div className="aspect-video flex items-center justify-center bg-gray-100 dark:bg-gray-700 p-6">
      <span className="text-xl font-semibold text-center text-gray-700 dark:text-gray-200">{project.title}</span>
    </div>
  )
}
