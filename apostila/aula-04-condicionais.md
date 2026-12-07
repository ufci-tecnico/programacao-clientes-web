[← Aula 3](aula-03-tipos-de-dados.md) · [Sumário](README.md) · [Aula 5 →](aula-05-dom.md)

# Aula 4 — Tomando decisões: condicionais

**Nesta aula você vai aprender a:**

- comparar valores e combinar condições com `&&`, `||` e `!`;
- decidir o que o programa faz com `if`, `else if` e `else`;
- escrever faixas de valores (como descontos e medalhas) sem buracos nem sobreposições;
- usar o retorno antecipado para deixar as funções mais limpas;
- escolher entre muitas opções com `switch`;
- escrever decisões curtas com o operador ternário;
- entender quais valores o JavaScript considera "verdadeiros" e "falsos".

---

## 1. Introdução e analogia

### O programa também escolhe caminhos

Num jogo, a todo momento o programa toma decisões: **se** a vida chegou a zero, aparece "Game over"; **se** você pegou 100 moedas, ganha uma vida extra; **senão**, o jogo continua. Num semáforo: **se** está verde, siga; **se** está amarelo, atenção; **senão**, pare.

Sem decisões, um programa faria sempre a mesma coisa. Com elas, ele reage ao que acontece.

### Onde as decisões aparecem

- O app de delivery mostra **frete grátis** se o pedido passar de um valor.
- O streaming bloqueia um filme **se** o perfil for infantil.
- O cadastro mostra "senha fraca" **se** a senha tiver menos de 8 caracteres.
- A loja do jogo libera o item **se** você tiver moedas suficientes **e** o nível mínimo.

> 🧩 **Vindo do C:** a boa notícia: `if`, `else`, `else if`, `switch`, `&&`, `||`, `!` e o ternário `? :` funcionam **exatamente** como em C. A diferença é que no JavaScript a comparação de igualdade é `===` (Aula 3) e existe a ideia de valores *truthy* e *falsy* (seção 2.7).

---

## 2. Explicação passo a passo

### 2.1 Comparações

Uma comparação faz uma pergunta e responde com `true` ou `false`:

| Operador | Pergunta | Exemplo | Resultado |
| --- | --- | --- | --- |
| `===` | é igual? | `vidas === 0` (com `vidas = 3`) | `false` |
| `!==` | é diferente? | `vidas !== 0` | `true` |
| `>` | é maior? | `moedas > 100` (com `moedas = 120`) | `true` |
| `>=` | é maior ou igual? | `idade >= 18` (com `idade = 18`) | `true` |
| `<` | é menor? | `tempo < 30` (com `tempo = 30`) | `false` |
| `<=` | é menor ou igual? | `tempo <= 30` | `true` |

> ⚠️ **Atenção:** comparar textos com `<` e `>` compara pela ordem dos caracteres, e não pelo valor: `'10' < '9'` dá `true`, porque o caractere `'1'` vem antes do `'9'`. Converta os valores dos campos com `Number()` antes de comparar.

### 2.2 Combinando condições: `&&`, `||` e `!`

| Operador | Nome | É verdadeiro quando… | Exemplo |
| --- | --- | --- | --- |
| `&&` | E | **as duas** condições são verdadeiras | `moedas >= 50 && nivel >= 10` |
| `\|\|` | OU | **pelo menos uma** é verdadeira | `idade < 18 \|\| ehEstudante` |
| `!` | NÃO | a condição é falsa | `!temConta` |

```js
const moedas = 80;
const nivel = 7;

console.log(moedas >= 50 && nivel >= 10);   // false — tem moedas, mas não tem o nível
console.log(moedas >= 50 || nivel >= 10);   // true  — basta uma
console.log(!(nivel >= 10));                // true  — "não tem o nível"
```

### 2.3 `if`, `else if` e `else`

```js
const vida = 0;

if (vida === 0) {
  console.log('Game over');           // roda só se a condição for verdadeira
} else if (vida < 20) {
  console.log('Cuidado: vida baixa');
} else {
  console.log('Siga em frente');      // roda se nenhuma condição acima foi verdadeira
}
```

O JavaScript testa as condições **de cima para baixo** e executa **só o primeiro bloco** cuja condição for verdadeira. Os outros são pulados.

> 💡 **Dica do Prof:** use sempre as chaves `{ }`, mesmo com uma linha só. Sem chaves, é muito fácil acrescentar uma segunda linha achando que ela está dentro do `if`, quando não está.

### 2.4 Faixas de valores: a ordem importa

Muitas regras de negócio são **faixas**: desconto por quantidade, medalha por tempo, rank por pontos. Para escrever faixas sem erro:

1. Ordene as faixas, da mais exigente para a menos exigente (ou o contrário), sem pular nenhuma.
2. Em cada `else if`, teste **só o limite** que falta: o anterior já foi conferido.
3. Confira os **valores de fronteira** (exatamente 25, exatamente 30…), onde mora a diferença entre `<` e `<=`.

```js
function medalha(minutos) {
  if (minutos <= 25) {
    return 'ouro';
  } else if (minutos <= 30) {     // aqui já se sabe que minutos > 25
    return 'prata';
  } else if (minutos <= 35) {
    return 'bronze';
  } else {
    return 'participação';
  }
}
```

Se a ordem fosse invertida (`<= 35` primeiro), quem correu em 20 minutos ganharia bronze: a primeira condição verdadeira encerra a decisão.

### 2.5 Retorno antecipado

Dentro de uma função, um `return` encerra a função na hora. Use isso para tratar primeiro os **casos de erro**, e deixar o caso normal limpo no fim:

```js
function avaliarSenha(senha) {
  if (senha === '') {
    return 'Digite uma senha.';           // sai da função aqui
  }
  if (senha.length < 8) {
    return 'Senha fraca: use 8 caracteres ou mais.';
  }
  return 'Senha ok!';                     // só chega aqui quem passou pelas duas conferências
}
```

Sem o retorno antecipado, seria preciso encaixar um `if` dentro do outro. Com ele, cada regra fica numa linha e a leitura vai de cima para baixo.

### 2.6 `switch`: uma escolha entre muitas opções fixas

Quando a decisão depende de **um único valor** que pode ser uma de várias opções fixas, o `switch` fica mais limpo que uma escada de `else if`:

```js
function promocaoDoDia(dia) {
  switch (dia) {
    case 'segunda':
      return 'Frete grátis';
    case 'quarta':
    case 'quinta':                     // dois casos com a mesma resposta
      return '2 lanches pelo preço de 1';
    case 'sexta':
      return '20% em pizzas';
    default:                           // nenhum caso combinou
      return 'Sem promoção hoje';
  }
}
```

O `switch` compara com `===`. Fora de uma função (sem `return`), cada `case` precisa terminar com `break`; senão, o programa continua executando o caso de baixo.

```js
let mensagem;
switch (dia) {
  case 'sabado':
  case 'domingo':
    mensagem = 'Bom fim de semana!';
    break;                             // sem o break, também executaria o default
  default:
    mensagem = 'Bons estudos!';
}
```

### 2.7 Valores *truthy* e *falsy*

Dentro de um `if`, o JavaScript aceita qualquer valor, e não só `true` ou `false`. Ele converte o valor para verdadeiro ou falso. São **falsos** (*falsy*) só estes seis valores:

| Valor *falsy* | O que é |
| --- | --- |
| `false` | o próprio falso |
| `0` | o número zero |
| `''` | o texto vazio |
| `null` | vazio de propósito |
| `undefined` | sem valor |
| `NaN` | conta que não deu número |

**Todo o resto** é verdadeiro (*truthy*), inclusive `'0'`, `' '` (um espaço) e `'false'`, que são textos não vazios.

```js
const apelido = '';
if (apelido) {
  console.log(`Olá, ${apelido}`);
} else {
  console.log('Escolha um apelido.');   // '' é falsy: cai aqui
}
```

> ⚠️ **Atenção:** `if (quantidade)` é falso quando a quantidade é `0`, mesmo que zero seja um valor válido! Quando o zero importa, compare de forma explícita: `if (quantidade === 0)` ou `if (Number.isNaN(quantidade))`.

### 2.8 O operador ternário

Para escolher entre **dois valores** numa linha só:

```js
const vidas = 1;
const texto = vidas === 1 ? '1 vida' : `${vidas} vidas`;
//            condição      ? valor se verdadeiro : valor se falso
console.log(texto);   // 1 vida
```

Use o ternário só para decisões curtas. Se precisar de mais de duas opções, volte para o `if`.

---

## 3. Exemplos práticos comentados

### Exemplo 1 — Medalhas do app de corrida

```js
function medalha(minutos) {
  if (minutos <= 0 || Number.isNaN(minutos)) {   // primeiro, os casos inválidos
    return 'tempo inválido';
  }
  if (minutos <= 25) {
    return 'ouro';
  }
  if (minutos <= 30) {          // como cada if tem return, nem precisa do else
    return 'prata';
  }
  if (minutos <= 35) {
    return 'bronze';
  }
  return 'participação';
}

console.log(medalha(22));       // ouro
console.log(medalha(25));       // ouro — fronteira: <= inclui o 25
console.log(medalha(25.5));     // prata
console.log(medalha(40));       // participação
console.log(medalha(-3));       // tempo inválido
```

**Saída:**

```text
ouro
ouro
prata
participação
tempo inválido
```

### Exemplo 2 — Meia-entrada no cinema

Têm direito a meia-entrada: quem tem menos de 18 anos, quem tem 60 anos ou mais, e estudantes com carteirinha.

```js
function precoDoIngresso(precoInteiro, idade, ehEstudante) {
  const temMeia = idade < 18 || idade >= 60 || ehEstudante;   // basta uma das condições
  return temMeia ? precoInteiro / 2 : precoInteiro;
}

console.log(precoDoIngresso(40, 15, false));   // 20 — menor de 18
console.log(precoDoIngresso(40, 30, true));    // 20 — estudante
console.log(precoDoIngresso(40, 30, false));   // 40 — não tem direito
console.log(precoDoIngresso(40, 60, false));   // 20 — 60 anos já tem direito
```

**Saída:**

```text
20
20
40
20
```

Guardar a condição numa variável com nome (`temMeia`) deixa a regra legível, quase como uma frase.

### Exemplo 3 — Promoção do dia, na página

**`index.html`** (trecho)

```html
<select id="dia">
  <option value="segunda">Segunda</option>
  <option value="quarta">Quarta</option>
  <option value="sexta">Sexta</option>
  <option value="domingo">Domingo</option>
</select>
<button id="ver" type="button">Ver promoção</button>
<p id="promo"></p>
```

**`main.js`**

```js
function promocaoDoDia(dia) {
  switch (dia) {
    case 'segunda':
      return 'Frete grátis';
    case 'quarta':
    case 'quinta':
      return '2 lanches pelo preço de 1';
    case 'sexta':
      return '20% em pizzas';
    default:
      return 'Sem promoção hoje';
  }
}

const seletor = document.querySelector('#dia');
const promo = document.querySelector('#promo');

document.querySelector('#ver').addEventListener('click', () => {
  promo.textContent = promocaoDoDia(seletor.value);   // o value do <select> é o value da opção escolhida
});
```

**O que aparece:** escolhendo **Quarta** e clicando no botão, a página mostra `2 lanches pelo preço de 1`. Com **Domingo**, mostra `Sem promoção hoje`.

---

## 4. Exercícios de fixação

Responda no caderno ou teste no console. As respostas estão no [gabarito](#6-gabarito-comentado).

**F1. Preveja a saída.**

```js
const pontos = 750;
if (pontos >= 1000) {
  console.log('Diamante');
} else if (pontos >= 500) {
  console.log('Ouro');
} else if (pontos >= 100) {
  console.log('Prata');
} else {
  console.log('Bronze');
}
```

**F2. Encontre o erro.** A função deveria dar "Diamante" para 1500 pontos, mas dá "Prata". Por quê? Corrija.

```js
function rank(pontos) {
  if (pontos >= 100) {
    return 'Prata';
  } else if (pontos >= 500) {
    return 'Ouro';
  } else if (pontos >= 1000) {
    return 'Diamante';
  }
  return 'Bronze';
}
```

**F3. Complete com `switch`.** A função recebe a cor do semáforo e devolve a ação: `'verde'` → `'Siga'`, `'amarelo'` → `'Atenção'`, `'vermelho'` → `'Pare'`; qualquer outra coisa → `'Semáforo com defeito'`.

**F4. *Truthy* ou *falsy*?** Diga se cada `if` executa ou não:

- a) `if ('0')`
- b) `if (0)`
- c) `if ('')`
- d) `if (' ')`
- e) `if (null)`

**F5. Reescreva com ternário.**

```js
let status;
if (online) {
  status = 'Online agora';
} else {
  status = 'Visto por último hoje';
}
```

---

## 5. Atividades da sua turma

Os **problemas complementares** desta aula e o **ticket do projeto contínuo** mudam a cada ano. Eles estão na pasta da sua turma, no arquivo `turmas/<ano>/atividades/aula-04.md`. A lista de turmas fica em [`turmas/`](../turmas/README.md).

---

## 6. Gabarito comentado

**F1.** `Ouro`. 750 não é `>= 1000`, mas é `>= 500`. Como essa é a primeira condição verdadeira, as de baixo nem são testadas.

**F2.** A primeira condição, `pontos >= 100`, já é verdadeira para 1500, e a função para ali. As faixas mais exigentes precisam vir **primeiro**:

```js
function rank(pontos) {
  if (pontos >= 1000) {
    return 'Diamante';
  } else if (pontos >= 500) {
    return 'Ouro';
  } else if (pontos >= 100) {
    return 'Prata';
  }
  return 'Bronze';
}
```

**F3.**

```js
function acao(cor) {
  switch (cor) {
    case 'verde':
      return 'Siga';
    case 'amarelo':
      return 'Atenção';
    case 'vermelho':
      return 'Pare';
    default:
      return 'Semáforo com defeito';
  }
}
```

Como cada `case` tem `return`, não é preciso `break`: o `return` já encerra a função.

**F4.** a) executa: `'0'` é um texto **não vazio**. b) não executa: `0` é *falsy*. c) não executa: texto vazio. d) executa: um espaço é um caractere, então o texto não é vazio. e) não executa.

**F5.**

```js
const status = online ? 'Online agora' : 'Visto por último hoje';
```

Repare que, com o ternário, a variável pode ser `const`: ela recebe o valor uma vez só.

---

[← Aula 3](aula-03-tipos-de-dados.md) · [Sumário](README.md) · [Aula 5 →](aula-05-dom.md)
