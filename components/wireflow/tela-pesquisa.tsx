"use client"

import { Search } from "lucide-react"

export function TelaPesquisa() {
  return (
    <div className="flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="sketch-line w-16" />
        <div className="h-6 w-6 rounded-full border-2 border-dashed border-gray-400" />
      </div>
      
      {/* Titulo da tela */}
      <div className="mt-2">
        <div className="sketch-line mb-1 w-24" />
        <div className="sketch-line w-32" style={{ height: 12 }} />
      </div>
      
      {/* Campo de busca - elemento principal */}
      <div className="mt-4 flex items-center gap-2 rounded-lg border-2 border-gray-500 bg-white p-3 shadow-sm">
        <Search className="h-5 w-5 text-gray-500" />
        <span className="font-mono text-xs text-gray-400">Buscar livros...</span>
      </div>
      
      {/* Filtros */}
      <div className="flex gap-2">
        <div className="flex-1 rounded border-2 border-dashed border-gray-400 bg-gray-100 p-2 text-center">
          <span className="font-mono text-[10px] text-gray-500">Categoria</span>
        </div>
        <div className="flex-1 rounded border-2 border-dashed border-gray-400 bg-gray-100 p-2 text-center">
          <span className="font-mono text-[10px] text-gray-500">Ordenar</span>
        </div>
      </div>
      
      {/* Grid de livros placeholder */}
      <div className="mt-3 grid grid-cols-2 gap-2">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`sketch-box flex h-28 flex-col items-center justify-center rounded p-2 ${i === 1 ? "ring-2 ring-amber-400 ring-offset-1" : ""}`}
          >
            <div className="mb-2 h-12 w-10 rounded border-2 border-gray-400 bg-white" />
            <div className="sketch-line w-full" />
            <div className="sketch-line mt-1 w-3/4" />
            {i === 1 && (
              <span className="mt-1 rounded bg-amber-400 px-1 py-0.5 font-mono text-[8px] font-bold text-white">
                TAP
              </span>
            )}
          </div>
        ))}
      </div>
      
      {/* Tab bar */}
      <div className="mt-auto flex items-center justify-around border-t-2 border-gray-300 pt-3">
        <div className="flex flex-col items-center">
          <div className="h-4 w-4 rounded border-2 border-gray-500" />
          <div className="sketch-line mt-1 w-6" />
        </div>
        <div className="flex flex-col items-center">
          <div className="h-4 w-4 rounded-full border-2 border-gray-500" />
          <div className="sketch-line mt-1 w-6" />
        </div>
        <div className="flex flex-col items-center">
          <div className="h-4 w-4 rounded border-2 border-gray-500" />
          <div className="sketch-line mt-1 w-6" />
        </div>
      </div>
    </div>
  )
}
