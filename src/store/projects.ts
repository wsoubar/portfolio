import { create } from 'zustand'
import type { Project } from '../types'
import projectsData from '../data/projects.json'
import { saveToStorage } from '../utils/storage'

interface ProjectsStore {
  projects: Project[]
  activeTags: string[]
  toggleTag: (tag: string) => void
  clearTags: () => void
  getFilteredProjects: () => Project[]
  getAllTags: () => string[]
}

function getInitialProjects(): Project[] {
  return projectsData as Project[]
}

export const useProjectsStore = create<ProjectsStore>((set, get) => ({
  projects: getInitialProjects(),
  activeTags: [],
  toggleTag: (tag) => set(({ activeTags }) => ({
    activeTags: activeTags.includes(tag)
      ? activeTags.filter((selected) => selected !== tag)
      : [...activeTags, tag],
  })),
  clearTags: () => set({ activeTags: [] }),
  getFilteredProjects: () => {
    const { projects, activeTags } = get()
    if (activeTags.length === 0) return projects
    return projects.filter((p) => activeTags.every((tag) => p.tags.includes(tag)))
  },
  getAllTags: () => {
    const { projects } = get()
    const tags = new Set<string>()
    projects.forEach((p) => p.tags.forEach((t) => tags.add(t)))
    return Array.from(tags).sort()
  },
}))

export function syncProjectsToStorage(): void {
  if (typeof window === 'undefined') return
  const projects = useProjectsStore.getState().projects
  saveToStorage('projects', projects)
}
