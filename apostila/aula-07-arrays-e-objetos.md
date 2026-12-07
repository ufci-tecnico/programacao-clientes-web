[← Aula 6](aula-06-eventos-e-formularios.md) · [Sumário](README.md) · [Aula 8 →](aula-08-lacos.md)

# Aula 7 — Arrays e objetos

**Nesta aula você vai aprender a:**

- guardar listas de valores em **arrays** e acessar cada item pela posição;
- acrescentar, tirar e procurar itens numa lista;
- guardar as informações de uma coisa num **objeto**, com campos que têm nome;
- montar arrays de objetos, a "planilha" de qualquer sistema;
- evitar a armadilha das **referências**, copiando arrays e objetos do jeito certo;
- transformar dados em texto e de volta com **JSON**.

---

## 1. Introdução e analogia

### O array é uma playlist

Uma playlist guarda várias músicas **em ordem**: a primeira, a segunda, a terceira… Você pode pôr uma música no fim, tirar a que acabou de tocar, perguntar se uma música está lá. Um **array** é isso: uma lista ordenada de valores, onde cada valor tem uma posição (o índice, que começa em 0, como nas strings).

```js
const playlist = ['Evidências', 'Ai se eu te pego', 'Envolver'];
//                [0]            [1]                 [2]
```

### O objeto é um perfil

O seu perfil numa rede social não é uma lista: é um conjunto de **informações com nome**. Usuário: `lia_gamer`. Seguidores: `1520`. Verificado: `não`. Um **objeto** guarda isso: pares de **chave** (o nome do campo) e **valor**.

```js
const perfil = {
  usuario: 'lia_gamer',
  seguidores: 1520,
  verificado: false,
};
```

### Onde eles aparecem

Praticamente todo sistema é feito de arrays e objetos:

- o **carrinho** do app de compras é um array de produtos, e cada produto é um objeto (nome, preço, quantidade);
- a **conversa** do chat é um array de mensagens, e cada mensagem é um objeto (autor, texto, horário);
- o **inventário** do personagem é um array de itens dentro do objeto personagem.

> 🧩 **Vindo do C:** o array lembra o vetor, mas **cresce e diminui sozinho**: não precisa declarar o tamanho nem cuidar da memória. O objeto lembra a `struct`, mas não precisa ser declarado antes: dá para criar, acrescentar e tirar campos a qualquer momento.

---

## 2. Explicação passo a passo

### 2.1 Criando e lendo arrays

```js
const notas = [7.5, 9, 6];
const vazio = [];

notas.length;      // 3        — quantos itens
notas[0];          // 7.5      — o primeiro
notas.at(-1);      // 6        — o último
notas[5];          // undefined — não existe
notas[1] = 10;     // troca o segundo item: agora [7.5, 10, 6]
```

### 2.2 Acrescentando e tirando itens

| Método | Faz | Exemplo (com `fila = ['Ana', 'Beto']`) | `fila` depois |
| --- | --- | --- | --- |
| `push(x)` | põe no **fim** | `fila.push('Caio')` | `['Ana', 'Beto', 'Caio']` |
| `pop()` | tira do **fim** e devolve o item tirado | `fila.pop()` devolve `'Beto'` | `['Ana']` |
| `unshift(x)` | põe no **começo** | `fila.unshift('Zé')` | `['Zé', 'Ana', 'Beto']` |
| `shift()` | tira do **começo** e devolve o item | `fila.shift()` devolve `'Ana'` | `['Beto']` |
| `splice(i, 1)` | tira o item da posição `i` | `fila.splice(0, 1)` | `['Beto']` |

> ⚠️ **Atenção:** um array criado com `const` **pode** mudar por dentro (`push`, `pop`…). O `const` só impede que a variável aponte para **outro** array: `fila = []` dá erro, mas `fila.push('Caio')` funciona.

### 2.3 Procurando e combinando

| Método | Faz | Exemplo (com `jogos = ['LoL', 'Valorant', 'Minecraft']`) | Resultado |
| --- | --- | --- | --- |
| `includes(x)` | tem `x`? | `jogos.includes('Valorant')` | `true` |
| `indexOf(x)` | em que posição está `x` (ou `-1`) | `jogos.indexOf('Minecraft')` | `2` |
| `join(sep)` | junta tudo num texto | `jogos.join(', ')` | `'LoL, Valorant, Minecraft'` |
| `slice(i, f)` | um pedaço (cópia), do `i` até antes do `f` | `jogos.slice(0, 2)` | `['LoL', 'Valorant']` |
| `[...a, ...b]` | junta dois arrays num novo | `[...jogos, 'Fortnite']` | 4 jogos |

Para tirar um item **pelo valor**, combine `indexOf` e `splice`:

```js
const posicao = jogos.indexOf('LoL');
if (posicao !== -1) {           // só tira se encontrou
  jogos.splice(posicao, 1);
}
```

### 2.4 Objetos: campos com nome

```js
const jogador = {
  apelido: 'Lia',
  nivel: 12,
  online: true,
};

jogador.apelido;            // 'Lia'      — leitura com ponto
jogador['nivel'];           // 12         — leitura com colchetes
jogador.nivel = 13;         // muda um campo
jogador.cla = 'Serra';      // cria um campo novo
delete jogador.online;      // apaga um campo
jogador.moedas;             // undefined  — o campo não existe
```

Os **colchetes** servem quando o nome do campo está numa variável:

```js
const campo = 'nivel';
console.log(jogador[campo]);   // 13 — o mesmo que jogador.nivel
```

### 2.5 Arrays de objetos: a planilha do sistema

Uma lista de objetos com os mesmos campos funciona como uma planilha: cada objeto é uma **linha**, e cada campo é uma **coluna**.

```js
const clientes = [
  { nome: 'Loja da Ana', cidade: 'Nova Friburgo', pedidos: 12 },
  { nome: 'Bazar do Beto', cidade: 'Teresópolis', pedidos: 3 },
];

clientes.length;              // 2
clientes[0].nome;             // 'Loja da Ana'
clientes[1].pedidos += 1;     // o Bazar do Beto fez mais um pedido: agora 4
clientes.push({ nome: 'Ateliê Cris', cidade: 'Petrópolis', pedidos: 1 });

console.table(clientes);      // mostra uma tabela bonita no console do navegador
```

E um objeto pode ter arrays dentro:

```js
const personagem = {
  nome: 'Arqueira',
  vida: 80,
  inventario: ['arco', 'poção'],
};

personagem.inventario.push('mapa');      // ['arco', 'poção', 'mapa']
personagem.inventario.length;            // 3
```

### 2.6 A armadilha das referências

Uma variável com um array ou objeto **não guarda a lista em si**, e sim um "endereço" para ela. Copiar a variável copia o endereço, e as duas passam a mexer na **mesma** lista:

```js
const original = ['pão de queijo', 'suco'];
const copia = original;           // NÃO copia a lista: as duas variáveis apontam para a mesma
copia.push('bolo');

console.log(original);            // ['pão de queijo', 'suco', 'bolo'] — mudou também!
```

Para uma cópia de verdade, use o **espalhamento** (`...`):

```js
const copiaDeVerdade = [...original];          // array novo, com os mesmos itens
const outroJogador = { ...jogador, nivel: 1 }; // objeto novo; nivel trocado só na cópia
```

> 🧩 **Vindo do C:** é a mesma ideia de ponteiro. A variável guarda onde a lista está, e não a lista.

O mesmo vale para comparar: `[1, 2] === [1, 2]` dá `false`, porque são **duas listas diferentes**, mesmo com o mesmo conteúdo.

### 2.7 Desestruturação: tirando valores de uma vez

```js
const { apelido, nivel } = jogador;    // cria duas variáveis com os valores desses campos
console.log(apelido, nivel);           // Lia 13

const [primeiro, segundo] = ['ouro', 'prata', 'bronze'];
console.log(primeiro);                 // ouro
```

### 2.8 JSON: dados como texto

Para guardar dados num arquivo, enviar para um servidor ou guardar no navegador, eles viram **texto** no formato **JSON** (*JavaScript Object Notation*):

```js
const texto = JSON.stringify(jogador);
console.log(texto);                    // {"apelido":"Lia","nivel":13,"cla":"Serra"}

const deVolta = JSON.parse(texto);     // texto → objeto de novo
console.log(deVolta.nivel);            // 13
```

O `JSON.stringify(objeto, null, 2)` gera o texto com quebras de linha e 2 espaços de recuo, fácil de ler. É o formato do `turma.json` do nosso repositório!

---

## 3. Exemplos práticos comentados

### Exemplo 1 — A playlist

```js
const playlist = ['Evidências', 'Envolver'];

playlist.push('Ai se eu te pego');                   // entra no fim
playlist.unshift('Garota de Ipanema');               // entra no começo
console.log(playlist.length);                        // 4

const tocando = playlist.shift();                    // tira a primeira e guarda
console.log(`Tocando agora: ${tocando}`);            // Tocando agora: Garota de Ipanema
console.log(`A seguir: ${playlist[0]}`);             // A seguir: Evidências
console.log(playlist.includes('Envolver'));          // true
console.log(playlist.join(' → '));                   // Evidências → Envolver → Ai se eu te pego
```

**Saída:**

```text
4
Tocando agora: Garota de Ipanema
A seguir: Evidências
true
Evidências → Envolver → Ai se eu te pego
```

### Exemplo 2 — Seguir e deixar de seguir

```js
const perfil = {
  usuario: 'lia_gamer',
  seguindo: ['davi.dev', 'bia_art'],
};

function seguir(perfil, usuario) {
  if (perfil.seguindo.includes(usuario)) {
    return `Você já segue @${usuario}.`;
  }
  perfil.seguindo.push(usuario);                     // muda o array dentro do objeto
  return `Agora você segue @${usuario}!`;
}

function deixarDeSeguir(perfil, usuario) {
  const posicao = perfil.seguindo.indexOf(usuario);
  if (posicao === -1) {
    return `Você não segue @${usuario}.`;
  }
  perfil.seguindo.splice(posicao, 1);                // tira 1 item na posição encontrada
  return `Você deixou de seguir @${usuario}.`;
}

console.log(seguir(perfil, 'caio99'));               // Agora você segue @caio99!
console.log(seguir(perfil, 'caio99'));               // Você já segue @caio99.
console.log(deixarDeSeguir(perfil, 'davi.dev'));     // Você deixou de seguir @davi.dev.
console.log(perfil.seguindo);                        // [ 'bia_art', 'caio99' ]
console.log(`Seguindo ${perfil.seguindo.length} perfis`);   // Seguindo 2 perfis
```

**Saída:**

```text
Agora você segue @caio99!
Você já segue @caio99.
Você deixou de seguir @davi.dev.
[ 'bia_art', 'caio99' ]
Seguindo 2 perfis
```

As funções recebem o objeto e mudam o array **dentro** dele. Como o objeto é passado por referência (seção 2.6), a mudança aparece no `perfil` original.

### Exemplo 3 — O carrinho

```js
const carrinho = [];

carrinho.push({ produto: 'Fone bluetooth', preco: 89.9, quantidade: 1 });
carrinho.push({ produto: 'Capinha', preco: 25, quantidade: 2 });

const primeiro = carrinho[0];
console.log(`${carrinho.length} itens no carrinho`);           // 2 itens no carrinho
console.log(`Primeiro: ${primeiro.produto}, R$ ${primeiro.preco}`);   // Primeiro: Fone bluetooth, R$ 89.9

carrinho[1].quantidade += 1;                                   // mais uma capinha
const { produto, quantidade } = carrinho[1];                   // desestruturação
console.log(`${produto}: ${quantidade} unidades`);             // Capinha: 3 unidades

const removido = carrinho.pop();                               // tira o último
console.log(`Removido: ${removido.produto}`);                  // Removido: Capinha
console.log(JSON.stringify(carrinho));
```

**Saída:**

```text
2 itens no carrinho
Primeiro: Fone bluetooth, R$ 89.9
Capinha: 3 unidades
Removido: Capinha
[{"produto":"Fone bluetooth","preco":89.9,"quantidade":1}]
```

Para somar o total de todos os itens do carrinho, é preciso passar por cada um: é o assunto da Aula 8.

---

## 4. Exercícios de fixação

Responda no caderno ou teste no console. As respostas estão no [gabarito](#6-gabarito-comentado).

**F1. Preveja a saída.**

```js
const fila = ['Ana', 'Beto', 'Caio'];
fila.push('Duda');
const primeiro = fila.shift();
console.log(primeiro);
console.log(fila.length);
console.log(fila.indexOf('Caio'));
console.log(fila.includes('Ana'));
```

**F2. Acesse.** Usando o objeto abaixo, escreva a expressão que devolve:

- a) o nome da escola;
- b) o segundo jogo favorito;
- c) quantos jogos favoritos há.

```js
const aluna = {
  nome: 'Lia',
  escola: { nome: 'UFCIRJ Nova Friburgo', turno: 'manhã' },
  favoritos: ['Minecraft', 'Stardew Valley', 'Celeste'],
};
```

**F3. Por quê?** A primeira linha funciona, a segunda dá erro. Explique.

```js
const inventario = ['espada'];
inventario.push('escudo');        // funciona
inventario = ['espada', 'escudo']; // TypeError: Assignment to constant variable.
```

**F4. Preveja a saída.**

```js
const a = { pontos: 10 };
const b = a;
const c = { ...a };
b.pontos = 50;
c.pontos = 99;
console.log(a.pontos, b.pontos, c.pontos);
```

**F5. Monte o objeto.** Crie um objeto `musica` com título `'Envolver'`, artista `'Anitta'`, duração de `193` segundos e uma lista de gêneros com `'pop'` e `'reggaeton'`. Depois, escreva a linha que acrescenta o gênero `'funk'` à lista.

---

## 5. Atividades da sua turma

Os **problemas complementares** desta aula e o **ticket do projeto contínuo** mudam a cada ano. Eles estão na pasta da sua turma, no arquivo `turmas/<ano>/atividades/aula-07.md`. A lista de turmas fica em [`turmas/`](../turmas/README.md).

---

## 6. Gabarito comentado

**F1.**

```text
Ana
3
1
false
```

Depois do `push`, a fila é `['Ana', 'Beto', 'Caio', 'Duda']`. O `shift` tira e devolve `'Ana'`, e sobra `['Beto', 'Caio', 'Duda']`: 3 itens, Caio na posição 1, e Ana não está mais lá.

**F2.** a) `aluna.escola.nome`. b) `aluna.favoritos[1]` (o segundo fica na posição 1). c) `aluna.favoritos.length`.

**F3.** O `const` impede que a **variável** aponte para outro array, mas não impede que o array **mude por dentro**. `push` mexe no array que já existe; `inventario = [...]` tenta pôr outro array na variável, e isso o `const` proíbe.

**F4.** `50 50 99`. `b` aponta para o **mesmo** objeto que `a`, então mudar `b.pontos` muda `a.pontos`. `c` é uma **cópia** feita com `{ ...a }`, então mudar `c` não afeta os outros.

**F5.**

```js
const musica = {
  titulo: 'Envolver',
  artista: 'Anitta',
  duracao: 193,
  generos: ['pop', 'reggaeton'],
};

musica.generos.push('funk');
```

---

[← Aula 6](aula-06-eventos-e-formularios.md) · [Sumário](README.md) · [Aula 8 →](aula-08-lacos.md)
