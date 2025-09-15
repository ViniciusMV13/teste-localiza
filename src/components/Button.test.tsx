import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import ButtonCustom from './Button'

describe('ButtonCustom', () => {
  it('deve renderizar o botão com o texto correto', () => {
    render(<ButtonCustom text="Clique aqui" />)

    expect(screen.getByText('Clique aqui')).toBeInTheDocument()
  })

  it('deve chamar onClick quando clicado', () => {
    const mockOnClick = vi.fn()
    render(<ButtonCustom text="Clique aqui" onClick={mockOnClick} />)

    fireEvent.click(screen.getByText('Clique aqui'))
    expect(mockOnClick).toHaveBeenCalledTimes(1)
  })

  it('deve aplicar estilos corretos para variant destructive', () => {
    render(<ButtonCustom text="Delete" variant="destructive" />)

    const button = screen.getByText('Delete').closest('button')
    expect(button).toHaveClass('bg-destructive')
  })

  it('deve aplicar estilos corretos para variant neutral', () => {
    render(<ButtonCustom text="Cancel" variant="neutral" />)

    const button = screen.getByText('Cancel').closest('button')
    expect(button).toHaveClass('bg-primary-300/50')
  })

  it('deve aplicar estilos padrão quando variant não é especificado', () => {
    render(<ButtonCustom text="Submit" />)

    const button = screen.getByText('Submit').closest('button')
    expect(button).toHaveClass('bg-success')
  })

  it('deve ter as classes base aplicadas', () => {
    render(<ButtonCustom text="Test" />)

    const button = screen.getByText('Test').closest('button')
    expect(button).toHaveClass('w-full', 'font-semibold', 'py-3', 'px-3', 'h-12', 'rounded-lg')
  })
})


