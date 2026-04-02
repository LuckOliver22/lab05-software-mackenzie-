import Link from "next/link"
import { CatalogoLivros } from "@/components/livraria/catalogo-livros"

export default function Page() {
  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Header */}
      <header className="border-b border-border bg-card shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <h1 className="text-xl font-bold text-foreground tracking-tight">
              Livraria
              <span className="text-primary ml-1.5">TDD</span>
            </h1>
            <p className="text-sm text-muted-foreground">
              Exercício 1 — Test-Driven Development em TypeScript
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/wireflow"
              className="inline-flex items-center gap-1.5 text-xs font-medium bg-primary text-primary-foreground px-3 py-1.5 rounded-lg hover:bg-primary/90 transition-colors"
            >
              Wireflow UX
            </Link>
            <Link
              href="/matriz-mvp"
              className="inline-flex items-center gap-1.5 text-xs font-medium bg-accent text-accent-foreground px-3 py-1.5 rounded-lg hover:bg-accent/90 transition-colors"
            >
              Matriz MVP
            </Link>
            <Link
              href="/mvp"
              className="inline-flex items-center gap-1.5 text-xs font-medium bg-foreground text-background px-3 py-1.5 rounded-lg hover:bg-foreground/90 transition-colors"
            >
              MVP App
            </Link>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono bg-secondary text-secondary-foreground border border-border px-3 py-1.5 rounded-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
              livros.test.ts
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono bg-secondary text-secondary-foreground border border-border px-3 py-1.5 rounded-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" />
              livros.ts
            </span>
          </div>
        </div>
      </header>

      {/* Faixa de fluxo TDD */}
      <div className="bg-secondary border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
          <ol className="flex items-center gap-4 text-xs text-muted-foreground overflow-x-auto" aria-label="Fluxo TDD">
            <li className="flex items-center gap-1.5 shrink-0">
              <span className="w-5 h-5 rounded-full bg-destructive/20 text-destructive flex items-center justify-center font-bold text-[10px]">
                1
              </span>
              <span className="font-medium text-foreground">RED</span>
              <span className="hidden sm:inline">— escrever testes que falham</span>
            </li>
            <li className="text-border" aria-hidden="true">›</li>
            <li className="flex items-center gap-1.5 shrink-0">
              <span className="w-5 h-5 rounded-full bg-accent/20 text-accent flex items-center justify-center font-bold text-[10px]">
                2
              </span>
              <span className="font-medium text-foreground">GREEN</span>
              <span className="hidden sm:inline">— implementar o mínimo para passar</span>
            </li>
            <li className="text-border" aria-hidden="true">›</li>
            <li className="flex items-center gap-1.5 shrink-0">
              <span className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-[10px]">
                3
              </span>
              <span className="font-medium text-foreground">REFACTOR</span>
              <span className="hidden sm:inline">— melhorar sem quebrar os testes</span>
            </li>
          </ol>
        </div>
      </div>

      {/* Conteúdo principal */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <CatalogoLivros />
      </div>

      {/* Footer */}
      <footer className="border-t border-border mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>
            Implementação de{" "}
            <code className="font-mono bg-secondary px-1.5 py-0.5 rounded">filtrarLivros(livros, criterios)</code>
            {" "}— busca por título, autor e categoria com lógica AND
          </p>
          <p className="font-mono">11 testes — 11 aprovados</p>
        </div>
      </footer>
    </div>
  )
}
