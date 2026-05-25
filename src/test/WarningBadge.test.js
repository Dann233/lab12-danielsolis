import { describe, it, expect, beforeEach } from 'vitest'
import '../components/WarningBadge.js'

describe('WarningBadge', () => {

  let badge

  beforeEach(() => {
    document.body.innerHTML = ''
    badge = document.createElement('warning-badge')
    document.body.appendChild(badge)
  })

  it('se registra como custom element', () => {
    expect(customElements.get('warning-badge')).toBeDefined()
  })

  it('renderiza sin errores al conectarse al DOM', () => {
    expect(badge).toBeTruthy()
  })

  it('no tiene atributo pulsing por defecto', () => {
    expect(badge.hasAttribute('pulsing')).toBe(false)
  })

  it('acepta el atributo pulsing', () => {
    badge.setAttribute('pulsing', '')
    expect(badge.hasAttribute('pulsing')).toBe(true)
  })

  it('tiene "pulsing" en observedAttributes', () => {
    const observed = customElements.get('warning-badge').observedAttributes
    expect(observed).toContain('pulsing')
  })

  it('puede recibir texto via textContent', () => {
    badge.textContent = 'Sesión por expirar'
    expect(badge.textContent).toBe('Sesión por expirar')
  })

  it('puede remover el atributo pulsing', () => {
    badge.setAttribute('pulsing', '')
    badge.removeAttribute('pulsing')
    expect(badge.hasAttribute('pulsing')).toBe(false)
  })
})