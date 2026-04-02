"use client"

/**
 * barra-busca.tsx
 * Componente de busca de livros - Top-Down: UI primeiro
 * 
 * ============================================================================
 * ESPECIFICACAO BDD (Gherkin)
 * ============================================================================
 * 
 * Feature: Busca de Livros
 *   Como um usuario da livraria
 *   Eu quero pesquisar livros por titulo, autor ou categoria
 *   Para encontrar rapidamente o que procuro
 * 
 *   Scenario: Buscar livro por titulo
 *     Dado que estou na pagina principal
 *     Quando eu digito "Dom Casmurro" no campo de busca
 *     Entao devo ver apenas livros cujo titulo contem "Dom Casmurro"
 * 
 *   Scenario: Buscar livro por autor
 *     Dado que estou na pagina principal
 *     Quando eu digito "Machado" no campo de busca
 *     Entao devo ver todos os livros de Machado de Assis
 * 
 *   Scenario: Busca sem resultados
 *     Dado que estou na pagina principal
 *     Quando eu digito "xyz123" no campo de busca
 *     Entao devo ver a mensagem "Nenhum livro encontrado"
 * 
 *   Scenario: Limpar busca
 *     Dado que tenho uma busca ativa
 *     Quando eu clico no botao de limpar
 *     Entao o campo de busca deve estar vazio
 *     E todos os livros devem ser exibidos
 */

import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface BarraBuscaProps {
  valor: string
  onChange: (valor: string) => void
  placeholder?: string
  "data-testid"?: string
}

export function BarraBusca({
  valor,
  onChange,
  placeholder = "Buscar por titulo, autor ou categoria...",
  "data-testid": testId = "barra-busca",
}: BarraBuscaProps) {
  /**
   * Gherkin: Quando eu digito no campo de busca
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value)
  }

  /**
   * Gherkin: Quando eu clico no botao de limpar
   */
  const handleLimpar = () => {
    onChange("")
  }

  return (
    <div className="relative flex items-center gap-2 w-full max-w-xl" data-testid={testId}>
      <div className="relative flex-1">
        <Search 
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" 
          size={18}
          aria-hidden="true"
        />
        <Input
          type="search"
          value={valor}
          onChange={handleChange}
          placeholder={placeholder}
          className="pl-10 pr-10 h-11 text-base"
          aria-label="Campo de busca de livros"
          data-testid="input-busca"
        />
        {valor && (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={handleLimpar}
            className="absolute right-1 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            aria-label="Limpar busca"
            data-testid="btn-limpar-busca"
          >
            <X size={16} />
          </Button>
        )}
      </div>
    </div>
  )
}
