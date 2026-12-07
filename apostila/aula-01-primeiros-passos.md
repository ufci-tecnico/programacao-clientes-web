[← Introdução](00-introducao.md) · [Sumário](README.md) · [Aula 2 →](aula-02-textos-e-funcoes.md)

# Aula 1 — Primeiros passos: o JavaScript entra na página

**Nesta aula você vai aprender a:**

- explicar o papel do HTML, do CSS e do JavaScript numa página;
- rodar código JavaScript no console do navegador e no terminal, com o Node;
- guardar valores em variáveis com `let` e `const`;
- fazer contas com os operadores aritméticos;
- criar funções com parâmetros e `return`;
- fazer a página reagir a um clique, mudando um texto na tela.

---

## 1. Introdução e analogia

### A página é uma casa

Pense numa casa. Primeiro alguém levanta as **paredes, as portas e as janelas**. Depois vem a **pintura**, o piso, a decoração. Por último, a **parte elétrica**: é ela que faz a luz acender quando você aperta o interruptor e a campainha tocar quando alguém chega.

Uma página da web funciona igual:

| Parte da casa | Linguagem | O que faz na página | Exemplo |
| --- | --- | --- | --- |
| Paredes, portas, janelas | **HTML** | A **estrutura**: títulos, parágrafos, campos, botões | `<button>Curtir</button>` |
| Pintura e decoração | **CSS** | A **aparência**: cores, tamanhos, posições | `button { background: red; }` |
| Parte elétrica | **JavaScript** | O **comportamento**: o que acontece quando você clica, digita ou rola a tela | Contar uma curtida a cada clique |

Você já conhece as duas primeiras do ano passado, em Design Web. Agora chegou a hora da parte elétrica.

### Onde você já viu JavaScript

Praticamente toda página que você usa tem JavaScript:

- o coração que fica vermelho quando você curte um post, **sem a página recarregar**;
- o contador "3 pessoas estão digitando…" num chat;
- o aviso "senha fraca" que aparece enquanto você digita a senha num cadastro;
- o carrinho do aplicativo de delivery que soma o total a cada item que você coloca.

Tudo isso é JavaScript rodando **dentro do seu navegador**, no seu celular ou computador. Por isso a nossa disciplina se chama Programação de **Clientes** Web: o "cliente" é o navegador.

> 🧩 **Vindo do C:** em C, você escrevia o programa, compilava com o `gcc` e rodava no terminal. O JavaScript não precisa ser compilado por você: o navegador lê o código e já executa. E a lógica que você aprendeu (variáveis, contas, `if`, laços, funções) continua valendo quase igual.

---

## 2. Explicação passo a passo

### 2.1 Onde o JavaScript roda: o console

Todo navegador tem um "laboratório" escondido, as **Ferramentas do Desenvolvedor** (*DevTools*). Para abrir:

1. Abra qualquer página no Chrome, no Edge ou no Firefox.
2. Aperte **F12** (ou clique com o botão direito na página e escolha **Inspecionar**).
3. Clique na aba **Console**.

O console é um **bloco de rascunho** de JavaScript: você digita uma linha, aperta Enter e vê o resultado na hora. Experimente:

```js
2 + 3          // o console mostra: 5
10 * 4         // 40
'Olá' + '!'    // 'Olá!'
```

> 💡 **Dica do Prof:** no console, a seta para cima ↑ traz de volta a última linha que você digitou. Muito útil para corrigir um erro sem digitar tudo de novo.

### 2.2 Escrevendo no console: `console.log`

Dentro de um arquivo `.js`, o resultado das contas não aparece sozinho. Para ver um valor, use `console.log`, o "`printf` do JavaScript":

```js
console.log('Bem-vindo à Friburgo Dev Jr.');  // mostra um texto
console.log(2026 + 1);                         // mostra 2027
console.log('Ano:', 2027);                     // mostra dois valores separados por espaço: Ano: 2027
```

Os textos ficam entre aspas, simples (`'...'`) ou duplas (`"..."`). Na nossa turma usamos **aspas simples**, que é o padrão do repositório.

Os **comentários** funcionam como em C: `//` comenta até o fim da linha, e `/* ... */` comenta um trecho com várias linhas. O computador ignora os comentários; eles servem para quem lê o código.

### 2.3 Ligando o JavaScript à página

O JavaScript fica num arquivo separado, por exemplo `main.js`, ligado ao HTML pela etiqueta `<script>`:

```html
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <title>Minha primeira página com JS</title>
  </head>
  <body>
    <h1>Olá!</h1>
    <p id="mensagem">Este texto vai mudar.</p>

    <script src="main.js"></script>   <!-- liga o arquivo main.js, no fim do body -->
  </body>
</html>
```

> ⚠️ **Atenção:** coloque o `<script>` **no fim do `<body>`**, depois dos elementos da página. O navegador lê o HTML de cima para baixo. Se o script vier antes do `<p id="mensagem">`, ele vai procurar um parágrafo que ainda não existe.

Para ver o resultado, abra o `index.html` no navegador (um duplo clique serve) e deixe o console aberto com F12: é lá que aparecem os `console.log` e as mensagens de erro.

### 2.4 Rodando JavaScript no terminal: o Node

O JavaScript também roda **fora do navegador**, com um programa chamado **Node.js**. Ele já está instalado nos computadores do laboratório. É assim que rodamos os testes da turma (`npm test`) e também serve para testar funções rapidinho:

```bash
node media.js      # executa o arquivo media.js no terminal, como você fazia com ./media em C
```

No Node não existe página: nada de botões nem `document`. Só o `console.log` funciona. Use o Node para treinar **lógica e funções**, e o navegador quando precisar da **página**.

### 2.5 Variáveis: `let` e `const`

Uma **variável** é uma caixa com etiqueta onde você guarda um valor para usar depois. No JavaScript, você cria a caixa com uma de duas palavras:

| Palavra | Quando usar | Exemplo |
| --- | --- | --- |
| `const` | O valor **não vai mudar** depois de guardado | `const precoPocao = 35;` |
| `let` | O valor **vai mudar** ao longo do programa | `let vidas = 3;` |

```js
const nomeDoJogo = 'Aventura na Serra';  // não muda: const
let pontos = 0;                           // vai mudar: let

pontos = pontos + 10;   // agora pontos vale 10
pontos = pontos + 5;    // agora vale 15
console.log(pontos);    // 15
```

**Regra da fábrica:** comece sempre com `const`. Só troque para `let` se você precisar mudar o valor depois.

> 🧩 **Vindo do C:** em C você escrevia o tipo da variável (`int pontos = 0;`). No JavaScript, **não existe tipo na declaração**: a mesma palavra `let` serve para número, texto ou qualquer outra coisa. O tipo vem do valor guardado. A Aula 3 fala só sobre isso.

> ⚠️ **Atenção:** você vai encontrar código antigo na internet usando `var`. É o jeito de antes de 2015, que causa erros difíceis de achar. Na nossa turma, **nunca use `var`**: o ESLint do repositório reclama.

**Nomes de variáveis.** Use o padrão *camelCase*: palavras juntas, a primeira minúscula e as outras começando com maiúscula (`precoPocao`, `totalDeCurtidas`, `nomeDoCliente`). Use nomes que dizem o que a caixa guarda: `quantidadeDePecas` é muito melhor que `q` ou `x`. Acentos funcionam, mas evite: alguns teclados e ferramentas se atrapalham com eles.

### 2.6 Fazendo contas: os operadores aritméticos

| Operador | Faz | Exemplo | Resultado |
| --- | --- | --- | --- |
| `+` | soma | `7 + 3` | `10` |
| `-` | subtração | `7 - 3` | `4` |
| `*` | multiplicação | `7 * 3` | `21` |
| `/` | divisão | `7 / 2` | `3.5` |
| `%` | resto da divisão | `7 % 3` | `1` |
| `**` | potência | `2 ** 10` | `1024` |

A ordem das contas é a da matemática: primeiro `**`, depois `*`, `/` e `%`, por último `+` e `-`. Use parênteses para mudar a ordem: `(2 + 3) * 4` dá `20`, e `2 + 3 * 4` dá `14`.

> 🧩 **Vindo do C:** em C, `7 / 2` com dois `int` dava `3`. No JavaScript dá **`3.5`**, porque todo número é do mesmo tipo e a divisão nunca corta as casas decimais. Quer só a parte inteira? Use `Math.floor(7 / 2)`, que dá `3`.

Alguns atalhos que você vai ver muito:

```js
let xp = 100;
xp += 50;   // o mesmo que xp = xp + 50  → 150
xp -= 30;   // o mesmo que xp = xp - 30  → 120
xp *= 2;    // o mesmo que xp = xp * 2   → 240
xp++;       // soma 1                     → 241
```

E três funções prontas do `Math` para arredondar:

```js
Math.floor(4.9);   // 4  — arredonda sempre para baixo
Math.ceil(4.1);    // 5  — arredonda sempre para cima
Math.round(4.5);   // 5  — arredonda para o inteiro mais próximo
```

> 💡 **Dica do Prof:** para arredondar com **uma casa decimal**, multiplique por 10, arredonde e divida por 10: `Math.round(5.6666 * 10) / 10` dá `5.7`. Com duas casas, use 100.

### 2.7 Funções: receitas que você escreve uma vez

Uma **função** é como uma receita de bolo: você escreve o modo de fazer uma vez e usa quantas vezes quiser, trocando só os ingredientes.

```js
function dobro(numero) {    // "function", o nome, e os parâmetros entre parênteses
  return numero * 2;        // return devolve o resultado para quem chamou
}

console.log(dobro(4));      // 8  — chamou a receita com o ingrediente 4
console.log(dobro(21));     // 42
```

As partes de uma função:

- **nome** (`dobro`): um verbo ou uma ação, em camelCase: `calcularTotal`, `formatarNome`, `contarCurtidas`;
- **parâmetros** (`numero`): os "ingredientes" que a função recebe, separados por vírgula;
- **corpo**: o código entre `{ }`;
- **`return`**: devolve o resultado e encerra a função.

> 🧩 **Vindo do C:** compare `int dobro(int numero) { return numero * 2; }` com `function dobro(numero) { return numero * 2; }`. Sai o tipo de retorno e o tipo do parâmetro, entra a palavra `function`. O resto é igual.

> ⚠️ **Atenção:** esqueceu o `return`? A função faz a conta e **joga o resultado fora**. Quem chamou recebe `undefined` ("indefinido"), o jeito do JavaScript dizer "não veio nada".

**Por que usar funções?** Imagine que a conta da média aparece em dez lugares do sistema e o professor muda a regra. Com uma função, você corrige **num lugar só**. É por isso que a turma inteira vai construir uma **caixa de ferramentas** cheia de funções que todos reaproveitam.

### 2.8 Primeiro contato com a página

Até aqui, tudo apareceu no console. Mas o aluno da fábrica quer ver a **página** mudar. Para isso, o JavaScript precisa de três coisas:

**1. Encontrar um elemento da página** com `document.querySelector`. O `#` indica que estamos procurando pelo `id`, igual ao CSS:

```js
const mensagem = document.querySelector('#mensagem');  // acha o <p id="mensagem">
```

**2. Mudar o texto do elemento** com `textContent`:

```js
mensagem.textContent = 'O JavaScript mudou este texto!';
```

**3. Esperar um clique** com `addEventListener`. Você entrega ao botão um trecho de código para ele rodar **quando** for clicado:

```js
const botao = document.querySelector('#botao');

botao.addEventListener('click', () => {    // "quando clicar, rode o que está entre { }"
  mensagem.textContent = 'Você clicou!';
});
```

O `() => { ... }` é uma função escrita de um jeito mais curto, sem nome. Por enquanto, leia assim: **"quando acontecer o clique, faça isto"**. A Aula 10 explica esse formato em detalhe, e as Aulas 5 e 6 aprofundam a página e os cliques.

Para ler o que a pessoa digitou num campo `<input>`, use `.value`:

```js
const campoNome = document.querySelector('#nome');
console.log(campoNome.value);   // o texto que está escrito no campo
```

> ⚠️ **Atenção:** o `.value` de um campo é sempre **texto**, mesmo que a pessoa digite números. Para fazer contas, converta com `Number()`: `Number(campoMoedas.value)`. Sem isso, `'10' + 5` vira `'105'`! A Aula 3 explica por quê.

---

## 3. Exemplos práticos comentados

### Exemplo 1 — A média do bimestre (de C para JavaScript)

No ano passado você fez um programa em C que calculava a média de três notas. Veja a mesma ideia em JavaScript, para rodar no terminal com `node media.js`:

```js
// media.js — calcula a média de três notas

function media(nota1, nota2, nota3) {    // a função recebe três notas
  const soma = nota1 + nota2 + nota3;    // const: a soma não muda dentro da função
  return soma / 3;                       // devolve a média para quem chamou
}

function arredondar1Casa(numero) {             // uma função pode ajudar a outra
  return Math.round(numero * 10) / 10;         // ×10, arredonda, ÷10 → uma casa decimal
}

const mediaAna = media(7, 8, 9);               // chama a função e guarda o resultado
const mediaBeto = media(5, 6, 6);

console.log('Ana:', mediaAna);                       // a média exata
console.log('Beto:', mediaBeto);                     // a média exata, com muitas casas
console.log('Beto:', arredondar1Casa(mediaBeto));    // a mesma média, com uma casa
```

**Saída no terminal:**

```text
Ana: 8
Beto: 5.666666666666667
Beto: 5.7
```

Repare que `media` e `arredondar1Casa` são funções separadas, cada uma com **um só trabalho**. Esse é o espírito da caixa de ferramentas.

### Exemplo 2 — A barra de XP de um jogo

Num jogo, cada missão vale 150 pontos de experiência (XP), e a cada 1.000 XP o personagem sobe de nível. Vamos calcular o nível e quanto falta para o próximo:

```js
const XP_POR_NIVEL = 1000;     // regra fixa do jogo: const
const xpPorMissao = 150;       // cada missão vale 150 XP

let xp = 2050;                 // o XP atual vai mudar: let
xp += xpPorMissao;             // completou uma missão: 2050 + 150 = 2200
xp += xpPorMissao;             // completou outra: 2350

function calcularNivel(xpTotal) {
  return Math.floor(xpTotal / XP_POR_NIVEL) + 1;   // 2350 / 1000 = 2.35 → 2 → nível 3
}

function xpQueFalta(xpTotal) {
  return XP_POR_NIVEL - (xpTotal % XP_POR_NIVEL);  // o resto (350) mostra o quanto já andou no nível
}

console.log('XP:', xp);
console.log('Nível:', calcularNivel(xp));
console.log('Faltam', xpQueFalta(xp), 'XP para o próximo nível');
```

**Saída no console:**

```text
XP: 2350
Nível: 3
Faltam 650 XP para o próximo nível
```

> 💡 **Dica do Prof:** nomes em MAIÚSCULAS com `_`, como `XP_POR_NIVEL`, são um costume do mercado para **regras fixas** do programa. Quem lê já sabe: "esse valor nunca muda".

### Exemplo 3 — O botão de curtir

Agora com página. Cada clique no botão soma uma curtida e atualiza o texto.

**`index.html`**

```html
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <title>Curtir</title>
  </head>
  <body>
    <h1>Foto do pôr do sol em Nova Friburgo</h1>
    <button id="curtir" type="button">❤️ Curtir</button>
    <p id="contador">Curtidas: 0</p>

    <script src="main.js"></script>
  </body>
</html>
```

**`main.js`**

```js
const botaoCurtir = document.querySelector('#curtir');   // acha o botão pelo id
const contador = document.querySelector('#contador');     // acha o parágrafo do contador

let curtidas = 0;                                         // começa em zero e vai mudar: let

botaoCurtir.addEventListener('click', () => {             // quando o botão for clicado...
  curtidas = curtidas + 1;                                // ...soma uma curtida
  contador.textContent = 'Curtidas: ' + curtidas;         // ...e escreve o novo valor na página
  console.log('Nova curtida! Total:', curtidas);          // e deixa um recado no console
});
```

**O que aparece:** a cada clique no botão, o parágrafo muda para `Curtidas: 1`, `Curtidas: 2`, `Curtidas: 3`… sem a página recarregar. No console aparece `Nova curtida! Total: 1`, depois `Total: 2`, e assim por diante.

Repare que `curtidas` foi criada **fora** do `addEventListener`. Se ela fosse criada dentro, voltaria a zero a cada clique.

---

## 4. Exercícios de fixação

Responda no caderno ou teste no console. As respostas estão no [gabarito](#6-gabarito-comentado).

**F1. Preveja a saída.** O que aparece no console?

```js
let a = 10;
a = a + 5;
a *= 2;
console.log(a);
console.log(a % 7);
console.log(7 / 2);
```

**F2. Encontre o erro.** O código abaixo dá erro no console. Qual é o erro e como corrigir?

```js
const vidas = 3;
vidas = vidas - 1;
console.log('Vidas restantes:', vidas);
```

**F3. Complete a função.** Complete `area` para que devolva a área de um retângulo.

```js
function area(base, altura) {
  ______________________
}

console.log(area(3, 4));   // deve mostrar 12
console.log(area(10, 2));  // deve mostrar 20
```

**F4. Cadê o resultado?** Por que o código abaixo mostra `undefined` em vez de `5`? Corrija.

```js
function somar(a, b) {
  a + b;
}

console.log(somar(2, 3));
```

**F5. O que aparece na página?** Depois que o script roda, qual texto fica no parágrafo?

```html
<p id="placar">Gols: 0</p>
<script>
  const placar = document.querySelector('#placar');
  const golsPorTempo = 3;
  placar.textContent = 'Gols: ' + golsPorTempo * 2;
</script>
```

---

## 5. Atividades da sua turma

Os **problemas complementares** desta aula e o **ticket do projeto contínuo** mudam a cada ano. Eles estão na pasta da sua turma, no arquivo `turmas/<ano>/atividades/aula-01.md`. Entregue os problemas em `turmas/<ano>/alunos/<seu-usuario>/atividades/aula-01/`, como explica a [Parte 5 da Introdução](00-introducao.md#parte-5--como-entregar-os-problemas-complementares). A lista de turmas fica em [`turmas/`](../turmas/README.md).

## 6. Gabarito comentado

### Exercícios de fixação

**F1.**

```text
30
2
3.5
```

`a` começa em 10, vira 15 com `a + 5` e depois 30 com `a *= 2`. O resto de 30 dividido por 7 é 2 (7 × 4 = 28, e sobram 2). E `7 / 2` dá `3.5` porque, no JavaScript, a divisão não corta as casas decimais.

**F2.** O console mostra `Uncaught TypeError: Assignment to constant variable.`, que quer dizer "atribuição a uma variável constante". `vidas` foi criada com `const`, então não pode receber outro valor. Como as vidas mudam durante o jogo, a variável deve ser criada com `let`:

```js
let vidas = 3;
vidas = vidas - 1;
console.log('Vidas restantes:', vidas);   // Vidas restantes: 2
```

**F3.**

```js
function area(base, altura) {
  return base * altura;
}
```

Sem o `return`, a conta seria feita e jogada fora.

**F4.** Falta o `return`. A função calcula `a + b`, mas não devolve o resultado, e uma função sem `return` devolve `undefined`. Correção:

```js
function somar(a, b) {
  return a + b;
}

console.log(somar(2, 3));   // 5
```

**F5.** O parágrafo mostra **`Gols: 6`**. A multiplicação acontece antes da junção com o texto, porque `*` vem antes de `+` na ordem das operações: primeiro `3 * 2 = 6`, depois `'Gols: ' + 6`. Se a conta fosse uma soma, por exemplo `'Gols: ' + 3 + 3`, o resultado seria `Gols: 33`! A Aula 3 explica essa pegadinha.

---

[← Introdução](00-introducao.md) · [Sumário](README.md) · [Aula 2 →](aula-02-textos-e-funcoes.md)
