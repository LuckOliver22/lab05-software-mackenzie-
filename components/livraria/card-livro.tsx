import type { Livro } from "@/lib/livros"

const corCategoria: Record<string, string> = {
  "Ficção Brasileira":
    "bg-[var(--badge-ficcao-br)] text-[var(--badge-ficcao-br-text)]",
  "Ficção Internacional":
    "bg-[var(--badge-ficcao-br)] text-[var(--badge-ficcao-br-text)]",
  "Não-ficção":
    "bg-[var(--badge-nao-ficcao)] text-[var(--badge-nao-ficcao-text)]",
  "Tecnologia":
    "bg-[var(--badge-tech)] text-[var(--badge-tech-text)]",
  "Fantasia":
    "bg-[var(--badge-fantasia)] text-[var(--badge-fantasia-text)]",
}

function badgeClasses(categoria: string): string {
  return (
    corCategoria[categoria] ??
    "bg-[var(--badge-default)] text-[var(--badge-default-text)]"
  )
}

interface CardLivroProps {
  livro: Livro
}

export function CardLivro({ livro }: CardLivroProps) {
  return (
    <article className="bg-card border border-border rounded-xl p-5 shadow-sm flex flex-col gap-3 hover:shadow-md hover:border-primary/40 transition-all duration-200">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1 min-w-0">
          <h3 className="text-base font-semibold text-foreground leading-snug text-balance">
            {livro.titulo}
          </h3>
          <p className="text-sm text-muted-foreground truncate">{livro.autor}</p>
        </div>
        <span className="shrink-0 text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap leading-tight" style={{ background: "transparent" }}>
          <span
            className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full ${badgeClasses(livro.categoria)}`}
          >
            {livro.categoria}
          </span>
        </span>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
        {livro.descricao}
      </p>

      <div className="mt-auto pt-2 border-t border-border flex items-center justify-between">
        <span className="text-xs text-muted-foreground font-mono">{livro.ano}</span>
        <span className="text-xs text-muted-foreground">ID #{livro.id}</span>
      </div>
    </article>
  )
}
