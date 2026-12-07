// Padrão de código da disciplina. No encontro 16 o script "lint" passa a conferir o repositório inteiro.
// As pastas das turmas anteriores são acervo: o ESLint confere só a turma atual (o ano mais recente em turmas/).
import { readdirSync } from 'node:fs';
import js from '@eslint/js';
import globals from 'globals';

const anos = readdirSync(new URL('./turmas/', import.meta.url)).filter((nome) => /^\d{4}$/.test(nome)).sort();
const turmasAnteriores = anos.slice(0, -1).map((ano) => `turmas/${ano}/`);

export default [
  { ignores: ['node_modules/', 'coverage/', '**/dist/', 'painel-local/', 'turmas/_modelo/', ...turmasAnteriores] },
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      eqeqeq: 'error',
      'no-var': 'error',
      'prefer-const': 'error',
      'no-unused-vars': 'warn',
    },
  },
];
