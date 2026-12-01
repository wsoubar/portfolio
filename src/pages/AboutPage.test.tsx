import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { AboutPage } from './AboutPage'
import { describe, it, expect } from 'vitest'

describe('AboutPage', () => {
  it('renders page title', () => {
    render(
      <BrowserRouter>
        <AboutPage />
      </BrowserRouter>
    )
    expect(screen.getByRole('heading', { name: 'Wagner de Souza Barbosa' })).toBeInTheDocument()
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
  })
})
