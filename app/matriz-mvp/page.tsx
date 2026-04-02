"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"

type Historia = {
  id: string
  nome: string
  esforco: "Baixo" | "Médio" | "Alto"
  impacto: "Baixo" | "Médio" | "Alto"
  quadrante: "Quick Win" | "Projeto Estratégico" | "Tarefas Menores" | "Evitar/Adiar"
  justificativaEsforco: string
  justificativaImpacto: string
  mvp: boolean
}

const historias: Historia[] = [
  {
    id: "login",
    nome: "Login",
    esforco: "Médio",
    impacto: "Médio",
    quadrante: "Tarefas Menores",
    justificativaEsforco: "Requer autenticação segura, recuperação de senha, validações e integração com backend. Complexidade moderada.",
    justificativaImpacto: "Necessário para personalização, mas usuários podem navegar e comprar como visitantes no MVP.",
    mvp: false,
  },
  {
    id: "busca",
    nome: "Busca de Livros",
    esforco: "Baixo",
    impacto: "Alto",
    quadrante: "Quick Win",
    justificativaEsforco: "Funcionalidade já implementada (filtrarLivros). Busca por texto simples com indexação básica.",
    justificativaImpacto: "Função core do app. Sem busca, usuário não encontra livros. Essencial para conversão.",
    mvp: true,
  },
  {
    id: "filtros",
    nome: "Filtros Avançados",
    esforco: "Médio",
    impacto: "Médio",
    quadrante: "Tarefas Menores",
    justificativaEsforco: "Múltiplos critérios (preço, avaliação, editora, ano). UI de facets e lógica de combinação.",
    justificativaImpacto: "Melhora descoberta, mas busca básica + categoria já atende 80% dos casos de uso.",
    mvp: false,
  },
  {
    id: "carrinho",
    nome: "Carrinho de Compras",
    esforco: "Baixo",
    impacto: "Alto",
    quadrante: "Quick Win",
    justificativaEsforco: "CRUD simples em estado local/session. Sem integração de pagamento no MVP.",
    justificativaImpacto: "Sem carrinho não há conversão. É o passo final antes do checkout. Crítico para receita.",
    mvp: true,
  },
  {
    id: "recomendacoes",
    nome: "Sistema de Recomendações",
    esforco: "Alto",
    impacto: "Alto",
    quadrante: "Projeto Estratégico",
    justificativaEsforco: "Requer ML/algoritmos colaborativos, histórico de usuário, infraestrutura de dados.",
    justificativaImpacto: "Aumenta ticket médio e engajamento. Amazon atribui 35% das vendas a recomendações.",
    mvp: false,
  },
  {
    id: "fidelidade",
    nome: "Programa de Fidelidade",
    esforco: "Alto",
    impacto: "Baixo",
    quadrante: "Evitar/Adiar",
    justificativaEsforco: "Sistema de pontos, níveis, regras de acúmulo/resgate, integração com pagamentos.",
    justificativaImpacto: "Retenção é importante, mas só faz sentido com base de usuários estabelecida.",
    mvp: false,
  },
]

const quadranteConfig = {
  "Quick Win": {
    bg: "bg-green-50",
    border: "border-green-200",
    text: "text-green-800",
    badge: "bg-green-100 text-green-700",
  },
  "Projeto Estratégico": {
    bg: "bg-blue-50",
    border: "border-blue-200",
    text: "text-blue-800",
    badge: "bg-blue-100 text-blue-700",
  },
  "Tarefas Menores": {
    bg: "bg-amber-50",
    border: "border-amber-200",
    text: "text-amber-800",
    badge: "bg-amber-100 text-amber-700",
  },
  "Evitar/Adiar": {
    bg: "bg-red-50",
    border: "border-red-200",
    text: "text-red-800",
    badge: "bg-red-100 text-red-700",
  },
}

const esforcoToNumber = (e: string) => (e === "Baixo" ? 1 : e === "Médio" ? 2 : 3)
const impactoToNumber = (i: string) => (i === "Baixo" ? 1 : i === "Médio" ? 2 : 3)

export default function MatrizMVPPage() {
  const mvpHistorias = historias.filter((h) => h.mvp)
  const futuroHistorias = historias.filter((h) => !h.mvp)

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar ao Catálogo
          </Link>
          <h1 className="text-2xl font-bold text-foreground">
            Matriz de Esforço x Resultado
          </h1>
          <p className="text-muted-foreground mt-1">
            Priorização de histórias de usuário para definição do MVP da Livraria
          </p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8 space-y-10">
        {/* Matriz Visual */}
        <section>
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Matriz de Priorização
          </h2>
          <div className="grid grid-cols-2 gap-1 bg-border rounded-xl overflow-hidden">
            {/* Quick Wins */}
            <div className="bg-green-50 p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm font-semibold text-green-800">Quick Wins</span>
                <span className="text-xs text-green-600">Alto Impacto / Baixo Esforço</span>
              </div>
              <div className="space-y-2">
                {historias
                  .filter((h) => h.quadrante === "Quick Win")
                  .map((h) => (
                    <div
                      key={h.id}
                      className="bg-white border border-green-200 rounded-lg px-3 py-2 text-sm font-medium text-green-900 shadow-sm"
                    >
                      {h.nome}
                    </div>
                  ))}
              </div>
            </div>

            {/* Projetos Estratégicos */}
            <div className="bg-blue-50 p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm font-semibold text-blue-800">Projetos Estratégicos</span>
                <span className="text-xs text-blue-600">Alto Impacto / Alto Esforço</span>
              </div>
              <div className="space-y-2">
                {historias
                  .filter((h) => h.quadrante === "Projeto Estratégico")
                  .map((h) => (
                    <div
                      key={h.id}
                      className="bg-white border border-blue-200 rounded-lg px-3 py-2 text-sm font-medium text-blue-900 shadow-sm"
                    >
                      {h.nome}
                    </div>
                  ))}
              </div>
            </div>

            {/* Tarefas Menores */}
            <div className="bg-amber-50 p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm font-semibold text-amber-800">Tarefas Menores</span>
                <span className="text-xs text-amber-600">Baixo Impacto / Baixo Esforço</span>
              </div>
              <div className="space-y-2">
                {historias
                  .filter((h) => h.quadrante === "Tarefas Menores")
                  .map((h) => (
                    <div
                      key={h.id}
                      className="bg-white border border-amber-200 rounded-lg px-3 py-2 text-sm font-medium text-amber-900 shadow-sm"
                    >
                      {h.nome}
                    </div>
                  ))}
              </div>
            </div>

            {/* Evitar/Adiar */}
            <div className="bg-red-50 p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm font-semibold text-red-800">Evitar/Adiar</span>
                <span className="text-xs text-red-600">Baixo Impacto / Alto Esforço</span>
              </div>
              <div className="space-y-2">
                {historias
                  .filter((h) => h.quadrante === "Evitar/Adiar")
                  .map((h) => (
                    <div
                      key={h.id}
                      className="bg-white border border-red-200 rounded-lg px-3 py-2 text-sm font-medium text-red-900 shadow-sm"
                    >
                      {h.nome}
                    </div>
                  ))}
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground mt-2 px-2">
            <span>Baixo Esforço</span>
            <span>Alto Esforço</span>
          </div>
        </section>

        {/* Tabela Detalhada */}
        <section>
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Análise Detalhada das Histórias
          </h2>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/50">
                  <th className="text-left px-4 py-3 font-semibold text-foreground">História</th>
                  <th className="text-center px-4 py-3 font-semibold text-foreground">Esforço</th>
                  <th className="text-center px-4 py-3 font-semibold text-foreground">Impacto</th>
                  <th className="text-center px-4 py-3 font-semibold text-foreground">Quadrante</th>
                  <th className="text-center px-4 py-3 font-semibold text-foreground">MVP?</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {historias.map((h) => {
                  const config = quadranteConfig[h.quadrante]
                  return (
                    <tr key={h.id} className={h.mvp ? "bg-green-50/30" : ""}>
                      <td className="px-4 py-3">
                        <div className="font-medium text-foreground">{h.nome}</div>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span
                          className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${
                            h.esforco === "Baixo"
                              ? "bg-green-100 text-green-700"
                              : h.esforco === "Médio"
                                ? "bg-amber-100 text-amber-700"
                                : "bg-red-100 text-red-700"
                          }`}
                        >
                          {h.esforco}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span
                          className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${
                            h.impacto === "Alto"
                              ? "bg-green-100 text-green-700"
                              : h.impacto === "Médio"
                                ? "bg-amber-100 text-amber-700"
                                : "bg-red-100 text-red-700"
                          }`}
                        >
                          {h.impacto}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span
                          className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${config.badge}`}
                        >
                          {h.quadrante}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        {h.mvp ? (
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-500 text-white text-xs font-bold">
                            S
                          </span>
                        ) : (
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-muted text-muted-foreground text-xs">
                            N
                          </span>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Justificativas */}
        <section>
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Justificativas de Classificação
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {historias.map((h) => {
              const config = quadranteConfig[h.quadrante]
              return (
                <div
                  key={h.id}
                  className={`rounded-xl border p-4 ${config.bg} ${config.border}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className={`font-semibold ${config.text}`}>{h.nome}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded ${config.badge}`}>
                      {h.quadrante}
                    </span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="font-medium text-foreground">Esforço ({h.esforco}):</span>
                      <p className="text-muted-foreground mt-0.5">{h.justificativaEsforco}</p>
                    </div>
                    <div>
                      <span className="font-medium text-foreground">Impacto ({h.impacto}):</span>
                      <p className="text-muted-foreground mt-0.5">{h.justificativaImpacto}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Definição do MVP */}
        <section className="bg-card border border-border rounded-xl p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Definição Final do MVP
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Escopo do MVP */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <h3 className="font-semibold text-foreground">Incluso no MVP</h3>
              </div>
              <div className="space-y-3">
                {mvpHistorias.map((h) => (
                  <div
                    key={h.id}
                    className="bg-green-50 border border-green-200 rounded-lg p-4"
                  >
                    <div className="font-medium text-green-900">{h.nome}</div>
                    <p className="text-sm text-green-700 mt-1">{h.justificativaImpacto}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Fora do MVP */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-muted-foreground" />
                <h3 className="font-semibold text-foreground">Backlog (Pós-MVP)</h3>
              </div>
              <div className="space-y-2">
                {futuroHistorias.map((h) => (
                  <div
                    key={h.id}
                    className="bg-muted/30 border border-border rounded-lg px-4 py-3 flex items-center justify-between"
                  >
                    <span className="text-sm text-foreground">{h.nome}</span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded ${quadranteConfig[h.quadrante].badge}`}
                    >
                      {h.quadrante}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Resumo do MVP */}
          <div className="mt-6 pt-6 border-t border-border">
            <h3 className="font-semibold text-foreground mb-3">
              Proposta de Valor do MVP
            </h3>
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-5">
              <p className="text-foreground leading-relaxed">
                O MVP da Livraria foca no <strong>ciclo mínimo de descoberta e compra</strong>: 
                o usuário consegue <strong>buscar livros</strong> por título, autor ou categoria 
                e <strong>adicionar ao carrinho</strong> para futura compra. Essa combinação 
                entrega o <em>core value</em> do produto com o menor esforço possível, 
                permitindo validar a hipótese de mercado antes de investir em funcionalidades 
                complexas como recomendações ou fidelidade.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs bg-green-100 text-green-800 px-3 py-1.5 rounded-full font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  Busca de Livros
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs bg-green-100 text-green-800 px-3 py-1.5 rounded-full font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  Carrinho de Compras
                </span>
                <span className="text-xs text-muted-foreground px-2 py-1.5">
                  = Jornada completa de descoberta a compra
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Markdown Export */}
        <section>
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Tabela em Markdown
          </h2>
          <div className="bg-muted/30 border border-border rounded-xl p-4 overflow-x-auto">
            <pre className="text-xs font-mono text-foreground whitespace-pre">
{`| História                  | Esforço | Impacto | Quadrante            | MVP |
|---------------------------|---------|---------|----------------------|-----|
| Login                     | Médio   | Médio   | Tarefas Menores      | Não |
| Busca de Livros           | Baixo   | Alto    | **Quick Win**        | Sim |
| Filtros Avançados         | Médio   | Médio   | Tarefas Menores      | Não |
| Carrinho de Compras       | Baixo   | Alto    | **Quick Win**        | Sim |
| Sistema de Recomendações  | Alto    | Alto    | Projeto Estratégico  | Não |
| Programa de Fidelidade    | Alto    | Baixo   | Evitar/Adiar         | Não |

### Quick Wins (Prioridade Máxima)
- **Busca de Livros**: Core do produto, já implementado via \`filtrarLivros()\`
- **Carrinho de Compras**: Caminho crítico para conversão

### Definição do MVP
> O MVP entrega o ciclo mínimo **Descoberta → Compra** com Busca + Carrinho,
> validando a proposta de valor antes de investir em features complexas.`}
            </pre>
          </div>
        </section>
      </div>
    </main>
  )
}
