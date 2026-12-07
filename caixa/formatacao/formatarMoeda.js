/**
 * Formata um número como valor em reais (R$).
 * @autor professor
 * @turma 2027
 * @encontro 1
 * @param {number} valor - valor numérico, por exemplo 1234.5
 * @returns {string} o valor formatado, por exemplo "R$ 1.234,50"
 * @exemplo formatarMoeda(1234.5) // 'R$ 1.234,50'
 */
export function formatarMoeda(valor) {
  if (typeof valor !== 'number' || Number.isNaN(valor)) {
    throw new TypeError('formatarMoeda espera um número');
  }
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor);
}
