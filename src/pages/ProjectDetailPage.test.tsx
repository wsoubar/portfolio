import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { ProjectDetailPage } from './ProjectDetailPage'
import { useProjectsStore } from '../store/projects'
import projectsData from '../data/projects.json'

function renderDetail(id = 'exemplo') {
  return render(<MemoryRouter initialEntries={[`/projetos/${id}`]}>
    <Routes><Route path="/projetos/:id" element={<ProjectDetailPage />} /></Routes>
  </MemoryRouter>)
}

describe('ProjectDetailPage', () => {
  beforeEach(() => useProjectsStore.setState({ projects: [{
    id: 'exemplo', title: 'Projeto de teste', description: 'Resumo',
    longDescription: 'Descrição do projeto', tags: ['Java'], featured: true,
  }] }))

  it('supports projects without images, years or external links', () => {
    const { container } = renderDetail()
    const title = screen.getByRole('heading', { level: 1, name: 'Projeto de teste' })
    const cover = container.querySelector('.project-cover[data-project="exemplo"]')
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(cover).toBeInTheDocument()
    expect(title.parentElement?.previousElementSibling).toBe(cover)
    expect(title.parentElement).toHaveClass('absolute', 'inset-0')
    expect(title.parentElement).not.toContainElement(screen.getByText('Resumo'))
    expect(screen.getByText('Descrição do projeto')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Estudo de caso' })).not.toBeInTheDocument()
    const backLinks = screen.getAllByRole('link', { name: /Voltar/ })
    expect(backLinks).toHaveLength(2)
    backLinks.forEach((link) => expect(link).toHaveAttribute('href', '/projetos'))
  })

  it('renders confirmed external actions and year when provided', () => {
    const project = useProjectsStore.getState().projects[0]
    useProjectsStore.setState({ projects: [{ ...project, year: '2025', liveUrl: 'https://example.org', repoUrl: 'https://github.com/example/repo' }] })
    renderDetail()
    expect(screen.getByText('2025')).toBeInTheDocument()
    const summary = screen.getByText('Resumo').closest('header')
    const demo = screen.getByRole('link', { name: /Ver Demo/ })
    const code = screen.getByRole('link', { name: /Ver Código/ })
    expect(summary).toContainElement(demo)
    expect(summary).toContainElement(code)
    expect(demo).toHaveAttribute('href', 'https://example.org')
    expect(code).toHaveAttribute('href', 'https://github.com/example/repo')
  })

  it.each([
    ['ragnar', 'Consultar o guia de avaliação', 'https://github.com/wsoubar/ragnar/blob/main/docs/avaliacao.md'],
    ['fintech', 'Consultar a validação integrada', 'https://github.com/wsoubar/fintech/blob/main/docs/validacao-frontend.md'],
  ])('mostra o estudo de caso e a stack completa de %s', (id, sourceLabel, sourceUrl) => {
    const project = projectsData.find((entry) => entry.id === id)!
    useProjectsStore.setState({ projects: [project] })
    renderDetail(id)

    const caseStudy = screen.getByRole('region', { name: 'Estudo de caso' })
    const stack = screen.getByRole('region', { name: 'Tecnologias' })
    expect(caseStudy.nextElementSibling).toBe(stack)
    for (const name of ['Problema', 'Decisão técnica', 'Funcionamento', 'Evidência']) {
      expect(caseStudy).toContainElement(screen.getByRole('heading', { name, level: 3 }))
    }
    expect(stack.querySelectorAll('li')).toHaveLength(project.tags.length)
    expect(screen.getByRole('link', { name: sourceLabel })).toHaveAttribute('href', sourceUrl)
    expect(screen.getByRole('link', { name: 'Ver Código' })).toHaveAttribute('href', project.repoUrl)
    expect(screen.queryByRole('link', { name: 'Ver Demo' })).not.toBeInTheDocument()
    if (id === 'fintech') expect(screen.queryByRole('region', { name: 'Glossário' })).not.toBeInTheDocument()
  })

  it('leva os termos marcados no Ragnar ao glossário depois das tecnologias', async () => {
    const ragnar = projectsData.find(({ id }) => id === 'ragnar')!
    useProjectsStore.setState({ projects: [ragnar] })
    const user = userEvent.setup()
    renderDetail('ragnar')

    const title = screen.getByRole('heading', { level: 1, name: 'Ragnar' })
    expect(title.closest('header')).toContainElement(screen.getByText(/^Projeto pessoal de estudo/))

    const glossary = screen.getByRole('region', { name: 'Glossário' })
    expect(screen.getByRole('region', { name: 'Tecnologias' }).nextElementSibling).toBe(glossary)
    expect(glossary).toHaveTextContent('ERR-784')
    for (const [term, id] of [['Haystack', 'nota-haystack'], ['BM25', 'nota-bm25']]) {
      const link = screen.getByRole('link', { name: `${term}*` })
      const heading = screen.getByRole('heading', { name: term, level: 3 })
      expect(link).toHaveAttribute('href', `/projetos/ragnar#${id}`)
      expect(glossary).toContainElement(heading)
      await user.click(link)
      expect(heading).toHaveFocus()
    }
  })
})
