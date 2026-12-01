import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { Header } from './Header'

describe('Header', () => {
  it('mantém todas as rotas e o controle de tema acessíveis', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter initialEntries={['/']}>
        <Header />
        <Routes><Route path="/contato" element={<h1>Contato aberto</h1>} /></Routes>
      </MemoryRouter>,
    )
    const toggle = screen.getByRole('button', { name: 'Abrir menu' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await user.click(toggle)
    expect(screen.getByRole('button', { name: 'Fechar menu' })).toHaveAttribute('aria-expanded', 'true')
    const nav = screen.getByRole('navigation', { name: 'Navegação principal' })
    for (const [name, href] of [['Home', '/'], ['Sobre', '/sobre'], ['Projetos', '/projetos'], ['Contato', '/contato']]) {
      expect(within(nav).getByRole('link', { name })).toHaveAttribute('href', href)
    }
    expect(screen.getByRole('button', { name: 'Alternar tema' })).toBeInTheDocument()
    await user.click(within(nav).getByRole('link', { name: 'Contato' }))
    expect(screen.getByRole('heading', { name: 'Contato aberto' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Abrir menu' })).toHaveAttribute('aria-expanded', 'false')
    await user.click(screen.getByRole('button', { name: 'Abrir menu' }))
    await user.keyboard('{Escape}')
    expect(screen.getByRole('button', { name: 'Abrir menu' })).toHaveAttribute('aria-expanded', 'false')
  })
})
