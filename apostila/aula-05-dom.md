[← Aula 4](aula-04-condicionais.md) · [Sumário](README.md) · [Aula 6 →](aula-06-eventos-e-formularios.md)

# Aula 5 — O DOM: conversando com a página

**Nesta aula você vai aprender a:**

- explicar o que é o DOM e enxergá-lo nas DevTools;
- encontrar elementos com `querySelector` e `querySelectorAll`;
- ler e mudar textos e valores, sabendo quando **não** usar `innerHTML`;
- mudar a aparência com classes (`classList`) e, quando preciso, com `style`;
- ler e mudar atributos (`src`, `disabled`, `hidden`, `data-*`);
- criar, inserir e remover elementos da página.

---

## 1. Introdução e analogia

### A página é uma árvore genealógica

Quando o navegador lê o seu HTML, ele não guarda só o texto do arquivo. Ele monta uma **árvore**, como uma árvore genealógica: o `<html>` é o bisavô, o `<body>` é um dos filhos dele, os `<h1>`, `<p>` e `<button>` são netos, e assim por diante. Cada pedaço dessa árvore é um **nó**, um objeto que o JavaScript consegue encontrar, ler e mudar.

```html
<body>
  <h1>Minha lista</h1>
  <ul id="lista">
    <li>Pão de queijo</li>
    <li>Suco</li>
  </ul>
</body>
```

```text
body
├── h1  "Minha lista"
└── ul#lista
    ├── li  "Pão de queijo"
    └── li  "Suco"
```

Essa árvore se chama **DOM** (*Document Object Model*, modelo de objetos do documento). Quando o JavaScript muda o DOM, o navegador redesenha a tela na hora.

### Onde você vê o DOM mudando

- A notificação "Nova mensagem" que aparece no canto da tela.
- O item que entra no carrinho, sem a página recarregar.
- O botão "Seguir" que vira "Seguindo".
- O **modo escuro**, que troca as cores de tudo com um clique.

> 💡 **Dica do Prof:** abra as DevTools (F12) na aba **Elements** (Elementos). O que aparece ali é o DOM ao vivo, e não o arquivo HTML original. Quando o seu JavaScript mudar a página, você vê a árvore mudar.

---

## 2. Explicação passo a passo

### 2.1 Encontrando elementos

O `document` representa a página inteira. A partir dele, você procura elementos usando **seletores CSS**, os mesmos que você já usa nas folhas de estilo:

| Seletor | Encontra | Exemplo |
| --- | --- | --- |
| `'#nome'` | o elemento com `id="nome"` | `document.querySelector('#placar')` |
| `'.classe'` | elementos com essa classe | `document.querySelector('.alerta')` |
| `'tag'` | elementos dessa tag | `document.querySelector('h1')` |
| `'pai filho'` | filho dentro do pai | `document.querySelector('#lista li')` |
| `'[atributo]'` | elementos com o atributo | `document.querySelector('[data-id="3"]')` |

- `querySelector` devolve **o primeiro** elemento que combina, ou `null` se não achar nenhum.
- `querySelectorAll` devolve **todos** os que combinam, numa lista (que pode estar vazia).

```js
const titulo = document.querySelector('h1');                 // o primeiro <h1>
const itens = document.querySelectorAll('#lista li');        // todos os <li> da lista
console.log(itens.length);                                   // 2
```

> ⚠️ **Atenção:** o erro mais comum desta aula é `Cannot read properties of null`. Ele quer dizer que o `querySelector` não achou o elemento e devolveu `null`. As causas quase sempre são: o `id` está escrito diferente (`#Placar` × `#placar`), faltou o `#` ou o `.`, ou o `<script>` está antes do elemento no HTML.

### 2.2 Lendo e mudando o conteúdo

| Propriedade | Para quê | Exemplo |
| --- | --- | --- |
| `textContent` | o texto de qualquer elemento | `titulo.textContent = 'Placar final'` |
| `value` | o valor de campos (`input`, `select`, `textarea`) | `campo.value = ''` limpa o campo |
| `innerHTML` | o HTML de dentro do elemento | `caixa.innerHTML = '<b>Oi</b>'` |

> ⚠️ **Atenção:** **nunca** use `innerHTML` com texto que veio do usuário (um nome, um comentário). Se alguém digitar `<img src=x onerror="alert('hackeado')">` como nome, o `innerHTML` executa esse código na página. Esse ataque se chama **XSS** e é um dos mais comuns da web. Para mostrar texto, use **sempre** `textContent`, que trata tudo como texto puro. Use `innerHTML` só para limpar um elemento (`lista.innerHTML = ''`) ou com HTML fixo escrito por você.

### 2.3 Mudando a aparência: classes

O jeito profissional de mudar a aparência é **trocar classes**: o CSS diz como cada classe fica, e o JavaScript só liga e desliga. O `classList` tem quatro métodos:

```js
const cartao = document.querySelector('.cartao');

cartao.classList.add('destaque');        // acrescenta a classe
cartao.classList.remove('destaque');     // tira a classe
cartao.classList.toggle('destaque');     // tira se tem, põe se não tem
cartao.classList.contains('destaque');   // true ou false: tem a classe?
```

Quando o valor muda o tempo todo (a largura de uma barra de progresso, a posição de um personagem), use o `style`, com os nomes das propriedades CSS em camelCase:

```js
barra.style.width = '75%';               // a largura vem de uma conta
barra.style.backgroundColor = 'green';   // background-color vira backgroundColor
```

> 💡 **Dica do Prof:** prefira classes a `style`. Com classes, as cores e tamanhos ficam todos no CSS, num lugar só, e o designer da squad pode mudar o visual sem mexer no JavaScript.

### 2.4 Atributos

Muitos atributos do HTML viram propriedades do elemento:

```js
const foto = document.querySelector('#foto');
foto.src = 'avatar-2.png';               // troca a imagem
foto.alt = 'Avatar do jogador';          // texto alternativo, para leitores de tela

const botao = document.querySelector('#enviar');
botao.disabled = true;                   // desabilita o botão
botao.hidden = true;                     // esconde o elemento
```

Para guardar **informações suas** num elemento, use atributos `data-*`. No JavaScript, eles aparecem em `dataset`, sem o `data-` e em camelCase:

```html
<button id="comprar" data-produto="espada" data-preco-em-moedas="120">Comprar</button>
```

```js
const comprar = document.querySelector('#comprar');
console.log(comprar.dataset.produto);           // 'espada'
console.log(comprar.dataset.precoEmMoedas);     // '120' — é texto!
```

### 2.5 Criando e removendo elementos

Para acrescentar algo à página, são três passos: **criar**, **preencher** e **pendurar** na árvore.

```js
const lista = document.querySelector('#lista');

const item = document.createElement('li');      // 1. cria um <li>, ainda fora da página
item.textContent = 'Bolo de cenoura';           // 2. preenche (com textContent: seguro)
item.classList.add('novo');
lista.append(item);                             // 3. pendura no fim da lista: agora aparece
```

| Método | Faz |
| --- | --- |
| `pai.append(filho)` | coloca no **fim** do pai |
| `pai.prepend(filho)` | coloca no **começo** do pai |
| `elemento.remove()` | tira o elemento da página |
| `pai.innerHTML = ''` | esvazia o pai, tirando todos os filhos |
| `pai.children.length` | quantos elementos filhos o pai tem |

### 2.6 Vários elementos de uma vez

O `querySelectorAll` devolve uma lista. Para fazer algo com **cada** elemento, use um `for...of`, que a Aula 8 explica em detalhe:

```js
const botoes = document.querySelectorAll('.opcao');

for (const botao of botoes) {          // "para cada botão da lista…"
  botao.classList.remove('escolhida');
}
```

### 2.7 Organizando o código da página

Um `main.js` organizado tem três partes, nesta ordem:

1. **Os elementos**: os `querySelector` no topo, em constantes com nomes claros.
2. **As funções**: o que o programa sabe fazer (calcular, montar a tela).
3. **As ligações**: os `addEventListener`, que dizem quando cada função roda (Aula 6).

Assim, quem abre o arquivo entende rápido o que a página tem e o que ela faz.

---

## 3. Exemplos práticos comentados

### Exemplo 1 — Modo escuro

**`index.html`**

```html
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <title>Modo escuro</title>
    <style>
      body { background: white; color: #222; }
      body.escuro { background: #1e1e1e; color: #eee; }
    </style>
  </head>
  <body>
    <h1>Configurações</h1>
    <button id="tema" type="button">🌙 Modo escuro</button>

    <script src="main.js"></script>
  </body>
</html>
```

**`main.js`**

```js
const botaoTema = document.querySelector('#tema');

botaoTema.addEventListener('click', () => {
  document.body.classList.toggle('escuro');                  // liga ou desliga a classe no <body>
  const ligado = document.body.classList.contains('escuro'); // está escuro agora?
  botaoTema.textContent = ligado ? '☀️ Modo claro' : '🌙 Modo escuro';
});
```

**O que acontece:** no primeiro clique, o fundo fica escuro e o botão vira `☀️ Modo claro`. No segundo, tudo volta. O JavaScript não sabe nada de cores: ele só liga a classe `escuro`, e o CSS faz o resto.

### Exemplo 2 — Lista de desejos

**`index.html`** (trecho do `<body>`)

```html
<h1>Lista de desejos</h1>
<input id="jogo" placeholder="Nome do jogo" />
<button id="adicionar" type="button">Adicionar</button>
<p id="contador">0 jogos na lista</p>
<ul id="desejos"></ul>
```

**`main.js`**

```js
const campoJogo = document.querySelector('#jogo');
const lista = document.querySelector('#desejos');
const contador = document.querySelector('#contador');

function atualizarContador() {
  const total = lista.children.length;                       // quantos <li> existem agora
  contador.textContent = total === 1 ? '1 jogo na lista' : `${total} jogos na lista`;
}

function adicionarDesejo(nome) {
  const item = document.createElement('li');
  item.textContent = nome + ' ';                             // textContent: seguro contra XSS

  const remover = document.createElement('button');
  remover.type = 'button';
  remover.textContent = 'Remover';
  remover.addEventListener('click', () => {
    item.remove();                                           // este botão remove o SEU item
    atualizarContador();
  });

  item.append(remover);                                      // o botão vai dentro do <li>
  lista.append(item);                                        // o <li> vai para a lista
  atualizarContador();
}

document.querySelector('#adicionar').addEventListener('click', () => {
  const nome = campoJogo.value.trim();
  if (nome === '') {
    return;                                                  // nada digitado: não faz nada
  }
  adicionarDesejo(nome);
  campoJogo.value = '';                                      // limpa o campo
  campoJogo.focus();                                         // e deixa o cursor nele de novo
});
```

**O que acontece:** cada jogo digitado vira um item com o seu próprio botão **Remover**. O contador mostra `1 jogo na lista`, `2 jogos na lista`… e diminui quando um item sai.

Repare que cada botão **Remover** é criado junto com o seu item, então ele "lembra" qual `item` deve remover.

### Exemplo 3 — Barra de XP

**`index.html`** (trecho)

```html
<style>
  .trilho { width: 300px; height: 20px; background: #ddd; border-radius: 10px; }
  .barra { height: 100%; width: 0%; background: royalblue; border-radius: 10px; }
  .barra.completa { background: gold; }
</style>

<div class="trilho"><div class="barra" id="barra"></div></div>
<p id="texto-xp">0 / 1000 XP</p>
<button id="missao" type="button">Completar missão (+250 XP)</button>
```

**`main.js`**

```js
const barra = document.querySelector('#barra');
const textoXp = document.querySelector('#texto-xp');
const XP_DO_NIVEL = 1000;
let xp = 0;

function desenharBarra() {
  const porcentagem = Math.min(100, (xp / XP_DO_NIVEL) * 100);   // nunca passa de 100%
  barra.style.width = `${porcentagem}%`;                          // valor que muda: style
  barra.classList.toggle('completa', xp >= XP_DO_NIVEL);         // toggle com 2º argumento: liga se true, desliga se false
  textoXp.textContent = `${xp} / ${XP_DO_NIVEL} XP`;
}

document.querySelector('#missao').addEventListener('click', () => {
  xp += 250;
  desenharBarra();
});
```

**O que acontece:** cada clique enche um quarto da barra: 250, 500, 750, 1000. No quarto clique, ela fica dourada, porque a classe `completa` foi ligada. O `toggle` com um segundo argumento (`true` ou `false`) não alterna: ele **força** a classe a ficar ligada ou desligada.

---

## 4. Exercícios de fixação

Responda no caderno ou teste no console. As respostas estão no [gabarito](#6-gabarito-comentado).

Use este HTML nos exercícios F1 e F4:

```html
<h1 id="titulo">Ranking</h1>
<ul id="ranking">
  <li class="jogador">Lia</li>
  <li class="jogador lider">Davi</li>
  <li class="jogador">Bia</li>
</ul>
```

**F1. Qual elemento?** Diga o que cada linha encontra:

- a) `document.querySelector('.jogador')`
- b) `document.querySelector('.lider')`
- c) `document.querySelectorAll('#ranking li').length`
- d) `document.querySelector('#Titulo')`

**F2. Encontre o erro.** A página mostra o erro `Cannot read properties of null (reading 'textContent')`. Por quê? Corrija.

```html
<head>
  <script src="main.js"></script>
</head>
<body>
  <p id="placar">0</p>
</body>
```

```js
// main.js
document.querySelector('#placar').textContent = 'Placar: 10';
```

**F3. Complete.** Ao clicar no botão "Seguir", ele deve ganhar a classe `seguindo` e o texto `Seguindo`. Clicando de novo, volta para `Seguir` sem a classe.

```js
const seguir = document.querySelector('#seguir');
seguir.addEventListener('click', () => {
  ______________________________
  seguir.textContent = ______________________________;
});
```

**F4. `textContent` ou `innerHTML`?** Depois de cada linha, o que aparece na tela no lugar de `Ranking`?

- a) `titulo.textContent = '<b>Top 3</b>';`
- b) `titulo.innerHTML = '<b>Top 3</b>';`

**F5. Em que ordem?** Depois deste código, em que ordem os itens aparecem na lista (que começa vazia)?

```js
const ul = document.querySelector('#fila');
for (const nome of ['Ana', 'Beto', 'Caio']) {
  const li = document.createElement('li');
  li.textContent = nome;
  ul.prepend(li);
}
```

---

## 5. Atividades da sua turma

Os **problemas complementares** desta aula e o **ticket do projeto contínuo** mudam a cada ano. Eles estão na pasta da sua turma, no arquivo `turmas/<ano>/atividades/aula-05.md`. A lista de turmas fica em [`turmas/`](../turmas/README.md).

---

## 6. Gabarito comentado

**F1.** a) O `<li>` da **Lia**: é o primeiro com a classe `jogador`. b) O `<li>` do **Davi**: um elemento pode ter várias classes, e `.lider` combina com ele. c) `3`. d) `null`: o id é `titulo`, com t minúsculo, e os seletores diferenciam maiúsculas.

**F2.** O `<script>` está no `<head>`, então roda **antes** de o navegador criar o `<p id="placar">`. O `querySelector` não encontra nada e devolve `null`. Correção: mover o `<script>` para o fim do `<body>`:

```html
<body>
  <p id="placar">0</p>
  <script src="main.js"></script>
</body>
```

(Outra solução é escrever `<script src="main.js" defer></script>` no `<head>`: o `defer` manda o navegador esperar a página toda antes de rodar o script.)

**F3.**

```js
seguir.addEventListener('click', () => {
  seguir.classList.toggle('seguindo');
  seguir.textContent = seguir.classList.contains('seguindo') ? 'Seguindo' : 'Seguir';
});
```

**F4.** a) Aparece literalmente `<b>Top 3</b>`, com os sinais de menor e maior: o `textContent` trata tudo como texto. b) Aparece **Top 3** em negrito: o `innerHTML` interpreta o HTML. Para texto vindo do usuário, use sempre a forma (a).

**F5.** Caio, Beto, Ana. O `prepend` coloca cada novo item no **começo**: primeiro entra Ana; depois Beto entra antes dela; por fim, Caio entra antes de todos.

---

[← Aula 4](aula-04-condicionais.md) · [Sumário](README.md) · [Aula 6 →](aula-06-eventos-e-formularios.md)
