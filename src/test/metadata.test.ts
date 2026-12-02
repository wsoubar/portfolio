import { describe, expect, it } from 'vitest'
import html from '../../index.html?raw'

describe('Metadados do portfólio', () => {
  it('apresenta o posicionamento atual no navegador e no compartilhamento', () => {
    const page = new DOMParser().parseFromString(html, 'text/html')
    expect(page.title).toBe('Wagner | Arquiteto de Sistemas')
    expect(page.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe(page.title)
    expect(page.querySelector('meta[property="og:description"]')?.getAttribute('content')).toBe(
      'Arquitetura de sistemas, Java e Spring Boot, Cloud Computing e IA Generativa.',
    )
  })
})
