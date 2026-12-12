import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import projects from '../data/projects.json'
import { useProjectsStore } from '../store/projects'
import { ProjectsPage } from './ProjectsPage'
import { ProjectDetailPage } from './ProjectDetailPage'
import { HomePage } from './HomePage'

const titles = ['Ragnar', 'Fintech', 'MathApp', 'Jubarte', 'Crypt:It', 'BugFlow', 'ORC', 'Greenmond', 'Cardápio Digital', 'Block Rush', 'Neon District', 'Sereno Sudoku', 'rtop']

beforeEach(() => useProjectsStore.setState({ projects, activeTags: [] }))

describe('Projetos reais do portfólio', () => {
  it('exibe os projetos na ordem definida para o portfólio', () => {
    render(<MemoryRouter><ProjectsPage /></MemoryRouter>)
    expect(screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)).toEqual(titles)
    expect(screen.queryByRole('heading', { name: 'A Seita' })).not.toBeInTheDocument()
    for (const title of titles) {
      const project = projects.find((item) => item.title === title)!
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: new RegExp(title.replace('/', '\\/')) }))
        .toHaveAttribute('href', `/projetos/${project.id}`)
    }
  })

  it('exibe Ragnar e Fintech logo após a apresentação na página inicial', () => {
    render(<MemoryRouter><HomePage /></MemoryRouter>)
    const projectsLink = screen.getByRole('link', { name: 'Ver Projetos' })
    expect(projectsLink).toHaveAttribute('href', '/projetos')
    expect(projectsLink).not.toHaveAttribute('target', '_blank')
    const featured = screen.getByRole('heading', { name: 'Projetos em Destaque' }).closest('section')
    expect(featured?.previousElementSibling).toContainElement(screen.getByRole('heading', { level: 1 }))
    expect(featured?.nextElementSibling).toContainElement(screen.getByRole('heading', { name: 'Sobre Mim' }))
    expect(Array.from(featured?.querySelectorAll('h3') ?? []).map((heading) => heading.textContent)).toEqual(['Ragnar', 'Fintech'])
    expect(screen.getByRole('link', { name: /Ragnar/ })).toHaveAttribute('href', '/projetos/ragnar')
    expect(screen.getByRole('link', { name: /Fintech/ })).toHaveAttribute('href', '/projetos/fintech')
    expect(screen.queryByRole('heading', { name: 'A Seita' })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'rtop' })).not.toBeInTheDocument()
  })

  it('filtra os projetos reais por tecnologia', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><ProjectsPage /></MemoryRouter>)
    await user.click(screen.getByRole('button', { name: /Filtros/ }))
    expect(screen.getByRole('button', { name: 'Todos' })).toHaveAttribute('aria-pressed', 'true')
    await user.type(screen.getByRole('searchbox', { name: 'Buscar tecnologia' }), 'Rust')
    await user.click(screen.getByRole('button', { name: 'Rust' }))
    expect(screen.getByRole('button', { name: 'Rust' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Todos' })).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByRole('heading', { name: 'rtop' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'MathApp' })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Filtros/ }))
    expect(screen.getByRole('button', { name: 'Remover filtro Rust' })).toBeVisible()
    expect(screen.getByRole('button', { name: 'Filtros' })).toHaveAttribute('aria-expanded', 'false')
    await user.click(screen.getByRole('button', { name: /Filtros/ }))
    await user.click(screen.getByRole('button', { name: 'Todos' }))
    expect(screen.getByRole('heading', { name: 'MathApp' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'RAG' }))
    expect(screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)).toEqual(['Ragnar'])
  })

  it('abre os detalhes e exibe os links externos informados', () => {
    for (const project of projects) {
      render(<MemoryRouter initialEntries={[`/projetos/${project.id}`]}>
        <Routes><Route path="/projetos/:id" element={<ProjectDetailPage />} /></Routes>
      </MemoryRouter>)
      expect(screen.getByRole('heading', { name: project.title })).toBeInTheDocument()
      if (project.id === 'ragnar' || project.id === 'fintech') {
        expect(screen.getByRole('heading', { name: 'Estudo de caso' })).toBeInTheDocument()
      } else {
        expect(screen.getByText(project.longDescription)).toBeInTheDocument()
      }
      const backLinks = screen.getAllByRole('link', { name: 'Voltar para projetos' })
      expect(backLinks).toHaveLength(2)
      expect(backLinks[1]).toHaveAttribute('href', '/projetos')
      if (project.id === 'ragnar') {
        expect(screen.queryByRole('link', { name: 'Ver Demo' })).not.toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Ver Código' })).toHaveAttribute('href', 'https://github.com/wsoubar/ragnar')
      } else if (project.id === 'mathapp') {
        expect(screen.getByRole('link', { name: 'Ver Demo' })).toHaveAttribute('href', 'https://wsoubar.github.io/mathapp/')
        expect(screen.getByRole('link', { name: 'Ver Código' })).toHaveAttribute('href', 'https://github.com/wsoubar/mathapp')
      } else if (project.id === 'crypt-it') {
        expect(screen.getByRole('link', { name: 'Ver Demo' })).toHaveAttribute('href', 'https://crypt-it.wsoubar.com.br/')
        expect(screen.getByRole('link', { name: 'Ver Código' })).toHaveAttribute('href', 'https://github.com/wsoubar/crypt-it/')
      } else if (project.id === 'cardapio-digital') {
        expect(screen.getByRole('link', { name: 'Ver Demo' })).toHaveAttribute('href', 'https://kilo.wsoubar.com.br/')
        expect(screen.getByRole('link', { name: 'Ver Código' })).toHaveAttribute('href', 'https://github.com/wsoubar/kilo')
      } else if (project.id === 'orc') {
        expect(screen.queryByRole('link', { name: 'Ver Demo' })).not.toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Ver Código' })).toHaveAttribute('href', 'https://github.com/wsoubar/my-rest-client')
      } else if (project.id === 'nexo-hefesto') {
        expect(screen.queryByRole('link', { name: 'Ver Demo' })).not.toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Ver Código' })).toHaveAttribute('href', 'https://github.com/wsoubar/bugflow')
      } else if (project.id === 'jubarte') {
        expect(screen.getByRole('link', { name: 'Ver Demo' })).toHaveAttribute('href', 'https://wsoubar.github.io/jubarte')
        expect(screen.getByRole('link', { name: 'Ver Código' })).toHaveAttribute('href', 'https://github.com/wsoubar/jubarte')
      } else if (project.id === 'greenmond') {
        expect(screen.getByRole('link', { name: 'Ver Demo' })).toHaveAttribute('href', 'https://greenmond.wsoubar.com.br/')
        expect(screen.getByRole('link', { name: 'Ver Código' })).toHaveAttribute('href', 'https://github.com/wsoubar/greenmond')
      } else if (project.id === 'block-rush') {
        expect(screen.queryByRole('link', { name: 'Ver Demo' })).not.toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Ver Código' })).toHaveAttribute('href', 'https://github.com/wsoubar/blockrush')
      } else if (project.id === 'neon-district') {
        expect(screen.queryByRole('link', { name: 'Ver Demo' })).not.toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Ver Código' })).toHaveAttribute('href', 'https://github.com/wsoubar/game-2d')
      } else if (project.id === 'sereno-sudoku') {
        expect(screen.queryByRole('link', { name: 'Ver Demo' })).not.toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Ver Código' })).toHaveAttribute('href', 'https://github.com/wsoubar/sodoku')
      } else if (project.id === 'rtop') {
        expect(screen.queryByRole('link', { name: 'Ver Demo' })).not.toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Ver Código' })).toHaveAttribute('href', 'https://github.com/wsoubar/rtop')
      }
      cleanup()
    }
  })
})
