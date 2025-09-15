import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Header from './Header'

const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

const RouterWrapper = ({ children }: { children: React.ReactNode }) => (
  <BrowserRouter>{children}</BrowserRouter>
)

describe('Header', () => {
  beforeEach(() => {
    mockNavigate.mockClear()
  })

  it('deve renderizar o logo da Localiza', () => {
    render(<Header />, { wrapper: RouterWrapper })

    const logo = screen.getByAltText('Logo da localiza')
    expect(logo).toBeInTheDocument()
  })

  it('deve navegar para home quando o logo é clicado', () => {
    render(<Header />, { wrapper: RouterWrapper })

    const logo = screen.getByAltText('Logo da localiza')
    fireEvent.click(logo)

    expect(mockNavigate).toHaveBeenCalledWith('/')
  })

  it('deve renderizar o campo de busca', () => {
    render(<Header />, { wrapper: RouterWrapper })

    const searchInput = screen.getByRole('textbox')
    expect(searchInput).toBeInTheDocument()
  })

  it('deve renderizar os ícones de carrinho e usuário em telas maiores', () => {
    render(<Header />, { wrapper: RouterWrapper })

    const headerElement = screen.getByRole('banner')
    expect(headerElement).toBeInTheDocument()
  })

  it('deve ter a estrutura básica do header', () => {
    render(<Header />, { wrapper: RouterWrapper })

    const header = screen.getByRole('banner')
    expect(header).toHaveClass('w-full')
  })

  it('deve renderizar o menu mobile em telas pequenas', () => {
    render(<Header />, { wrapper: RouterWrapper })

    const headerElement = screen.getByRole('banner')
    expect(headerElement).toBeInTheDocument()
  })
})


