import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import projects from '../data/projects.json'
import { useProjectsStore } from '../store/projects'
import { ProjectsPage } from './ProjectsPage'
import { ProjectDetailPage } from './ProjectDetailPage'
import { HomePage } from './HomePage'

const titles = ['Nexo / Hefesto', 'A Seita', 'MathApp', 'Jubarte', 'Block Rush', 'Neon District', 'Sereno Sudoku', 'wtop']

beforeEach(() => useProjectsStore.setState({ projects, activeTag: null }))

describe('Projetos reais do portfólio', () => {
  it('exibe os oito projetos com navegação para os detalhes', () => {
    render(<MemoryRouter><ProjectsPage /></MemoryRouter>)
    for (const title of titles) {
      const project = projects.find((item) => item.title === title)!
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: new RegExp(title.replace('/', '\\/')) }))
        .toHaveAttribute('href', `/projetos/${project.id}`)
    }
  })

  it('mantém os três destaques de aplicações web na página inicial', () => {
    render(<MemoryRouter><HomePage /></MemoryRouter>)
    for (const title of ['Nexo / Hefesto', 'Jubarte', 'MathApp']) {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument()
    }
    expect(screen.queryByRole('heading', { name: 'A Seita' })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'wtop' })).not.toBeInTheDocument()
  })

  it('filtra os projetos reais por tecnologia', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><ProjectsPage /></MemoryRouter>)
    await user.click(screen.getByRole('button', { name: 'Rust' }))
    expect(screen.getByRole('heading', { name: 'wtop' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'MathApp' })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Todos' }))
    expect(screen.getByRole('heading', { name: 'MathApp' })).toBeInTheDocument()
  })

  it('abre os detalhes de cada projeto sem links externos presumidos', () => {
    for (const project of projects) {
      render(<MemoryRouter initialEntries={[`/projetos/${project.id}`]}>
        <Routes><Route path="/projetos/:id" element={<ProjectDetailPage />} /></Routes>
      </MemoryRouter>)
      expect(screen.getByRole('heading', { name: project.title })).toBeInTheDocument()
      expect(screen.getByText(project.longDescription)).toBeInTheDocument()
      expect(screen.queryByRole('link', { name: /Ver Demo|Ver Código/ })).not.toBeInTheDocument()
      cleanup()
    }
  })
})
