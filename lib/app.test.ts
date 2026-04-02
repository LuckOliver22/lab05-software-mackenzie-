/**
 * app.test.ts
 * Testes BDD (Behavior-Driven Development) para o MVP da Livraria
 * 
 * Estrutura: Gherkin (Dado/Quando/Entao) mapeado para testes automatizados
 * Framework: Vitest
 * 
 * ============================================================================
 * CENARIOS COBERTOS
 * ============================================================================
 * 
 * Feature: Busca de Livros
 *   - Buscar livro por titulo
 *   - Buscar livro por autor
 *   - Buscar livro por categoria
 *   - Busca sem resultados
 *   - Limpar busca
 * 
 * Feature: Carrinho de Compras
 *   - Adicionar livro ao carrinho
 *   - Adicionar mesmo livro duas vezes
 *   - Remover livro do carrinho
 *   - Atualizar quantidade
 *   - Limpar carrinho
 *   - Calcular total corretamente
 */

import { describe, it, expect, beforeEach } from 'vitest'
import { filtrarLivros, livrosExemplo, type Livro } from './livros'

// ---------------------------------------------------------------------------
// Simulacao do estado do carrinho para testes unitarios
// ---------------------------------------------------------------------------

interface ItemCarrinho {
  livro: Livro
  quantidade: number
  preco: number
}

interface CarrinhoState {
  itens: ItemCarrinho[]
}

// Precos simulados
const PRECOS: Record<number, number> = {
  1: 49.90,
  2: 39.90,
  3: 69.90,
  4: 89.90,
  5: 44.90,
  6: 54.90,
  7: 79.90,
  8: 64.90,
  9: 47.90,
  10: 42.90,
}

function criarCarrinho(): CarrinhoState {
  return { itens: [] }
}

function adicionarAoCarrinho(estado: CarrinhoState, livro: Livro): CarrinhoState {
  const itemExistente = estado.itens.find(item => item.livro.id === livro.id)
  
  if (itemExistente) {
    return {
      itens: estado.itens.map(item =>
        item.livro.id === livro.id
          ? { ...item, quantidade: item.quantidade + 1 }
          : item
      )
    }
  }
  
  return {
    itens: [...estado.itens, { livro, quantidade: 1, preco: PRECOS[livro.id] ?? 29.90 }]
  }
}

function removerDoCarrinho(estado: CarrinhoState, livroId: number): CarrinhoState {
  return {
    itens: estado.itens.filter(item => item.livro.id !== livroId)
  }
}

function atualizarQuantidade(estado: CarrinhoState, livroId: number, quantidade: number): CarrinhoState {
  if (quantidade <= 0) {
    return removerDoCarrinho(estado, livroId)
  }
  
  return {
    itens: estado.itens.map(item =>
      item.livro.id === livroId ? { ...item, quantidade } : item
    )
  }
}

function limparCarrinho(): CarrinhoState {
  return { itens: [] }
}

function calcularTotal(estado: CarrinhoState): number {
  return estado.itens.reduce((acc, item) => acc + item.preco * item.quantidade, 0)
}

function calcularQuantidadeTotal(estado: CarrinhoState): number {
  return estado.itens.reduce((acc, item) => acc + item.quantidade, 0)
}

// ===========================================================================
// FEATURE: BUSCA DE LIVROS
// ===========================================================================

describe('Feature: Busca de Livros', () => {
  /**
   * Scenario: Buscar livro por titulo
   *   Dado que estou na pagina principal
   *   Quando eu digito "Dom Casmurro" no campo de busca
   *   Entao devo ver apenas livros cujo titulo contem "Dom Casmurro"
   */
  describe('Scenario: Buscar livro por titulo', () => {
    it('Dado que estou na pagina principal com catalogo completo', () => {
      // Given: catalogo com 10 livros
      expect(livrosExemplo.length).toBe(10)
    })

    it('Quando eu digito "Dom Casmurro" no campo de busca', () => {
      // When: aplico filtro por titulo
      const resultado = filtrarLivros(livrosExemplo, { titulo: 'Dom Casmurro' })
      
      // Then: encontro o livro esperado
      expect(resultado.length).toBe(1)
      expect(resultado[0].titulo).toBe('Dom Casmurro')
    })

    it('Entao devo ver apenas livros cujo titulo contem o termo buscado', () => {
      // When: busco termo parcial
      const resultado = filtrarLivros(livrosExemplo, { titulo: 'Senhor' })
      
      // Then: encontro "O Senhor dos Aneis"
      expect(resultado.length).toBe(1)
      expect(resultado[0].titulo).toContain('Senhor')
    })
  })

  /**
   * Scenario: Buscar livro por autor
   *   Dado que estou na pagina principal
   *   Quando eu digito "Machado" no campo de busca
   *   Entao devo ver todos os livros de Machado de Assis
   */
  describe('Scenario: Buscar livro por autor', () => {
    it('Quando eu digito "Machado" no campo de busca, Entao vejo livros de Machado de Assis', () => {
      // When
      const resultado = filtrarLivros(livrosExemplo, { autor: 'Machado' })
      
      // Then
      expect(resultado.length).toBe(2)
      expect(resultado.every(l => l.autor.includes('Machado'))).toBe(true)
    })

    it('Deve encontrar autor por nome parcial case-insensitive', () => {
      // When: busca com maiusculas diferentes
      const resultado = filtrarLivros(livrosExemplo, { autor: 'HARARI' })
      
      // Then
      expect(resultado.length).toBe(2)
      expect(resultado.every(l => l.autor.includes('Harari'))).toBe(true)
    })
  })

  /**
   * Scenario: Buscar livro por categoria
   *   Dado que estou na pagina principal
   *   Quando eu seleciono a categoria "Tecnologia"
   *   Entao devo ver apenas livros da categoria Tecnologia
   */
  describe('Scenario: Buscar livro por categoria', () => {
    it('Quando filtro por categoria "Tecnologia", Entao vejo apenas livros de Tecnologia', () => {
      // When
      const resultado = filtrarLivros(livrosExemplo, { categoria: 'Tecnologia' })
      
      // Then
      expect(resultado.length).toBe(1)
      expect(resultado[0].titulo).toBe('Clean Code')
      expect(resultado[0].categoria).toBe('Tecnologia')
    })

    it('Deve filtrar por categoria "Ficcao Brasileira" corretamente', () => {
      // When
      const resultado = filtrarLivros(livrosExemplo, { categoria: 'Ficção Brasileira' })
      
      // Then
      expect(resultado.length).toBe(3)
      expect(resultado.every(l => l.categoria === 'Ficção Brasileira')).toBe(true)
    })
  })

  /**
   * Scenario: Busca sem resultados
   *   Dado que estou na pagina principal
   *   Quando eu digito "xyz123" no campo de busca
   *   Entao devo ver mensagem "Nenhum livro encontrado"
   */
  describe('Scenario: Busca sem resultados', () => {
    it('Quando busco termo inexistente, Entao retorna lista vazia', () => {
      // When
      const resultado = filtrarLivros(livrosExemplo, { titulo: 'xyz123abc' })
      
      // Then: lista vazia indica "Nenhum livro encontrado" na UI
      expect(resultado.length).toBe(0)
    })
  })

  /**
   * Scenario: Limpar busca
   *   Dado que tenho uma busca ativa
   *   Quando eu limpo o campo de busca
   *   Entao todos os livros devem ser exibidos
   */
  describe('Scenario: Limpar busca', () => {
    it('Quando limpo o campo (criterios vazios), Entao vejo todos os livros', () => {
      // Given: busca ativa
      const comFiltro = filtrarLivros(livrosExemplo, { titulo: 'Dom' })
      expect(comFiltro.length).toBe(1)
      
      // When: limpo busca (criterios vazios)
      const semFiltro = filtrarLivros(livrosExemplo, {})
      
      // Then: todos os livros
      expect(semFiltro.length).toBe(10)
    })
  })
})

// ===========================================================================
// FEATURE: CARRINHO DE COMPRAS
// ===========================================================================

describe('Feature: Carrinho de Compras', () => {
  let carrinho: CarrinhoState

  beforeEach(() => {
    carrinho = criarCarrinho()
  })

  /**
   * Scenario: Adicionar livro ao carrinho
   *   Dado que o carrinho esta vazio
   *   Quando eu adiciono um livro ao carrinho
   *   Entao o carrinho deve conter 1 item
   */
  describe('Scenario: Adicionar livro ao carrinho', () => {
    it('Dado que o carrinho esta vazio', () => {
      // Given
      expect(carrinho.itens.length).toBe(0)
    })

    it('Quando eu adiciono um livro, Entao o carrinho deve conter 1 item', () => {
      // When
      const livro = livrosExemplo[0] // Dom Casmurro
      carrinho = adicionarAoCarrinho(carrinho, livro)
      
      // Then
      expect(carrinho.itens.length).toBe(1)
      expect(carrinho.itens[0].livro.id).toBe(livro.id)
      expect(carrinho.itens[0].quantidade).toBe(1)
    })

    it('E o total deve ser igual ao preco do livro', () => {
      // Given
      const livro = livrosExemplo[0] // Dom Casmurro = R$ 49,90
      carrinho = adicionarAoCarrinho(carrinho, livro)
      
      // Then
      const total = calcularTotal(carrinho)
      expect(total).toBeCloseTo(49.90, 2)
    })
  })

  /**
   * Scenario: Adicionar mesmo livro duas vezes
   *   Dado que o carrinho contem 1 unidade de um livro
   *   Quando eu adiciono o mesmo livro novamente
   *   Entao a quantidade desse livro deve ser 2
   */
  describe('Scenario: Adicionar mesmo livro duas vezes', () => {
    it('Quando adiciono o mesmo livro 2x, Entao quantidade deve ser 2', () => {
      // Given
      const livro = livrosExemplo[0]
      carrinho = adicionarAoCarrinho(carrinho, livro)
      expect(carrinho.itens[0].quantidade).toBe(1)
      
      // When
      carrinho = adicionarAoCarrinho(carrinho, livro)
      
      // Then
      expect(carrinho.itens.length).toBe(1) // ainda 1 item
      expect(carrinho.itens[0].quantidade).toBe(2) // quantidade 2
    })

    it('E o total deve refletir 2 unidades', () => {
      // Given
      const livro = livrosExemplo[0] // R$ 49,90
      carrinho = adicionarAoCarrinho(carrinho, livro)
      carrinho = adicionarAoCarrinho(carrinho, livro)
      
      // Then
      const total = calcularTotal(carrinho)
      expect(total).toBeCloseTo(99.80, 2) // 49,90 * 2
    })
  })

  /**
   * Scenario: Remover livro do carrinho
   *   Dado que o carrinho contem um livro
   *   Quando eu removo o livro do carrinho
   *   Entao o carrinho deve estar vazio
   */
  describe('Scenario: Remover livro do carrinho', () => {
    it('Quando removo o livro, Entao o carrinho deve estar vazio', () => {
      // Given
      const livro = livrosExemplo[0]
      carrinho = adicionarAoCarrinho(carrinho, livro)
      expect(carrinho.itens.length).toBe(1)
      
      // When
      carrinho = removerDoCarrinho(carrinho, livro.id)
      
      // Then
      expect(carrinho.itens.length).toBe(0)
    })

    it('E o total deve ser R$ 0,00', () => {
      // Given
      const livro = livrosExemplo[0]
      carrinho = adicionarAoCarrinho(carrinho, livro)
      carrinho = removerDoCarrinho(carrinho, livro.id)
      
      // Then
      const total = calcularTotal(carrinho)
      expect(total).toBe(0)
    })
  })

  /**
   * Scenario: Atualizar quantidade de um livro
   *   Dado que o carrinho contem 1 unidade de um livro
   *   Quando eu atualizo a quantidade para 3
   *   Entao a quantidade deve ser 3
   */
  describe('Scenario: Atualizar quantidade de um livro', () => {
    it('Quando atualizo quantidade para 3, Entao quantidade deve ser 3', () => {
      // Given
      const livro = livrosExemplo[0]
      carrinho = adicionarAoCarrinho(carrinho, livro)
      
      // When
      carrinho = atualizarQuantidade(carrinho, livro.id, 3)
      
      // Then
      expect(carrinho.itens[0].quantidade).toBe(3)
    })

    it('E o total deve refletir 3 unidades', () => {
      // Given
      const livro = livrosExemplo[0] // R$ 49,90
      carrinho = adicionarAoCarrinho(carrinho, livro)
      carrinho = atualizarQuantidade(carrinho, livro.id, 3)
      
      // Then
      const total = calcularTotal(carrinho)
      expect(total).toBeCloseTo(149.70, 2) // 49,90 * 3
    })

    it('Se quantidade <= 0, remove o item', () => {
      // Given
      const livro = livrosExemplo[0]
      carrinho = adicionarAoCarrinho(carrinho, livro)
      
      // When
      carrinho = atualizarQuantidade(carrinho, livro.id, 0)
      
      // Then
      expect(carrinho.itens.length).toBe(0)
    })
  })

  /**
   * Scenario: Limpar carrinho
   *   Dado que o carrinho contem multiplos itens
   *   Quando eu limpo o carrinho
   *   Entao o carrinho deve estar vazio
   */
  describe('Scenario: Limpar carrinho', () => {
    it('Quando limpo o carrinho com multiplos itens, Entao deve estar vazio', () => {
      // Given: carrinho com 3 livros
      carrinho = adicionarAoCarrinho(carrinho, livrosExemplo[0])
      carrinho = adicionarAoCarrinho(carrinho, livrosExemplo[1])
      carrinho = adicionarAoCarrinho(carrinho, livrosExemplo[2])
      expect(carrinho.itens.length).toBe(3)
      
      // When
      carrinho = limparCarrinho()
      
      // Then
      expect(carrinho.itens.length).toBe(0)
      expect(calcularTotal(carrinho)).toBe(0)
    })
  })

  /**
   * Scenario: Calcular quantidade total
   *   Dado que tenho 2 livros diferentes com quantidades variadas
   *   Quando verifico a quantidade total
   *   Entao deve somar todas as quantidades
   */
  describe('Scenario: Calcular quantidade total', () => {
    it('Soma corretamente quantidade de itens diferentes', () => {
      // Given: 2 do livro A + 3 do livro B = 5 total
      carrinho = adicionarAoCarrinho(carrinho, livrosExemplo[0])
      carrinho = adicionarAoCarrinho(carrinho, livrosExemplo[0])
      carrinho = adicionarAoCarrinho(carrinho, livrosExemplo[1])
      carrinho = atualizarQuantidade(carrinho, livrosExemplo[1].id, 3)
      
      // Then
      const qtdTotal = calcularQuantidadeTotal(carrinho)
      expect(qtdTotal).toBe(5) // 2 + 3
    })
  })
})

// ===========================================================================
// FEATURE: FLUXO COMPLETO (INTEGRACAO)
// ===========================================================================

describe('Feature: Fluxo Completo de Compra', () => {
  /**
   * Scenario: Fluxo completo de compra
   *   Dado que busco por "Machado"
   *   Quando vejo os resultados com livros de Machado de Assis
   *   E adiciono "Dom Casmurro" ao carrinho
   *   E adiciono "Memorias Postumas" ao carrinho
   *   Entao o carrinho deve mostrar 2 itens
   *   E o total deve ser a soma dos dois livros
   */
  it('Fluxo completo: busca + adicao ao carrinho', () => {
    // Given: busco por Machado
    const resultadoBusca = filtrarLivros(livrosExemplo, { autor: 'Machado' })
    expect(resultadoBusca.length).toBe(2)
    
    // When: adiciono os dois livros ao carrinho
    let carrinho = criarCarrinho()
    carrinho = adicionarAoCarrinho(carrinho, resultadoBusca[0]) // Dom Casmurro
    carrinho = adicionarAoCarrinho(carrinho, resultadoBusca[1]) // Memorias Postumas
    
    // Then: carrinho com 2 itens
    expect(carrinho.itens.length).toBe(2)
    
    // E o total deve ser a soma
    const total = calcularTotal(carrinho)
    const esperado = PRECOS[resultadoBusca[0].id] + PRECOS[resultadoBusca[1].id]
    expect(total).toBeCloseTo(esperado, 2)
  })
})
