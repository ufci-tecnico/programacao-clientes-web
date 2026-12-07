[← Aula 2](aula-02-textos-e-funcoes.md) · [Sumário](README.md) · [Aula 4 →](aula-04-condicionais.md)

# Aula 3 — Tipos de dados

**Nesta aula você vai aprender a:**

- reconhecer os tipos básicos do JavaScript e descobrir o tipo de um valor com `typeof`;
- entender por que `'5' + 3` dá `'53'` (a **coerção** de tipos) e se proteger dela;
- usar sempre `===` em vez de `==`;
- converter texto em número com `Number()` e checar o resultado com `Number.isNaN()`;
- formatar números, dinheiro, porcentagens e datas no padrão brasileiro.

---

## 1. Introdução e analogia

### Cada valor tem o seu tipo

Pense no armário de uma cozinha. Farinha vai num pote, ovos na caixa de ovos, leite na garrafa. Você até **consegue** colocar ovo na garrafa, mas a receita vai dar errado. Em programação também: cada valor é de um **tipo**, e cada tipo combina com certas operações.

| Tipo | O que guarda | Exemplos | Na vida real |
| --- | --- | --- | --- |
| `number` | números, inteiros ou com vírgula | `42`, `3.5`, `-10` | pontos, preço, idade |
| `string` | textos | `'Lia'`, `'22999998888'` | nome, telefone, CEP |
| `boolean` | verdadeiro ou falso | `true`, `false` | "aceito os termos", "está online" |
| `undefined` | "nunca recebeu valor" | `undefined` | um campo que ninguém preencheu ainda |
| `null` | "vazio de propósito" | `null` | "sem foto de perfil" |

### Onde isso dá problema

Você já viu um site dizer que o total do carrinho é **R$ 105** quando você comprou um item de 10 e outro de 5? Esse bug famoso acontece quando o programa trata números como **texto** e junta em vez de somar. Nesta aula você vai entender por que isso acontece e como evitar.

> 🧩 **Vindo do C:** em C, o compilador conferia os tipos (`int`, `float`, `char*`) antes de rodar e reclamava de mistura errada. O JavaScript **não declara tipos** e, quando você mistura, ele tenta "adivinhar" o que você quis. Às vezes acerta, às vezes cria bugs silenciosos. Por isso esta aula é tão importante.

---

## 2. Explicação passo a passo

### 2.1 Descobrindo o tipo: `typeof`

```js
typeof 42;          // 'number'
typeof 'Lia';       // 'string'
typeof true;        // 'boolean'
typeof undefined;   // 'undefined'
typeof null;        // 'object'   ← um erro antigo da linguagem, que nunca foi corrigido
typeof NaN;         // 'number'   ← "Not a Number" é… do tipo number
```

Use `typeof` no console sempre que um valor se comportar de um jeito estranho: muitas vezes ele é texto quando você achava que era número.

### 2.2 Números

No JavaScript, inteiros e números com vírgula são **do mesmo tipo**: `number`. O separador decimal no código é sempre o **ponto**: `3.5`, nunca `3,5`.

Três comportamentos para conhecer:

```js
0.1 + 0.2;          // 0.30000000000000004 — o computador guarda decimais em binário e erra na última casa
10 / 0;             // Infinity — não dá erro
'abc' * 2;          // NaN — "Not a Number": a conta não faz sentido
```

Para **dinheiro**, arredonde para centavos com `Math.round(valor * 100) / 100`:

```js
const desconto = 1747.5 * 0.05;               // 87.375
const emCentavos = Math.round(desconto * 100) / 100;
console.log(emCentavos);                       // 87.38
```

> ⚠️ **Atenção:** `toFixed(2)` também arredonda, mas devolve **texto**: `(87.375).toFixed(2)` é a string `'87.38'`. Use `toFixed` só no fim, para mostrar, nunca no meio das contas.

### 2.3 A coerção: quando o JavaScript "adivinha"

Quando uma operação recebe tipos diferentes, o JavaScript converte um deles sozinho. Isso se chama **coerção**. A regra que mais causa bugs:

- O `+` com **um texto de um dos lados vira junção de textos** (concatenação).
- Os outros operadores (`-`, `*`, `/`, `%`) **tentam transformar tudo em número**.

| Expressão | Resultado | Por quê |
| --- | --- | --- |
| `'5' + 3` | `'53'` | `+` com texto junta |
| `'5' - 3` | `2` | `-` só existe para números: converte `'5'` |
| `'5' * '2'` | `10` | os dois viram número |
| `3 + 4 + '5'` | `'75'` | da esquerda para a direita: `3 + 4 = 7`, depois `7 + '5'` junta |
| `'5' + 4 + 3` | `'543'` | começou com texto: junta tudo |
| `true + 1` | `2` | `true` vira `1` |
| `'abc' * 2` | `NaN` | `'abc'` não é número |

> ⚠️ **Atenção:** tudo o que vem de um campo da página (`input.value`) é **texto**, mesmo que a pessoa digite números. É de lá que vem o bug do carrinho: `'10' + '5'` dá `'105'`.

### 2.4 Comparando: `==` contra `===`

O `==` também faz coerção antes de comparar, com resultados que confundem até profissionais. O `===` compara **valor e tipo**, sem adivinhar nada.

| Comparação | Resultado |
| --- | --- |
| `'5' == 5` | `true` |
| `'5' === 5` | `false` |
| `0 == ''` | `true` |
| `0 === ''` | `false` |
| `null == undefined` | `true` |
| `null === undefined` | `false` |

**Regra da fábrica:** use **sempre** `===` e `!==` (diferente). O ESLint do repositório reclama do `==`.

> 💡 **Dica do Prof:** `NaN` é o único valor que é diferente de si mesmo: `NaN === NaN` dá `false`. Para saber se uma conta deu `NaN`, use `Number.isNaN(valor)`.

### 2.5 Convertendo de propósito

Em vez de deixar o JavaScript adivinhar, **converta você mesmo**, logo que o valor chega:

| Conversão | Resultado | Observação |
| --- | --- | --- |
| `Number('42')` | `42` | o jeito padrão |
| `Number(' 7 ')` | `7` | ignora espaços nas pontas |
| `Number('')` | `0` | ⚠️ campo vazio vira **zero**, não erro |
| `Number('12,5')` | `NaN` | a vírgula brasileira não é aceita |
| `Number('12,5'.replace(',', '.'))` | `12.5` | troque a vírgula por ponto antes |
| `Number('abc')` | `NaN` | não é número |
| `parseInt('12px')` | `12` | lê os dígitos do começo e para no que não é número |
| `parseFloat('3.75kg')` | `3.75` | o mesmo, com casas decimais |
| `String(42)` | `'42'` | número para texto |

Um jeito seguro de ler um número de um campo:

```js
const campoIdade = document.querySelector('#idade');

const texto = campoIdade.value.trim();             // o que a pessoa digitou, sem espaços
const idade = Number(texto.replace(',', '.'));     // aceita 12,5 e 12.5

if (texto === '' || Number.isNaN(idade)) {
  console.log('Digite um número válido.');
} else {
  console.log(`Ano que vem você terá ${idade + 1} anos.`);
}
```

### 2.6 `undefined` e `null`

```js
let apelido;                 // declarada, mas sem valor
console.log(apelido);        // undefined

let fotoDePerfil = null;     // vazio de propósito: "ainda não tem foto"
```

- `undefined` aparece **sozinho**: variável sem valor, parâmetro que ninguém passou, função sem `return`, posição que não existe (`'abc'[10]`).
- `null` é **você** quem coloca, para dizer "não tem nada aqui, e é de propósito".

### 2.7 Formatando para o Brasil

O computador guarda `1495.5`, mas o cliente quer ler **R$ 1.495,50**. O método `toLocaleString` formata números no padrão de um país; para o Brasil, use `'pt-BR'`.

```js
(1234.5).toLocaleString('pt-BR');                                         // '1.234,5'
(1495).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });   // 'R$ 1.495,00'
(0.125).toLocaleString('pt-BR', { style: 'percent', maximumFractionDigits: 1 });   // '12,5%'
(0.05).toLocaleString('pt-BR', { style: 'percent' });                    // '5%'
```

> ⚠️ **Atenção:** no texto `'R$ 1.495,00'`, o espaço depois do `R$` é um **espaço especial** que não quebra linha (o código dele é ` `). Na tela fica igual, mas `'R$ 1.495,00' === 'R$ 1.495,00'` digitado com espaço comum dá `false`. Nos testes, compare com `'R$ 1.495,00'`.

### 2.8 Datas

As datas têm um tipo próprio, criado com `new Date`:

```js
const hoje = new Date();                    // agora
const inicio = new Date(2027, 2, 18);       // 18 de MARÇO de 2027: os meses começam em 0!

inicio.toLocaleDateString('pt-BR');         // '18/03/2027'
inicio.getFullYear();                       // 2027
inicio.getMonth();                          // 2 — março (janeiro = 0)
inicio.getDate();                           // 18 — o dia do mês
```

Para somar dias, mude o dia do mês e deixe o JavaScript ajustar o mês sozinho:

```js
const validade = new Date(2027, 2, 18);
validade.setDate(validade.getDate() + 7);   // 18 + 7
validade.toLocaleDateString('pt-BR');       // '25/03/2027'
```

> ⚠️ **Atenção:** os campos `<input type="date">` devolvem texto no formato `'AAAA-MM-DD'`. E `new Date('2027-03-18')` cria a data à **meia-noite de Londres**, que no Brasil ainda é dia **17**! Por isso `new Date('2027-03-18').toLocaleDateString('pt-BR')` mostra `'17/03/2027'`. Para evitar, acrescente a hora: `new Date('2027-03-18T00:00')`.

---

## 3. Exemplos práticos comentados

### Exemplo 1 — O bug do carrinho, e a correção

**`index.html`** (trecho)

```html
<input id="item1" value="10" />
<input id="item2" value="5" />
<button id="somar" type="button">Somar</button>
<p id="total"></p>
```

**`main.js`**

```js
const item1 = document.querySelector('#item1');
const item2 = document.querySelector('#item2');
const total = document.querySelector('#total');

document.querySelector('#somar').addEventListener('click', () => {
  const errado = item1.value + item2.value;                   // '10' + '5'
  const certo = Number(item1.value) + Number(item2.value);    // 10 + 5

  console.log(typeof item1.value, errado, certo);             // string 105 15
  total.textContent = `Total: ${certo}`;                      // Total: 15
});
```

**O que aparece:** no console, `string 105 15`. Na página, `Total: 15`. O `typeof` mostra o culpado: o valor do campo é `string`.

### Exemplo 2 — O recibo da loja do jogo

A loja de itens de um jogo mostra o recibo formatado para o Brasil.

```js
const preco = 59.7;                     // preço de um pacote de skins
const quantidade = 3;
const taxaDesconto = 0.1;               // 10%

const subtotal = Math.round(preco * quantidade * 100) / 100;          // 179.1
const desconto = Math.round(subtotal * taxaDesconto * 100) / 100;     // 17.91
const total = Math.round((subtotal - desconto) * 100) / 100;          // 161.19

const reais = (valor) => valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
// a linha acima cria uma função curta (arrow function); a Aula 10 explica esse formato

const data = new Date(2027, 2, 18).toLocaleDateString('pt-BR');

console.log(`Compra em ${data}`);
console.log(`Subtotal: ${reais(subtotal)}`);
console.log(`Desconto (${taxaDesconto.toLocaleString('pt-BR', { style: 'percent' })}): ${reais(desconto)}`);
console.log(`Total: ${reais(total)}`);
```

**Saída:**

```text
Compra em 18/03/2027
Subtotal: R$ 179,10
Desconto (10%): R$ 17,91
Total: R$ 161,19
```

Todas as contas usam **números**; a formatação só acontece na hora de mostrar. Se você formatasse antes, ficaria com textos como `'R$ 179,10'`, e não daria mais para fazer conta com eles.

### Exemplo 3 — Testando conversões no console

```js
const entradas = ['42', ' 7 ', '', '12,5', 'abc', '3.75kg'];

console.log(Number(entradas[0]), Number(entradas[1]), Number(entradas[2]));   // 42 7 0
console.log(Number(entradas[3]), Number(entradas[3].replace(',', '.')));      // NaN 12.5
console.log(Number(entradas[4]), parseFloat(entradas[5]));                    // NaN 3.75
console.log(Number.isNaN(Number(entradas[4])));                               // true
```

**Saída:**

```text
42 7 0
NaN 12.5
NaN 3.75
true
```

---

## 4. Exercícios de fixação

Responda no caderno ou teste no console. As respostas estão no [gabarito](#6-gabarito-comentado).

**F1. Qual o tipo?** Diga o que `typeof` devolve para cada valor:

- a) `'2027'`
- b) `2027`
- c) `false`
- d) `null`
- e) `Number('oi')`

**F2. Preveja a saída.**

```js
console.log('3' + 2);
console.log('3' - 2);
console.log('3' * '2');
console.log(1 + 2 + '3');
console.log('1' + 2 + 3);
```

**F3. Encontre o erro.** A pessoa digita `15` no campo e o programa mostra `Ano que vem você terá 151 anos.` Por quê? Corrija.

```js
const idade = document.querySelector('#idade').value;
console.log(`Ano que vem você terá ${idade + 1} anos.`);
```

**F4. `==` ou `===`?** Diga o resultado de cada comparação:

- a) `'10' == 10`
- b) `'10' === 10`
- c) `0 === ''`
- d) `NaN === NaN`

**F5. Formate.** Complete para mostrar `Saldo: R$ 1.250,50` no console.

```js
const saldo = 1250.5;
console.log(`Saldo: ${________________________}`);
```

---

## 5. Atividades da sua turma

Os **problemas complementares** desta aula e o **ticket do projeto contínuo** mudam a cada ano. Eles estão na pasta da sua turma, no arquivo `turmas/<ano>/atividades/aula-03.md`. A lista de turmas fica em [`turmas/`](../turmas/README.md).

---

## 6. Gabarito comentado

**F1.** a) `'string'`, porque está entre aspas. b) `'number'`. c) `'boolean'`. d) `'object'`, o erro antigo da linguagem (seção 2.1). e) `'number'`: `Number('oi')` dá `NaN`, e `NaN` é do tipo `number`.

**F2.**

```text
32
1
6
33
123
```

O `+` com texto junta (`'3' + 2` = `'32'`), mas `-` e `*` convertem para número. Em `1 + 2 + '3'`, a conta vai da esquerda para a direita: `1 + 2 = 3`, depois `3 + '3'` = `'33'`. Em `'1' + 2 + 3`, o primeiro `+` já é com texto: `'12'`, depois `'123'`.

**F3.** O `.value` é texto: `'15' + 1` junta e dá `'151'`. Converta antes de somar:

```js
const idade = Number(document.querySelector('#idade').value);
console.log(`Ano que vem você terá ${idade + 1} anos.`);   // ... terá 16 anos.
```

**F4.** a) `true`: o `==` converte o texto em número. b) `false`: tipos diferentes. c) `false`: número e texto. d) `false`: `NaN` nunca é igual a nada, nem a si mesmo. Use `Number.isNaN`.

**F5.**

```js
console.log(`Saldo: ${saldo.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`);
```

---

[← Aula 2](aula-02-textos-e-funcoes.md) · [Sumário](README.md) · [Aula 4 →](aula-04-condicionais.md)
