import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import { englishAbout, englishEducation, englishExperience, englishSkills } from '../data/about.en-US'
import about from '../data/about.json'
import { englishProjects } from '../data/projects.en-US'
import projects from '../data/projects.json'
import { englishProjectCases, projectCases } from '../data/projectCases'
import { useProjectsStore } from '../store/projects'
import { portfolioRoutes } from './index'

function open(path: string) {
  const router = createMemoryRouter(portfolioRoutes, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
  return router
}

afterEach(() => {
  document.documentElement.lang = 'pt-BR'
  useProjectsStore.getState().clearTags()
})

describe('Portfólio bilíngue', () => {
  it('mantém o projeto e a âncora ao alternar o idioma', async () => {
    const user = userEvent.setup()
    const router = open('/projetos/ragnar#nota-bm25')

    expect(screen.getByRole('heading', { name: 'Glossário' })).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: 'Ver em inglês' }))

    expect(router.state.location).toMatchObject({ pathname: '/en/projects/ragnar', hash: '#nota-bm25' })
    expect(screen.getByRole('heading', { name: 'Glossary' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Case Study' })).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('en-US')
    expect(document.title).toBe('Wagner | Systems Architect')
    expect(screen.getByRole('link', { name: 'View Code' })).toHaveAttribute('href', 'https://github.com/wsoubar/ragnar')

    await user.click(screen.getByRole('link', { name: 'View in Portuguese' }))
    expect(router.state.location.pathname).toBe('/projetos/ragnar')
    expect(document.documentElement.lang).toBe('pt-BR')
  })

  it('abre a home em inglês e mantém o idioma nos links internos', async () => {
    const user = userEvent.setup()
    const router = open('/en')

    expect(screen.getByText('Systems Architect', { selector: 'main p' })).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: 'Learn more about me' }))
    expect(router.state.location.pathname).toBe('/en/about')
    expect(screen.getByRole('heading', { name: 'Experience' })).toBeInTheDocument()
    expect(screen.getByText('Arquiteto Soluções de Sistemas II (Systems Solutions Architect II)')).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Contact' }))
    expect(router.state.location.pathname).toBe('/en/contact')
    expect(screen.getByRole('heading', { name: 'Let’s Talk' })).toBeInTheDocument()
  })

  it('busca e aplica o filtro de IA pelo nome em inglês', async () => {
    const user = userEvent.setup()
    open('/en/projects')

    expect(screen.getByRole('status')).toHaveTextContent('13 projects found')
    await user.click(screen.getByRole('button', { name: 'Filters' }))
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'generative ai' } })
    await user.click(screen.getByRole('button', { name: 'Generative AI' }))

    expect(screen.getByRole('status')).toHaveTextContent('1 project found')
    const selected = within(screen.getByRole('list', { name: 'Selected filters' }))
    expect(selected.getByRole('button', { name: 'Remove Generative AI filter' })).toBeInTheDocument()
  })

  it('inclui conteúdo em inglês para todos os projetos, estudos e registros profissionais', () => {
    expect(Object.keys(englishProjects).sort()).toEqual(projects.map(({ id }) => id).sort())
    expect(Object.keys(englishProjectCases).sort()).toEqual(Object.keys(projectCases).sort())
    expect(Object.keys(englishExperience).sort()).toEqual(about.experience.map(({ company }) => company).sort())
    expect(Object.keys(englishEducation).sort()).toEqual(about.education.map(({ degree }) => degree).sort())
    expect(englishAbout.bio).toHaveLength(about.bio.length)
    expect(englishAbout.aiSkills).toHaveLength(about.aiSkills.length)
    for (const group of about.skills) expect(englishSkills[group.category]).toBeTruthy()
  })
})
