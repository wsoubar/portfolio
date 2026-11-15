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
    expect(screen.getByText(/^Wagner$/)).toBeInTheDocument()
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

  it('hides unconfirmed experience', () => {
    render(
      <BrowserRouter>
        <AboutPage />
      </BrowserRouter>
    )
    expect(screen.queryByText(/Experiência/)).not.toBeInTheDocument()
  })

  it('hides unconfirmed education', () => {
    render(
      <BrowserRouter>
        <AboutPage />
      </BrowserRouter>
    )
    expect(screen.queryByText(/Formação/)).not.toBeInTheDocument()
  })
})
