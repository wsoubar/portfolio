import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BrowserRouter } from 'react-router-dom'
import { ProjectsPage } from './ProjectsPage'
import { useProjectsStore } from '../store/projects'
import { describe, it, expect, beforeEach } from 'vitest'

describe('ProjectsPage', () => {
  beforeEach(() => {
    useProjectsStore.setState({
      projects: [
        {
          id: '1',
          title: 'React Project',
          description: 'A React project',
          longDescription: 'Long',
          tags: ['React', 'TypeScript'],
          image: 'img1.jpg',
          featured: true,
          year: '2024',
        },
        {
          id: '2',
          title: 'Node Project',
          description: 'A Node project',
          longDescription: 'Long',
          tags: ['Node.js', 'Express'],
          image: 'img2.jpg',
          featured: false,
          year: '2023',
        },
      ],
      activeTags: [],
    })
  })

  it('renders page title', () => {
    render(
      <BrowserRouter>
        <ProjectsPage />
      </BrowserRouter>
    )
    expect(screen.getByText(/Projetos/)).toBeInTheDocument()
  })

  it('renders all projects initially', () => {
    render(
      <BrowserRouter>
        <ProjectsPage />
      </BrowserRouter>
    )
    expect(screen.getByText('React Project')).toBeInTheDocument()
    expect(screen.getByText('Node Project')).toBeInTheDocument()
  })

  it('reveals filter buttons on demand', async () => {
    const user = userEvent.setup()
    render(
      <BrowserRouter>
        <ProjectsPage />
      </BrowserRouter>
    )
    const toggle = screen.getByRole('button', { name: /filtros/i })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('button', { name: /^todos$/i })).not.toBeInTheDocument()
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('button', { name: /^todos$/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /react/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /node\.js/i })).toBeInTheDocument()
  })

  it('filters projects when tag is clicked', async () => {
    const user = userEvent.setup()
    render(
      <BrowserRouter>
        <ProjectsPage />
      </BrowserRouter>
    )

    await user.click(screen.getByRole('button', { name: /filtros/i }))
    await user.click(screen.getByRole('button', { name: /^react$/i }))
    
    expect(screen.getByText('React Project')).toBeInTheDocument()
    expect(screen.queryByText('Node Project')).not.toBeInTheDocument()
  })

  it('shows all projects when "Todos" is clicked', async () => {
    const user = userEvent.setup()
    render(
      <BrowserRouter>
        <ProjectsPage />
      </BrowserRouter>
    )

    await user.click(screen.getByRole('button', { name: /filtros/i }))
    const react = screen.getByRole('button', { name: 'React' })
    const node = screen.getByRole('button', { name: 'Node.js' })
    const todos = screen.getByRole('button', { name: 'Todos' })

    await user.click(react)
    await user.click(node)
    expect(react).toHaveAttribute('aria-pressed', 'true')
    expect(node).toHaveAttribute('aria-pressed', 'true')
    expect(todos).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByText(/Nenhum projeto encontrado/)).toBeInTheDocument()

    await user.click(node)
    expect(node).toHaveAttribute('aria-pressed', 'false')
    expect(react).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('React Project')).toBeInTheDocument()
    expect(screen.queryByText('Node Project')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'TypeScript' }))
    expect(screen.getByText('React Project')).toBeInTheDocument()
    await user.click(todos)
    expect(todos).toHaveAttribute('aria-pressed', 'true')
    expect(react).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByRole('button', { name: 'TypeScript' })).toHaveAttribute('aria-pressed', 'false')
    
    expect(screen.getByText('React Project')).toBeInTheDocument()
    expect(screen.getByText('Node Project')).toBeInTheDocument()
  })
})

describe('ProjectsPage without approved projects', () => {
  it('shows the preparation message without filters or fake cards', () => {
    useProjectsStore.setState({ projects: [], activeTags: [] })
    render(<BrowserRouter><ProjectsPage /></BrowserRouter>)
    expect(screen.getByText('Projetos em preparação para apresentação.')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Todos' })).not.toBeInTheDocument()
    expect(screen.queryByText(/Nenhum projeto encontrado/)).not.toBeInTheDocument()
  })
})
