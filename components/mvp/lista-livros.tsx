"use client"

/**
 * lista-livros.tsx
 * Grid de livros com estado de busca
 * 
 * ============================================================================
 * ESPECIFICACAO BDD (Gherkin)
 * ============================================================================
 * 
 * Feature: Lista de Livros
 *   Como um usuario da livraria
 *   Eu quero ver os livros disponiveis em um grid
 *   Para navegar pelo catalogo
 * 
 *   Scenario: Exibir todos os livros
 *     Dado que nenhum filtro esta aplicado
 *     Quando eu acesso a lista de livros
 *     Entao devo ver todos os livros do catalogo
 *     E os livros devem estar organizados em um grid responsivo
 * 
 *   Scenario: Exibir resultados filtrados
 *     Dado que apliquei um filtro de busca
 *     Quando os resultados sao exibidos
 *     Entao devo ver apenas os livros que correspondem ao filtro
 *     E devo ver a contagem de resultados
 * 
 *   Scenario: Nenhum resultado encontrado
 *     Dado que apliquei um filtro que nao corresponde a nenhum livro
 *     Quando os resultados sao exibidos
 *     Entao devo ver uma mensagem de "Nenhum livro encontrado"
 *     E devo ter opcao de limpar o filtro
 */

import { BookOpen, SearchX } from "lucide-react"
import { CardLivroMVP } from "./card-livro-mvp"
import { Button } from "@/components/ui/button"
import type { Livro } from "@/lib/livros"

interface ListaLivrosProps {
  livros: Livro[]
  termoBusca?: string
  onLimparBusca?: () => void
  "data-testid"?: string
}

export function ListaLivros({ 
  livros, 
  termoBusca,
  onLimparBusca,
  "data-testid": testId = "lista-livros" 
}: ListaLivrosProps) {
  const temResultados = livros.length > 0
  const buscaAtiva = termoBusca && termoBusca.trim().length > 0

  return (
    <div data-testid={testId}>
      {/* Header com contagem */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <BookOpen size={18} className="text-primary" />
          <h2 className="font-semibold text-lg">
            {buscaAtiva ? "Resultados da Busca" : "Catalogo"}
          </h2>
        </div>
        <span 
          className="text-sm text-muted-foreground"
          data-testid="contagem-resultados"
        >
          {livros.length} {livros.length === 1 ? "livro" : "livros"}
          {buscaAtiva && ` para "${termoBusca}"`}
        </span>
      </div>

      {temResultados ? (
        /**
         * Gherkin: Entao devo ver todos os livros do catalogo em um grid responsivo
         */
        <div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          data-testid="grid-livros"
        >
          {livros.map((livro) => (
            <CardLivroMVP key={livro.id} livro={livro} />
          ))}
        </div>
      ) : (
        /**
         * Gherkin: Entao devo ver uma mensagem de "Nenhum livro encontrado"
         */
        <div 
          className="text-center py-16 bg-secondary/30 rounded-xl"
          data-testid="sem-resultados"
        >
          <SearchX size={48} className="mx-auto text-muted-foreground/50 mb-4" />
          <h3 className="font-medium text-lg mb-1">Nenhum livro encontrado</h3>
          <p className="text-muted-foreground text-sm mb-4">
            Nao encontramos livros para &quot;{termoBusca}&quot;
          </p>
          {onLimparBusca && (
            <Button
              variant="outline"
              onClick={onLimparBusca}
              data-testid="btn-limpar-filtro"
            >
              Limpar busca
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
