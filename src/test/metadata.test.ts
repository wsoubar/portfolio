import { describe, expect, it } from 'vitest'
import html from '../../index.html?raw'
import favicon from '../../public/favicon.svg?raw'

describe('Metadados do portfólio', () => {
  it('aponta para o favicon personalizado do portfólio', () => {
    const page = new DOMParser().parseFromString(html, 'text/html')
    expect(page.querySelector('link[rel="icon"]')?.getAttribute('href')).toBe('/favicon.svg?v=2')
    const icon = new DOMParser().parseFromString(favicon, 'image/svg+xml')
    expect(icon.querySelector('svg')?.getAttribute('viewBox')).toBe('0 0 64 64')
    expect(icon.querySelector('path')?.getAttribute('fill')).toBe('#eff6ff')
  })

  it('apresenta o posicionamento atual no navegador e no compartilhamento', () => {
    const page = new DOMParser().parseFromString(html, 'text/html')
    expect(page.title).toBe('Wagner | Arquiteto de Sistemas')
    expect(page.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe(page.title)
    expect(page.querySelector('meta[property="og:description"]')?.getAttribute('content')).toBe(
      'Arquitetura de sistemas, Java e Spring Boot, Cloud Computing e IA Generativa.',
    )
  })
})
