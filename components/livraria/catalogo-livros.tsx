"use client"

import { useState, useMemo } from "react"
import { filtrarLivros, livrosExemplo, type CriteriosBusca } from "@/lib/livros"
import { FiltroLivros } from "./filtro-livros"
import { CardLivro } from "./card-livro"
import { PainelTestes } from "./painel-testes"

export function CatalogoLivros() {
  const [criterios, setCriterios] = useState<CriteriosBusca>({})

  const categorias = useMemo(
    () => Array.from(new Set(livrosExemplo.map((l) => l.categoria))).sort(),
    []
  )

  const livrosFiltrados = useMemo(
    () => filtrarLivros(livrosExemplo, criterios),
    [criterios]
  )

  return (
    <div className="flex flex-col gap-8">
      {/* Grid de conteúdo principal */}
      <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6 items-start">
        {/* Coluna lateral: filtros + testes */}
        <aside className="flex flex-col gap-4">
          <FiltroLivros
            onFiltrar={setCriterios}
            categorias={categorias}
            totalResultados={livrosFiltrados.length}
            totalLivros={livrosExemplo.length}
          />
          <PainelTestes />
        </aside>

        {/* Coluna principal: grade de cards */}
        <main aria-label="Catálogo de livros">
          {livrosFiltrados.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {livrosFiltrados.map((livro) => (
                <CardLivro key={livro.id} livro={livro} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 gap-3 text-center">
              <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                aria-hidden="true"
                className="text-muted-foreground opacity-40"
              >
                <rect
                  x="6"
                  y="4"
                  width="22"
                  height="30"
                  rx="3"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M11 12h12M11 18h8M11 24h6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="31" cy="31" r="7" fill="currentColor" opacity="0.1" stroke="currentColor" strokeWidth="2" />
                <path d="M29 31h4M31 29v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <p className="text-base font-medium text-muted-foreground">
                Nenhum livro encontrado
              </p>
              <p className="text-sm text-muted-foreground">
                Tente ajustar os critérios de busca
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
