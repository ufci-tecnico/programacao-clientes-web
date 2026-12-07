[← Introdução](00-introducao.md) · [Atividades da turma 2027](README.md) · [Aula 1 da apostila](../../../apostila/aula-01-primeiros-passos.md)

# Aula 1 — Atividades da turma 2027

**Encontro 1 · 4/3/2027 · Conteúdo:** [Aula 1 — Primeiros passos: o JavaScript entra na página](../../../apostila/aula-01-primeiros-passos.md)

## Problemas complementares

**Prazo:** pull request aberto até o encontro 2 (11/3/2027).

Entregue no repositório, como explica a [Parte 5 da Introdução](../../../apostila/00-introducao.md#parte-5--como-entregar-os-problemas-complementares):

- **pasta:** `turmas/2027/alunos/<seu-usuario>/atividades/aula-01/`, com uma subpasta por problema;
- **branch:** `atividades/aula-01-<seu-usuario>`;
- **pull request:** `Atividades — Aula 1 — problemas complementares`, com revisão de um colega de outra squad.

### Problema 1 — A loja de poções

No jogo **Aventura na Serra**, cada poção de vida custa **35 moedas**. O jogador quer saber quantas poções consegue comprar com as moedas que tem e quantas moedas sobram.

Crie `problema-1/index.html` e `problema-1/main.js` com:

1. Uma função `quantasPocoes(moedas)` que devolve quantas poções dá para comprar.
2. Uma função `moedasQueSobram(moedas)` que devolve quantas moedas sobram depois da compra.
3. Uma página com um campo "Quantas moedas você tem?", um botão **Calcular** e um parágrafo para o resultado.

**Critérios de aceite:**

- [ ] Com 100 moedas, a página mostra "Você pode comprar 2 poções e ainda sobram 30 moedas."
- [ ] Com 35 moedas, mostra 1 poção e 0 moedas de sobra.
- [ ] Com 20 moedas, mostra 0 poções e 20 moedas de sobra.
- [ ] O `main.js` tem pelo menos três `console.log` testando as funções, com o resultado esperado num comentário ao lado.

> 💡 **Dica do Prof:** lembre do `Number()` para transformar o texto do campo em número, e pense em qual operador dá o **resto** de uma divisão.

### Problema 2 — A taxa de engajamento do post

Influenciadores e marcas medem o sucesso de um post pela **taxa de engajamento**: quanto da audiência interagiu com ele. A fórmula mais simples é:

> **taxa de engajamento** = (curtidas + comentários + compartilhamentos) ÷ seguidores × 100

Crie `problema-2/index.html` e `problema-2/main.js` com:

1. Uma função `taxaDeEngajamento(curtidas, comentarios, compartilhamentos, seguidores)` que devolve a taxa **arredondada com uma casa decimal**.
2. Uma página com quatro campos (seguidores, curtidas, comentários e compartilhamentos), um botão **Calcular** e um parágrafo para o resultado.

**Critérios de aceite:**

- [ ] Com 1.200 seguidores, 48 curtidas, 6 comentários e 1 compartilhamento, a página mostra "Taxa de engajamento: 4.6%".
- [ ] Com 500 seguidores, 40 curtidas, 8 comentários e 2 compartilhamentos, mostra "Taxa de engajamento: 10%".
- [ ] A conta fica **dentro da função**, e não espalhada no código do botão.
- [ ] O `main.js` testa a função com `console.log` nos dois casos acima.

**Desafio extra (opcional):** mostre também a **média de interações por post** de um perfil, com uma função `mediaDeInteracoes(totalDeInteracoes, numeroDePosts)` e mais dois campos na página.


## Projeto contínuo — Ticket #1: Saudação ao cliente

Este é o trabalho da turma para o cliente, feito no laboratório do encontro e entregue na sua pasta de encontros, não na pasta de atividades.

> Como **cliente da fábrica**, quero **ver uma saudação com o meu nome ao clicar num botão**, para **sentir que o sistema me reconhece**.

- **Onde trabalhar:** `turmas/2027/alunos/<seu-usuario>/encontro-01/`, a partir dos arquivos iniciais que o professor entrega no começo do encontro.
- **Critérios de aceite:** a saudação "Olá, <nome>! Bem-vindo(a) à Friburgo Dev Jr." aparece ao clicar em **Saudar**; com o campo vazio, aparece "Digite seu nome, por favor."; funciona no computador e no celular.
- **O que você usa desta aula:** `querySelector`, `.value`, `textContent` e `addEventListener` (seção 2.8 da aula). Para conferir se o campo está vazio, o `if` funciona exatamente como em C: `if (nome === '') { ... }`.
- **Neste encontro,** o commit é feito direto, com a ajuda do professor. O fluxo com branch e pull request começa no encontro 2.

O ticket completo, com os desafios bronze, prata e ouro, chega como **issue** no repositório da turma.

## Gabarito comentado dos problemas complementares

### Problema 1 — uma solução

**`problema-1/index.html`**

```html
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Loja de poções</title>
  </head>
  <body>
    <h1>Loja de poções</h1>
    <label for="moedas">Quantas moedas você tem?</label>
    <input id="moedas" type="number" min="0" />
    <button id="calcular" type="button">Calcular</button>
    <p id="resultado"></p>

    <script src="main.js"></script>
  </body>
</html>
```

**`problema-1/main.js`**

```js
const PRECO_POCAO = 35;

function quantasPocoes(moedas) {
  return Math.floor(moedas / PRECO_POCAO);   // só conta poções inteiras
}

function moedasQueSobram(moedas) {
  return moedas % PRECO_POCAO;               // o resto da divisão é o que sobra
}

// Testes rápidos no console
console.log(quantasPocoes(100), moedasQueSobram(100));   // 2 30
console.log(quantasPocoes(35), moedasQueSobram(35));     // 1 0
console.log(quantasPocoes(20), moedasQueSobram(20));     // 0 20

const campoMoedas = document.querySelector('#moedas');
const botao = document.querySelector('#calcular');
const resultado = document.querySelector('#resultado');

botao.addEventListener('click', () => {
  const moedas = Number(campoMoedas.value);   // o campo traz texto: converte para número
  resultado.textContent =
    'Você pode comprar ' + quantasPocoes(moedas) +
    ' poções e ainda sobram ' + moedasQueSobram(moedas) + ' moedas.';
});
```

**Por que assim:** `Math.floor` descarta a poção "pela metade" (100 ÷ 35 = 2,857…, ou seja, 2 poções inteiras), e o `%` dá exatamente as moedas que não chegam para outra poção. O preço ficou numa constante: se a loja mudar o preço, você altera uma linha só. Com 1 poção a frase fica "1 poções"; a Aula 2 mostra como deixar o plural certinho com a função `pluralizar` da caixa.

### Problema 2 — uma solução

**`problema-2/index.html`**

```html
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Engajamento do post</title>
  </head>
  <body>
    <h1>Engajamento do post</h1>
    <label for="seguidores">Seguidores</label>
    <input id="seguidores" type="number" min="1" />
    <label for="curtidas">Curtidas</label>
    <input id="curtidas" type="number" min="0" />
    <label for="comentarios">Comentários</label>
    <input id="comentarios" type="number" min="0" />
    <label for="compartilhamentos">Compartilhamentos</label>
    <input id="compartilhamentos" type="number" min="0" />
    <button id="calcular" type="button">Calcular</button>
    <p id="resultado"></p>

    <script src="main.js"></script>
  </body>
</html>
```

**`problema-2/main.js`**

```js
function taxaDeEngajamento(curtidas, comentarios, compartilhamentos, seguidores) {
  const interacoes = curtidas + comentarios + compartilhamentos;
  const taxa = (interacoes / seguidores) * 100;
  return Math.round(taxa * 10) / 10;            // uma casa decimal
}

console.log(taxaDeEngajamento(48, 6, 1, 1200));   // 4.6
console.log(taxaDeEngajamento(40, 8, 2, 500));    // 10

const botao = document.querySelector('#calcular');
const resultado = document.querySelector('#resultado');

botao.addEventListener('click', () => {
  const seguidores = Number(document.querySelector('#seguidores').value);
  const curtidas = Number(document.querySelector('#curtidas').value);
  const comentarios = Number(document.querySelector('#comentarios').value);
  const compartilhamentos = Number(document.querySelector('#compartilhamentos').value);

  const taxa = taxaDeEngajamento(curtidas, comentarios, compartilhamentos, seguidores);
  resultado.textContent = 'Taxa de engajamento: ' + taxa + '%';
});
```

**Por que assim:** com 48 + 6 + 1 = 55 interações e 1.200 seguidores, a conta dá 55 ÷ 1.200 × 100 = 4,583…, que arredonda para **4.6**. No segundo caso, 50 ÷ 500 × 100 = 10, e `Math.round(100) / 10` continua 10. Sem o `Number()`, os valores dos campos seriam textos, e o `+` **juntaria** em vez de somar (`'48' + '6' + '1'` = `'4861'`).

**Desafio extra:** `function mediaDeInteracoes(totalDeInteracoes, numeroDePosts) { return Math.round((totalDeInteracoes / numeroDePosts) * 10) / 10; }`. Por exemplo, `mediaDeInteracoes(550, 10)` devolve `55`.

---

[← Introdução](00-introducao.md) · [Atividades da turma 2027](README.md)
