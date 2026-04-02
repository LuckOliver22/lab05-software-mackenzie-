// Script de execução dos testes TDD - filtrarLivros
// Simula os mesmos casos de teste de livros.test.ts

// ── Tipos ────────────────────────────────────────────────────────────────────

/**
 * @typedef {{ id: number; titulo: string; autor: string; categoria: string; anoPublicacao: number; disponivel: boolean }} Livro
 * @typedef {{ titulo?: string; autor?: string; categoria?: string }} CriteriosBusca
 */

// ── Implementação (espelho de lib/livros.ts) ──────────────────────────────────

/**
 * Normaliza uma string: remove acentos e converte para minúsculas.
 * @param {string} texto
 * @returns {string}
 */
function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/**
 * Filtra uma lista de livros com base nos critérios fornecidos.
 * Todos os critérios informados devem ser atendidos (AND).
 * A busca é parcial (contains) e insensível a maiúsculas/acentos.
 *
 * @param {Livro[]} livros
 * @param {CriteriosBusca} criterios
 * @returns {Livro[]}
 */
function filtrarLivros(livros, criterios) {
  const { titulo, autor, categoria } = criterios;

  const semCriterios =
    titulo === undefined &&
    autor === undefined &&
    categoria === undefined;

  if (semCriterios) return [...livros];

  return livros.filter((livro) => {
    if (titulo !== undefined) {
      if (!normalizar(livro.titulo).includes(normalizar(titulo))) return false;
    }
    if (autor !== undefined) {
      if (!normalizar(livro.autor).includes(normalizar(autor))) return false;
    }
    if (categoria !== undefined) {
      if (!normalizar(livro.categoria).includes(normalizar(categoria))) return false;
    }
    return true;
  });
}

// ── Dados de fixture ──────────────────────────────────────────────────────────

/** @type {Livro[]} */
const livrosMock = [
  { id: 1, titulo: "O Senhor dos Anéis", autor: "J.R.R. Tolkien", categoria: "Fantasia", anoPublicacao: 1954, disponivel: true },
  { id: 2, titulo: "Harry Potter e a Pedra Filosofal", autor: "J.K. Rowling", categoria: "Fantasia", anoPublicacao: 1997, disponivel: true },
  { id: 3, titulo: "Dom Casmurro", autor: "Machado de Assis", categoria: "Romance", anoPublicacao: 1899, disponivel: false },
  { id: 4, titulo: "1984", autor: "George Orwell", categoria: "Ficção Científica", anoPublicacao: 1949, disponivel: true },
  { id: 5, titulo: "Sapiens", autor: "Yuval Noah Harari", categoria: "História", anoPublicacao: 2011, disponivel: true },
  { id: 6, titulo: "Clean Code", autor: "Robert C. Martin", categoria: "Tecnologia", anoPublicacao: 2008, disponivel: true },
  { id: 7, titulo: "O Hobbit", autor: "J.R.R. Tolkien", categoria: "Fantasia", anoPublicacao: 1937, disponivel: false },
  { id: 8, titulo: "Admirável Mundo Novo", autor: "Aldous Huxley", categoria: "Ficção Científica", anoPublicacao: 1932, disponivel: true },
];

// ── Runner de testes minimalista ──────────────────────────────────────────────

let total = 0;
let aprovados = 0;
let reprovados = 0;

/**
 * @param {string} descricao
 * @param {() => void} fn
 */
function test(descricao, fn) {
  total++;
  try {
    fn();
    console.log(`  ✓ ${descricao}`);
    aprovados++;
  } catch (/** @type {any} */ err) {
    console.error(`  ✗ ${descricao}`);
    console.error(`    → ${err.message}`);
    reprovados++;
  }
}

/**
 * @param {any} real
 * @param {any} esperado
 * @param {string} [msg]
 */
function assertEqual(real, esperado, msg) {
  const r = JSON.stringify(real);
  const e = JSON.stringify(esperado);
  if (r !== e) {
    throw new Error(msg || `Esperado ${e}, recebeu ${r}`);
  }
}

// ── Suítes ────────────────────────────────────────────────────────────────────

console.log("\n=== filtrarLivros — Testes TDD ===\n");

// Suíte 1 – Filtragem por título
console.log("Filtragem por título");

test("deve retornar livros que contenham o título buscado", () => {
  const resultado = filtrarLivros(livrosMock, { titulo: "Hobbit" });
  assertEqual(resultado.length, 1);
  assertEqual(resultado[0].id, 7);
});

test("deve ser insensível a maiúsculas/minúsculas no título", () => {
  const resultado = filtrarLivros(livrosMock, { titulo: "harry potter" });
  assertEqual(resultado.length, 1);
  assertEqual(resultado[0].id, 2);
});

test("deve retornar lista vazia se nenhum título corresponder", () => {
  const resultado = filtrarLivros(livrosMock, { titulo: "Livro Inexistente" });
  assertEqual(resultado.length, 0);
});

// Suíte 2 – Filtragem por autor
console.log("\nFiltragem por autor");

test("deve retornar todos os livros de um autor específico", () => {
  const resultado = filtrarLivros(livrosMock, { autor: "Tolkien" });
  assertEqual(resultado.length, 2);
  const ids = resultado.map((l) => l.id).sort();
  assertEqual(ids, [1, 7]);
});

test("deve buscar autor de forma parcial e insensível a acentos", () => {
  const resultado = filtrarLivros(livrosMock, { autor: "machado" });
  assertEqual(resultado.length, 1);
  assertEqual(resultado[0].id, 3);
});

// Suíte 3 – Filtragem por categoria
console.log("\nFiltragem por categoria");

test("deve retornar todos os livros de uma categoria", () => {
  const resultado = filtrarLivros(livrosMock, { categoria: "Fantasia" });
  assertEqual(resultado.length, 3);
});

test("deve retornar livros de Ficção Científica", () => {
  const resultado = filtrarLivros(livrosMock, { categoria: "Ficção Científica" });
  assertEqual(resultado.length, 2);
  const ids = resultado.map((l) => l.id).sort();
  assertEqual(ids, [4, 8]);
});

// Suíte 4 – Múltiplos critérios (AND)
console.log("\nMúltiplos critérios combinados");

test("deve combinar autor e categoria com lógica AND", () => {
  const resultado = filtrarLivros(livrosMock, { autor: "Tolkien", categoria: "Fantasia" });
  assertEqual(resultado.length, 2);
});

test("deve retornar lista vazia quando critérios combinados não batem", () => {
  const resultado = filtrarLivros(livrosMock, { autor: "Tolkien", categoria: "Romance" });
  assertEqual(resultado.length, 0);
});

// Suíte 5 – Casos extremos
console.log("\nCasos extremos");

test("deve retornar todos os livros quando nenhum critério for informado", () => {
  const resultado = filtrarLivros(livrosMock, {});
  assertEqual(resultado.length, livrosMock.length);
});

test("não deve mutacionar a lista original", () => {
  const copia = [...livrosMock];
  filtrarLivros(livrosMock, { titulo: "Clean" });
  assertEqual(livrosMock.length, copia.length);
});

// ── Resultado final ───────────────────────────────────────────────────────────

console.log(`\n─────────────────────────────────────`);
console.log(`Testes: ${total} | Aprovados: ${aprovados} | Reprovados: ${reprovados}`);
if (reprovados === 0) {
  console.log("Todos os testes passaram com sucesso!");
} else {
  console.log(`${reprovados} teste(s) falharam.`);
  process.exit(1);
}
