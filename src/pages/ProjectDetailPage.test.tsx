import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { ProjectDetailPage } from './ProjectDetailPage'
import { useProjectsStore } from '../store/projects'

function renderDetail() {
  return render(<MemoryRouter initialEntries={['/projetos/exemplo']}>
    <Routes><Route path="/projetos/:id" element={<ProjectDetailPage />} /></Routes>
  </MemoryRouter>)
}

describe('ProjectDetailPage', () => {
  beforeEach(() => useProjectsStore.setState({ projects: [{
    id: 'exemplo', title: 'Projeto de teste', description: 'Resumo',
    longDescription: 'Descrição do projeto', tags: ['Java'], featured: true,
  }] }))

  it('supports projects without images, years or external links', () => {
    renderDetail()
    expect(screen.getByRole('heading', { name: 'Projeto de teste' })).toBeInTheDocument()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    const backLinks = screen.getAllByRole('link', { name: /Voltar/ })
    expect(backLinks).toHaveLength(2)
    backLinks.forEach((link) => expect(link).toHaveAttribute('href', '/projetos'))
  })

  it('renders confirmed external actions and year when provided', () => {
    const project = useProjectsStore.getState().projects[0]
    useProjectsStore.setState({ projects: [{ ...project, year: '2025', liveUrl: 'https://example.org', repoUrl: 'https://github.com/example/repo' }] })
    renderDetail()
    expect(screen.getByText('2025')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Ver Demo/ })).toHaveAttribute('href', 'https://example.org')
    expect(screen.getByRole('link', { name: /Ver Código/ })).toHaveAttribute('href', 'https://github.com/example/repo')
  })
})
