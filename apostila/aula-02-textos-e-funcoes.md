[← Aula 1](aula-01-primeiros-passos.md) · [Sumário](README.md) · [Aula 3 →](aula-03-tipos-de-dados.md)

# Aula 2 — Textos (strings) e funções úteis para a caixa de ferramentas

**Nesta aula você vai aprender a:**

- criar textos com aspas e com crases (*template literals*);
- acessar letras pelo índice e medir o tamanho de um texto;
- usar os métodos de texto mais comuns: maiúsculas, espaços, pedaços, busca, troca, divisão;
- encadear métodos;
- escrever uma função "de caixa de ferramentas": um só trabalho, nome claro, documentação e testes.

> 🏭 **Na fábrica:** esta aula acontece junto com o primeiro trabalho em equipe no GitHub. Use o [tutorial da Introdução](00-introducao.md#parte-4--tutorial-git-e-github-na-prática) para entregar as funções da caixa por pull request.

---

## 1. Introdução e analogia

### O texto é uma fila de letras

Pense num colar de miçangas com letras, daqueles de pulseira de amizade. Cada miçanga é um **caractere** (uma letra, um número, um espaço, um emoji), e elas ficam numa ordem certa. Em programação, esse colar se chama **string**.

```text
 F   r   i   b   u   r   g   o
[0] [1] [2] [3] [4] [5] [6] [7]
```

Cada miçanga tem uma posição, o **índice**, que começa em **0**. O colar tem 8 miçangas, então o último índice é 7.

### Onde os textos aparecem

Quase tudo o que você digita num aplicativo é string, e quase sempre alguém escreveu código para tratar esse texto:

- a **bio** do perfil, que corta no limite de caracteres;
- o **@usuário**, que não aceita espaços nem maiúsculas;
- o número do cartão que aparece como `**** **** **** 3456` na tela de pagamento;
- a busca que encontra "Friburgo" mesmo quando você digita "friburgo";
- a **#hashtag** que vira link.

> 🧩 **Vindo do C:** em C, uma string era um vetor de `char` terminado em `'\0'`, e você precisava de `strlen`, `strcpy`, `strcat`, `toupper`… e cuidar do tamanho do vetor. No JavaScript, a string já sabe o próprio tamanho, cresce sozinha e vem com dezenas de **métodos** prontos.

---

## 2. Explicação passo a passo

### 2.1 Criando strings

Existem três jeitos de escrever um texto:

```js
const a = 'texto com aspas simples';      // o padrão da nossa turma
const b = "texto com aspas duplas";        // funciona igual
const c = `texto com crases`;              // template literal (veja 2.3)
```

Para colocar aspas **dentro** do texto, use o outro tipo de aspas por fora, ou escape com `\`:

```js
const fala = "Ela disse 'oi'";            // aspas simples dentro de duplas
const apostrofo = 'Copo d\'água';         // \' é uma aspa simples dentro do texto
const duasLinhas = 'linha 1\nlinha 2';    // \n é a quebra de linha
```

### 2.2 Índices e tamanho

```js
const cidade = 'Friburgo';

cidade.length;      // 8      — quantos caracteres
cidade[0];          // 'F'    — o primeiro
cidade[7];          // 'o'    — o último (length - 1)
cidade.at(-1);      // 'o'    — at aceita índice negativo: -1 é o último
cidade[20];         // undefined — não existe; não dá erro
```

> ⚠️ **Atenção:** strings são **imutáveis**: não dá para trocar uma letra pelo índice. `cidade[0] = 'f'` não muda nada (e não avisa!). Para "mudar" um texto, você cria um texto novo, com os métodos da seção 2.4.

### 2.3 Template literals: texto com espaços para preencher

Com crases, o JavaScript substitui tudo o que estiver dentro de `${ }` pelo valor:

```js
const jogador = 'Lia';
const pontos = 1500;

console.log('Jogador: ' + jogador + ' fez ' + pontos + ' pontos');   // jeito antigo
console.log(`Jogador: ${jogador} fez ${pontos} pontos`);             // template literal
// as duas linhas mostram: Jogador: Lia fez 1500 pontos
```

Dentro do `${ }` pode ir qualquer conta ou chamada de função: `${pontos * 2}`, `${jogador.toUpperCase()}`. E o template literal aceita várias linhas, sem `\n`:

```js
const recibo = `Pedido confirmado!
Total: ${pontos / 100} moedas`;
```

> 💡 **Dica do Prof:** sempre que você for juntar texto com variáveis, prefira o template literal. Fica mais fácil de ler e evita esquecer espaços entre as partes.

### 2.4 Os métodos de texto mais usados

Um **método** é uma função que "pertence" ao valor e é chamada com ponto: `texto.metodo()`. Todos os métodos abaixo **devolvem um texto novo** e não mudam o original.

| Método | O que faz | Exemplo | Resultado |
| --- | --- | --- | --- |
| `toUpperCase()` | tudo maiúsculo | `'oi'.toUpperCase()` | `'OI'` |
| `toLowerCase()` | tudo minúsculo | `'GG'.toLowerCase()` | `'gg'` |
| `trim()` | tira espaços do começo e do fim | `'  lia  '.trim()` | `'lia'` |
| `slice(inicio, fim)` | pedaço do `inicio` até antes do `fim` | `'Friburgo'.slice(0, 3)` | `'Fri'` |
| `slice(-n)` | os últimos `n` caracteres | `'Friburgo'.slice(-3)` | `'rgo'` |
| `includes(x)` | contém `x`? | `'pão de queijo'.includes('queijo')` | `true` |
| `startsWith(x)` | começa com `x`? | `'#serra'.startsWith('#')` | `true` |
| `endsWith(x)` | termina com `x`? | `'foto.png'.endsWith('.png')` | `true` |
| `indexOf(x)` | posição onde `x` aparece (ou `-1`) | `'lia@ex.com'.indexOf('@')` | `3` |
| `replace(a, b)` | troca a **primeira** ocorrência | `'a-b-c'.replace('-', '/')` | `'a/b-c'` |
| `replaceAll(a, b)` | troca **todas** | `'a-b-c'.replaceAll('-', '/')` | `'a/b/c'` |
| `split(sep)` | quebra num array de pedaços | `'a b c'.split(' ')` | `['a', 'b', 'c']` |
| `join(sep)` | junta um array num texto (é método de array) | `['a', 'b'].join('-')` | `'a-b'` |
| `padStart(n, c)` | completa à esquerda até ter `n` caracteres | `'7'.padStart(3, '0')` | `'007'` |
| `padEnd(n, c)` | completa à direita | `'ok'.padEnd(5, '.')` | `'ok...'` |
| `repeat(n)` | repete `n` vezes | `'ha'.repeat(3)` | `'hahaha'` |

O `split` devolve um **array**, uma lista de valores entre colchetes. A Aula 7 explica os arrays; por enquanto, basta saber que `lista[0]` é o primeiro item, `lista.length` é quantos itens há e `lista.at(-1)` é o último.

> ⚠️ **Atenção:** os métodos diferenciam maiúsculas de minúsculas. `'Friburgo'.includes('friburgo')` dá `false`. Para buscar sem se importar com isso, coloque os dois lados em minúsculas: `texto.toLowerCase().includes(busca.toLowerCase())`.

### 2.5 Encadeando métodos

Como cada método devolve um texto, dá para chamar outro método logo em seguida, como peças de uma linha de montagem:

```js
const digitado = '   #FimDeSemana   ';

const tag = digitado.trim().toLowerCase().replace('#', '');
//            '#FimDeSemana' → '#fimdesemana' → 'fimdesemana'

console.log(tag);   // fimdesemana
```

Leia da esquerda para a direita: primeiro tira os espaços, depois passa para minúsculas, por último tira o `#`. Se a linha ficar comprida, quebre antes de cada ponto:

```js
const tag2 = digitado
  .trim()
  .toLowerCase()
  .replace('#', '');
```

### 2.6 A armadilha da imutabilidade

```js
let apelido = 'lia';
apelido.toUpperCase();        // cria 'LIA'… e joga fora!
console.log(apelido);         // lia

apelido = apelido.toUpperCase();   // agora sim: guarda o texto novo
console.log(apelido);              // LIA
```

> ⚠️ **Atenção:** este é o erro número 1 com strings. Chamar o método não basta: guarde o resultado numa variável ou devolva com `return`.

### 2.7 Comparando textos

`===` compara letra por letra, inclusive maiúsculas e espaços:

```js
'Lia' === 'Lia';        // true
'Lia' === 'lia';        // false — L maiúsculo é diferente de l
'Lia' === 'Lia ';       // false — tem um espaço no fim
```

Para comparar o que a pessoa digitou, **normalize** os dois lados antes: `a.trim().toLowerCase() === b.trim().toLowerCase()`.

### 2.8 Funções de caixa de ferramentas

Na fábrica, a turma constrói uma **caixa de ferramentas**: uma biblioteca de funções pequenas que todos reaproveitam. Uma boa função de caixa segue cinco regras:

1. **Um só trabalho.** `ocultarCartao` oculta o cartão; não valida, não mostra na tela.
2. **Nome que é um verbo**, em camelCase, dizendo o que faz: `formatarUsuario`, `extrairDominio`.
3. **Recebe tudo pelos parâmetros e devolve com `return`.** Nada de `console.log` ou `document` dentro dela: quem chama decide o que fazer com o resultado.
4. **Documentada**, com um comentário que diz o que ela faz, quem fez e um exemplo.
5. **Testada**, com casos normais e casos estranhos (texto vazio, espaços sobrando, maiúsculas).

Um arquivo da caixa fica assim (um arquivo por função, com o mesmo nome dela):

```js
// caixa/formatacao/formatarUsuario.js

/**
 * Transforma o que a pessoa digitou num @usuário: sem espaços nas pontas, minúsculo e com @.
 * @autor mariasouza
 * @turma 2027
 * @encontro 2
 * @param {string} texto - o nome de usuário digitado
 * @returns {string} o usuário no formato @nome
 * @exemplo formatarUsuario('  Lia_Gamer ') // '@lia_gamer'
 */
export function formatarUsuario(texto) {
  const limpo = texto.trim().toLowerCase();
  if (limpo.startsWith('@')) {
    return limpo;            // já tinha @: devolve como está
  }
  return '@' + limpo;
}
```

O `export` na frente da função deixa outros arquivos usarem a função com `import`. E o teste, num arquivo com o mesmo nome terminado em `.test.js`:

```js
// caixa/formatacao/formatarUsuario.test.js
import { test, expect } from 'vitest';
import { formatarUsuario } from './formatarUsuario.js';

test('acrescenta o @ e passa para minúsculas', () => {
  expect(formatarUsuario('Lia_Gamer')).toBe('@lia_gamer');
});

test('tira os espaços e não repete o @', () => {
  expect(formatarUsuario('  @Lia  ')).toBe('@lia');
});
```

Rode `npm test` na pasta do repositório para ver os testes passando.

**Parâmetros com valor padrão.** Um parâmetro pode ter um valor usado quando quem chama não informa nada:

```js
function saudar(nome = 'visitante') {
  return `Olá, ${nome}!`;
}

saudar('Lia');   // 'Olá, Lia!'
saudar();        // 'Olá, visitante!'
```

---

## 3. Exemplos práticos comentados

### Exemplo 1 — Ocultar o número do cartão

Na tela de pagamento, o app mostra só os 4 últimos dígitos do cartão.

```js
function ocultarCartao(numero) {
  const digitos = numero.replaceAll(' ', '');       // '1234567890123456' (sem espaços)
  const finais = digitos.slice(-4);                 // '3456' — os 4 últimos
  return '**** **** **** ' + finais;                // monta o texto novo
}

console.log(ocultarCartao('1234 5678 9012 3456'));  // **** **** **** 3456
console.log(ocultarCartao('5500000000000004'));     // **** **** **** 0004
```

**Saída:**

```text
**** **** **** 3456
**** **** **** 0004
```

### Exemplo 2 — De onde é este e-mail?

Para saber se um e-mail é de uma escola, o sistema pega o **domínio**, a parte depois do `@`.

```js
function extrairDominio(email) {
  const limpo = email.trim().toLowerCase();         // ' Lia@Escola.EDU.br' → 'lia@escola.edu.br'
  const posicao = limpo.indexOf('@');               // onde está o @ (3)
  return limpo.slice(posicao + 1);                  // tudo depois do @
}

const dominio = extrairDominio(' Lia@Escola.EDU.br');
console.log(dominio);                               // escola.edu.br
console.log(dominio.endsWith('.edu.br'));           // true — é de escola
console.log(`Domínio: ${dominio.toUpperCase()}`);   // Domínio: ESCOLA.EDU.BR
```

**Saída:**

```text
escola.edu.br
true
Domínio: ESCOLA.EDU.BR
```

### Exemplo 3 — Placar com zeros à esquerda

Num jogo de arcade, o placar sempre tem 6 dígitos.

```js
function formatarPlacar(pontos) {
  return String(pontos).padStart(6, '0');   // String() transforma o número em texto
}

console.log(formatarPlacar(1500));      // 001500
console.log(formatarPlacar(7));         // 000007
console.log(formatarPlacar(250000));    // 250000 — já tem 6 dígitos: não muda

const linha = `${'LIA'.padEnd(8, '.')} ${formatarPlacar(1500)}`;
console.log(linha);                     // LIA..... 001500
```

**Saída:**

```text
001500
000007
250000
LIA..... 001500
```

`padStart` só funciona com texto, por isso o `String(pontos)` antes. A Aula 3 explica a diferença entre número e texto.

### Exemplo 4 — Primeira palavra e última palavra

O app de mensagens mostra só o primeiro nome do contato, e o sistema da escola guarda o sobrenome separado.

```js
const nomeCompleto = 'Ana Clara Souza';
const partes = nomeCompleto.split(' ');          // ['Ana', 'Clara', 'Souza']

console.log(partes.length);                       // 3 — quantas palavras
console.log(partes[0]);                           // Ana — a primeira
console.log(partes.at(-1));                       // Souza — a última
console.log(partes.join('_').toLowerCase());      // ana_clara_souza
```

**Saída:**

```text
3
Ana
Souza
ana_clara_souza
```

---

## 4. Exercícios de fixação

Responda no caderno ou teste no console. As respostas estão no [gabarito](#6-gabarito-comentado).

**F1. Preveja a saída.**

```js
const jogo = 'Minecraft';
console.log(jogo.length);
console.log(jogo[0] + jogo.at(-1));
console.log(jogo.slice(4));
console.log(jogo.toUpperCase().includes('CRAFT'));
console.log(jogo.indexOf('z'));
```

**F2. Encontre o erro.** A função deveria devolver o texto em maiúsculas, mas devolve o original. Por quê? Corrija.

```js
function gritar(texto) {
  texto.toUpperCase();
  return texto;
}

console.log(gritar('gol'));   // esperado: GOL
```

**F3. Complete.** Complete `ehHashtag` para devolver `true` quando o texto começa com `#` e não tem espaços.

```js
function ehHashtag(texto) {
  return ____________________ && ____________________;
}

console.log(ehHashtag('#serra'));        // true
console.log(ehHashtag('serra'));         // false
console.log(ehHashtag('#fim de semana')); // false
```

**F4. Reescreva com template literal.**

```js
const nome = 'Leo';
const nivel = 12;
const msg = 'O jogador ' + nome + ' chegou ao nível ' + nivel + '!';
```

**F5. Qual o resultado?** Explique cada linha.

```js
const senha = 'Abc123';
console.log(senha === 'abc123');
console.log(senha.toLowerCase() === 'abc123');
console.log('  oi '.length);
console.log('a,b,,c'.split(',').length);
```

---

## 5. Atividades da sua turma

Os **problemas complementares** desta aula e o **ticket do projeto contínuo** mudam a cada ano. Eles estão na pasta da sua turma, no arquivo `turmas/<ano>/atividades/aula-02.md`. A lista de turmas fica em [`turmas/`](../turmas/README.md).

---

## 6. Gabarito comentado

**F1.**

```text
9
Mt
craft
true
-1
```

`'Minecraft'` tem 9 letras. A primeira é `M` e a última é `t`. `slice(4)` começa no índice 4 (`c`) e vai até o fim. Em maiúsculas, `'MINECRAFT'` contém `'CRAFT'`. Não existe `z`, então `indexOf` devolve `-1`.

**F2.** `texto.toUpperCase()` cria um texto novo, mas ninguém guarda o resultado: a função devolve o `texto` original. Correção:

```js
function gritar(texto) {
  return texto.toUpperCase();
}
```

**F3.**

```js
function ehHashtag(texto) {
  return texto.startsWith('#') && !texto.includes(' ');
}
```

O `&&` exige as duas condições, e o `!` inverte o resultado de `includes`: "não inclui espaço". A Aula 4 explica os operadores lógicos em detalhe.

**F4.**

```js
const msg = `O jogador ${nome} chegou ao nível ${nivel}!`;
```

**F5.**

```text
false
true
5
4
```

1. `false`: `A` maiúsculo é diferente de `a`.
2. `true`: depois do `toLowerCase`, os dois textos são iguais.
3. `5`: os espaços contam como caracteres (2 antes, `o`, `i`, 1 depois).
4. `4`: `'a,b,,c'` quebra em `['a', 'b', '', 'c']`. Entre as duas vírgulas seguidas há um texto **vazio**, que também conta.

---

[← Aula 1](aula-01-primeiros-passos.md) · [Sumário](README.md) · [Aula 3 →](aula-03-tipos-de-dados.md)
