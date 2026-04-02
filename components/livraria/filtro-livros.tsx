"use client"

import { useState, useCallback } from "react"
import type { CriteriosBusca } from "@/lib/livros"

interface FiltroLivrosProps {
  onFiltrar: (criterios: CriteriosBusca) => void
  categorias: string[]
  totalResultados: number
  totalLivros: number
}

export function FiltroLivros({
  onFiltrar,
  categorias,
  totalResultados,
  totalLivros,
}: FiltroLivrosProps) {
  const [titulo, setTitulo] = useState("")
  const [autor, setAutor] = useState("")
  const [categoria, setCategoria] = useState("")

  const handleChange = useCallback(
    (
      campo: keyof CriteriosBusca,
      valor: string,
      setters: {
        setTitulo: typeof setTitulo
        setAutor: typeof setAutor
        setCategoria: typeof setCategoria
      }
    ) => {
      if (campo === "titulo") setters.setTitulo(valor)
      if (campo === "autor") setters.setAutor(valor)
      if (campo === "categoria") setters.setCategoria(valor)

      const novoCriterio: CriteriosBusca = {
        titulo: campo === "titulo" ? valor : titulo,
        autor: campo === "autor" ? valor : autor,
        categoria: campo === "categoria" ? valor : categoria,
      }
      onFiltrar(novoCriterio)
    },
    [titulo, autor, categoria, onFiltrar]
  )

  const limpar = () => {
    setTitulo("")
    setAutor("")
    setCategoria("")
    onFiltrar({})
  }

  const temFiltroAtivo = titulo !== "" || autor !== "" || categoria !== ""

  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-semibold text-foreground">Filtrar livros</h2>
        {temFiltroAtivo && (
          <button
            onClick={limpar}
            className="text-xs text-muted-foreground hover:text-foreground transition-colors underline underline-offset-2"
          >
            Limpar filtros
          </button>
        )}
      </div>

      <div className="flex flex-col gap-4">
        {/* Título */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="busca-titulo" className="text-sm font-medium text-foreground">
            Título
          </label>
          <input
            id="busca-titulo"
            type="text"
            value={titulo}
            placeholder="Ex: Dom Casmurro..."
            onChange={(e) =>
              handleChange("titulo", e.target.value, { setTitulo, setAutor, setCategoria })
            }
            className="h-10 px-3 rounded-lg border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition"
          />
        </div>

        {/* Autor */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="busca-autor" className="text-sm font-medium text-foreground">
            Autor
          </label>
          <input
            id="busca-autor"
            type="text"
            value={autor}
            placeholder="Ex: Machado de Assis..."
            onChange={(e) =>
              handleChange("autor", e.target.value, { setTitulo, setAutor, setCategoria })
            }
            className="h-10 px-3 rounded-lg border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition"
          />
        </div>

        {/* Categoria */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="busca-categoria" className="text-sm font-medium text-foreground">
            Categoria
          </label>
          <select
            id="busca-categoria"
            value={categoria}
            onChange={(e) =>
              handleChange("categoria", e.target.value, { setTitulo, setAutor, setCategoria })
            }
            className="h-10 px-3 rounded-lg border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition appearance-none cursor-pointer"
          >
            <option value="">Todas as categorias</option>
            {categorias.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Contador de resultados */}
      <div className="mt-5 pt-4 border-t border-border">
        <p className="text-sm text-muted-foreground">
          {temFiltroAtivo ? (
            <>
              <span className="font-semibold text-foreground">{totalResultados}</span>
              {" "}de{" "}
              <span className="font-semibold text-foreground">{totalLivros}</span>
              {" "}livros encontrados
            </>
          ) : (
            <>
              <span className="font-semibold text-foreground">{totalLivros}</span>
              {" "}livros no catálogo
            </>
          )}
        </p>
      </div>
    </div>
  )
}
