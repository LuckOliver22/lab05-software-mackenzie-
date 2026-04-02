"use client"

import { ArrowLeft, Minus, Plus, Trash2, CheckCircle2 } from "lucide-react"

export function TelaCarrinho() {
  return (
    <div className="flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ArrowLeft className="h-5 w-5 text-gray-600" />
          <span className="font-mono text-xs text-gray-500">Voltar</span>
        </div>
        <span className="font-mono text-xs font-semibold text-gray-700">Carrinho (1)</span>
      </div>
      
      {/* Feedback de sucesso */}
      <div className="flex items-center gap-2 rounded-lg border-2 border-green-400 bg-green-50 p-2">
        <CheckCircle2 className="h-5 w-5 text-green-600" />
        <span className="font-mono text-xs text-green-700">Item adicionado!</span>
      </div>
      
      {/* Item no carrinho */}
      <div className="rounded-lg border-2 border-gray-400 bg-white p-3 shadow-sm">
        <div className="flex gap-3">
          {/* Mini capa */}
          <div className="flex h-20 w-14 items-center justify-center rounded border-2 border-gray-300 bg-gray-50">
            <span className="font-mono text-[8px] text-gray-400 text-center">CAPA</span>
          </div>
          
          {/* Info */}
          <div className="flex-1">
            <div className="sketch-line mb-1 w-24" style={{ height: 10 }} />
            <div className="sketch-line mb-2 w-16" />
            <span className="font-mono text-sm font-bold text-gray-700">R$ XX,XX</span>
          </div>
          
          {/* Acoes */}
          <div className="flex flex-col items-end justify-between">
            <Trash2 className="h-4 w-4 text-gray-400" />
            <div className="flex items-center gap-2 rounded border border-gray-300 px-1">
              <Minus className="h-3 w-3 text-gray-500" />
              <span className="font-mono text-xs font-bold">1</span>
              <Plus className="h-3 w-3 text-gray-500" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Espaco para mais itens (placeholder) */}
      <div className="sketch-box flex h-16 items-center justify-center rounded-lg">
        <span className="font-mono text-[10px] text-gray-400">+ outros itens...</span>
      </div>
      
      {/* Resumo */}
      <div className="mt-auto space-y-2 border-t-2 border-dashed border-gray-300 pt-3">
        <div className="flex justify-between">
          <span className="font-mono text-xs text-gray-500">Subtotal</span>
          <span className="font-mono text-xs text-gray-600">R$ XX,XX</span>
        </div>
        <div className="flex justify-between">
          <span className="font-mono text-xs text-gray-500">Frete</span>
          <span className="font-mono text-xs text-gray-600">R$ X,XX</span>
        </div>
        <div className="flex justify-between border-t border-gray-300 pt-2">
          <span className="font-mono text-sm font-bold text-gray-700">Total</span>
          <span className="font-mono text-sm font-bold text-gray-700">R$ XX,XX</span>
        </div>
      </div>
      
      {/* CTA Final */}
      <button className="w-full rounded-lg border-2 border-green-700 bg-green-600 py-3 text-center shadow-md">
        <span className="font-mono text-sm font-bold text-white">
          FINALIZAR COMPRA
        </span>
      </button>
      
      {/* Metodos de pagamento */}
      <div className="flex items-center justify-center gap-2">
        <div className="h-5 w-8 rounded border border-gray-300 bg-gray-100" />
        <div className="h-5 w-8 rounded border border-gray-300 bg-gray-100" />
        <div className="h-5 w-8 rounded border border-gray-300 bg-gray-100" />
        <span className="font-mono text-[8px] text-gray-400">pagamento seguro</span>
      </div>
    </div>
  )
}
