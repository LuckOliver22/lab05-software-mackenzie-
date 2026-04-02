"use client"

/**
 * page.tsx — MVP da Livraria
 * Abordagem Top-Down: UI definida primeiro, logica descida para contexto.
 *
 * ============================================================================
 * ESPECIFICACAO BDD (Gherkin) — Fluxo Principal
 * ============================================================================
 *
 * Feature: MVP Livraria
 *   Como um usuario da livraria
 *   Eu quero buscar livros e adiciona-los ao carrinho
 *   Para realizar uma compra
 *
 *   Scenario: Fluxo completo de compra
 *     Dado que estou na pagina do MVP com 10 livros disponiveis
 *     Quando eu busco por "Machado"
 *     Entao vejo 2 livros de Machado de Assis
 *     Quando adiciono ambos ao carrinho
 *     Entao o carrinho mostra 2 itens com o total correto
 *
 *   Scenario: Busca e limpeza
 *     Dado que digito "Tecnologia" no campo de busca
 *     Quando os resultados sao exibidos
 *     E limpo a busca
 *     Entao vejo todos os 10 livros novamente
 */

import { useState, useMemo } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Code2,
  ChevronDown,
  ChevronUp,
  GitBranch,
  Layers,
  TestTube2,
} from "lucide-react"
import { BarraBusca } from "@/components/mvp/barra-busca"
import { ListaLivros } from "@/components/mvp/lista-livros"
import { CarrinhoLateral } from "@/components/mvp/carrinho-lateral"
import { CarrinhoProvider } from "@/lib/carrinho-context"
import { filtrarLivros, livrosExemplo } from "@/lib/livros"
import { Button } from "@/components/ui/button"

// ---------------------------------------------------------------------------
// Dados do painel BDD para exibicao na UI
// ---------------------------------------------------------------------------

const FEATURES_BDD = [
  {
    nome: "Feature: Busca de Livros",
    cor: "text-primary",
    borda: "border-primary/30",
    bg: "bg-primary/5",
    cenarios: [
      {
        titulo: "Buscar por titulo",
        passos: [
          { tipo: "dado", texto: 'Catalogo com 10 livros disponiveis' },
          { tipo: "quando", texto: 'Digito "Dom Casmurro" no campo de busca' },
          { tipo: "entao", texto: 'Vejo exatamente 1 livro com esse titulo' },
        ],
      },
      {
        titulo: "Buscar por autor",
        passos: [
          { tipo: "dado", texto: "Estou na pagina principal" },
          { tipo: "quando", texto: 'Digito "Machado" no campo de busca' },
          { tipo: "entao", texto: "Vejo os 2 livros de Machado de Assis" },
        ],
      },
      {
        titulo: "Busca sem resultados",
        passos: [
          { tipo: "dado", texto: "Estou na pagina principal" },
          { tipo: "quando", texto: 'Digito "xyz123" no campo de busca' },
          { tipo: "entao", texto: 'Vejo mensagem "Nenhum livro encontrado"' },
        ],
      },
      {
        titulo: "Limpar busca",
        passos: [
          { tipo: "dado", texto: "Tenho uma busca ativa" },
          { tipo: "quando", texto: "Clico no botao de limpar" },
          { tipo: "entao", texto: "O campo e esvaziado e todos os livros aparecem" },
        ],
      },
    ],
  },
  {
    nome: "Feature: Carrinho de Compras",
    cor: "text-accent",
    borda: "border-accent/30",
    bg: "bg-accent/5",
    cenarios: [
      {
        titulo: "Adicionar livro",
        passos: [
          { tipo: "dado", texto: "O carrinho esta vazio" },
          { tipo: "quando", texto: "Clico em Adicionar em um livro" },
          { tipo: "entao", texto: "O carrinho exibe 1 item com o preco correto" },
        ],
      },
      {
        titulo: "Adicionar mesmo livro duas vezes",
        passos: [
          { tipo: "dado", texto: "Carrinho tem 1 unidade de um livro" },
          { tipo: "quando", texto: "Clico em Adicionar novamente" },
          { tipo: "entao", texto: "A quantidade passa para 2, nao duplica o item" },
        ],
      },
      {
        titulo: "Alterar quantidade",
        passos: [
          { tipo: "dado", texto: "Tenho um livro no carrinho" },
          { tipo: "quando", texto: "Uso os botoes + e - para ajustar" },
          { tipo: "entao", texto: "O total e recalculado automaticamente" },
        ],
      },
      {
        titulo: "Remover item",
        passos: [
          { tipo: "dado", texto: "Tenho um livro no carrinho" },
          { tipo: "quando", texto: "Clico no icone de lixeira" },
          { tipo: "entao", texto: "O livro e removido e o total atualizado" },
        ],
      },
    ],
  },
]

const CAMADAS_TOP_DOWN = [
  {
    nivel: "1",
    titulo: "UI — Componentes Visuais",
    descricao: "Pagina, cabecalho, grid de cards, sidebar do carrinho",
    cor: "bg-primary text-primary-foreground",
    icone: <Layers size={14} />,
  },
  {
    nivel: "2",
    titulo: "Estado — Context API",
    descricao: "CarrinhoProvider: adicionar, remover, atualizar, limpar",
    cor: "bg-accent text-accent-foreground",
    icone: <GitBranch size={14} />,
  },
  {
    nivel: "3",
    titulo: "Logica — lib/livros.ts",
    descricao: "filtrarLivros() desenvolvida por TDD com 11 testes",
    cor: "bg-foreground text-background",
    icone: <TestTube2 size={14} />,
  },
]

const TIPO_LABEL: Record<string, { label: string; cor: string }> = {
  dado: { label: "Dado", cor: "text-blue-600 bg-blue-50" },
  quando: { label: "Quando", cor: "text-amber-600 bg-amber-50" },
  entao: { label: "Entao", cor: "text-green-600 bg-green-50" },
}

// ---------------------------------------------------------------------------
// Componente interno: painel BDD colapsavel
// ---------------------------------------------------------------------------

function PainelBDD() {
  const [aberto, setAberto] = useState(false)

  return (
    <div className="border border-border rounded-xl overflow-hidden mb-6">
      <button
        onClick={() => setAberto((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-4 bg-secondary/40 hover:bg-secondary/70 transition-colors text-left"
        aria-expanded={aberto}
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-accent/10 text-accent border border-accent/20 px-2.5 py-1 rounded-md text-xs font-mono">
            <Code2 size={12} />
            BDD Gherkin
          </div>
          <span className="font-semibold text-sm">
            21 cenarios aprovados — Dado / Quando / Entao
          </span>
          <span className="hidden sm:flex items-center gap-1 text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full font-medium">
            <CheckCircle2 size={11} />
            21 / 21
          </span>
        </div>
        {aberto ? <ChevronUp size={16} className="text-muted-foreground shrink-0" /> : <ChevronDown size={16} className="text-muted-foreground shrink-0" />}
      </button>

      {aberto && (
        <div className="p-5 space-y-6 bg-background">
          {/* Camadas Top-Down */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
              Abordagem Top-Down
            </h3>
            <div className="flex flex-col sm:flex-row gap-2">
              {CAMADAS_TOP_DOWN.map((camada, i) => (
                <div key={i} className="flex-1 flex items-start gap-2.5 p-3 rounded-lg border border-border">
                  <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-md shrink-0 ${camada.cor}`}>
                    {camada.icone}
                    {camada.nivel}
                  </span>
                  <div>
                    <p className="text-sm font-medium leading-tight">{camada.titulo}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{camada.descricao}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cenarios BDD */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {FEATURES_BDD.map((feature, fi) => (
              <div key={fi} className={`rounded-xl border ${feature.borda} ${feature.bg} p-4`}>
                <h3 className={`text-sm font-bold font-mono mb-3 ${feature.cor}`}>{feature.nome}</h3>
                <div className="space-y-3">
                  {feature.cenarios.map((cenario, ci) => (
                    <div key={ci} className="bg-background/80 rounded-lg p-3 border border-border/60">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle2 size={13} className="text-green-500 shrink-0" />
                        <span className="text-xs font-semibold">{cenario.titulo}</span>
                      </div>
                      <ul className="space-y-1">
                        {cenario.passos.map((passo, pi) => {
                          const tipo = TIPO_LABEL[passo.tipo]
                          return (
                            <li key={pi} className="flex items-start gap-2 text-xs">
                              <span className={`shrink-0 px-1.5 py-0.5 rounded text-[10px] font-bold ${tipo.cor}`}>
                                {tipo.label}
                              </span>
                              <span className="text-muted-foreground leading-relaxed">{passo.texto}</span>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Arquivo de teste */}
          <div className="rounded-lg bg-foreground/95 text-background p-4 font-mono text-xs overflow-x-auto">
            <p className="text-muted-foreground/60 mb-2">// lib/app.test.ts — trecho</p>
            <p><span className="text-amber-300">describe</span><span className="text-white">(</span><span className="text-green-300">&apos;Feature: Busca de Livros&apos;</span><span className="text-white">, () =&gt;</span> {"{"}</p>
            <p className="pl-4"><span className="text-amber-300">it</span><span className="text-white">(</span><span className="text-green-300">&apos;Quando busco "Dom Casmurro", Entao encontro 1 livro&apos;</span><span className="text-white">, () =&gt;</span> {"{"}</p>
            <p className="pl-8"><span className="text-blue-300">const</span> resultado <span className="text-white">= filtrarLivros(livrosExemplo, {"{"} titulo: </span><span className="text-green-300">&apos;Dom Casmurro&apos;</span> <span className="text-white">{"}"})</span></p>
            <p className="pl-8">expect(resultado.length).<span className="text-amber-300">toBe</span>(1)</p>
            <p className="pl-4">{"}"}<span className="text-white">)</span></p>
            <p>{"}"}<span className="text-white">)</span></p>
          </div>
        </div>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Conteudo principal do MVP
// ---------------------------------------------------------------------------

function MVPContent() {
  const [termoBusca, setTermoBusca] = useState("")

  /**
   * Gherkin: Dado que digito no campo de busca
   * Quando os resultados sao processados
   * Entao os livros filtrados sao exibidos
   *
   * Usa filtrarLivros() do modulo TDD, buscando em titulo, autor e categoria.
   */
  const livrosFiltrados = useMemo(() => {
    const termo = termoBusca.trim()
    if (!termo) return livrosExemplo

    const porTitulo = filtrarLivros(livrosExemplo, { titulo: termo })
    const porAutor = filtrarLivros(livrosExemplo, { autor: termo })
    const porCategoria = filtrarLivros(livrosExemplo, { categoria: termo })

    const mapa = new Map<number, typeof livrosExemplo[0]>()
    ;[...porTitulo, ...porAutor, ...porCategoria].forEach((l) => mapa.set(l.id, l))
    return Array.from(mapa.values())
  }, [termoBusca])

  /**
   * Gherkin: Quando limpo a busca
   * Entao todos os livros sao exibidos
   */
  const handleLimpar = () => setTermoBusca("")

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* ------------------------------------------------------------------ */}
      {/* Header                                                              */}
      {/* ------------------------------------------------------------------ */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-3">
              <Link href="/">
                <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground">
                  <ArrowLeft size={16} />
                  <span className="hidden sm:inline">Voltar</span>
                </Button>
              </Link>
              <div className="h-5 w-px bg-border" />
              <div className="flex items-center gap-2">
                <BookOpen size={20} className="text-primary" />
                <span className="font-bold text-lg">Livraria MVP</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden md:flex items-center gap-1.5 text-xs bg-secondary text-secondary-foreground border border-border px-2.5 py-1 rounded-md">
                Top-Down
              </span>
              <span className="hidden md:flex items-center gap-1.5 text-xs bg-green-50 text-green-700 border border-green-200 px-2.5 py-1 rounded-md font-medium">
                <CheckCircle2 size={11} />
                21 testes BDD
              </span>
              <Link href="/matriz-mvp">
                <Button variant="outline" size="sm" className="text-xs">
                  Matriz MVP
                </Button>
              </Link>
            </div>
          </div>

          {/* Barra de busca */}
          <div className="flex justify-center pb-1">
            <BarraBusca
              valor={termoBusca}
              onChange={setTermoBusca}
              data-testid="busca-principal"
            />
          </div>
        </div>
      </header>

      {/* ------------------------------------------------------------------ */}
      {/* Conteudo                                                            */}
      {/* ------------------------------------------------------------------ */}
      <main className="container mx-auto px-4 py-6">
        {/* Painel BDD colapsavel */}
        <PainelBDD />

        {/* Layout principal: catalogo + carrinho */}
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1 min-w-0">
            <ListaLivros
              livros={livrosFiltrados}
              termoBusca={termoBusca}
              onLimparBusca={handleLimpar}
              data-testid="catalogo-livros"
            />
          </div>
          <aside className="w-full lg:w-80 shrink-0">
            <CarrinhoLateral data-testid="carrinho" />
          </aside>
        </div>
      </main>

      {/* ------------------------------------------------------------------ */}
      {/* Footer                                                              */}
      {/* ------------------------------------------------------------------ */}
      <footer className="border-t border-border bg-secondary/20 mt-10">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="font-semibold text-primary mb-1">Top-Down</p>
              <p className="text-muted-foreground text-xs leading-relaxed">
                UI construida primeiro. A logica de estado (Context API) e a funcao
                de filtro (lib/livros.ts) foram adicionadas depois.
              </p>
            </div>
            <div>
              <p className="font-semibold text-primary mb-1">BDD + Gherkin</p>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Cada funcionalidade descrita em Dado/Quando/Entao dentro dos
                comentarios dos componentes e validada em app.test.ts.
              </p>
            </div>
            <div>
              <p className="font-semibold text-primary mb-1">MVP</p>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Busca + Carrinho identificados como Quick Wins na Matriz
                Esforco x Resultado. Ciclo minimo de valor entregue.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default function MVPPage() {
  return (
    <CarrinhoProvider>
      <MVPContent />
    </CarrinhoProvider>
  )
}
