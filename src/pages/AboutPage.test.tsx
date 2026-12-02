import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { AboutPage } from './AboutPage'
import { describe, it, expect } from 'vitest'
import about from '../data/about.json'

describe('AboutPage', () => {
  it('renders page title', () => {
    render(
      <BrowserRouter>
        <AboutPage />
      </BrowserRouter>
    )
    expect(screen.getByRole('heading', { name: 'Wagner de Souza Barbosa' })).toBeInTheDocument()
    expect(screen.getByText('Arquiteto de Sistemas | Java e Spring Boot | Cloud Computing | IA Generativa')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Wagner de Souza Barbosa' })).toHaveAttribute('src', '/images/avatar-wagner.png')
  })

  it('renders bio section', () => {
    render(
      <BrowserRouter>
        <AboutPage />
      </BrowserRouter>
    )
    expect(screen.getByText(/Minha História/)).toBeInTheDocument()
  })

  it('renders skills section', () => {
    render(
      <BrowserRouter>
        <AboutPage />
      </BrowserRouter>
    )
    expect(screen.getByText(/Habilidades/)).toBeInTheDocument()
    expect(screen.getByText('Java').closest('li')?.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByText('Liderança técnica')).toBeInTheDocument()
    for (const skill of about.skills.flatMap((category) => category.items)) {
      expect(screen.getByText(skill).closest('li')?.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    }
  })

  it('exibe a experiência profissional informada', () => {
    render(
      <BrowserRouter>
        <AboutPage />
      </BrowserRouter>
    )
    expect(screen.getByRole('heading', { name: 'Experiência' })).toBeInTheDocument()
    expect(screen.getByText('Capgemini')).toBeInTheDocument()
  })

  it('exibe a formação informada', () => {
    render(
      <BrowserRouter>
        <AboutPage />
      </BrowserRouter>
    )
    expect(screen.getByRole('heading', { name: 'Formação' })).toBeInTheDocument()
    expect(screen.getByText('Pós-graduação em Arquitetura e Projetos de Cloud Computing')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Formação' }).compareDocumentPosition(
      screen.getByRole('heading', { name: 'Experiência' }),
    ) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })
})
