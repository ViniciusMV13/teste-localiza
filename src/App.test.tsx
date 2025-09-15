import { describe, it, expect } from 'vitest'
import App from './App'

describe('App', () => {
  it('deve importar corretamente', () => {
    expect(App).toBeDefined()
  })

  it('deve ser uma função', () => {
    expect(typeof App).toBe('function')
  })
})


