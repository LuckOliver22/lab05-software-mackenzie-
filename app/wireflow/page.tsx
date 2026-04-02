import { WireframeTela } from "@/components/wireflow/wireframe-tela"
import { AnotacaoUX } from "@/components/wireflow/anotacao-ux"
import { SetaFluxo } from "@/components/wireflow/seta-fluxo"
import { TelaPesquisa } from "@/components/wireflow/tela-pesquisa"
import { TelaDetalhes } from "@/components/wireflow/tela-detalhes"
import { TelaCarrinho } from "@/components/wireflow/tela-carrinho"

export default function WireflowPage() {
  return (
    <main className="min-h-screen bg-gray-100 px-4 py-8">
      {/* Header */}
      <header className="mx-auto mb-12 max-w-6xl text-center">
        <span className="mb-2 inline-block rounded-full border-2 border-dashed border-gray-400 bg-white px-4 py-1 font-mono text-xs uppercase tracking-widest text-gray-500">
          Wireflow de Baixa Fidelidade
        </span>
        <h1 className="mb-2 font-mono text-3xl font-bold text-gray-800">
          Livraria App — Jornada Principal
        </h1>
        <p className="mx-auto max-w-xl font-mono text-sm text-gray-500">
          Storyboard UX mostrando o fluxo: Pesquisar Livro → Ver Detalhes → Adicionar ao Carrinho
        </p>
      </header>

      {/* Legenda */}
      <div className="mx-auto mb-10 flex max-w-3xl flex-wrap items-center justify-center gap-6 rounded-lg border-2 border-dashed border-gray-300 bg-white p-4">
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-amber-400" />
          <span className="font-mono text-xs text-gray-600">Ponto de interacao (TAP)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-8 rounded border-2 border-dashed border-amber-400 bg-amber-50" />
          <span className="font-mono text-xs text-gray-600">Anotacao UX</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="sketch-line w-8" />
          <span className="font-mono text-xs text-gray-600">Texto placeholder</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="sketch-box h-4 w-8 rounded" />
          <span className="font-mono text-xs text-gray-600">Imagem placeholder</span>
        </div>
      </div>

      {/* Wireflow principal */}
      <div className="mx-auto max-w-7xl overflow-x-auto pb-8">
        <div className="flex min-w-max items-start justify-center gap-4">
          {/* Tela 1: Pesquisa */}
          <div className="flex flex-col">
            <div className="flex items-start gap-4">
              <AnotacaoUX posicao="esquerda">
                <strong>Barra de busca proeminente:</strong> Posicionada no topo para acesso imediato. 
                Placeholder guia o usuario sobre o tipo de busca possivel.
              </AnotacaoUX>
              <WireframeTela numero={1} titulo="Pesquisar">
                <TelaPesquisa />
              </WireframeTela>
            </div>
            <AnotacaoUX posicao="baixo">
              <strong>Grid de resultados:</strong> Layout em 2 colunas maximiza visibilidade. 
              Cards clicaveis com feedback visual hover/tap. 
              Filtros secundarios acessiveis mas nao intrusivos.
            </AnotacaoUX>
          </div>

          {/* Seta 1→2 */}
          <div className="mt-32">
            <SetaFluxo rotulo="Toca no livro" />
          </div>

          {/* Tela 2: Detalhes */}
          <div className="flex flex-col">
            <div className="flex items-start gap-4">
              <WireframeTela numero={2} titulo="Detalhes">
                <TelaDetalhes />
              </WireframeTela>
              <AnotacaoUX posicao="direita">
                <strong>Hierarquia visual clara:</strong> Capa em destaque, seguida de titulo/autor, 
                rating com estrelas para prova social, e preco em destaque.
              </AnotacaoUX>
            </div>
            <AnotacaoUX posicao="baixo">
              <strong>CTA primario fixo:</strong> Botao &ldquo;Adicionar ao Carrinho&rdquo; 
              sempre visivel, com contraste alto. Info secundaria (paginas, idioma) 
              agrupada para escaneabilidade rapida.
            </AnotacaoUX>
          </div>

          {/* Seta 2→3 */}
          <div className="mt-32">
            <SetaFluxo rotulo="Adiciona ao carrinho" />
          </div>

          {/* Tela 3: Carrinho */}
          <div className="flex flex-col">
            <div className="flex items-start gap-4">
              <AnotacaoUX posicao="esquerda">
                <strong>Feedback imediato:</strong> Banner de confirmacao verde reafirma 
                a acao do usuario. Reduz ansiedade e aumenta confianca.
              </AnotacaoUX>
              <WireframeTela numero={3} titulo="Carrinho">
                <TelaCarrinho />
              </WireframeTela>
            </div>
            <AnotacaoUX posicao="baixo">
              <strong>Resumo transparente:</strong> Breakdown de custos visivel, 
              controle de quantidade inline, e CTA de checkout em cor 
              diferenciada (verde = acao positiva/conclusao).
            </AnotacaoUX>
          </div>
        </div>
      </div>

      {/* Notas de UX gerais */}
      <section className="mx-auto mt-12 max-w-4xl">
        <h2 className="mb-6 text-center font-mono text-xl font-bold text-gray-700">
          Principios de UX Aplicados
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border-2 border-gray-300 bg-white p-4">
            <h3 className="mb-2 font-mono text-sm font-bold text-gray-700">
              1. Lei de Fitts
            </h3>
            <p className="font-mono text-xs text-gray-500 leading-relaxed">
              CTAs grandes e bem posicionados reduzem tempo de interacao. 
              O botao &ldquo;Adicionar ao Carrinho&rdquo; ocupa toda a largura da tela.
            </p>
          </div>
          <div className="rounded-lg border-2 border-gray-300 bg-white p-4">
            <h3 className="mb-2 font-mono text-sm font-bold text-gray-700">
              2. Feedback Visual
            </h3>
            <p className="font-mono text-xs text-gray-500 leading-relaxed">
              Cada acao do usuario gera resposta visual: destaque no tap, 
              banner de confirmacao, contador no carrinho atualizado.
            </p>
          </div>
          <div className="rounded-lg border-2 border-gray-300 bg-white p-4">
            <h3 className="mb-2 font-mono text-sm font-bold text-gray-700">
              3. Progressive Disclosure
            </h3>
            <p className="font-mono text-xs text-gray-500 leading-relaxed">
              Informacoes reveladas gradualmente: grid na busca → detalhes completos → 
              resumo de compra. Evita sobrecarga cognitiva.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-12 text-center">
        <p className="font-mono text-xs text-gray-400">
          Wireflow criado para demonstracao de Storyboarding UX — Livraria TDD
        </p>
      </footer>
    </main>
  )
}
