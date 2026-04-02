"use client"

/**
 * carrinho-lateral.tsx
 * Sidebar do carrinho de compras com lista de itens e acoes
 * 
 * ============================================================================
 * ESPECIFICACAO BDD (Gherkin)
 * ============================================================================
 * 
 * Feature: Visualizacao do Carrinho
 *   Como um usuario da livraria
 *   Eu quero ver os itens no meu carrinho
 *   Para revisar minha compra antes de finalizar
 * 
 *   Scenario: Carrinho vazio
 *     Dado que nao adicionei nenhum livro
 *     Quando eu abro o carrinho
 *     Entao devo ver a mensagem "Seu carrinho esta vazio"
 *     E devo ver um botao para continuar comprando
 * 
 *   Scenario: Carrinho com itens
 *     Dado que adicionei livros ao carrinho
 *     Quando eu abro o carrinho
 *     Entao devo ver a lista de livros com quantidade e preco
 *     E devo ver o total da compra
 * 
 *   Scenario: Alterar quantidade no carrinho
 *     Dado que tenho um livro no carrinho
 *     Quando eu aumento ou diminuo a quantidade
 *     Entao a quantidade deve ser atualizada
 *     E o total deve ser recalculado
 * 
 *   Scenario: Remover item do carrinho
 *     Dado que tenho um livro no carrinho
 *     Quando eu clico no botao de remover
 *     Entao o livro deve ser removido da lista
 *     E o total deve ser recalculado
 */

import { ShoppingCart, Trash2, Plus, Minus, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { useCarrinho } from "@/lib/carrinho-context"
import { Separator } from "@/components/ui/separator"

interface CarrinhoLateralProps {
  "data-testid"?: string
}

export function CarrinhoLateral({ "data-testid": testId = "carrinho-lateral" }: CarrinhoLateralProps) {
  const { 
    itens, 
    total, 
    quantidadeTotal,
    removerDoCarrinho, 
    atualizarQuantidade,
    limparCarrinho 
  } = useCarrinho()

  const carrinhoVazio = itens.length === 0

  return (
    <Card className="sticky top-4 h-fit" data-testid={testId}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <ShoppingCart size={20} className="text-primary" />
          <span>Carrinho</span>
          {quantidadeTotal > 0 && (
            <span 
              className="ml-auto bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5 rounded-full"
              data-testid="badge-quantidade-total"
            >
              {quantidadeTotal}
            </span>
          )}
        </CardTitle>
      </CardHeader>

      <Separator />

      <CardContent className="pt-4">
        {carrinhoVazio ? (
          /**
           * Gherkin: Entao devo ver a mensagem "Seu carrinho esta vazio"
           */
          <div className="text-center py-8" data-testid="carrinho-vazio">
            <ShoppingBag size={48} className="mx-auto text-muted-foreground/50 mb-3" />
            <p className="text-muted-foreground text-sm">Seu carrinho esta vazio</p>
            <p className="text-muted-foreground text-xs mt-1">Adicione livros para comecar</p>
          </div>
        ) : (
          /**
           * Gherkin: Entao devo ver a lista de livros com quantidade e preco
           */
          <ul className="space-y-3" data-testid="lista-itens-carrinho">
            {itens.map((item) => (
              <li 
                key={item.livro.id} 
                className="flex flex-col gap-2 p-3 rounded-lg bg-secondary/50"
                data-testid={`item-carrinho-${item.livro.id}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p 
                      className="font-medium text-sm leading-tight truncate"
                      data-testid={`item-titulo-${item.livro.id}`}
                    >
                      {item.livro.titulo}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {item.livro.autor}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => removerDoCarrinho(item.livro.id)}
                    className="text-muted-foreground hover:text-destructive shrink-0"
                    aria-label={`Remover ${item.livro.titulo} do carrinho`}
                    data-testid={`btn-remover-${item.livro.id}`}
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
                
                <div className="flex items-center justify-between gap-2">
                  {/* Controles de quantidade */}
                  <div className="flex items-center gap-1 bg-background rounded-md border">
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => atualizarQuantidade(item.livro.id, item.quantidade - 1)}
                      disabled={item.quantidade <= 1}
                      aria-label="Diminuir quantidade"
                      data-testid={`btn-diminuir-${item.livro.id}`}
                    >
                      <Minus size={12} />
                    </Button>
                    <span 
                      className="w-8 text-center text-sm font-medium"
                      data-testid={`quantidade-item-${item.livro.id}`}
                    >
                      {item.quantidade}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => atualizarQuantidade(item.livro.id, item.quantidade + 1)}
                      aria-label="Aumentar quantidade"
                      data-testid={`btn-aumentar-${item.livro.id}`}
                    >
                      <Plus size={12} />
                    </Button>
                  </div>
                  
                  {/* Subtotal do item */}
                  <span 
                    className="text-sm font-semibold text-primary"
                    data-testid={`subtotal-item-${item.livro.id}`}
                  >
                    R$ {(item.preco * item.quantidade).toFixed(2).replace(".", ",")}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>

      {!carrinhoVazio && (
        <>
          <Separator />
          <CardFooter className="flex-col gap-3 pt-4">
            {/* Total */}
            <div 
              className="flex items-center justify-between w-full"
              data-testid="total-carrinho"
            >
              <span className="font-medium">Total</span>
              <span className="text-xl font-bold text-primary" data-testid="valor-total">
                R$ {total.toFixed(2).replace(".", ",")}
              </span>
            </div>
            
            {/* Acoes */}
            <div className="flex gap-2 w-full">
              <Button
                variant="outline"
                size="sm"
                onClick={limparCarrinho}
                className="flex-1"
                data-testid="btn-limpar-carrinho"
              >
                Limpar
              </Button>
              <Button 
                size="sm" 
                className="flex-1"
                data-testid="btn-finalizar-compra"
              >
                Finalizar
              </Button>
            </div>
          </CardFooter>
        </>
      )}
    </Card>
  )
}
