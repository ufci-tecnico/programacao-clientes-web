// Funções de apoio usadas pelos scripts do catálogo e do painel.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep, basename } from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const RAIZ = fileURLToPath(new URL('..', import.meta.url));

/** Anos que têm pasta em turmas/ (por exemplo 2027, 2028), em ordem crescente. */
export function listarAnos(raiz = RAIZ) {
  const pasta = join(raiz, 'turmas');
  if (!existsSync(pasta)) return [];
  return readdirSync(pasta)
    .filter((nome) => /^\d{4}$/.test(nome) && statSync(join(pasta, nome)).isDirectory())
    .map(Number)
    .sort((a, b) => a - b);
}

/** Ano da turma atual: a variável TURMA, se existir; senão, o ano mais recente em turmas/. */
export function anoAtual(raiz = RAIZ) {
  if (process.env.TURMA) return Number(process.env.TURMA);
  const anos = listarAnos(raiz);
  if (anos.length === 0) throw new Error('Nenhuma pasta de turma encontrada em turmas/.');
  return anos.at(-1);
}

export function pastaDaTurma(ano, raiz = RAIZ) {
  return join(raiz, 'turmas', String(ano));
}

/**
 * Lê turmas/<ano>/turma.json. O arquivo público tem só o usuário do GitHub e a squad de cada aluno.
 * Nomes e e-mails ficam num arquivo privado do professor (fora deste repositório), passado em `privado`:
 * { "alunos": [ { "github": "...", "nome": "...", "emails": ["..."] } ] }
 */
export function lerTurma(ano = anoAtual(), { raiz = RAIZ, privado = process.env.TURMA_PRIVADA } = {}) {
  const turma = JSON.parse(readFileSync(join(pastaDaTurma(ano, raiz), 'turma.json'), 'utf8'));
  const extras = privado && existsSync(privado) ? JSON.parse(readFileSync(privado, 'utf8')).alunos || [] : [];
  turma.ano = ano;
  turma.pasta = pastaDaTurma(ano, raiz);
  turma.alunos = (turma.alunos || []).map((aluno) => {
    const extra = extras.find((e) => e.github === aluno.github) || {};
    return { ...aluno, ...extra, nome: extra.nome || aluno.nome || aluno.github, emails: extra.emails || [] };
  });
  return turma;
}

/** Lista arquivos recursivamente, ignorando node_modules e pastas ocultas. */
export function listarArquivos(pasta) {
  if (!existsSync(pasta)) return [];
  const saida = [];
  for (const nome of readdirSync(pasta)) {
    if (nome === 'node_modules' || nome.startsWith('.')) continue;
    const caminho = join(pasta, nome);
    if (statSync(caminho).isDirectory()) saida.push(...listarArquivos(caminho));
    else saida.push(caminho);
  }
  return saida;
}

const REGEX_DOC =
  /\/\*\*([\s\S]*?)\*\/\s*export\s+(?:async\s+)?(?:function\s*\*?|const|let|class)\s+([A-Za-z_$][\w$]*)/g;

function etiqueta(doc, nome) {
  const linha = doc.split('\n').find((l) => l.includes(`@${nome}`));
  if (!linha) return '';
  return linha.split(`@${nome}`)[1].trim();
}

function descricao(doc) {
  return doc
    .split('\n')
    .map((l) => l.replace(/^\s*\*\s?/, '').trim())
    .filter((l) => l && !l.startsWith('@'))
    .join(' ');
}

/** Lê todas as funções exportadas da caixa, com as etiquetas de documentação. */
export function listarFuncoesDaCaixa(raiz = RAIZ) {
  const pastaCaixa = join(raiz, 'caixa');
  const arquivos = listarArquivos(pastaCaixa).filter((a) => a.endsWith('.js') && !a.endsWith('.test.js'));
  const funcoes = [];
  for (const arquivo of arquivos) {
    const codigo = readFileSync(arquivo, 'utf8');
    const arquivoTeste = arquivo.replace(/\.js$/, '.test.js');
    const codigoTeste = existsSync(arquivoTeste) ? readFileSync(arquivoTeste, 'utf8') : '';
    const encontradas = [...codigo.matchAll(REGEX_DOC)];
    for (const [, doc, nome] of encontradas) {
      funcoes.push({
        nome,
        modulo: relative(pastaCaixa, arquivo).split(sep)[0],
        arquivo: relative(raiz, arquivo).split(sep).join('/'),
        descricao: descricao(doc),
        autor: etiqueta(doc, 'autor') || '(sem autor)',
        turma: Number(etiqueta(doc, 'turma')) || null,
        encontro: Number(etiqueta(doc, 'encontro')) || null,
        exemplo: etiqueta(doc, 'exemplo'),
        testada: codigoTeste.includes(nome),
      });
    }
    // Arquivo sem função documentada também aparece, para o professor cobrar a documentação.
    if (encontradas.length === 0) {
      const nome = basename(arquivo, '.js');
      funcoes.push({
        nome,
        modulo: relative(pastaCaixa, arquivo).split(sep)[0],
        arquivo: relative(raiz, arquivo).split(sep).join('/'),
        descricao: '(sem documentação)',
        autor: '(sem autor)',
        turma: null,
        encontro: null,
        exemplo: '',
        testada: codigoTeste.includes(nome),
      });
    }
  }
  return funcoes.sort((a, b) => a.modulo.localeCompare(b.modulo) || a.nome.localeCompare(b.nome));
}

/**
 * Conta quantas pessoas da turma, além do autor, usam cada função da caixa nos laboratórios
 * (turmas/<ano>/alunos/) e nos sistemas das squads (turmas/<ano>/squads/).
 * Devolve um Map: nome da função → Set de usuários que a importam.
 */
export function contarReaproveitamento(funcoes, turma) {
  const membrosDaSquad = (squad) => turma.alunos.filter((a) => a.squad === squad).map((a) => a.github);
  const usos = new Map(funcoes.map((f) => [f.nome, new Set()]));
  const arquivos = [
    ...listarArquivos(join(turma.pasta, 'alunos')),
    ...listarArquivos(join(turma.pasta, 'squads')),
  ].filter((a) => /\.(js|mjs|html)$/.test(a));
  for (const arquivo of arquivos) {
    const partes = relative(turma.pasta, arquivo).split(sep);
    const donos = partes[0] === 'alunos' ? [partes[1]] : membrosDaSquad(partes[1]);
    const codigo = readFileSync(arquivo, 'utf8');
    for (const funcao of funcoes) {
      const caminho = funcao.arquivo.replace(/^caixa\//, '');
      if (codigo.includes(caminho) || new RegExp(`import[^;]*\\b${funcao.nome}\\b[^;]*caixa`).test(codigo)) {
        for (const dono of donos) if (dono !== funcao.autor) usos.get(funcao.nome).add(dono);
      }
    }
  }
  return usos;
}

/** Lê o histórico do git: um objeto por commit, com os arquivos alterados. */
export function lerCommits(raiz = RAIZ) {
  let texto;
  try {
    texto = execFileSync(
      'git',
      ['log', '--no-merges', '--date=short', '--pretty=format:@@%H|%an|%ae|%ad|%s', '--name-only'],
      {
        cwd: raiz,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
        maxBuffer: 64 * 1024 * 1024,
      },
    );
  } catch {
    return [];
  }
  return texto
    .split('@@')
    .filter(Boolean)
    .map((bloco) => {
      const [cabecalho, ...arquivos] = bloco.trim().split('\n');
      const [hash, nome, email, data, ...assunto] = cabecalho.split('|');
      return {
        hash,
        nome,
        email: email.toLowerCase(),
        data,
        assunto: assunto.join('|'),
        arquivos: arquivos.filter(Boolean),
      };
    });
}

/** Descobre o usuário do GitHub de um commit pelo e-mail cadastrado em turma.json ou pelo e-mail noreply do GitHub. */
export function identificarAutor(commit, turma) {
  const porEmail = turma.alunos.find((a) => (a.emails || []).map((e) => e.toLowerCase()).includes(commit.email));
  if (porEmail) return porEmail.github;
  const noreply = commit.email.match(/^(?:\d+\+)?([^@]+)@users\.noreply\.github\.com$/);
  if (noreply) return noreply[1];
  const porNome = turma.alunos.find(
    (a) => a.github.toLowerCase() === commit.nome.toLowerCase() || a.nome === commit.nome,
  );
  return porNome ? porNome.github : null;
}

export const PADRAO_COMMIT = /^(feat|fix|docs|test|refactor|style|chore|perf|build|ci)(\([^)]+\))?!?: .+/;
