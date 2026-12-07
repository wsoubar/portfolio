import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { HomePage } from './HomePage'
import { describe, it, expect } from 'vitest'

describe('HomePage', () => {
  it('renders hero section', () => {
    render(
      <BrowserRouter>
        <HomePage />
      </BrowserRouter>
    )
    const name = screen.getByRole('heading', { name: 'Wagner de Souza Barbosa' })
    const role = screen.getByText('Arquiteto de Sistemas', { exact: true })
    const education = screen.getByText('Pós-graduação em Arquitetura e Projetos de Cloud Computing')
    const skills = screen.getByText('Java e Spring Boot ·').parentElement
    const summary = screen.getByText('Mais de 25 anos em desenvolvimento de software, com atuação em arquitetura e integração de sistemas. Hoje desenvolvo projetos com IA generativa.')

    expect(skills).toHaveTextContent('Java e Spring Boot · IA Generativa')
    expect(name.nextElementSibling).toBe(role)
    expect(role.nextElementSibling).toBe(education)
    expect(education.nextElementSibling).toBe(skills)
    expect(skills?.nextElementSibling).toBe(summary)
    expect(screen.getByRole('img', { name: 'Wagner de Souza Barbosa' })).toHaveAttribute('src', '/images/avatar-wagner.png')
  })

  it('renders about preview section', () => {
    render(
      <BrowserRouter>
        <HomePage />
      </BrowserRouter>
    )
    expect(screen.getByText(/Sobre Mim/)).toBeInTheDocument()
  })

  it('renders featured projects section', () => {
    render(
      <BrowserRouter>
        <HomePage />
      </BrowserRouter>
    )
    expect(screen.getByText(/Projetos em Destaque/)).toBeInTheDocument()
  })

  it('renders call to action buttons', () => {
    render(
      <BrowserRouter>
        <HomePage />
      </BrowserRouter>
    )
    expect(screen.getByRole('link', { name: /ver projetos/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /entrar em contato/i })).toBeInTheDocument()
  })
})
