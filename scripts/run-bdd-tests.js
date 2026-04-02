/**
 * run-bdd-tests.js
 * Script standalone para executar testes BDD do MVP da Livraria
 * 
 * Valida os cenarios Gherkin definidos em app.test.ts
 */

// ============================================================================
// DADOS DE TESTE
// ============================================================================

const livrosExemplo = [
  { id: 1, titulo: 'Dom Casmurro', autor: 'Machado de Assis', categoria: 'Ficção Brasileira', ano: 1899 },
  { id: 2, titulo: 'O Alquimista', autor: 'Paulo Coelho', categoria: 'Ficção Internacional', ano: 1988 },
  { id: 3, titulo: 'Sapiens', autor: 'Yuval Noah Harari', categoria: 'Não-ficção', ano: 2011 },
  { id: 4, titulo: 'Clean Code', autor: 'Robert C. Martin', categoria: 'Tecnologia', ano: 2008 },
  { id: 5, titulo: 'Capitães da Areia', autor: 'Jorge Amado', categoria: 'Ficção Brasileira', ano: 1937 },
  { id: 6, titulo: '1984', autor: 'George Orwell', categoria: 'Ficção Científica', ano: 1949 },
  { id: 7, titulo: 'O Senhor dos Anéis', autor: 'J.R.R. Tolkien', categoria: 'Fantasia', ano: 1954 },
  { id: 8, titulo: 'Homo Deus', autor: 'Yuval Noah Harari', categoria: 'Não-ficção', ano: 2015 },
  { id: 9, titulo: 'Memórias Póstumas de Brás Cubas', autor: 'Machado de Assis', categoria: 'Ficção Brasileira', ano: 1881 },
  { id: 10, titulo: 'O Código Da Vinci', autor: 'Dan Brown', categoria: 'Thriller', ano: 2003 },
];

const PRECOS = {
  1: 49.90, 2: 39.90, 3: 69.90, 4: 89.90, 5: 44.90,
  6: 54.90, 7: 79.90, 8: 64.90, 9: 47.90, 10: 42.90,
};

// ============================================================================
// FUNCOES DO MVP
// ============================================================================

function filtrarLivros(livros, criterios) {
  return livros.filter((livro) => {
    const normalizar = (valor) => valor.toLowerCase().trim();
    const criterioAtivo = (valor) => typeof valor === 'string' && valor.trim().length > 0;
    
    const corresponde = (campoDoBanco, criterioBusca) => {
      if (!criterioAtivo(criterioBusca)) return true;
      return normalizar(campoDoBanco).includes(normalizar(criterioBusca));
    };
    
    return (
      corresponde(livro.titulo, criterios.titulo) &&
      corresponde(livro.autor, criterios.autor) &&
      corresponde(livro.categoria, criterios.categoria)
    );
  });
}

function criarCarrinho() {
  return { itens: [] };
}

function adicionarAoCarrinho(estado, livro) {
  const itemExistente = estado.itens.find(item => item.livro.id === livro.id);
  
  if (itemExistente) {
    return {
      itens: estado.itens.map(item =>
        item.livro.id === livro.id
          ? { ...item, quantidade: item.quantidade + 1 }
          : item
      )
    };
  }
  
  return {
    itens: [...estado.itens, { livro, quantidade: 1, preco: PRECOS[livro.id] || 29.90 }]
  };
}

function removerDoCarrinho(estado, livroId) {
  return { itens: estado.itens.filter(item => item.livro.id !== livroId) };
}

function atualizarQuantidade(estado, livroId, quantidade) {
  if (quantidade <= 0) return removerDoCarrinho(estado, livroId);
  return {
    itens: estado.itens.map(item =>
      item.livro.id === livroId ? { ...item, quantidade } : item
    )
  };
}

function limparCarrinho() {
  return { itens: [] };
}

function calcularTotal(estado) {
  return estado.itens.reduce((acc, item) => acc + item.preco * item.quantidade, 0);
}

function calcularQuantidadeTotal(estado) {
  return estado.itens.reduce((acc, item) => acc + item.quantidade, 0);
}

// ============================================================================
// FRAMEWORK DE TESTES SIMPLES
// ============================================================================

let testResults = [];
let currentFeature = '';
let currentScenario = '';

function describe(name, fn) {
  const prevFeature = currentFeature;
  const prevScenario = currentScenario;
  
  if (name.startsWith('Feature:')) {
    currentFeature = name;
    currentScenario = '';
  } else if (name.startsWith('Scenario:')) {
    currentScenario = name;
  }
  
  fn();
  
  currentFeature = prevFeature;
  currentScenario = prevScenario;
}

function it(description, fn) {
  try {
    fn();
    testResults.push({
      feature: currentFeature,
      scenario: currentScenario,
      test: description,
      passed: true
    });
  } catch (error) {
    testResults.push({
      feature: currentFeature,
      scenario: currentScenario,
      test: description,
      passed: false,
      error: error.message
    });
  }
}

function expect(actual) {
  return {
    toBe(expected) {
      if (actual !== expected) {
        throw new Error(`Esperado ${expected}, recebido ${actual}`);
      }
    },
    toBeCloseTo(expected, precision = 2) {
      const factor = Math.pow(10, precision);
      if (Math.round(actual * factor) !== Math.round(expected * factor)) {
        throw new Error(`Esperado ~${expected}, recebido ${actual}`);
      }
    },
    toContain(expected) {
      if (!actual.includes(expected)) {
        throw new Error(`"${actual}" deveria conter "${expected}"`);
      }
    }
  };
}

// ============================================================================
// TESTES BDD
// ============================================================================

console.log('');
console.log('╔════════════════════════════════════════════════════════════════╗');
console.log('║              TESTES BDD — MVP LIVRARIA                         ║');
console.log('║              Gherkin: Dado / Quando / Então                    ║');
console.log('╚════════════════════════════════════════════════════════════════╝');
console.log('');

// Feature: Busca de Livros
describe('Feature: Busca de Livros', () => {
  
  describe('Scenario: Buscar livro por título', () => {
    it('Dado catálogo com 10 livros', () => {
      expect(livrosExemplo.length).toBe(10);
    });
    
    it('Quando busco "Dom Casmurro", Então encontro 1 livro', () => {
      const resultado = filtrarLivros(livrosExemplo, { titulo: 'Dom Casmurro' });
      expect(resultado.length).toBe(1);
      expect(resultado[0].titulo).toBe('Dom Casmurro');
    });
    
    it('Quando busco termo parcial "Senhor", Então encontro O Senhor dos Anéis', () => {
      const resultado = filtrarLivros(livrosExemplo, { titulo: 'Senhor' });
      expect(resultado.length).toBe(1);
    });
  });
  
  describe('Scenario: Buscar livro por autor', () => {
    it('Quando busco "Machado", Então encontro 2 livros', () => {
      const resultado = filtrarLivros(livrosExemplo, { autor: 'Machado' });
      expect(resultado.length).toBe(2);
    });
    
    it('Quando busco "HARARI" (case-insensitive), Então encontro 2 livros', () => {
      const resultado = filtrarLivros(livrosExemplo, { autor: 'HARARI' });
      expect(resultado.length).toBe(2);
    });
  });
  
  describe('Scenario: Buscar livro por categoria', () => {
    it('Quando filtro "Tecnologia", Então encontro Clean Code', () => {
      const resultado = filtrarLivros(livrosExemplo, { categoria: 'Tecnologia' });
      expect(resultado.length).toBe(1);
      expect(resultado[0].titulo).toBe('Clean Code');
    });
    
    it('Quando filtro "Ficção Brasileira", Então encontro 3 livros', () => {
      const resultado = filtrarLivros(livrosExemplo, { categoria: 'Ficção Brasileira' });
      expect(resultado.length).toBe(3);
    });
  });
  
  describe('Scenario: Busca sem resultados', () => {
    it('Quando busco termo inexistente, Então retorna lista vazia', () => {
      const resultado = filtrarLivros(livrosExemplo, { titulo: 'xyz123abc' });
      expect(resultado.length).toBe(0);
    });
  });
  
  describe('Scenario: Limpar busca', () => {
    it('Quando critérios vazios, Então retorna todos os livros', () => {
      const resultado = filtrarLivros(livrosExemplo, {});
      expect(resultado.length).toBe(10);
    });
  });
});

// Feature: Carrinho de Compras
describe('Feature: Carrinho de Compras', () => {
  
  describe('Scenario: Adicionar livro ao carrinho', () => {
    it('Dado carrinho vazio, Quando adiciono livro, Então tenho 1 item', () => {
      let carrinho = criarCarrinho();
      carrinho = adicionarAoCarrinho(carrinho, livrosExemplo[0]);
      expect(carrinho.itens.length).toBe(1);
    });
    
    it('E o total deve ser igual ao preço do livro (R$ 49,90)', () => {
      let carrinho = criarCarrinho();
      carrinho = adicionarAoCarrinho(carrinho, livrosExemplo[0]);
      expect(calcularTotal(carrinho)).toBeCloseTo(49.90, 2);
    });
  });
  
  describe('Scenario: Adicionar mesmo livro duas vezes', () => {
    it('Quando adiciono 2x, Então quantidade é 2', () => {
      let carrinho = criarCarrinho();
      carrinho = adicionarAoCarrinho(carrinho, livrosExemplo[0]);
      carrinho = adicionarAoCarrinho(carrinho, livrosExemplo[0]);
      expect(carrinho.itens.length).toBe(1);
      expect(carrinho.itens[0].quantidade).toBe(2);
    });
    
    it('E o total deve ser R$ 99,80 (2 × R$ 49,90)', () => {
      let carrinho = criarCarrinho();
      carrinho = adicionarAoCarrinho(carrinho, livrosExemplo[0]);
      carrinho = adicionarAoCarrinho(carrinho, livrosExemplo[0]);
      expect(calcularTotal(carrinho)).toBeCloseTo(99.80, 2);
    });
  });
  
  describe('Scenario: Remover livro do carrinho', () => {
    it('Quando removo livro, Então carrinho fica vazio', () => {
      let carrinho = criarCarrinho();
      carrinho = adicionarAoCarrinho(carrinho, livrosExemplo[0]);
      carrinho = removerDoCarrinho(carrinho, livrosExemplo[0].id);
      expect(carrinho.itens.length).toBe(0);
    });
    
    it('E o total deve ser R$ 0,00', () => {
      let carrinho = criarCarrinho();
      carrinho = adicionarAoCarrinho(carrinho, livrosExemplo[0]);
      carrinho = removerDoCarrinho(carrinho, livrosExemplo[0].id);
      expect(calcularTotal(carrinho)).toBe(0);
    });
  });
  
  describe('Scenario: Atualizar quantidade', () => {
    it('Quando atualizo para 3, Então quantidade é 3', () => {
      let carrinho = criarCarrinho();
      carrinho = adicionarAoCarrinho(carrinho, livrosExemplo[0]);
      carrinho = atualizarQuantidade(carrinho, livrosExemplo[0].id, 3);
      expect(carrinho.itens[0].quantidade).toBe(3);
    });
    
    it('E o total deve ser R$ 149,70 (3 × R$ 49,90)', () => {
      let carrinho = criarCarrinho();
      carrinho = adicionarAoCarrinho(carrinho, livrosExemplo[0]);
      carrinho = atualizarQuantidade(carrinho, livrosExemplo[0].id, 3);
      expect(calcularTotal(carrinho)).toBeCloseTo(149.70, 2);
    });
    
    it('Se quantidade ≤ 0, remove o item', () => {
      let carrinho = criarCarrinho();
      carrinho = adicionarAoCarrinho(carrinho, livrosExemplo[0]);
      carrinho = atualizarQuantidade(carrinho, livrosExemplo[0].id, 0);
      expect(carrinho.itens.length).toBe(0);
    });
  });
  
  describe('Scenario: Limpar carrinho', () => {
    it('Quando limpo carrinho com itens, Então fica vazio', () => {
      let carrinho = criarCarrinho();
      carrinho = adicionarAoCarrinho(carrinho, livrosExemplo[0]);
      carrinho = adicionarAoCarrinho(carrinho, livrosExemplo[1]);
      carrinho = limparCarrinho();
      expect(carrinho.itens.length).toBe(0);
    });
  });
  
  describe('Scenario: Calcular quantidade total', () => {
    it('Soma corretamente quantidades de itens diferentes', () => {
      let carrinho = criarCarrinho();
      carrinho = adicionarAoCarrinho(carrinho, livrosExemplo[0]);
      carrinho = adicionarAoCarrinho(carrinho, livrosExemplo[0]);
      carrinho = adicionarAoCarrinho(carrinho, livrosExemplo[1]);
      carrinho = atualizarQuantidade(carrinho, livrosExemplo[1].id, 3);
      expect(calcularQuantidadeTotal(carrinho)).toBe(5);
    });
  });
});

// Feature: Fluxo Completo
describe('Feature: Fluxo Completo de Compra', () => {
  describe('Scenario: Busca + Adicionar ao Carrinho', () => {
    it('Busco "Machado", adiciono 2 livros, total correto', () => {
      const resultadoBusca = filtrarLivros(livrosExemplo, { autor: 'Machado' });
      expect(resultadoBusca.length).toBe(2);
      
      let carrinho = criarCarrinho();
      carrinho = adicionarAoCarrinho(carrinho, resultadoBusca[0]);
      carrinho = adicionarAoCarrinho(carrinho, resultadoBusca[1]);
      
      expect(carrinho.itens.length).toBe(2);
      
      const esperado = PRECOS[resultadoBusca[0].id] + PRECOS[resultadoBusca[1].id];
      expect(calcularTotal(carrinho)).toBeCloseTo(esperado, 2);
    });
  });
});

// ============================================================================
// RELATÓRIO
// ============================================================================

console.log('');
console.log('┌────────────────────────────────────────────────────────────────┐');
console.log('│                     RESULTADOS DOS TESTES                      │');
console.log('└────────────────────────────────────────────────────────────────┘');
console.log('');

const passed = testResults.filter(r => r.passed).length;
const failed = testResults.filter(r => !r.passed).length;

let currentFeatureLog = '';
let currentScenarioLog = '';

testResults.forEach(result => {
  if (result.feature !== currentFeatureLog) {
    currentFeatureLog = result.feature;
    console.log(`\n📚 ${result.feature}`);
  }
  
  if (result.scenario && result.scenario !== currentScenarioLog) {
    currentScenarioLog = result.scenario;
    console.log(`   📋 ${result.scenario}`);
  }
  
  const icon = result.passed ? '✅' : '❌';
  console.log(`      ${icon} ${result.test}`);
  
  if (!result.passed) {
    console.log(`         └─ Erro: ${result.error}`);
  }
});

console.log('');
console.log('════════════════════════════════════════════════════════════════');
console.log(`📊 RESUMO: ${passed} aprovados | ${failed} falharam | ${testResults.length} total`);
console.log('════════════════════════════════════════════════════════════════');

if (failed === 0) {
  console.log('');
  console.log('🎉 TODOS OS TESTES BDD PASSARAM!');
  console.log('   MVP validado com abordagem Gherkin (Dado/Quando/Então)');
}

console.log('');
