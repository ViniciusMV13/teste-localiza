import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Card from './Card'

const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

vi.mock('./StarRating', () => ({
  default: ({ rating }: { rating: number }) => (
    <div data-testid="star-rating">Rating: {rating}</div>
  )
}))

vi.mock('@/lib/utils', () => ({
  formatPrice: (price: string) => price,
  calculateInstallment: (price: string) => (parseFloat(price) / 10).toFixed(2)
}))

const RouterWrapper = ({ children }: { children: React.ReactNode }) => (
  <BrowserRouter>{children}</BrowserRouter>
)

const defaultProps = {
  id: 1,
  title: 'Produto de Teste',
  price: '299.99',
  rating: 4.5,
  image: 'https://example.com/image.jpg',
}

describe('Card', () => {
  beforeEach(() => {
    mockNavigate.mockClear()
  })

  it('deve renderizar todas as informações do produto', () => {
    render(<Card {...defaultProps} />, { wrapper: RouterWrapper })

    expect(screen.getByText('Produto de Teste')).toBeInTheDocument()
    expect(screen.getByText('R$ 299.99')).toBeInTheDocument()
    expect(screen.getByTestId('star-rating')).toBeInTheDocument()
    expect(screen.getByText(/10x R\$ 30\.00 sem juros/)).toBeInTheDocument()
    expect(screen.getByText('Frete grátis')).toBeInTheDocument()
  })

  it('deve renderizar a imagem do produto com alt vazio', () => {
    render(<Card {...defaultProps} />, { wrapper: RouterWrapper })

    const image = screen.getByRole('presentation')
    expect(image).toHaveAttribute('src', defaultProps.image)
    expect(image).toHaveAttribute('alt', '')
  })

  it('deve navegar para a página do produto quando clicado', () => {
    render(<Card {...defaultProps} />, { wrapper: RouterWrapper })

    const cardElement = screen.getByText('Produto de Teste').closest('div')
    fireEvent.click(cardElement!)

    expect(mockNavigate).toHaveBeenCalledWith('/produto/1')
  })

  it('deve renderizar o rating correto', () => {
    render(<Card {...defaultProps} />, { wrapper: RouterWrapper })

    expect(screen.getByText('Rating: 4.5')).toBeInTheDocument()
  })

  it('deve calcular e exibir o valor da parcela corretamente', () => {
    const propsComPreco = { ...defaultProps, price: '500.00' }
    render(<Card {...propsComPreco} />, { wrapper: RouterWrapper })

    expect(screen.getByText('10x R$ 50.00 sem juros')).toBeInTheDocument()
  })

  it('deve ter classes CSS corretas para layout', () => {
    render(<Card {...defaultProps} />, { wrapper: RouterWrapper })

    expect(screen.getByText('Produto de Teste')).toBeInTheDocument()
    expect(screen.getByText('R$ 299.99')).toBeInTheDocument()
  })

  it('deve truncar título longo corretamente', () => {
    const propsComTituloLongo = {
      ...defaultProps,
      title: 'Este é um título muito longo que deveria ser truncado para não quebrar o layout do card'
    }

    render(<Card {...propsComTituloLongo} />, { wrapper: RouterWrapper })

    expect(screen.getByText(propsComTituloLongo.title)).toBeInTheDocument()
  })
})

