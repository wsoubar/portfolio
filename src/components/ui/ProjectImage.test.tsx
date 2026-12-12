import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ProjectImage } from './ProjectImage'
import type { Project } from '../../types'

const project: Project = {
  id: 'exemplo', title: 'Projeto exemplo', description: '', longDescription: '', tags: [], featured: false,
}

describe('ProjectImage', () => {
  it('usa a altura compacta nos detalhes com e sem imagem', () => {
    const { container, rerender } = render(<ProjectImage project={project} catalog />)
    expect(container.querySelector('.project-cover[data-project="exemplo"]')).toHaveClass('h-24', 'sm:h-28')
    rerender(<ProjectImage project={project} compact />)
    expect(container.querySelector('.project-cover[data-project="exemplo"]')).toHaveClass('h-24', 'sm:h-32')
    rerender(<ProjectImage project={{ ...project, image: '/exemplo.png' }} compact />)
    expect(screen.getByRole('img', { name: 'Projeto exemplo' })).toHaveClass('h-24', 'sm:h-32')
    expect(screen.getByRole('img', { name: 'Projeto exemplo' })).toHaveAttribute('src', '/exemplo.png')
  })
})

it('mantém a imagem cadastrada como capa decorativa no catálogo', () => {
  const { container } = render(
    <ProjectImage project={{ ...project, image: '/exemplo.png' }} catalog />,
  )

  const image = container.querySelector('img')
  expect(image).toHaveAttribute('src', '/exemplo.png')
  expect(image).toHaveAttribute('alt', '')
  expect(image).toHaveClass('h-24', 'sm:h-28', 'object-cover')
})
