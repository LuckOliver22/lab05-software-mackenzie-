"use client"

import { ArrowLeft, Heart, Star } from "lucide-react"

export function TelaDetalhes() {
  return (
    <div className="flex flex-col gap-3">
      {/* Header com back */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ArrowLeft className="h-5 w-5 text-gray-600" />
          <span className="font-mono text-xs text-gray-500">Voltar</span>
        </div>
        <Heart className="h-5 w-5 text-gray-400" />
      </div>
      
      {/* Capa do livro - destaque */}
      <div className="mx-auto mt-2 flex h-36 w-24 items-center justify-center rounded border-2 border-gray-500 bg-white shadow-md">
        <span className="font-mono text-[10px] text-gray-400 text-center px-1">
          CAPA DO LIVRO
        </span>
      </div>
      
      {/* Titulo e autor */}
      <div className="mt-2 text-center">
        <div className="sketch-line mx-auto mb-2 w-32" style={{ height: 14 }} />
        <div className="sketch-line mx-auto w-20" />
      </div>
      
      {/* Rating */}
      <div className="flex items-center justify-center gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${i <= 4 ? "fill-amber-400 text-amber-400" : "text-gray-300"}`}
          />
        ))}
        <span className="ml-1 font-mono text-xs text-gray-500">(4.2)</span>
      </div>
      
      {/* Preco */}
      <div className="mx-auto rounded-lg bg-gray-200 px-4 py-2">
        <span className="font-mono text-lg font-bold text-gray-700">R$ XX,XX</span>
      </div>
      
      {/* Descricao */}
      <div className="mt-2">
        <div className="mb-2 font-mono text-xs font-semibold text-gray-600">Sinopse</div>
        <div className="space-y-1.5">
          <div className="sketch-line w-full" />
          <div className="sketch-line w-full" />
          <div className="sketch-line w-5/6" />
          <div className="sketch-line w-4/6" />
        </div>
      </div>
      
      {/* Info adicional */}
      <div className="mt-2 grid grid-cols-3 gap-2 border-t-2 border-dashed border-gray-300 pt-3">
        <div className="text-center">
          <div className="font-mono text-[10px] text-gray-400">Paginas</div>
          <div className="font-mono text-xs font-bold text-gray-600">320</div>
        </div>
        <div className="text-center">
          <div className="font-mono text-[10px] text-gray-400">Idioma</div>
          <div className="font-mono text-xs font-bold text-gray-600">PT-BR</div>
        </div>
        <div className="text-center">
          <div className="font-mono text-[10px] text-gray-400">Ano</div>
          <div className="font-mono text-xs font-bold text-gray-600">2024</div>
        </div>
      </div>
      
      {/* Botao CTA - elemento principal */}
      <div className="mt-auto">
        <button className="w-full rounded-lg border-2 border-gray-700 bg-gray-800 py-3 text-center shadow-md">
          <span className="font-mono text-sm font-bold text-white">
            + ADICIONAR AO CARRINHO
          </span>
        </button>
        <div className="mt-1 text-center">
          <span className="rounded bg-amber-400 px-2 py-0.5 font-mono text-[8px] font-bold text-white">
            TAP
          </span>
        </div>
      </div>
    </div>
  )
}
