"use client"

import { ReactNode } from "react"

interface WireframeTelaProps {
  numero: number
  titulo: string
  children: ReactNode
}

export function WireframeTela({ numero, titulo, children }: WireframeTelaProps) {
  return (
    <div className="flex flex-col items-center">
      {/* Numero da tela */}
      <div className="mb-3 flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-foreground bg-card font-mono text-sm font-bold">
          {numero}
        </span>
        <span className="font-mono text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          {titulo}
        </span>
      </div>
      
      {/* Frame do dispositivo mobile */}
      <div className="sketch-border relative w-[280px] rounded-[24px] bg-white p-2">
        {/* Notch */}
        <div className="mx-auto mb-2 h-5 w-20 rounded-full bg-gray-800" />
        
        {/* Tela */}
        <div className="min-h-[480px] rounded-lg border-2 border-gray-300 bg-gray-50 p-3">
          {children}
        </div>
        
        {/* Home indicator */}
        <div className="mx-auto mt-2 h-1 w-24 rounded-full bg-gray-800" />
      </div>
    </div>
  )
}
