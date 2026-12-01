import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, Link, RouterProvider } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Layout } from './Layout'

afterEach(() => vi.restoreAllMocks())

describe('rolagem entre páginas', () => {
  it('volta ao topo ao abrir Sobre a partir da página inicial', async () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
    const router = createMemoryRouter([{
      path: '/', element: <Layout />, children: [
        { index: true, element: <Link to="/sobre">Saiba mais sobre mim</Link> },
        { path: 'sobre', element: <h1>Página Sobre</h1> },
      ],
    }], { initialEntries: ['/'] })

    render(<RouterProvider router={router} />)
    await userEvent.setup().click(screen.getByRole('link', { name: 'Saiba mais sobre mim' }))
    expect(screen.getByRole('heading', { name: 'Página Sobre' })).toBeInTheDocument()
    expect(scrollTo).toHaveBeenCalledWith(0, 0)
  })
})
