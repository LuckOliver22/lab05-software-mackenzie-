"use client"

/**
 * carrinho-context.tsx
 * Contexto global para gerenciamento do carrinho de compras
 * 
 * ============================================================================
 * ESPECIFICACAO BDD (Gherkin)
 * ============================================================================
 * 
 * Feature: Carrinho de Compras
 *   Como um usuario da livraria
 *   Eu quero adicionar livros ao carrinho
 *   Para que eu possa compra-los posteriormente
 * 
 *   Scenario: Adicionar livro ao carrinho
 *     Dado que o carrinho esta vazio
 *     Quando eu adiciono um livro ao carrinho
 *     Entao o carrinho deve conter 1 item
 *     E o total deve ser igual ao preco do livro
 * 
 *   Scenario: Adicionar mesmo livro duas vezes
 *     Dado que o carrinho contem 1 unidade de um livro
 *     Quando eu adiciono o mesmo livro novamente
 *     Entao a quantidade desse livro deve ser 2
 *     E o total deve refletir 2 unidades
 * 
 *   Scenario: Remover livro do carrinho
 *     Dado que o carrinho contem um livro
 *     Quando eu removo o livro do carrinho
 *     Entao o carrinho deve estar vazio
 *     E o total deve ser R$ 0,00
 * 
 *   Scenario: Atualizar quantidade de um livro
 *     Dado que o carrinho contem 1 unidade de um livro
 *     Quando eu atualizo a quantidade para 3
 *     Entao a quantidade deve ser 3
 *     E o total deve refletir 3 unidades
 * 
 *   Scenario: Limpar carrinho
 *     Dado que o carrinho contem multiplos itens
 *     Quando eu limpo o carrinho
 *     Entao o carrinho deve estar vazio
 */

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"
import type { Livro } from "./livros"

// ---------------------------------------------------------------------------
// Tipos
// ---------------------------------------------------------------------------

export interface ItemCarrinho {
  livro: Livro
  quantidade: number
  preco: number // preco unitario
}

export interface CarrinhoState {
  itens: ItemCarrinho[]
  total: number
  quantidadeTotal: number
}

export interface CarrinhoActions {
  adicionarAoCarrinho: (livro: Livro, preco?: number) => void
  removerDoCarrinho: (livroId: number) => void
  atualizarQuantidade: (livroId: number, quantidade: number) => void
  limparCarrinho: () => void
  estaNoCarrinho: (livroId: number) => boolean
  obterQuantidade: (livroId: number) => number
}

type CarrinhoContextType = CarrinhoState & CarrinhoActions

// ---------------------------------------------------------------------------
// Contexto
// ---------------------------------------------------------------------------

const CarrinhoContext = createContext<CarrinhoContextType | null>(null)

// Precos simulados por livro (em producao viria do backend)
const PRECOS_LIVROS: Record<number, number> = {
  1: 49.90,   // Dom Casmurro
  2: 39.90,   // O Alquimista
  3: 69.90,   // Sapiens
  4: 89.90,   // Clean Code
  5: 44.90,   // Capitaes da Areia
  6: 54.90,   // 1984
  7: 79.90,   // O Senhor dos Aneis
  8: 64.90,   // Homo Deus
  9: 47.90,   // Memorias Postumas
  10: 42.90, // O Codigo Da Vinci
}

export function obterPrecoLivro(livroId: number): number {
  return PRECOS_LIVROS[livroId] ?? 29.90
}

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

export function CarrinhoProvider({ children }: { children: ReactNode }) {
  const [itens, setItens] = useState<ItemCarrinho[]>([])

  // Calcula total e quantidade derivados do estado
  const total = itens.reduce((acc, item) => acc + item.preco * item.quantidade, 0)
  const quantidadeTotal = itens.reduce((acc, item) => acc + item.quantidade, 0)

  /**
   * Gherkin: Quando eu adiciono um livro ao carrinho
   * Se ja existe, incrementa quantidade; senao, adiciona novo item
   */
  const adicionarAoCarrinho = useCallback((livro: Livro, preco?: number) => {
    const precoFinal = preco ?? obterPrecoLivro(livro.id)
    
    setItens((atual) => {
      const itemExistente = atual.find((item) => item.livro.id === livro.id)
      
      if (itemExistente) {
        // Incrementa quantidade do item existente
        return atual.map((item) =>
          item.livro.id === livro.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        )
      }
      
      // Adiciona novo item
      return [...atual, { livro, quantidade: 1, preco: precoFinal }]
    })
  }, [])

  /**
   * Gherkin: Quando eu removo o livro do carrinho
   */
  const removerDoCarrinho = useCallback((livroId: number) => {
    setItens((atual) => atual.filter((item) => item.livro.id !== livroId))
  }, [])

  /**
   * Gherkin: Quando eu atualizo a quantidade para N
   * Se quantidade <= 0, remove o item
   */
  const atualizarQuantidade = useCallback((livroId: number, quantidade: number) => {
    if (quantidade <= 0) {
      setItens((atual) => atual.filter((item) => item.livro.id !== livroId))
      return
    }
    
    setItens((atual) =>
      atual.map((item) =>
        item.livro.id === livroId ? { ...item, quantidade } : item
      )
    )
  }, [])

  /**
   * Gherkin: Quando eu limpo o carrinho
   */
  const limparCarrinho = useCallback(() => {
    setItens([])
  }, [])

  const estaNoCarrinho = useCallback(
    (livroId: number) => itens.some((item) => item.livro.id === livroId),
    [itens]
  )

  const obterQuantidade = useCallback(
    (livroId: number) => {
      const item = itens.find((item) => item.livro.id === livroId)
      return item?.quantidade ?? 0
    },
    [itens]
  )

  const value: CarrinhoContextType = {
    itens,
    total,
    quantidadeTotal,
    adicionarAoCarrinho,
    removerDoCarrinho,
    atualizarQuantidade,
    limparCarrinho,
    estaNoCarrinho,
    obterQuantidade,
  }

  return (
    <CarrinhoContext.Provider value={value}>
      {children}
    </CarrinhoContext.Provider>
  )
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function useCarrinho(): CarrinhoContextType {
  const context = useContext(CarrinhoContext)
  if (!context) {
    throw new Error("useCarrinho deve ser usado dentro de um CarrinhoProvider")
  }
  return context
}
