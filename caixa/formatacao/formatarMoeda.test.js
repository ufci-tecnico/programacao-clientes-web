import { describe, it, expect } from 'vitest';
import { formatarMoeda } from './formatarMoeda.js';

// O Intl coloca um espaço que não quebra linha (código \u00a0) entre "R$" e o número.
const reais = (texto) => texto.replace(' ', '\u00a0');

describe('formatarMoeda', () => {
  it('formata valores com centavos', () => {
    expect(formatarMoeda(1234.5)).toBe(reais('R$ 1.234,50'));
  });

  it('formata zero', () => {
    expect(formatarMoeda(0)).toBe(reais('R$ 0,00'));
  });

  it('recusa o que não é número', () => {
    expect(() => formatarMoeda('10')).toThrow(TypeError);
  });
});
