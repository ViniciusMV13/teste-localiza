import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Home from './Home'

const mockUseHome = vi.fn()
vi.mock('./useHome', () => ({
  useHome: () => mockUseHome(),
}))

vi.mock('@/components/Carousel', () => ({
  default: ({ items, loading, error }: { items: Array<{ id: number; title: string; price: string }>; loading: boolean; error?: string }) => (
    <div data-testid="carousel">
      {loading && <div>Loading...</div>}
      {error && <div>Error: {error}</div>}
      {items.map((item: { id: number; title: string; price: string }) => (
        <div key={item.id} data-testid={`carousel-item-${item.id}`}>
          {item.title} - {item.price}
        </div>
      ))}
    </div>
  )
}))

const RouterWrapper = ({ children }: { children: React.ReactNode }) => (
  <BrowserRouter>{children}</BrowserRouter>
)

describe('Home Page', () => {
  beforeEach(() => {
    mockUseHome.mockClear()
  })

  it('deve renderizar o título "Ofertas do dia"', () => {
    mockUseHome.mockReturnValue({
      firstCarouselItems: [],
      secondCarouselItems: [],
      loading: false,
      error: null,
    })

    render(<Home />, { wrapper: RouterWrapper })

    expect(screen.getByText('Ofertas do dia')).toBeInTheDocument()
  })

  it('deve renderizar dois carrosséis', () => {
    mockUseHome.mockReturnValue({
      firstCarouselItems: [],
      secondCarouselItems: [],
      loading: false,
      error: null,
    })

    render(<Home />, { wrapper: RouterWrapper })

    const carousels = screen.getAllByTestId('carousel')
    expect(carousels).toHaveLength(2)
  })

  it('deve exibir state de loading quando isLoading é true', () => {
    mockUseHome.mockReturnValue({
      firstCarouselItems: [],
      secondCarouselItems: [],
      loading: true,
      error: null,
    })

    render(<Home />, { wrapper: RouterWrapper })

    const loadingElements = screen.getAllByText('Loading...')
    expect(loadingElements.length).toBeGreaterThan(0)
  })

  it('deve exibir erro quando há error', () => {
    const errorMessage = 'Falha ao carregar produtos'
    mockUseHome.mockReturnValue({
      firstCarouselItems: [],
      secondCarouselItems: [],
      loading: false,
      error: errorMessage,
    })

    render(<Home />, { wrapper: RouterWrapper })

    const errorElements = screen.getAllByText(`Error: ${errorMessage}`)
    expect(errorElements.length).toBeGreaterThan(0)
  })

  it('deve renderizar itens dos carrosséis quando há dados', () => {
    const mockItems = [
      { id: 1, title: 'Produto 1', price: '29.99', rating: 4.5, image: 'img1.jpg' },
      { id: 2, title: 'Produto 2', price: '39.99', rating: 4.0, image: 'img2.jpg' },
    ]

    mockUseHome.mockReturnValue({
      firstCarouselItems: mockItems,
      secondCarouselItems: mockItems,
      loading: false,
      error: null,
    })

    render(<Home />, { wrapper: RouterWrapper })

    expect(screen.getAllByText('Produto 1 - 29.99')).toHaveLength(2)
    expect(screen.getAllByText('Produto 2 - 39.99')).toHaveLength(2)
  })

  it('deve ter a estrutura de layout correta', () => {
    mockUseHome.mockReturnValue({
      firstCarouselItems: [],
      secondCarouselItems: [],
      loading: false,
      error: null,
    })

    render(<Home />, { wrapper: RouterWrapper })

    const mainContainer = screen.getByText('Ofertas do dia').closest('div')
    expect(mainContainer?.parentElement).toHaveClass('max-w-[1420px]', 'min-w-[600px]')
  })
})


