[← Aula 9](aula-09-guia-da-maratona.md) · [Sumário](README.md)

# Aula 10 — Funções de alta ordem

**Nesta aula você vai aprender a:**

- guardar funções em variáveis, arrays e objetos, como qualquer outro valor;
- escrever funções curtas com a **arrow function** (`=>`);
- passar uma função para outra (**callback**) e entender quem chama quem;
- usar os métodos de array que recebem funções: `forEach`, `map`, `filter`, `find`, `some`, `every`, `reduce` e `sort`;
- criar **funções que devolvem funções** (fábricas);
- agendar código para depois com `setTimeout` e `setInterval`.

---

## 1. Introdução e analogia

### A função como uma carta do baralho

Num jogo de cartas colecionáveis, cada carta tem um **efeito**: "cause 3 de dano", "compre 2 cartas". Você pode guardar a carta na mão, passar para um colega, colocar no deck e só **usar o efeito** quando quiser.

Em JavaScript, uma função é como essa carta: um **valor** que você pode guardar numa variável, colocar num array, passar para outra função ou devolver de uma função. E o efeito só acontece quando alguém **chama** a função, com os parênteses.

Uma **função de alta ordem** é uma função que **recebe** outra função ou **devolve** outra função. Você já usou uma: o `addEventListener` da Aula 6 recebe a função que vai rodar no clique.

### Onde isso aparece

- **Filtros de app:** "só mostrar os amigos online", "só os produtos até R$ 50": a regra do filtro é uma função.
- **Ordenar** o ranking por pontos, ou a lista de músicas por nome: a regra de comparação é uma função.
- **Formulários:** uma lista de regras de validação, cada uma uma função.
- **Temporizadores:** "daqui a 3 segundos, esconda o aviso": o que fazer depois é uma função.

> 🧩 **Vindo do C:** em C, passar uma função para outra exige ponteiros de função, com uma sintaxe difícil. Em JavaScript, uma função é um valor comum: basta usar o nome dela, **sem os parênteses**.

---

## 2. Explicação passo a passo

### 2.1 Funções são valores

```js
function dobrar(n) {
  return n * 2;
}

const efeito = dobrar;          // SEM parênteses: guarda a função, não executa
console.log(efeito(5));         // 10: agora sim, chamou

console.log(dobrar);            // [Function: dobrar]  (a função em si)
console.log(dobrar(4));         // 8                   (o resultado da chamada)
```

> ⚠️ **Atenção:** `dobrar` é a função; `dobrar(4)` é o **resultado** de chamar a função. Esse é o mesmo cuidado do `addEventListener('click', salvar)` da Aula 6: com parênteses, `salvar()` roda na hora, e o evento recebe o resultado (normalmente `undefined`).

### 2.2 Arrow functions

A **arrow function** é um jeito mais curto de escrever funções, muito usado com callbacks:

```js
// as três fazem a mesma coisa
function dobrar1(n) { return n * 2; }
const dobrar2 = (n) => { return n * 2; };
const dobrar3 = (n) => n * 2;          // corpo de uma expressão só: o return fica implícito
```

Regras rápidas:

| Situação | Como escrever |
| --- | --- |
| um parâmetro | `(n) => n * 2` (os parênteses são opcionais, mas o Prettier os mantém) |
| nenhum parâmetro | `() => console.log('oi')` |
| vários parâmetros | `(a, b) => a + b` |
| várias linhas | `(n) => { const x = n * 2; return x + 1; }`, **com** `return` |
| devolver um objeto | `(nome) => ({ nome, pontos: 0 })`, com o objeto entre parênteses |

> ⚠️ **Atenção:** com chaves `{ }`, o `return` **não** é implícito. `(n) => { n * 2 }` devolve `undefined`.

### 2.3 Callbacks: passar uma função para outra

Um **callback** é uma função que você entrega para outra função chamar depois.

```js
function repetir(vezes, acao) {      // acao é um callback
  for (let i = 1; i <= vezes; i++) {
    acao(i);                         // quem decide QUANDO chamar é o repetir
  }
}

repetir(3, (n) => console.log(`Rodada ${n}`));
// Rodada 1 · Rodada 2 · Rodada 3
```

Você decide **o que** fazer; a outra função decide **quando** e **quantas vezes**. É exatamente o que o navegador faz com o `addEventListener`.

### 2.4 Os métodos de array que recebem funções

Todos recebem um callback que é chamado **uma vez para cada item**, com o item como primeiro parâmetro.

| Método | Pergunta que responde | Devolve |
| --- | --- | --- |
| `forEach(fn)` | "faça algo com cada item" | nada (`undefined`) |
| `map(fn)` | "transforme cada item" | **array novo**, do mesmo tamanho |
| `filter(fn)` | "quais itens passam na regra?" | **array novo**, só com os que passaram |
| `find(fn)` | "qual o primeiro que passa?" | o item, ou `undefined` |
| `some(fn)` | "pelo menos um passa?" | `true` ou `false` |
| `every(fn)` | "todos passam?" | `true` ou `false` |
| `reduce(fn, inicial)` | "junte tudo num valor só" | o valor acumulado |

```js
const amigos = [
  { nome: 'Lia', online: true, nivel: 12 },
  { nome: 'Davi', online: false, nivel: 30 },
  { nome: 'Bia', online: true, nivel: 7 },
];

const nomes = amigos.map((a) => a.nome);                 // [ 'Lia', 'Davi', 'Bia' ]
const online = amigos.filter((a) => a.online);           // [ {Lia…}, {Bia…} ]
const davi = amigos.find((a) => a.nome === 'Davi');      // { nome: 'Davi', … }
const alguemOnline = amigos.some((a) => a.online);       // true
const todosOnline = amigos.every((a) => a.online);       // false
const somaNiveis = amigos.reduce((soma, a) => soma + a.nivel, 0);   // 49
```

Eles fazem o que os padrões da Aula 8 faziam com laços, em uma linha:

| Padrão da Aula 8 | Método |
| --- | --- |
| filtro | `filter` |
| busca com `break` | `find` |
| acumulador | `reduce` |
| montar uma lista nova transformando cada item | `map` |

O `reduce` merece um passo a passo. O callback recebe o **acumulado** e o **item**, e o que ele devolve vira o acumulado da próxima volta:

| Volta | `soma` (acumulado) | `a.nivel` | devolve |
| --- | --- | --- | --- |
| 1 | 0 (o valor inicial) | 12 | 12 |
| 2 | 12 | 30 | 42 |
| 3 | 42 | 7 | **49** |

> 💡 **Dica do Prof:** `map`, `filter` e `reduce` **não mudam** o array original: devolvem um valor novo. Por isso dá para **encadear**: `amigos.filter((a) => a.online).map((a) => a.nome)` dá `[ 'Lia', 'Bia' ]`. Se um laço `for...of` estiver mais claro para você, use o laço: os dois estão certos.

### 2.5 Ordenar com `sort`

O `sort` recebe uma função de **comparação** `(a, b)`, que devolve:

- um número **negativo** se `a` vem antes de `b`;
- **positivo** se `a` vem depois;
- **zero** se tanto faz.

```js
const ranking = [{ nome: 'Lia', pontos: 1450 }, { nome: 'Davi', pontos: 2100 }, { nome: 'Bia', pontos: 980 }];

ranking.sort((a, b) => b.pontos - a.pontos);            // maior para o menor
console.log(ranking.map((j) => j.nome));                 // [ 'Davi', 'Lia', 'Bia' ]

const nomes = ['Érica', 'bruno', 'Ana'];
nomes.sort((a, b) => a.localeCompare(b, 'pt-BR'));       // ordem alfabética do português
console.log(nomes);                                      // [ 'Ana', 'bruno', 'Érica' ]
```

> ⚠️ **Atenção:** diferente do `map` e do `filter`, o `sort` **muda o array original**. Para ordenar sem estragar o original, copie antes: `[...ranking].sort(…)`. E nunca use `sort()` sem função para números: `[10, 9, 100].sort()` dá `[10, 100, 9]`, porque compara como texto.

### 2.6 Funções que devolvem funções

Uma função pode **fabricar** outra função. A função de dentro "lembra" dos valores da função de fora, mesmo depois que ela terminou. Isso se chama **closure** (fechamento).

```js
function multiplicarPor(fator) {
  return (n) => n * fator;              // a função de dentro lembra do fator
}

const dobrar = multiplicarPor(2);
const triplicar = multiplicarPor(3);

console.log(dobrar(10));                // 20
console.log(triplicar(10));             // 30
```

Fábricas são ótimas para **regras configuráveis**. Por exemplo, uma regra "tamanho máximo" para diferentes campos:

```js
function maximo(limite) {
  return (texto) => (texto.length <= limite ? '' : `Máximo de ${limite} caracteres`);
}

const regrasDaBio = [maximo(150)];
const regrasDoApelido = [maximo(15)];
console.log(regrasDoApelido[0]('jogador_lendario_2027'));    // Máximo de 15 caracteres
```

### 2.7 Agendar para depois: `setTimeout` e `setInterval`

- `setTimeout(fn, ms)` chama `fn` **uma vez**, depois de `ms` milissegundos (1000 ms = 1 segundo).
- `setInterval(fn, ms)` chama `fn` **a cada** `ms` milissegundos, até alguém parar com `clearInterval`.

```js
console.log('Enviando…');
setTimeout(() => console.log('Mensagem entregue ✓✓'), 2000);
console.log('Pode continuar usando o app');

// Enviando…
// Pode continuar usando o app
// (2 segundos depois) Mensagem entregue ✓✓
```

O `setTimeout` **não para** o programa: ele agenda a função e o código segue. Por isso a segunda linha aparece antes.

```js
let segundos = 3;
const id = setInterval(() => {          // guarde o número que o setInterval devolve
  console.log(segundos);
  segundos--;
  if (segundos === 0) {
    clearInterval(id);                  // para o relógio
    console.log('Valendo!');
  }
}, 1000);
// 3 · 2 · 1 · Valendo!   (um por segundo)
```

> ⚠️ **Atenção:** um `setInterval` sem `clearInterval` roda **para sempre**. E se o botão "Começar" puder ser clicado de novo, você terá dois relógios ao mesmo tempo, e o tempo passa duas vezes mais rápido. Desative o botão ou pare o relógio anterior antes de criar outro.

---

## 3. Exemplos práticos comentados

### Exemplo 1 — A vitrine da loja com filtro e ordem

```js
const produtos = [
  { nome: 'Camiseta', preco: 59.9, estoque: 12 },
  { nome: 'Boné', preco: 39.9, estoque: 0 },
  { nome: 'Moletom', preco: 149.9, estoque: 3 },
  { nome: 'Meia', preco: 19.9, estoque: 40 },
];

const formatar = (valor) => valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const vitrine = produtos
  .filter((p) => p.estoque > 0)                     // 1. só o que tem em estoque
  .filter((p) => p.preco <= 100)                    // 2. só até R$ 100
  .sort((a, b) => a.preco - b.preco)                // 3. mais barato primeiro (filter já criou um array novo)
  .map((p) => `${p.nome}: ${formatar(p.preco)}`);   // 4. vira texto

console.log(vitrine);

const valorEmEstoque = produtos.reduce((total, p) => total + p.preco * p.estoque, 0);
console.log(formatar(valorEmEstoque));
```

**Saída:**

```text
[ 'Meia: R$ 19,90', 'Camiseta: R$ 59,90' ]
R$ 1.964,50
```

Cada etapa recebe o array que a anterior devolveu. O `sort` aqui não estraga `produtos`, porque ordena o array novo criado pelo `filter`. O total: 59,90 × 12 + 39,90 × 0 + 149,90 × 3 + 19,90 × 40 = 718,80 + 449,70 + 796,00 = 1.964,50.

### Exemplo 2 — Um apelido com várias regras

```js
// fábricas de regras: cada uma devolve uma função (texto) => mensagem de erro ou ''
const minimoDe = (n) => (texto) => (texto.length >= n ? '' : `Use pelo menos ${n} caracteres`);
const semEspacos = (texto) => (texto.includes(' ') ? 'Não use espaços' : '');
const proibidas = (lista) => (texto) =>
  lista.some((palavra) => texto.toLowerCase().includes(palavra)) ? 'Apelido não permitido' : '';

const regrasDoApelido = [minimoDe(4), semEspacos, proibidas(['admin', 'moderador'])];

function primeiroErro(texto, regras) {
  const erros = regras.map((regra) => regra(texto));   // roda todas as regras
  return erros.find((erro) => erro !== '') ?? 'Apelido disponível!';
}

console.log(primeiroErro('Li', regrasDoApelido));
console.log(primeiroErro('Lia Gamer', regrasDoApelido));
console.log(primeiroErro('SuperAdmin', regrasDoApelido));
console.log(primeiroErro('LiaGamer', regrasDoApelido));
```

**Saída:**

```text
Use pelo menos 4 caracteres
Não use espaços
Apelido não permitido
Apelido disponível!
```

As regras são **dados**: para mudar o que vale, você mexe na lista, e não na função `primeiroErro`. O `??` devolve o valor da direita quando o da esquerda é `null` ou `undefined` (aqui, quando o `find` não achou nenhum erro).

### Exemplo 3 — O aviso que some sozinho

**`index.html`** (trecho)

```html
<button id="curtir" type="button">Curtir</button>
<p id="aviso" hidden></p>
```

**`main.js`**

```js
const aviso = document.querySelector('#aviso');
let temporizador = null;

function avisar(texto, segundos, depois) {        // depois: callback opcional
  aviso.textContent = texto;
  aviso.hidden = false;

  clearTimeout(temporizador);                     // se já havia um aviso, cancela o tempo dele
  temporizador = setTimeout(() => {
    aviso.hidden = true;
    if (depois) {
      depois();                                   // avisa quem pediu que o aviso sumiu
    }
  }, segundos * 1000);
}

document.querySelector('#curtir').addEventListener('click', () => {
  avisar('Você curtiu esta foto ❤', 2, () => console.log('aviso fechado'));
});
```

**O que acontece:** ao clicar, o aviso aparece; 2 segundos depois, some, e o console mostra `aviso fechado`. Clicando várias vezes seguidas, o `clearTimeout` cancela o tempo anterior, e o aviso só some 2 segundos depois do **último** clique.

---

## 4. Exercícios de fixação

Responda no caderno ou teste no console. As respostas estão no [gabarito](#6-gabarito-comentado).

**F1. Preveja a saída.**

```js
const notas = [4, 8, 6, 10];
console.log(notas.filter((n) => n >= 6).map((n) => n * 10));
console.log(notas.reduce((soma, n) => soma + n, 0));
```

**F2. Encontre o erro.** A função deveria devolver os preços com desconto, mas devolve `[ undefined, undefined ]`. Por quê? Corrija.

```js
const comDesconto = [100, 50].map((preco) => { preco * 0.9 });
```

**F3. Complete.** Use `find` para pegar o primeiro jogador com mais de 1000 pontos, e `every` para saber se todos têm nome.

```js
const jogadores = [{ nome: 'Lia', pontos: 800 }, { nome: 'Davi', pontos: 2100 }];
const primeiroForte = jogadores.____((j) => ________________);
const todosComNome = jogadores.____((j) => ________________);
```

**F4. Preveja a ordem da saída.**

```js
console.log('A');
setTimeout(() => console.log('B'), 0);
console.log('C');
```

**F5. Encontre o erro.** O placar deveria mostrar os nomes do maior para o menor, mas a lista `original` também ficou ordenada, e outra parte do app quebrou. Por quê? Corrija.

```js
const original = [{ nome: 'Bia', pontos: 3 }, { nome: 'Caio', pontos: 9 }];
const placar = original.sort((a, b) => b.pontos - a.pontos);
```

---

## 5. Atividades da sua turma

Os **problemas complementares** desta aula, o **ticket do projeto contínuo** e a **entrega do trimestre** mudam a cada ano. Eles estão na pasta da sua turma, no arquivo `turmas/<ano>/atividades/aula-10.md`. A lista de turmas fica em [`turmas/`](../turmas/README.md).

---

## 6. Gabarito comentado

**F1.**

```text
[ 80, 60, 100 ]
28
```

O `filter` deixa `[8, 6, 10]` (o 4 sai), e o `map` multiplica cada um por 10. O `reduce` soma tudo a partir de 0: 4 + 8 + 6 + 10 = 28.

**F2.** Com chaves, a arrow function precisa de `return`; sem ele, devolve `undefined`. Duas correções possíveis:

```js
const comDesconto = [100, 50].map((preco) => preco * 0.9);              // sem chaves: return implícito
const comDesconto2 = [100, 50].map((preco) => { return preco * 0.9; }); // com chaves e return
// [ 90, 45 ]
```

**F3.**

```js
const primeiroForte = jogadores.find((j) => j.pontos > 1000);   // { nome: 'Davi', pontos: 2100 }
const todosComNome = jogadores.every((j) => j.nome !== '');     // true
```

**F4.**

```text
A
C
B
```

Mesmo com 0 ms, o `setTimeout` só agenda a função: ela roda depois que o código que está rodando agora termina.

**F5.** O `sort` **muda o array original** e devolve o mesmo array. Então `placar` e `original` são o mesmo array (referência, Aula 7). Copie antes de ordenar:

```js
const placar = [...original].sort((a, b) => b.pontos - a.pontos);
```

---

**Fim do 1º trimestre!** Você saiu do `console.log('Olá')` e chegou a formulários validados, listas na tela e funções que recebem funções. No 2º trimestre, o sistema da confecção vai guardar dados e conversar com a internet.

[← Aula 9](aula-09-guia-da-maratona.md) · [Sumário](README.md)
