import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, Link, RouterProvider } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { Layout } from './Layout'

describe('rolagem entre páginas', () => {
  it('volta ao topo ao abrir Sobre a partir da página inicial', async () => {
    const router = createMemoryRouter([{
      path: '/', element: <Layout />, children: [
        { index: true, element: <Link to="/sobre">Saiba mais sobre mim</Link> },
        { path: 'sobre', element: <h1>Página Sobre</h1> },
      ],
    }], { initialEntries: ['/'] })

    render(<RouterProvider router={router} />)
    const main = screen.getByRole('main')
    const scrollContainer = main.parentElement!
    scrollContainer.scrollTop = 300
    await userEvent.setup().click(screen.getByRole('link', { name: 'Saiba mais sobre mim' }))
    expect(screen.getByRole('heading', { name: 'Página Sobre' })).toBeInTheDocument()
    expect(scrollContainer.scrollTop).toBe(0)
    expect(main).toHaveFocus()
    expect(scrollContainer).toContainElement(screen.getByRole('contentinfo'))
    expect(main.nextElementSibling).toBe(screen.getByRole('contentinfo'))
  })

  it('permite pular o cabeçalho com Tab e Enter', async () => {
    const router = createMemoryRouter([{
      path: '/', element: <Layout />, children: [
        { index: true, element: <a href="#alvo">Primeiro link do conteúdo</a> },
      ],
    }])
    const user = userEvent.setup()
    render(<RouterProvider router={router} />)
    const main = screen.getByRole('main')
    main.parentElement!.scrollTop = 300

    await user.tab()
    expect(screen.getByRole('link', { name: 'Ir para o conteúdo' })).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(main).toHaveFocus()
    expect(main.parentElement!.scrollTop).toBe(0)
    await user.tab()
    expect(screen.getByRole('link', { name: 'Primeiro link do conteúdo' })).toHaveFocus()
  })
})
