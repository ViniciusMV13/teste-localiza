import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import InputCustom from './Input'

describe('InputCustom', () => {
  it('deve renderizar o input com label', () => {
    render(<InputCustom label="Digite aqui" />)

    const input = screen.getByRole('textbox')
    const label = screen.getByText('Digite aqui')

    expect(input).toBeInTheDocument()
    expect(label).toBeInTheDocument()
  })

  it('deve esconder o label quando o input está focado', () => {
    render(<InputCustom label="Digite aqui" />)

    const input = screen.getByRole('textbox')
    const label = screen.getByText('Digite aqui')
    expect(label).toBeInTheDocument()
    fireEvent.focus(input)
    expect(label).not.toBeInTheDocument()
  })

  it('deve esconder o label quando há texto no input', () => {
    render(<InputCustom label="Digite aqui" />)

    const input = screen.getByRole('textbox')

    fireEvent.change(input, { target: { value: 'algum texto' } })
    fireEvent.blur(input)
    expect(screen.queryByText('Digite aqui')).not.toBeInTheDocument()
  })

  it('deve mostrar o label novamente quando input está vazio e não focado', () => {
    render(<InputCustom label="Digite aqui" />)

    const input = screen.getByRole('textbox')
    fireEvent.change(input, { target: { value: 'texto' } })
    expect(screen.queryByText('Digite aqui')).not.toBeInTheDocument()
    fireEvent.change(input, { target: { value: '' } })
    fireEvent.blur(input)
    expect(screen.getByText('Digite aqui')).toBeInTheDocument()
  })

  it('deve renderizar ícone de busca quando search é true', () => {
    render(<InputCustom label="Buscar" search={true} />)
    const container = screen.getByRole('textbox').parentElement
    const svgIcon = container?.querySelector('svg')
    expect(svgIcon).toBeInTheDocument()
  })

  it('não deve renderizar ícone de busca quando search é false', () => {
    render(<InputCustom label="Digite" search={false} />)

    const container = screen.getByRole('textbox').parentElement
    const svgIcon = container?.querySelector('svg')
    expect(svgIcon).not.toBeInTheDocument()
  })

  it('não deve renderizar ícone de busca quando search não é definido', () => {
    render(<InputCustom label="Digite" />)

    const container = screen.getByRole('textbox').parentElement
    const svgIcon = container?.querySelector('svg')
    expect(svgIcon).not.toBeInTheDocument()
  })

  it('deve atualizar o valor quando o usuário digita', () => {
    render(<InputCustom label="Digite aqui" />)

    const input = screen.getByRole('textbox') as HTMLInputElement

    fireEvent.change(input, { target: { value: 'novo valor' } })

    expect(input.value).toBe('novo valor')
  })

  it('deve ter as classes CSS corretas', () => {
    render(<InputCustom label="Digite" />)

    const container = screen.getByRole('textbox').parentElement
    expect(container).toHaveClass('flex', 'items-center', 'justify-between', 'bg-white', 'border', 'border-gray-300', 'rounded-md')

    const input = screen.getByRole('textbox')
    expect(input).toHaveClass('flex-1', 'outline-none')
  })

  it('deve ter o id correto no input', () => {
    render(<InputCustom label="Digite" />)

    const input = screen.getByRole('textbox')
    expect(input).toHaveAttribute('id', 'input')
  })
})


