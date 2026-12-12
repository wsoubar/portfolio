import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ContactPage } from './ContactPage'
import { useSocials } from '../hooks/useAbout'
import socials from '../data/socials.json'

vi.mock('../hooks/useAbout', () => ({ useSocials: vi.fn() }))

describe('ContactPage', () => {
  beforeEach(() => vi.mocked(useSocials).mockReturnValue([]))

  it('shows a useful empty state without invented contacts', () => {
    render(<ContactPage />)
    expect(screen.getByRole('heading', { name: /Vamos conversar/ })).toBeInTheDocument()
    expect(screen.getByText(/canais de contato serão disponibilizados/)).toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it('derives the email address and action from the configured contact', () => {
    vi.mocked(useSocials).mockReturnValue([
      { label: 'Email', url: 'mailto:contato@example.org?subject=Portfolio', icon: 'email' },
    ])
    render(<ContactPage />)
    expect(screen.getByRole('link', { name: 'contato@example.org' }))
      .toHaveAttribute('href', 'mailto:contato@example.org?subject=Portfolio')
  })

  it('shows social links without an email section when no email is configured', () => {
    vi.mocked(useSocials).mockReturnValue([
      { label: 'GitHub', url: 'https://github.com/example', icon: 'github' },
    ])
    render(<ContactPage />)
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/example')
    expect(screen.getAllByRole('link')).toHaveLength(1)
  })

  it('exibe os canais informados no perfil', () => {
    vi.mocked(useSocials).mockReturnValue(socials)
    render(<ContactPage />)
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/wagner-de-souza-barbosa-91032739')
    expect(screen.getByText(/arquitetura de sistemas, modernização de aplicações e IA generativa aplicada/)).toBeInTheDocument()
    const email = screen.getByRole('link', { name: 'wsoubar@gmail.com' })
    expect(email).toHaveAttribute('href', 'mailto:wsoubar@gmail.com')
    expect(screen.getAllByRole('link')[0]).toBe(email)
    expect(screen.queryByRole('link', { name: 'Email' })).not.toBeInTheDocument()
  })
})
