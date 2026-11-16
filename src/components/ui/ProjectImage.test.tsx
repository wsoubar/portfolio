import { cleanup, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import projects from '../../data/projects.json'
import { ProjectImage } from './ProjectImage'

describe('ProjectImage', () => {
  it('mantém o nome legível e uma identidade de cor distinta para cada projeto', () => {
    const backgrounds = new Set<string>()
    for (const project of projects) {
      const { container } = render(<ProjectImage project={project} />)
      expect(screen.getByText(project.title)).toHaveClass('text-white')
      const cover = container.firstElementChild!
      expect(cover).toHaveClass('bg-linear-to-br')
      backgrounds.add([...cover.classList].filter((item) => /^(from|to)-/.test(item)).join(' '))
      expect(container.querySelectorAll('[aria-hidden="true"]')).toHaveLength(2)
      cleanup()
    }
    expect(backgrounds.size).toBe(projects.length)
  })

  it('oferece uma capa colorida para um novo projeto sem cor cadastrada', () => {
    const { container } = render(<ProjectImage project={{ ...projects[0], id: 'novo-projeto', title: 'Novo projeto' }} />)
    expect(screen.getByText('Novo projeto')).toHaveClass('text-white')
    expect(container.firstElementChild).toHaveClass('from-slate-950', 'to-slate-700')
  })

  it('preserva a imagem fornecida no lugar da capa colorida', () => {
    render(<ProjectImage project={{ ...projects[0], image: '/images/projeto.webp' }} />)
    expect(screen.getByRole('img', { name: projects[0].title })).toHaveAttribute('src', '/images/projeto.webp')
    expect(screen.queryByText(projects[0].title)).not.toBeInTheDocument()
  })
})
