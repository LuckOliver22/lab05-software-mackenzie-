"use client"

/**
 * card-livro-mvp.tsx
 * Card de exibicao de livro com acao de adicionar ao carrinho
 * 
 * ============================================================================
 * ESPECIFICACAO BDD (Gherkin)
 * ============================================================================
 * 
 * Feature: Card de Livro
 *   Como um usuario da livraria
 *   Eu quero ver informacoes do livro em um card
 *   Para decidir se quero adiciona-lo ao carrinho
 * 
 *   Scenario: Visualizar informacoes do livro
 *     Dado que estou vendo a lista de livros
 *     Quando eu olho para um card de livro
 *     Entao devo ver o titulo, autor, categoria e preco
 * 
 *   Scenario: Adicionar livro ao carrinho pelo card
 *     Dado que estou vendo um card de livro
 *     Quando eu clico no botao "Adicionar"
 *     Entao o livro deve ser adicionado ao carrinho
 *     E o botao deve mostrar a quantidade no carrinho
 * 
 *   Scenario: Livro ja esta no carrinho
 *     Dado que um livro ja esta no carrinho
 *     Quando eu olho para o card desse livro
 *     Entao devo ver a quantidade atual no carrinho
 *     E devo ter opcao de adicionar mais
 */

import { ShoppingCart, Plus, Check } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useCarrinho, obterPrecoLivro } from "@/lib/carrinho-context"
import type { Livro } from "@/lib/livros"

interface CardLivroMVPProps {
  livro: Livro
  "data-testid"?: string
}

// Mapeamento de categoria para cor do badge
const CORES_CATEGORIA: Record<string, { bg: string; text: string }> = {
  "Ficção Brasileira": { bg: "bg-[var(--badge-ficcao-br)]", text: "text-[var(--badge-ficcao-br-text)]" },
  "Não-ficção": { bg: "bg-[var(--badge-nao-ficcao)]", text: "text-[var(--badge-nao-ficcao-text)]" },
  "Tecnologia": { bg: "bg-[var(--badge-tech)]", text: "text-[var(--badge-tech-text)]" },
  "Fantasia": { bg: "bg-[var(--badge-fantasia)]", text: "text-[var(--badge-fantasia-text)]" },
}

function obterCorCategoria(categoria: string) {
  return CORES_CATEGORIA[categoria] ?? { bg: "bg-[var(--badge-default)]", text: "text-[var(--badge-default-text)]" }
}

export function CardLivroMVP({ livro, "data-testid": testId }: CardLivroMVPProps) {
  const { adicionarAoCarrinho, estaNoCarrinho, obterQuantidade } = useCarrinho()
  
  const preco = obterPrecoLivro(livro.id)
  const noCarrinho = estaNoCarrinho(livro.id)
  const quantidade = obterQuantidade(livro.id)
  const cores = obterCorCategoria(livro.categoria)

  /**
   * Gherkin: Quando eu clico no botao "Adicionar"
   */
  const handleAdicionar = () => {
    adicionarAoCarrinho(livro, preco)
  }

  return (
    <Card 
      className="group relative overflow-hidden transition-shadow hover:shadow-md"
      data-testid={testId ?? `card-livro-${livro.id}`}
    >
      {/* Badge de categoria */}
      <div className="absolute top-3 right-3 z-10">
        <span 
          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${cores.bg} ${cores.text}`}
          data-testid={`badge-categoria-${livro.id}`}
        >
          {livro.categoria}
        </span>
      </div>

      {/* Placeholder de capa do livro */}
      <div className="relative h-40 bg-gradient-to-br from-secondary to-muted flex items-center justify-center">
        <div className="text-center px-4">
          <div className="text-4xl font-serif font-bold text-primary/20 select-none">
            {livro.titulo.charAt(0)}
          </div>
        </div>
      </div>

      <CardContent className="pt-4">
        {/* Titulo e autor */}
        <h3 
          className="font-semibold text-base leading-tight mb-1 line-clamp-2 text-balance"
          data-testid={`titulo-livro-${livro.id}`}
        >
          {livro.titulo}
        </h3>
        <p 
          className="text-sm text-muted-foreground mb-2"
          data-testid={`autor-livro-${livro.id}`}
        >
          {livro.autor}
        </p>
        <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
          {livro.descricao}
        </p>

        {/* Preco e acao */}
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-border">
          <span 
            className="font-bold text-lg text-primary"
            data-testid={`preco-livro-${livro.id}`}
          >
            R$ {preco.toFixed(2).replace(".", ",")}
          </span>
          
          <Button
            size="sm"
            variant={noCarrinho ? "secondary" : "default"}
            onClick={handleAdicionar}
            className="gap-1.5"
            data-testid={`btn-adicionar-${livro.id}`}
            aria-label={noCarrinho ? `Adicionar mais ${livro.titulo} ao carrinho` : `Adicionar ${livro.titulo} ao carrinho`}
          >
            {noCarrinho ? (
              <>
                <Check size={14} />
                <span>{quantidade}</span>
                <Plus size={14} />
              </>
            ) : (
              <>
                <ShoppingCart size={14} />
                <span>Adicionar</span>
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
