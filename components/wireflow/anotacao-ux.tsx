import { ReactNode } from "react"

interface AnotacaoUXProps {
  posicao: "esquerda" | "direita" | "baixo"
  children: ReactNode
}

export function AnotacaoUX({ posicao, children }: AnotacaoUXProps) {
  const baseClasses = "handwritten text-sm text-amber-700 leading-relaxed"
  
  if (posicao === "baixo") {
    return (
      <div className="mt-4 flex flex-col items-center">
        <div className="annotation-line mb-2 w-px h-6" />
        <div className={`${baseClasses} max-w-[260px] rounded-lg border-2 border-dashed border-amber-400 bg-amber-50 p-3 text-center`}>
          {children}
        </div>
      </div>
    )
  }
  
  return (
    <div className={`${baseClasses} max-w-[200px] rounded-lg border-2 border-dashed border-amber-400 bg-amber-50 p-3`}>
      {children}
    </div>
  )
}
