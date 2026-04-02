interface SetaFluxoProps {
  rotulo: string
}

export function SetaFluxo({ rotulo }: SetaFluxoProps) {
  return (
    <div className="flex flex-col items-center justify-center px-2">
      {/* Rotulo da acao */}
      <span className="handwritten mb-2 text-xs font-medium text-gray-600 text-center max-w-[80px]">
        {rotulo}
      </span>
      
      {/* Seta SVG estilo sketch */}
      <svg
        width="80"
        height="24"
        viewBox="0 0 80 24"
        fill="none"
        className="text-gray-500"
      >
        {/* Linha principal com leve ondulacao */}
        <path
          d="M4 12 Q20 10, 40 12 Q60 14, 68 12"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          strokeDasharray="4 2"
        />
        {/* Ponta da seta */}
        <path
          d="M62 6 L72 12 L62 18"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </div>
  )
}
