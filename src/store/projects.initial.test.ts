import { afterEach, expect, it, vi } from 'vitest'
import projectsData from '../data/projects.json'

afterEach(() => {
  localStorage.clear()
  vi.resetModules()
})

it('uses editorial JSON instead of stale cached demo projects without deleting storage', async () => {
  const cached = JSON.stringify([{ id: 'old-demo', title: 'Old demo' }])
  localStorage.setItem('projects', cached)
  vi.resetModules()
  const { useProjectsStore } = await import('./projects')
  expect(useProjectsStore.getState().projects).toEqual(projectsData)
  expect(localStorage.getItem('projects')).toBe(cached)
})

it('includes the educational Fintech project with its repository link', () => {
  expect(projectsData).toEqual(expect.arrayContaining([
    expect.objectContaining({
      id: 'fintech',
      repoUrl: 'https://github.com/wsoubar/fintech',
      description: expect.stringContaining('fictícios'),
    }),
  ]))
})
