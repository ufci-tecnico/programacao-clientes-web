[← Aula 7](aula-07-arrays-e-objetos.md) · [Sumário](README.md) · [Aula 9 →](aula-09-guia-da-maratona.md)

# Aula 8 — Laços de repetição

**Nesta aula você vai aprender a:**

- repetir instruções com `for`, `for...of` e `while`, e escolher o laço certo;
- parar um laço antes do fim com `break` e pular uma volta com `continue`;
- usar os padrões que mais aparecem em sistemas: **acumulador**, **contador**, **maior e menor**, **busca** e **filtro**;
- montar listas e tabelas na página a partir de um array;
- usar um laço dentro de outro para montar grades, como um tabuleiro.

---

## 1. Introdução e analogia

### Repetir sem copiar e colar

No treino da academia, o professor não diz "faça uma flexão, faça uma flexão, faça uma flexão…" dez vezes. Ele diz "**faça 10 flexões**". Um **laço** (ou *loop*) é isso: uma instrução para repetir um bloco de código várias vezes, sem copiar e colar.

Nos jogos, quase tudo é laço: a cada fase, a cada inimigo da tela, a cada quadro do vídeo, o jogo repete as mesmas regras.

### Onde os laços aparecem

- Somar o **total do carrinho**: passar por cada produto e ir somando.
- Montar o **feed**: para cada post da lista, criar um cartão na tela.
- Achar o **maior placar** do ranking.
- Procurar o **seu nome** na lista de aprovados e parar quando encontrar.
- Conferir os **dígitos** de um CPF, um a um.

> 🧩 **Vindo do C:** o `for (let i = 0; i < n; i++)` e o `while` são **iguais** aos do C. A novidade é o `for...of`, que percorre os itens de uma lista sem precisar de índice: é o que você vai usar na maioria das vezes.

---

## 2. Explicação passo a passo

### 2.1 O `for` clássico

```js
for (let i = 1; i <= 5; i++) {
  console.log(`Flexão ${i}`);
}
// Flexão 1, Flexão 2, Flexão 3, Flexão 4, Flexão 5 (uma por linha)
```

As três partes do `for`, separadas por `;`:

1. **início:** `let i = 1`, que roda uma vez antes de tudo;
2. **condição:** `i <= 5`, conferida **antes** de cada volta; quando ficar falsa, o laço acaba;
3. **passo:** `i++`, que roda **depois** de cada volta.

Dá para contar para trás (`i--`) ou pular de dois em dois (`i += 2`). Para percorrer um array pelos índices:

```js
const jogadores = ['Lia', 'Davi', 'Bia'];
for (let i = 0; i < jogadores.length; i++) {     // de 0 até length - 1
  console.log(`${i + 1}º lugar: ${jogadores[i]}`);
}
// 1º lugar: Lia · 2º lugar: Davi · 3º lugar: Bia
```

### 2.2 O `for...of`: um item de cada vez

Quando você não precisa do índice, o `for...of` é mais simples e mais difícil de errar:

```js
for (const jogador of jogadores) {      // a cada volta, jogador é o próximo item
  console.log(jogador);
}
```

O `for...of` funciona com arrays, com strings (uma letra por volta) e com as listas do `querySelectorAll`.

| Preciso de… | Use |
| --- | --- |
| cada item de uma lista | `for...of` |
| a posição do item, ou andar de 2 em 2, ou de trás para frente | `for` clássico |
| repetir até algo acontecer, sem saber quantas vezes | `while` |

### 2.3 O `while`: até a condição mudar

O `while` repete **enquanto** a condição for verdadeira. Use quando você não sabe de antemão quantas voltas serão:

```js
let vida = 100;
let rodadas = 0;

while (vida > 0) {
  vida -= 30;          // cada rodada tira 30 de vida
  rodadas++;
}
console.log(`Derrotado em ${rodadas} rodadas`);   // Derrotado em 4 rodadas
```

> ⚠️ **Atenção:** se nada dentro do `while` fizer a condição ficar falsa, o laço **nunca termina** e a aba do navegador trava. Antes de rodar, pergunte: "o que dentro deste laço faz ele acabar?". Se a aba travar, feche-a e corrija o código.

### 2.4 `break` e `continue`

- `break` **encerra** o laço na hora.
- `continue` **pula** o resto desta volta e vai para a próxima.

```js
const notas = [8, -1, 7, 10, 3];

for (const nota of notas) {
  if (nota < 0) {
    continue;                        // nota inválida: pula
  }
  if (nota === 10) {
    console.log('Achei um 10!');
    break;                           // achou: não precisa ver o resto
  }
  console.log(`Nota ${nota}`);
}
// Nota 8 · Nota 7 · Achei um 10!   (o 3 nem é visto)
```

### 2.5 Os padrões que mais aparecem

Quase todo laço de sistema é uma destas cinco receitas. Aprenda a reconhecê-las:

**Acumulador:** começa em zero e vai somando.

```js
const precos = [89.9, 25, 25];
let total = 0;                       // 1. começa em zero, FORA do laço
for (const preco of precos) {
  total += preco;                    // 2. soma cada item
}
console.log(total);                  // 139.9
```

**Contador:** conta quantos itens obedecem a uma regra.

```js
let aprovados = 0;
for (const nota of [8, 4, 6, 9]) {
  if (nota >= 6) {
    aprovados++;
  }
}
console.log(aprovados);              // 3
```

**Maior (ou menor):** começa com o primeiro item e troca quando acha um maior.

```js
const placares = [1200, 3400, 900];
let maior = placares[0];
for (const placar of placares) {
  if (placar > maior) {
    maior = placar;
  }
}
console.log(maior);                  // 3400
```

**Busca:** procura um item e para quando encontra.

```js
let encontrado = null;               // null: "ainda não achei"
for (const nome of ['Ana', 'Lia', 'Bia']) {
  if (nome === 'Lia') {
    encontrado = nome;
    break;
  }
}
```

**Filtro:** monta uma lista nova só com os itens que obedecem a uma regra.

```js
const online = [];
for (const amigo of [{ nome: 'Lia', online: true }, { nome: 'Davi', online: false }]) {
  if (amigo.online) {
    online.push(amigo.nome);
  }
}
console.log(online);                 // [ 'Lia' ]
```

> ⚠️ **Atenção:** o erro mais comum com acumuladores é criar a variável **dentro** do laço (`for (…) { let total = 0; … }`). Ela volta a zero em toda volta, e o resultado fica errado. Acumuladores e contadores nascem **antes** do laço.

### 2.6 Laços e a página

Para mostrar um array na página, o padrão é: **esvaziar** o lugar, **percorrer** os dados e **criar** um elemento para cada item.

```js
function mostrarLista(ul, itens) {
  ul.innerHTML = '';                         // 1. esvazia (seguro: não entra texto do usuário)
  for (const item of itens) {                // 2. percorre
    const li = document.createElement('li'); // 3. cria um elemento para cada item
    li.textContent = item;                   //    com textContent: seguro contra XSS
    ul.append(li);
  }
}
```

Toda vez que o array muda, chame a função de novo e a lista na tela fica igual aos dados.

### 2.7 Um laço dentro do outro

Para percorrer uma **grade** (linhas e colunas), use um laço dentro do outro. O de dentro dá todas as voltas para **cada** volta do de fora:

```js
for (let linha = 1; linha <= 3; linha++) {
  let texto = '';
  for (let coluna = 1; coluna <= 3; coluna++) {
    texto += `[${linha},${coluna}] `;
  }
  console.log(texto);
}
// [1,1] [1,2] [1,3]
// [2,1] [2,2] [2,3]
// [3,1] [3,2] [3,3]
```

### 2.8 Percorrendo os campos de um objeto

`Object.entries(objeto)` transforma um objeto numa lista de pares `[chave, valor]`, que o `for...of` percorre:

```js
const atributos = { forca: 7, agilidade: 9, inteligencia: 5 };
for (const [nome, valor] of Object.entries(atributos)) {
  console.log(`${nome}: ${valor}`);
}
// forca: 7 · agilidade: 9 · inteligencia: 5
```

---

## 3. Exemplos práticos comentados

### Exemplo 1 — O total do carrinho

```js
const carrinho = [
  { produto: 'Fone bluetooth', preco: 89.9, quantidade: 1 },
  { produto: 'Capinha', preco: 25, quantidade: 2 },
  { produto: 'Película', preco: 15.5, quantidade: 3 },
];

let total = 0;                                      // acumulador
let unidades = 0;                                   // outro acumulador

for (const item of carrinho) {
  total += item.preco * item.quantidade;            // preço × quantidade de cada linha
  unidades += item.quantidade;
}

total = Math.round(total * 100) / 100;              // arredonda os centavos (Aula 3)
console.log(`${unidades} unidades`);                // 6 unidades
console.log(total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }));   // R$ 186,40
```

**Saída:**

```text
6 unidades
R$ 186,40
```

### Exemplo 2 — Quem é o campeão?

```js
const partida = [
  { jogador: 'Lia', pontos: 1450 },
  { jogador: 'Davi', pontos: 2100 },
  { jogador: 'Bia', pontos: 980 },
  { jogador: 'Caio', pontos: 2100 },
];

let campeao = partida[0];                           // começa com o primeiro
let soma = 0;

for (const linha of partida) {
  soma += linha.pontos;
  if (linha.pontos > campeao.pontos) {              // > estrito: no empate, fica o primeiro
    campeao = linha;
  }
}

const media = soma / partida.length;
console.log(`Campeão: ${campeao.jogador} (${campeao.pontos} pontos)`);   // Campeão: Davi (2100 pontos)
console.log(`Média da partida: ${media}`);                               // Média da partida: 1657.5
```

**Saída:**

```text
Campeão: Davi (2100 pontos)
Média da partida: 1657.5
```

Davi e Caio empataram com 2100. Como a troca só acontece com `>` (maior estrito), o primeiro a fazer 2100 continua campeão. Com `>=`, o campeão seria o Caio. Decidir isso é uma **regra de negócio**, que deve estar escrita no ticket.

### Exemplo 3 — Conferindo um ISBN (o "CPF" dos livros)

Todo livro antigo tem um código ISBN de 10 dígitos, e o **último** é um dígito verificador, calculado a partir dos outros nove. Isso permite descobrir erros de digitação. A regra: multiplique os 9 primeiros dígitos por 10, 9, 8, …, 2; some tudo; o dígito verificador é o número que falta para a soma chegar a um múltiplo de 11 (e o 10 vira `X`).

```js
function digitoIsbn(noveDigitos) {
  let soma = 0;
  let peso = 10;
  for (const caractere of noveDigitos) {          // percorre a string, um dígito por volta
    soma += Number(caractere) * peso;
    peso--;                                        // 10, 9, 8, … 2
  }
  const resto = soma % 11;
  const digito = (11 - resto) % 11;                // quanto falta para o múltiplo de 11
  return digito === 10 ? 'X' : String(digito);
}

console.log(digitoIsbn('030640615'));              // 2 — ISBN 0-306-40615-2
console.log(digitoIsbn('019852663'));              // 6 — ISBN 0-19-852663-6
console.log(digitoIsbn('080442957'));              // X — ISBN 0-8044-2957-X
```

**Saída:**

```text
2
6
X
```

A conta do primeiro: 0×10 + 3×9 + 0×8 + 6×7 + 4×6 + 0×5 + 6×4 + 1×3 + 5×2 = 130. 130 ÷ 11 deixa resto 9, e faltam 2 para chegar a 132, que é múltiplo de 11. O CPF usa a mesma ideia de pesos e resto da divisão, com dois dígitos verificadores.

### Exemplo 4 — O chat na tela

**`index.html`** (trecho)

```html
<ul id="chat"></ul>
<p id="resumo"></p>
```

**`main.js`**

```js
const mensagens = [
  { autor: 'Lia', texto: 'Bora jogar?', lida: true },
  { autor: 'Davi', texto: 'Só depois do dever', lida: true },
  { autor: 'Bia', texto: '<b>Eu topo!</b>', lida: false },
];

const chat = document.querySelector('#chat');
const resumo = document.querySelector('#resumo');

function mostrarChat() {
  chat.innerHTML = '';
  let naoLidas = 0;

  for (const msg of mensagens) {
    const li = document.createElement('li');
    li.textContent = `${msg.autor}: ${msg.texto}`;    // o texto da Bia aparece com <b>, sem virar negrito
    if (!msg.lida) {
      li.classList.add('nova');
      naoLidas++;
    }
    chat.append(li);
  }

  resumo.textContent = naoLidas === 0 ? 'Tudo lido' : `${naoLidas} não lida(s)`;
}

mostrarChat();
```

**O que aparece:** três itens na lista, o da Bia com a classe `nova` e com o texto `<b>Eu topo!</b>` mostrado literalmente (seguro contra XSS), e o resumo `1 não lida(s)`.

---

## 4. Exercícios de fixação

Responda no caderno ou teste no console. As respostas estão no [gabarito](#6-gabarito-comentado).

**F1. Preveja a saída.**

```js
for (let i = 10; i >= 0; i -= 4) {
  console.log(i);
}
```

**F2. Encontre o erro.** A aba do navegador trava ao rodar este código. Por quê? Corrija.

```js
let moedas = 0;
while (moedas < 100) {
  console.log(`Você tem ${moedas} moedas`);
}
```

**F3. Complete.** A função deve devolver a **média** das notas do array.

```js
function media(notas) {
  let soma = ____;
  for (const nota of notas) {
    ________________;
  }
  return ________________;
}

console.log(media([8, 6, 10]));   // 8
```

**F4. Preveja a saída.**

```js
let vogais = 0;
for (const letra of 'Friburgo') {
  if ('aeiou'.includes(letra.toLowerCase())) {
    vogais++;
  }
}
console.log(vogais);
```

**F5. Encontre o erro.** A função deveria devolver o total, mas sempre devolve só o preço do **último** produto. Por quê? Corrija.

```js
function totalDoPedido(precos) {
  let total;
  for (const preco of precos) {
    total = 0;
    total += preco;
  }
  return total;
}
```

---

## 5. Atividades da sua turma

Os **problemas complementares** desta aula e o **ticket do projeto contínuo** mudam a cada ano. Eles estão na pasta da sua turma, no arquivo `turmas/<ano>/atividades/aula-08.md`. A lista de turmas fica em [`turmas/`](../turmas/README.md).

---

## 6. Gabarito comentado

**F1.**

```text
10
6
2
```

Começa em 10 e tira 4 a cada volta: 10, 6, 2. O próximo seria -2, que não passa na condição `i >= 0`.

**F2.** Nada dentro do laço muda `moedas`, então `moedas < 100` é sempre verdadeiro: laço infinito. Acrescente o passo:

```js
let moedas = 0;
while (moedas < 100) {
  console.log(`Você tem ${moedas} moedas`);
  moedas += 10;
}
```

**F3.**

```js
function media(notas) {
  let soma = 0;
  for (const nota of notas) {
    soma += nota;
  }
  return soma / notas.length;
}
```

**F4.** `3`: as vogais de "Friburgo" são `i`, `u` e `o`. O `toLowerCase()` garante que uma vogal maiúscula também conte.

**F5.** O `total = 0` está **dentro** do laço, então o acumulador volta a zero em toda volta e só sobra o último preço. Ele deve começar em zero **antes** do laço:

```js
function totalDoPedido(precos) {
  let total = 0;
  for (const preco of precos) {
    total += preco;
  }
  return total;
}
```

---

[← Aula 7](aula-07-arrays-e-objetos.md) · [Sumário](README.md) · [Aula 9 →](aula-09-guia-da-maratona.md)
