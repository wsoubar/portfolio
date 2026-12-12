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
    expect(screen.getByText('Arquiteto de Sistemas', { exact: true })).toBeInTheDocument()
    expect(screen.getByText('Foco em engenharia de aplicações com IA generativa')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Wagner de Souza Barbosa' })).toHaveAttribute('src', '/images/avatar-wagner.png')
  })

  it('renders bio section', () => {
    render(
      <BrowserRouter>
        <AboutPage />
      </BrowserRouter>
    )
    const history = screen.getByRole('heading', { name: 'Minha História' }).closest('section')
    const paragraphs = history?.querySelectorAll('p')
    expect(paragraphs).toHaveLength(3)
    expect(paragraphs?.[0]).toHaveTextContent('substituição de EJB 1.x por serviços')
    expect(paragraphs?.[1]).toHaveTextContent('migração de aplicações para o IBM WebSphere 9')
    expect(history).not.toHaveTextContent('Capgemini')
    expect(paragraphs?.[2]).toHaveTextContent('estudo engenharia de IA aplicada em projetos pessoais')
    expect(paragraphs?.[2]).toHaveTextContent('responder a perguntas com base em documentos.')
    const ragnar = screen.getByRole('link', { name: 'Conheça o projeto Ragnar' })
    expect(history).toContainElement(ragnar)
    expect(ragnar).toHaveAttribute('href', '/projetos/ragnar')
  })

  it('renders skills section', () => {
    render(
      <BrowserRouter>
        <AboutPage />
      </BrowserRouter>
    )
    const skills = screen.getByRole('heading', { name: 'Habilidades' }).closest('section')
    expect(Array.from(skills?.querySelectorAll('h3') ?? []).map((heading) => heading.textContent?.trim())).toEqual([
      'Engenharia de IA generativa', 'Arquitetura e integração', 'Desenvolvimento', 'Práticas e ferramentas',
    ])
    const aiBlock = screen.getByRole('heading', { name: 'Engenharia de IA generativa' }).parentElement
    expect(Array.from(aiBlock?.querySelectorAll('li') ?? []).map((item) => item.textContent)).toEqual(about.aiSkills)
    expect(screen.getByText('Java').closest('li')?.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByText('Liderança técnica')).toBeInTheDocument()
    for (const skill of about.skills.flatMap((category) => category.items)) {
      expect(screen.getByText(skill).closest('li')?.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    }
  })

  it('exibe as três experiências recentes e mantém as demais recolhidas', () => {
    render(
      <BrowserRouter>
        <AboutPage />
      </BrowserRouter>
    )
    const control = screen.getByText('Ver trajetória completa')
    const details = control.closest('details')
    expect(control.tagName).toBe('SUMMARY')
    expect(details).toBeInTheDocument()
    expect(details).not.toHaveAttribute('open')
    const recent = details?.previousElementSibling
    expect(Array.from(recent?.children ?? []).map((card) => card.querySelector('p')?.textContent)).toEqual([
      'Capgemini', 'Proxxi Tecnologia', 'TIVIT',
    ])
    expect(recent).toHaveTextContent('Arquiteto Soluções de Sistemas II')
    const currentExperience = screen.getByRole('heading', { name: 'Arquiteto Soluções de Sistemas II' }).parentElement
    expect(currentExperience).toHaveTextContent('Lidero tecnicamente uma iniciativa de modernização e migração de um sistema legado em mainframe para a AWS.')
    expect(currentExperience).toHaveTextContent('Uso IA generativa para acelerar o levantamento de aplicações e dependências, documentar o cenário atual e apoiar a definição da arquitetura futura')
    expect(currentExperience).toHaveTextContent('IBM WebSphere 9')
    expect(currentExperience).toHaveTextContent('CNPJ alfanumérico')
    expect(details?.querySelectorAll('h3')).toHaveLength(about.experience.length - 3)
    expect(details).toHaveTextContent('projeto da IBM nos Estados Unidos')
    expect(details).toHaveTextContent('Maputo, Moçambique')
  })

  it('preserva a ordem das seções e apresenta a pós-graduação primeiro', () => {
    render(
      <BrowserRouter>
        <AboutPage />
      </BrowserRouter>
    )
    expect(screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent)).toEqual([
      'Minha História', 'Experiência', 'Habilidades', 'Formação',
    ])
    const education = screen.getByRole('heading', { name: 'Formação' }).closest('section')
    expect(Array.from(education?.querySelectorAll('h3') ?? []).map((heading) => heading.textContent)).toEqual([
      'Pós-graduação em Arquitetura e Projetos de Cloud Computing', 'Graduação em Análise e Desenvolvimento de Sistemas',
    ])
  })
})
