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
    const summary = screen.getByText('Atuo na modernização e integração de sistemas e desenvolvo aplicações com IA generativa.')

    expect(name.nextElementSibling).toBe(role)
    expect(role.nextElementSibling).toBe(summary)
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
