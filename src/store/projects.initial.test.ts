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

it.each([
  ['ragnar', 'Haystack', 'SQLite', 'pytest'],
  ['fintech', 'Flyway', 'Kafka', 'Prometheus', 'Testcontainers'],
  ['mathapp', 'Tailwind CSS', 'Zod', 'Playwright'],
  ['jubarte', 'Supabase', 'TanStack Query', 'PGlite'],
  ['crypt-it', 'Web Crypto API', 'AES-256-GCM', 'PBKDF2'],
  ['nexo-hefesto', 'React', 'Flyway', 'Nginx'],
  ['orc', 'SQLite', 'Vite', 'Maven'],
  ['greenmond', 'React Router', 'Supabase', 'PostgreSQL'],
  ['cardapio-digital', 'Zustand', 'Radix UI', 'Motion'],
  ['block-rush', 'Canvas', 'Web Audio API', 'Web Storage API'],
  ['neon-district', 'Phaser', 'Web Audio API', 'Playwright'],
  ['sereno-sudoku', 'Web Workers', 'Web Storage API', 'React Testing Library'],
  ['rtop', 'Ratatui', 'Crossterm', 'sysinfo'],
])('inclui tecnologias confirmadas no repositório de %s', (id, ...tags) => {
  const project = projectsData.find((entry) => entry.id === id)
  expect(project?.tags).toEqual(expect.arrayContaining(tags))
  expect(new Set(project?.tags).size).toBe(project?.tags.length)
})

it('mantém a stack do BugFlow alinhada ao repositório vinculado', () => {
  const project = projectsData.find(({ id }) => id === 'nexo-hefesto')
  expect(project?.tags).not.toContain('Thymeleaf')
  expect(project?.longDescription).not.toContain('Thymeleaf')
})
