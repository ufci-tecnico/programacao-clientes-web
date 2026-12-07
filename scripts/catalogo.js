// Gera o catálogo da caixa de ferramentas em Markdown: todas as funções, de todas as turmas.
// Uso: npm run catalogo                     → mostra no terminal
//      npm run catalogo -- --turma 2027     → só as funções criadas pela turma de 2027
//      npm run catalogo -- --arquivo caixa/CATALOGO.md
import { writeFileSync } from 'node:fs';
import { listarFuncoesDaCaixa, contarReaproveitamento, lerTurma, anoAtual } from './lib.js';

export function tabelaCatalogo(funcoes, usos, baseLinks = '') {
  if (funcoes.length === 0) return '_A caixa ainda está vazia._\n';
  const linhas = [
    '| Função | Módulo | O que faz | Autor | Turma | Encontro | Teste | Exemplo | Usada por (turma atual) |',
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- |',
  ];
  for (const f of funcoes) {
    const usadaPor = usos ? (usos.get(f.nome)?.size ?? 0) : '';
    const exemplo = f.exemplo ? '`' + f.exemplo.replace(/\|/g, '\\|') + '`' : '❌';
    linhas.push(
      `| [\`${f.nome}\`](${baseLinks}${f.arquivo}) | ${f.modulo} | ${f.descricao.replace(/\|/g, '\\|')} | @${f.autor} | ${f.turma ?? '—'} | ${f.encontro ?? '—'} | ${f.testada ? '✅' : '❌'} | ${exemplo} | ${usadaPor} |`,
    );
  }
  return linhas.join('\n') + '\n';
}

/** Quantas funções cada turma acrescentou à caixa. */
export function resumoPorTurma(funcoes) {
  const contagem = new Map();
  for (const f of funcoes) contagem.set(f.turma ?? 'sem turma', (contagem.get(f.turma ?? 'sem turma') ?? 0) + 1);
  const linhas = ['| Turma | Funções criadas |', '| --- | --- |'];
  for (const [turma, n] of [...contagem].sort()) linhas.push(`| ${turma} | ${n} |`);
  return linhas.join('\n') + '\n';
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const argumento = (nome) => {
    const i = process.argv.indexOf(nome);
    return i > -1 ? process.argv[i + 1] : null;
  };
  const filtro = argumento('--turma') ? Number(argumento('--turma')) : null;
  const turma = lerTurma(anoAtual());
  const todas = listarFuncoesDaCaixa();
  const funcoes = filtro ? todas.filter((f) => f.turma === filtro) : todas;
  const usos = contarReaproveitamento(todas, turma);
  const titulo = filtro ? `Funções criadas pela turma de ${filtro}` : 'Catálogo da caixa de ferramentas';
  const texto = `# ${titulo}\n\n${funcoes.length} funções.\n\n${filtro ? '' : resumoPorTurma(todas) + '\n'}${tabelaCatalogo(funcoes, usos)}`;
  const arquivo = argumento('--arquivo');
  if (arquivo) writeFileSync(arquivo, texto);
  else console.log(texto);
}
