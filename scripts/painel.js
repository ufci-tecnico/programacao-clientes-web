// Painel da turma: acompanha a evolução coletiva e, para o professor, a individual.
//
// O repositório da disciplina é PÚBLICO. Por isso o painel tem dois modos:
//   público (padrão)  só indicadores coletivos da turma. É o que o robô publica na branch "painel".
//   --completo        acrescenta contribuição individual, entregas e alertas. Rode só no seu
//                     computador ou no repositório privado do professor (veja docs/GUIA-DO-PROFESSOR.md).
//
// Uso local:  npm run painel                                   (turma atual, modo público)
//             npm run painel -- --completo --privado ../pcw-professor/turmas/2027/alunos-privado.json
// No Actions: GITHUB_TOKEN=... GITHUB_REPOSITORY=org/repo node scripts/painel.js
//
// Opções:
//   --turma <ano>          turma a analisar (padrão: a variável TURMA ou o ano mais recente em turmas/)
//   --completo             inclui as seções individuais
//   --privado <arquivo>    JSON com nomes e e-mails dos alunos (fica fora deste repositório)
//   --saida <pasta>        onde gravar painel.md e historico.csv (padrão: painel-local/<ano>, ignorada pelo git)
//   --historico <arquivo>  histórico semanal a ler e atualizar (padrão: <saida>/historico.csv)
//
// Variável PAINEL_DATA=AAAA-MM-DD simula a data de hoje (útil para testes).
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import {
  RAIZ,
  anoAtual,
  lerTurma,
  listarFuncoesDaCaixa,
  contarReaproveitamento,
  lerCommits,
  identificarAutor,
  PADRAO_COMMIT,
} from './lib.js';
import { tabelaCatalogo } from './catalogo.js';

const argumento = (nome, padrao) => {
  const i = process.argv.indexOf(nome);
  return i > -1 ? process.argv[i + 1] : padrao;
};
const ano = Number(argumento('--turma', anoAtual()));
const completo = process.argv.includes('--completo');
const pastaSaida = argumento('--saida', join(RAIZ, 'painel-local', String(ano)));
const arquivoHistorico = argumento('--historico', join(pastaSaida, 'historico.csv'));
const hoje = process.env.PAINEL_DATA || new Date().toISOString().slice(0, 10);
const diasEntre = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000);
const pct = (parte, todo) => (todo === 0 ? 0 : Math.round((100 * parte) / todo));
const barra = (valor) => {
  const cheio = Math.max(0, Math.min(10, Math.round(valor / 10)));
  return '▓'.repeat(cheio) + '░'.repeat(10 - cheio) + ` ${valor}%`;
};

// ---------- Dados do GitHub (pull requests e revisões) ----------
async function lerPullRequests(repositorio, token) {
  const api = async (caminho) => {
    const resposta = await fetch(`https://api.github.com${caminho}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
      },
    });
    if (!resposta.ok) throw new Error(`GitHub respondeu ${resposta.status} em ${caminho}`);
    return resposta.json();
  };
  const prs = [];
  for (let pagina = 1; pagina <= 30; pagina++) {
    const lote = await api(`/repos/${repositorio}/pulls?state=all&per_page=100&page=${pagina}`);
    prs.push(...lote);
    if (lote.length < 100) break;
  }
  const resultado = [];
  for (const pr of prs) {
    const revisoes = await api(`/repos/${repositorio}/pulls/${pr.number}/reviews?per_page=100`);
    resultado.push({
      numero: pr.number,
      autor: pr.user?.login,
      criado: pr.created_at.slice(0, 10),
      mesclado: pr.merged_at ? pr.merged_at.slice(0, 10) : null,
      revisores: [...new Set(revisoes.map((r) => r.user?.login).filter((l) => l && l !== pr.user?.login))],
    });
  }
  return resultado;
}

// ---------- Coleta ----------
const turma = lerTurma(ano, { privado: argumento('--privado', process.env.TURMA_PRIVADA) });
const inicioDaTurma = turma.trimestres[0].inicio;
const trimestre = turma.trimestres.find((t) => hoje >= t.inicio && hoje <= t.fim) ?? turma.trimestres.at(-1);
const encontrosPassados = (turma.calendario || []).filter((data) => data <= hoje).length;
const todasAsFuncoes = listarFuncoesDaCaixa();
const funcoes = todasAsFuncoes.filter((f) => f.turma === ano); // as metas valem para o que ESTA turma criou
const usos = contarReaproveitamento(todasAsFuncoes, turma);
const commits = lerCommits().filter((c) => c.data >= inicioDaTurma);

let prs = null;
const repositorio = process.env.GITHUB_REPOSITORY || turma.repositorio;
if (process.env.GITHUB_TOKEN && !repositorio.startsWith('ORGANIZACAO/')) {
  try {
    prs = (await lerPullRequests(repositorio, process.env.GITHUB_TOKEN)).filter((p) => p.criado >= inicioDaTurma);
  } catch (erro) {
    console.error(`Aviso: não foi possível ler os pull requests (${erro.message}).`);
  }
}

function entregasDe(github) {
  const pasta = join(turma.pasta, 'alunos', github);
  if (!existsSync(pasta)) return new Set();
  return new Set(
    readdirSync(pasta)
      .filter(
        (nome) =>
          /^encontro-\d{2}$/.test(nome) &&
          statSync(join(pasta, nome)).isDirectory() &&
          readdirSync(join(pasta, nome)).length > 0,
      )
      .map((nome) => Number(nome.slice(-2))),
  );
}

const alunos = turma.alunos.map((aluno) => {
  const meus = commits.filter((c) => identificarAutor(c, turma) === aluno.github);
  const minhasFuncoes = funcoes.filter((f) => f.autor === aluno.github);
  const colegasQueUsam = new Set(minhasFuncoes.flatMap((f) => [...(usos.get(f.nome) ?? [])]));
  const meusPrs = prs?.filter((p) => p.autor === aluno.github) ?? [];
  const revisados = prs?.filter((p) => p.revisores.includes(aluno.github)) ?? [];
  const ultima =
    meus
      .map((c) => c.data)
      .sort()
      .at(-1) ?? null;
  return {
    ...aluno,
    commits: meus.length,
    commits7dias: meus.filter((c) => diasEntre(c.data, hoje) <= 7).length,
    noPadrao: pct(meus.filter((c) => PADRAO_COMMIT.test(c.assunto)).length, meus.length),
    ultima,
    entregas: entregasDe(aluno.github),
    funcoes: minhasFuncoes.length,
    testadas: minhasFuncoes.filter((f) => f.testada).length,
    colegasQueUsam: colegasQueUsam.size,
    prsAbertos: meusPrs.length,
    prsMesclados: meusPrs.filter((p) => p.mesclado).length,
    revisoes: revisados.length,
    revisoesNoTrimestre: revisados.filter((p) => p.criado >= trimestre.inicio).length,
  };
});

// ---------- Indicadores da turma ----------
const totalFuncoes = funcoes.length;
const comExemplo = pct(funcoes.filter((f) => f.exemplo).length, totalFuncoes);
const testadas = pct(funcoes.filter((f) => f.testada).length, totalFuncoes);
const autoresDaCaixa = alunos.filter((a) => a.funcoes > 0).length;
const reaproveitadas = funcoes.filter((f) => (usos.get(f.nome)?.size ?? 0) > 0).length;
const prsMesclados = prs ? prs.filter((p) => p.mesclado).length : '—';
const revisoes = prs ? prs.reduce((soma, p) => soma + p.revisores.length, 0) : '—';

// ---------- Histórico semanal ----------
const CABECALHO = 'data,funcoes,com_exemplo,testadas,autores_caixa,reaproveitadas,commits_total,prs_mesclados,revisoes';
let historico = existsSync(arquivoHistorico) ? readFileSync(arquivoHistorico, 'utf8').trim().split('\n').slice(1) : [];
historico = historico.filter((linha) => linha && !linha.startsWith(hoje));
historico.push(
  [
    hoje,
    totalFuncoes,
    comExemplo,
    testadas,
    autoresDaCaixa,
    reaproveitadas,
    commits.length,
    prsMesclados,
    revisoes,
  ].join(','),
);

// ---------- Painel em Markdown ----------
const meta = trimestre.meta;
const md = [];
md.push(`# Painel da turma ${ano} — ${hoje}`, '');
md.push(
  `${trimestre.numero}º trimestre · ${encontrosPassados} de ${turma.encontros} encontros realizados · ${turma.alunos.length} alunos`,
  '',
);

md.push('## Metas coletivas do trimestre', '');
md.push('A caixa de ferramentas é de todos: estas metas só são atingidas se a turma inteira contribuir e revisar.', '');
md.push('| Meta | Situação | Progresso |', '| --- | --- | --- |');
md.push(
  `| ${meta.funcoes} funções novas criadas pela turma | ${totalFuncoes} | ${barra(Math.min(100, pct(totalFuncoes, meta.funcoes)))} |`,
);
md.push(
  `| ${meta.comExemplo}% das funções com exemplo de uso | ${comExemplo}% | ${barra(meta.comExemplo ? Math.min(100, pct(comExemplo, meta.comExemplo)) : 100)} |`,
);
if (meta.testadas)
  md.push(
    `| ${meta.testadas}% das funções com teste | ${testadas}% | ${barra(Math.min(100, pct(testadas, meta.testadas)))} |`,
  );
md.push(
  `| Todos os alunos com pelo menos uma função na caixa | ${autoresDaCaixa} de ${turma.alunos.length} | ${barra(pct(autoresDaCaixa, turma.alunos.length))} |`,
  '',
);

md.push('## A turma em números', '');
md.push('| Indicador | Valor |', '| --- | --- |');
md.push(`| Funções criadas pela turma ${ano} | ${totalFuncoes} |`);
md.push(`| Funções na caixa, somando todas as turmas | ${todasAsFuncoes.length} |`);
md.push(
  `| Funções de turmas anteriores reaproveitadas pela turma ${ano} | ${todasAsFuncoes.filter((f) => f.turma && f.turma < ano && (usos.get(f.nome)?.size ?? 0) > 0).length} |`,
);
md.push(
  `| Funções reaproveitadas por pelo menos um colega | ${reaproveitadas} (${pct(reaproveitadas, totalFuncoes)}%) |`,
);
md.push(`| Commits nos últimos 7 dias | ${alunos.reduce((s, a) => s + a.commits7dias, 0)} |`);
md.push(`| Pull requests mesclados | ${prsMesclados} |`);
md.push(`| Revisões de código feitas | ${revisoes} |`, '');

md.push('## Evolução semanal', '');
md.push(
  '| Data | Funções | Com exemplo | Testadas | Autores na caixa | Reaproveitadas | Commits | PRs mesclados | Revisões |',
);
md.push('| --- | --- | --- | --- | --- | --- | --- | --- | --- |');
for (const linha of historico.slice(-12)) {
  const c = linha.split(',');
  md.push(`| ${c[0]} | ${c[1]} | ${c[2]}% | ${c[3]}% | ${c[4]} | ${c[5]} | ${c[6]} | ${c[7]} | ${c[8]} |`);
}
md.push('');

if (completo) {
  md.push('## Contribuição individual', '');
  md.push(
    '| Aluno | Squad | Commits (7 dias) | Commits no padrão | PRs abertos / mesclados | Revisões feitas | Funções na caixa (testadas) | Colegas que usam suas funções | Última atividade |',
  );
  md.push('| --- | --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const a of [...alunos].sort((x, y) => x.squad.localeCompare(y.squad) || x.nome.localeCompare(y.nome))) {
    const prsTexto = prs ? `${a.prsAbertos} / ${a.prsMesclados}` : '—';
    const revTexto = prs ? a.revisoes : '—';
    md.push(
      `| ${a.nome} (@${a.github}) | ${a.squad} | ${a.commits} (${a.commits7dias}) | ${a.noPadrao}% | ${prsTexto} | ${revTexto} | ${a.funcoes} (${a.testadas}) | ${a.colegasQueUsam} | ${a.ultima ?? 'nunca'} |`,
    );
  }
  md.push('');

  md.push('## Entregas dos laboratórios', '');
  md.push(
    `Uma marca por encontro já realizado: ✔ entregue (pasta \`turmas/${ano}/alunos/<usuario>/encontro-NN\` com arquivos), · não entregue.`,
    '',
  );
  md.push(
    '| Aluno | Encontros 1–8 | Encontros 9–17 | Encontros 18–26 | Entregues |',
    '| --- | --- | --- | --- | --- |',
  );
  const faixa = (a, de, ate) =>
    Array.from({ length: ate - de + 1 }, (_, i) => de + i)
      .filter((n) => n <= encontrosPassados)
      .map((n) => (a.entregas.has(n) ? '✔' : '·'))
      .join('') || '—';
  for (const a of alunos) {
    md.push(
      `| ${a.nome} | ${faixa(a, 1, 8)} | ${faixa(a, 9, 17)} | ${faixa(a, 18, 26)} | ${[...a.entregas].filter((n) => n <= encontrosPassados).length} de ${encontrosPassados} |`,
    );
  }
  md.push('');

  md.push('## Alertas para o professor', '');
  const alertas = [];
  for (const a of alunos) {
    if (!a.ultima)
      alertas.push(
        `- **${a.nome}** ainda não tem nenhum commit identificado (confira os e-mails no arquivo privado da turma).`,
      );
    else if (diasEntre(a.ultima, hoje) > 14)
      alertas.push(`- **${a.nome}** está há ${diasEntre(a.ultima, hoje)} dias sem commit.`);
    const recentes = [encontrosPassados, encontrosPassados - 1, encontrosPassados - 2].filter((n) => n >= 1);
    const faltando = recentes.filter((n) => !a.entregas.has(n));
    if (faltando.length >= 2)
      alertas.push(`- **${a.nome}** não entregou os encontros ${faltando.sort((x, y) => x - y).join(', ')}.`);
    if (encontrosPassados >= 6 && a.funcoes === 0)
      alertas.push(`- **${a.nome}** ainda não contribuiu com nenhuma função para a caixa.`);
    if (prs && encontrosPassados >= 3 && a.revisoesNoTrimestre === 0)
      alertas.push(`- **${a.nome}** não revisou nenhum pull request neste trimestre.`);
    if (a.commits >= 5 && a.noPadrao < 50)
      alertas.push(`- **${a.nome}** usa o padrão de commits em só ${a.noPadrao}% das mensagens.`);
  }
  const semDoc = todasAsFuncoes.filter((f) => f.autor.startsWith('('));
  const semTurma = todasAsFuncoes.filter((f) => !f.autor.startsWith('(') && !f.turma);
  if (semTurma.length)
    alertas.push(
      `- ${semTurma.length} função(ões) da caixa sem \`@turma\`: ${semTurma.map((f) => '`' + f.nome + '`').join(', ')}.`,
    );
  if (semDoc.length)
    alertas.push(
      `- ${semDoc.length} arquivo(s) da caixa sem documentação ou sem \`@autor\`: ${semDoc.map((f) => '`' + f.arquivo + '`').join(', ')}.`,
    );
  md.push(alertas.length ? alertas.join('\n') : 'Nenhum alerta nesta semana.', '');
}

md.push(`## Funções criadas pela turma ${ano}`, '');
const baseLinks = repositorio.startsWith('ORGANIZACAO/') ? '../' : `https://github.com/${repositorio}/blob/main/`;
md.push(tabelaCatalogo(funcoes, usos, baseLinks));
md.push('', `O catálogo completo, com as funções de todas as turmas, sai com \`npm run catalogo\`.`);
if (!completo) md.push('', '_Painel público: só indicadores coletivos. Os dados individuais ficam com o professor._');
if (!prs)
  md.push(
    '',
    '_Dados de pull requests e revisões indisponíveis: rode o painel no GitHub Actions (ou defina GITHUB_TOKEN) para vê-los._',
  );

mkdirSync(pastaSaida, { recursive: true });
writeFileSync(join(pastaSaida, 'painel.md'), md.join('\n') + '\n');
writeFileSync(join(pastaSaida, 'historico.csv'), [CABECALHO, ...historico].join('\n') + '\n');
console.log(`Painel gerado em ${join(pastaSaida, 'painel.md')}`);
