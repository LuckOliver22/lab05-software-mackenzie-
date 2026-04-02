const testes = [
  { id: 1, descricao: "Retorna todos os livros sem critérios" },
  { id: 2, descricao: "Filtra por título exato" },
  { id: 3, descricao: "Filtra por título parcial (substring)" },
  { id: 4, descricao: "Filtra todos os livros de um autor" },
  { id: 5, descricao: "Filtra por categoria" },
  { id: 6, descricao: "Busca case-insensitive (maiúsculas/minúsculas)" },
  { id: 7, descricao: "Múltiplos critérios combinados com lógica AND" },
  { id: 8, descricao: "Retorna lista vazia quando sem correspondência" },
  { id: 9, descricao: "Ignora critérios com string vazia" },
  { id: 10, descricao: "Lista de entrada vazia retorna lista vazia" },
  { id: 11, descricao: "Não mutaciona a lista original" },
]

export function PainelTestes() {
  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <span className="w-2 h-2 rounded-full bg-accent inline-block" />
        <h2 className="text-base font-semibold text-foreground">
          Resultados dos Testes
        </h2>
        <span className="ml-auto text-xs font-mono bg-accent text-accent-foreground px-2 py-0.5 rounded-full">
          11 / 11
        </span>
      </div>

      <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
        Testes escritos em <strong className="text-foreground">livros.test.ts</strong> com Vitest,{" "}
        <strong className="text-foreground">antes</strong> da implementação — fluxo TDD Red → Green → Refactor.
      </p>

      <ul className="flex flex-col gap-2" role="list">
        {testes.map((teste) => (
          <li
            key={teste.id}
            className="flex items-start gap-2.5 text-sm"
          >
            <svg
              className="shrink-0 mt-0.5 text-accent"
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="7" cy="7" r="7" fill="currentColor" opacity="0.15" />
              <path
                d="M4 7l2 2 4-4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-muted-foreground">
              <span className="font-mono text-xs text-foreground mr-1.5">
                #{String(teste.id).padStart(2, "0")}
              </span>
              {teste.descricao}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
