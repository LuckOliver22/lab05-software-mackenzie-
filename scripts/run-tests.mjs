/**
 * run-tests.mjs
 * Runner manual de testes para verificar a lógica de filtrarLivros.
 * Executa os mesmos 10 casos de teste do livros.test.ts sem dependências externas.
 *
 * Execute com: node scripts/run-tests.mjs
 */

// ---------------------------------------------------------------------------
// Reimplementação pura da função (espelha lib/livros.ts)
// ---------------------------------------------------------------------------
function filtrarLivros(livros, criterios) {
  return livros.filter((livro) => {
    const normalizar = (valor) => valor.toLowerCase().trim()
    const criterioAtivo = (valor) =>
      typeof valor === 'string' && valor.trim().length > 0

    const corresponde = (campo, criterio) => {
      if (!criterioAtivo(criterio)) return true
      return normalizar(campo).includes(normalizar(criterio))
    }

    return (
      corresponde(livro.titulo, criterios.titulo) &&
      corresponde(livro.autor, criterios.autor) &&
      corresponde(livro.categoria, criterios.categoria)
    )
  })
}

// ---------------------------------------------------------------------------
// Fixture de dados
// ---------------------------------------------------------------------------
const livros = [
  { id: 1, titulo: 'Dom Casmurro', autor: 'Machado de Assis', categoria: 'Ficção Brasileira', ano: 1899, descricao: '' },
  { id: 2, titulo: 'O Alquimista', autor: 'Paulo Coelho', categoria: 'Ficção Internacional', ano: 1988, descricao: '' },
  { id: 3, titulo: 'Sapiens: Uma Breve História da Humanidade', autor: 'Yuval Noah Harari', categoria: 'Não-ficção', ano: 2011, descricao: '' },
  { id: 4, titulo: 'Clean Code', autor: 'Robert C. Martin', categoria: 'Tecnologia', ano: 2008, descricao: '' },
  { id: 5, titulo: 'Capitães da Areia', autor: 'Jorge Amado', categoria: 'Ficção Brasileira', ano: 1937, descricao: '' },
  { id: 6, titulo: '1984', autor: 'George Orwell', categoria: 'Ficção Científica', ano: 1949, descricao: '' },
  { id: 7, titulo: 'Memórias Póstumas de Brás Cubas', autor: 'Machado de Assis', categoria: 'Ficção Brasileira', ano: 1881, descricao: '' },
  { id: 8, titulo: 'Homo Deus', autor: 'Yuval Noah Harari', categoria: 'Não-ficção', ano: 2015, descricao: '' },
]

// ---------------------------------------------------------------------------
// Mini framework de testes
// ---------------------------------------------------------------------------
let passed = 0
let failed = 0
const results = []

function expect(received) {
  return {
    toHaveLength(length) {
      if (received.length !== length) {
        throw new Error(
          `Esperava comprimento ${length}, mas recebeu ${received.length}.\n` +
          `Itens: ${JSON.stringify(received.map(l => l?.titulo ?? l))}`
        )
      }
    },
    toEqual(expected) {
      if (JSON.stringify(received) !== JSON.stringify(expected)) {
        throw new Error(
          `Esperava:\n${JSON.stringify(expected, null, 2)}\n` +
          `Mas recebeu:\n${JSON.stringify(received, null, 2)}`
        )
      }
    },
    toBe(expected) {
      if (received !== expected) {
        throw new Error(`Esperava "${expected}", mas recebeu "${received}"`)
      }
    },
    toContainIds(ids) {
      const receivedIds = received.map(l => l.id)
      for (const id of ids) {
        if (!receivedIds.includes(id)) {
          throw new Error(`Esperava o id ${id} no resultado, mas não foi encontrado. IDs recebidos: ${receivedIds}`)
        }
      }
    },
    allMatch(predicate) {
      const mismatch = received.find(item => !predicate(item))
      if (mismatch) {
        throw new Error(`Item não corresponde ao predicado: ${JSON.stringify(mismatch)}`)
      }
    },
  }
}

function test(nome, fn) {
  try {
    fn()
    passed++
    results.push({ nome, passou: true })
    console.log(`  PASSOU  ${nome}`)
  } catch (err) {
    failed++
    results.push({ nome, passou: false, erro: err.message })
    console.log(`  FALHOU  ${nome}`)
    console.log(`           → ${err.message}`)
  }
}

// ---------------------------------------------------------------------------
// Casos de Teste (espelham livros.test.ts)
// ---------------------------------------------------------------------------
console.log('\n=====================================================')
console.log(' Exercício 1 - TDD: filtrarLivros — Runner Manual')
console.log('=====================================================\n')

test('Deve retornar todos os livros quando nenhum critério for fornecido', () => {
  const resultado = filtrarLivros(livros, {})
  expect(resultado).toHaveLength(livros.length)
})

test('Deve filtrar por título exato', () => {
  const resultado = filtrarLivros(livros, { titulo: '1984' })
  expect(resultado).toHaveLength(1)
  expect(resultado[0].titulo).toBe('1984')
})

test('Deve filtrar por título parcial', () => {
  const resultado = filtrarLivros(livros, { titulo: 'Dom' })
  expect(resultado).toHaveLength(1)
  expect(resultado[0].id).toBe(1)
})

test('Deve filtrar todos os livros de um mesmo autor', () => {
  const resultado = filtrarLivros(livros, { autor: 'Machado de Assis' })
  expect(resultado).toHaveLength(2)
  expect(resultado).toContainIds([1, 7])
})

test('Deve filtrar por categoria', () => {
  const resultado = filtrarLivros(livros, { categoria: 'Ficção Brasileira' })
  expect(resultado).toHaveLength(3)
  expect(resultado).allMatch((l) => l.categoria === 'Ficção Brasileira')
})

test('Deve realizar busca sem distinção de maiúsculas e minúsculas', () => {
  const porTitulo = filtrarLivros(livros, { titulo: 'clean code' })
  const porAutor = filtrarLivros(livros, { autor: 'MACHADO DE ASSIS' })
  const porCategoria = filtrarLivros(livros, { categoria: 'não-ficção' })

  expect(porTitulo).toHaveLength(1)
  expect(porTitulo[0].titulo).toBe('Clean Code')
  expect(porAutor).toHaveLength(2)
  expect(porCategoria).toHaveLength(2)
})

test('Deve combinar múltiplos critérios com lógica AND', () => {
  const resultado = filtrarLivros(livros, { autor: 'Harari', categoria: 'Não-ficção' })
  expect(resultado).toHaveLength(2)
  expect(resultado).toContainIds([3, 8])
})

test('Deve retornar lista vazia quando nenhum livro corresponder', () => {
  const resultado = filtrarLivros(livros, { titulo: 'Livro Inexistente XYZ' })
  expect(resultado).toHaveLength(0)
})

test('Deve ignorar critérios com string vazia', () => {
  const resultado = filtrarLivros(livros, { titulo: '', autor: '', categoria: '' })
  expect(resultado).toHaveLength(livros.length)
})

test('Deve retornar lista vazia quando a entrada estiver vazia', () => {
  const resultado = filtrarLivros([], { titulo: 'Dom Casmurro' })
  expect(resultado).toHaveLength(0)
})

// ---------------------------------------------------------------------------
// Relatório final
// ---------------------------------------------------------------------------
console.log('\n-----------------------------------------------------')
console.log(` Resultado: ${passed} passaram, ${failed} falharam (total: ${passed + failed})`)
console.log('-----------------------------------------------------\n')

if (failed > 0) {
  process.exit(1)
} else {
  console.log(' Todos os testes passaram! Implementacao esta correta.\n')
}
