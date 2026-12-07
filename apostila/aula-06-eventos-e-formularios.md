[← Aula 5](aula-05-dom.md) · [Sumário](README.md) · [Aula 7 →](aula-07-arrays-e-objetos.md)

# Aula 6 — Eventos e formulários

**Nesta aula você vai aprender a:**

- reagir ao que a pessoa faz na página: clicar, digitar, sair de um campo, enviar um formulário, apertar uma tecla;
- usar o objeto **evento** (`event.target`, `event.key`, `event.preventDefault()`);
- montar formulários que **não recarregam** a página;
- validar campos no momento certo e mostrar o erro embaixo do campo;
- aplicar máscaras enquanto a pessoa digita;
- deixar o formulário acessível para quem usa leitor de tela.

---

## 1. Introdução e analogia

### "Me avise quando acontecer"

O seu celular não fica perguntando a cada segundo "chegou mensagem? chegou mensagem?". Ele **avisa** quando chega. Os eventos funcionam assim: você diz ao navegador "**quando** a pessoa clicar neste botão, rode esta função". Depois o seu código fica parado, esperando. Quando o clique acontece, o navegador chama a sua função.

Você já fez isso desde a Aula 1, com `addEventListener('click', …)`. Agora vai conhecer os outros eventos e o que dá para fazer com eles.

### Onde os eventos aparecem

- O contador `250/280` de uma rede social, que muda **a cada letra** digitada.
- A busca que filtra a lista **enquanto** você digita.
- O cadastro que avisa "e-mail inválido" **quando você sai** do campo.
- O jogo no navegador que move o personagem quando você aperta as **setas**.
- O formulário de login que entra quando você aperta **Enter**.

> 🧩 **Vindo do C:** em C, o programa tinha um começo, um meio e um fim, e lia o teclado com `scanf` quando *ele* queria. Na web, o programa é **orientado a eventos**: quem decide a ordem das coisas é a pessoa, e o seu código responde.

---

## 2. Explicação passo a passo

### 2.1 Ouvindo um evento

```js
const botao = document.querySelector('#salvar');

botao.addEventListener('click', () => {
  console.log('Salvou!');
});
```

`addEventListener` recebe duas coisas: o **nome do evento** e a **função** que deve rodar quando ele acontecer. A função é **entregue** ao navegador, e não executada na hora. Essa função entregue para ser chamada depois se chama **callback**; a Aula 10 fala mais dela.

> ⚠️ **Atenção:** `botao.addEventListener('click', salvar())` está **errado**: os parênteses executam `salvar` na hora, e o que vai para o navegador é o resultado (normalmente `undefined`). O certo é entregar a função sem executar: `botao.addEventListener('click', salvar)`, sem parênteses, ou `() => salvar()`.

### 2.2 Os eventos mais usados

| Evento | Acontece quando… | Bom para… |
| --- | --- | --- |
| `click` | a pessoa clica (ou toca, no celular) | botões |
| `input` | o valor de um campo muda, **a cada letra** | contadores, máscaras, busca ao vivo |
| `change` | o valor muda e é **confirmado** (num `select`, `checkbox`, ou ao sair de um campo de texto alterado) | escolhas em listas e caixas de marcar |
| `focus` | o campo ganha o cursor | mostrar uma dica |
| `blur` | o campo **perde** o cursor (a pessoa saiu dele) | validar o campo |
| `submit` | o formulário é enviado (botão de enviar ou Enter) | cadastrar, entrar, buscar |
| `keydown` | uma tecla é apertada | atalhos, jogos |

### 2.3 O objeto evento

Quando o navegador chama a sua função, ele entrega um **objeto evento** com os detalhes do que aconteceu. Para recebê-lo, dê um nome ao parâmetro (o costume é `evento` ou `e`):

```js
campoNome.addEventListener('input', (evento) => {
  console.log(evento.target);         // o elemento onde o evento aconteceu (o próprio campo)
  console.log(evento.target.value);   // o que está escrito nele agora
});

document.addEventListener('keydown', (evento) => {
  console.log(evento.key);            // 'a', 'Enter', 'ArrowUp', 'Escape'…
});
```

| Propriedade ou método | O que é |
| --- | --- |
| `evento.target` | o elemento que disparou o evento |
| `evento.key` | a tecla apertada (em `keydown`) |
| `evento.preventDefault()` | cancela o que o navegador faria sozinho (enviar o formulário, seguir um link) |

### 2.4 Formulários sem recarregar a página

Um `<form>` tem um comportamento antigo: ao ser enviado, o navegador **recarrega a página**, e tudo o que o JavaScript fez se perde. Para tratar o envio com JavaScript:

1. Ouça o evento `submit` **no formulário** (e não no clique do botão), para funcionar também com a tecla Enter.
2. Chame `evento.preventDefault()` logo na primeira linha.

```html
<form id="form-login" novalidate>
  <label for="usuario">Usuário</label>
  <input id="usuario" name="usuario" autocomplete="username" />
  <button type="submit">Entrar</button>
</form>
```

```js
const form = document.querySelector('#form-login');

form.addEventListener('submit', (evento) => {
  evento.preventDefault();                       // não recarrega a página
  console.log('Usuário:', form.usuario.value);   // os campos com name ficam acessíveis pelo form
  form.reset();                                  // limpa todos os campos
});
```

O `novalidate` desliga os balões de erro automáticos do navegador, para o seu JavaScript cuidar das mensagens do jeito da fábrica.

> 💡 **Dica do Prof:** o `type` do campo muda o teclado do celular: `type="email"` mostra o `@`, `type="tel"` mostra o teclado numérico de telefone, e `inputmode="numeric"` mostra só números. Detalhes assim fazem diferença para quem usa o sistema no celular.

### 2.5 Validando no momento certo

Mostrar "e-mail inválido" quando a pessoa digitou só a primeira letra é irritante. Use cada evento para o seu momento:

| Momento | Evento | O que fazer |
| --- | --- | --- |
| Enquanto digita | `input` | máscaras, contadores, **apagar** o erro quando o campo ficar certo |
| Ao sair do campo | `blur` | **mostrar** o erro daquele campo |
| Ao enviar | `submit` | conferir **todos** os campos e só cadastrar se estiver tudo certo |

A mensagem de erro aparece **embaixo do campo**, e o campo é marcado com `aria-invalid="true"`. Esse atributo faz o leitor de tela avisar que o campo está com problema; `aria-describedby` liga o campo ao texto do erro, para ele ser lido junto.

```html
<label for="email">E-mail</label>
<input id="email" type="email" aria-describedby="erro-email" />
<small id="erro-email" class="erro"></small>
```

```js
function marcarErro(campo, mensagem) {
  const aviso = document.querySelector(`#erro-${campo.id}`);   // o <small> do campo
  aviso.textContent = mensagem;                                  // vazio = sem erro
  campo.setAttribute('aria-invalid', mensagem === '' ? 'false' : 'true');
}
```

### 2.6 Máscaras: arrumando enquanto a pessoa digita

Uma **máscara** formata o valor a cada letra: a pessoa digita `28610000` e o campo mostra `28610-000`. O truque é, no evento `input`, ler o valor, limpar, formatar e **escrever de volta** no campo:

```js
campoCep.addEventListener('input', () => {
  const digitos = campoCep.value.replace(/\D/g, '').slice(0, 8);   // só dígitos, no máximo 8
  campoCep.value = digitos.length > 5 ? `${digitos.slice(0, 5)}-${digitos.slice(5)}` : digitos;
});
```

O `/\D/g` é uma **expressão regular** que quer dizer "qualquer caractere que **não** seja dígito, em todo o texto". Com `replace`, ela apaga tudo o que não for número.

### 2.7 Caixas de marcar, opções e o botão desabilitado

- Uma caixa de marcar (`type="checkbox"`) tem `.checked`: `true` ou `false`.
- Num `<select>`, o evento é `change`, e o valor escolhido está em `.value`.
- Um botão pode ficar desabilitado até o formulário estar pronto: `botao.disabled = !tudoCerto`.

```js
const aceito = document.querySelector('#aceito');
const enviar = document.querySelector('#enviar');

aceito.addEventListener('change', () => {
  enviar.disabled = !aceito.checked;   // só libera depois de aceitar os termos
});
```

---

## 3. Exemplos práticos comentados

### Exemplo 1 — Contador de caracteres do post

**`index.html`** (trecho do `<body>`)

```html
<style>
  .estourou { color: crimson; font-weight: bold; }
</style>

<label for="post">O que está acontecendo?</label>
<textarea id="post" rows="3"></textarea>
<p id="contador">0/280</p>
<button id="publicar" type="button" disabled>Publicar</button>
```

**`main.js`**

```js
const LIMITE = 280;
const post = document.querySelector('#post');
const contador = document.querySelector('#contador');
const publicar = document.querySelector('#publicar');

post.addEventListener('input', () => {                    // a cada letra digitada ou apagada
  const tamanho = post.value.length;
  contador.textContent = `${tamanho}/${LIMITE}`;
  contador.classList.toggle('estourou', tamanho > LIMITE);
  publicar.disabled = tamanho === 0 || tamanho > LIMITE;  // vazio ou grande demais: não publica
});
```

**O que acontece:** o contador muda a cada letra. O botão **Publicar** começa desabilitado, é liberado com a primeira letra e volta a ser bloqueado se o texto passar de 280 caracteres, quando o contador fica vermelho.

### Exemplo 2 — CEP com máscara e validação ao sair do campo

**`index.html`** (trecho)

```html
<label for="cep">CEP</label>
<input id="cep" inputmode="numeric" aria-describedby="erro-cep" />
<small id="erro-cep" class="erro"></small>
```

**`main.js`**

```js
const campoCep = document.querySelector('#cep');
const erroCep = document.querySelector('#erro-cep');

function mostrarErro(mensagem) {
  erroCep.textContent = mensagem;
  campoCep.setAttribute('aria-invalid', mensagem === '' ? 'false' : 'true');
}

campoCep.addEventListener('input', () => {
  const digitos = campoCep.value.replace(/\D/g, '').slice(0, 8);
  campoCep.value = digitos.length > 5 ? `${digitos.slice(0, 5)}-${digitos.slice(5)}` : digitos;
  if (digitos.length === 8) {
    mostrarErro('');                      // ficou certo: apaga o erro na hora
  }
});

campoCep.addEventListener('blur', () => {
  const digitos = campoCep.value.replace(/\D/g, '');
  mostrarErro(digitos.length === 8 ? '' : 'O CEP tem 8 dígitos.');
});
```

**O que acontece:** digitando `28610000`, o campo mostra `28610-000`. Saindo do campo com `2861`, aparece `O CEP tem 8 dígitos.` embaixo dele. Ao completar os 8 dígitos, o erro some sem precisar sair do campo de novo.

### Exemplo 3 — Login do jogo com `submit`

**`index.html`** (trecho)

```html
<form id="login" novalidate>
  <label for="usuario">Usuário</label>
  <input id="usuario" name="usuario" />
  <label for="senha">Senha</label>
  <input id="senha" name="senha" type="password" />
  <button type="submit">Entrar</button>
</form>
<p id="mensagem" role="status"></p>
```

**`main.js`**

```js
const form = document.querySelector('#login');
const mensagem = document.querySelector('#mensagem');

form.addEventListener('submit', (evento) => {
  evento.preventDefault();                              // 1. não deixa a página recarregar

  const usuario = form.usuario.value.trim();
  const senha = form.senha.value;

  if (usuario === '' || senha === '') {                 // 2. confere os campos
    mensagem.textContent = 'Preencha usuário e senha.';
    return;
  }

  mensagem.textContent = `Bem-vindo de volta, ${usuario}!`;   // 3. deu certo
  form.reset();                                         // 4. limpa o formulário
});
```

**O que acontece:** apertando **Enter** dentro de qualquer campo, ou clicando em **Entrar**, o `submit` dispara. Sem usuário ou senha, aparece o aviso. Com os dois, a página mostra a boas-vindas e limpa os campos, sem recarregar. O `role="status"` faz o leitor de tela ler a mensagem assim que ela muda.

---

## 4. Exercícios de fixação

Responda no caderno ou teste no navegador. As respostas estão no [gabarito](#6-gabarito-comentado).

**F1. Qual evento?** Para cada situação, escolha o evento mais adequado (`click`, `input`, `change`, `blur`, `submit` ou `keydown`):

- a) Mostrar quantas letras faltam enquanto a pessoa escreve a bio.
- b) Avisar "nome muito curto" quando a pessoa sai do campo nome.
- c) Cadastrar o cliente quando a pessoa aperta Enter no formulário.
- d) Pausar o jogo quando a pessoa aperta a tecla `P`.
- e) Atualizar o preço quando a pessoa escolhe outro tamanho num `<select>`.

**F2. Encontre o erro.** Ao clicar em **Cadastrar**, a mensagem aparece por um instante e some, e os campos voltam vazios. O que está acontecendo? Corrija.

```js
form.addEventListener('submit', () => {
  mensagem.textContent = 'Cadastrado!';
});
```

**F3. Encontre o erro.** A mensagem `Clicou!` aparece no console assim que a página abre, e depois nunca mais, mesmo clicando no botão. Por quê? Corrija.

```js
function avisar() {
  console.log('Clicou!');
}
botao.addEventListener('click', avisar());
```

**F4. Complete.** Ao digitar no campo `#busca`, o parágrafo `#eco` deve mostrar `Buscando por: <o texto digitado>`.

```js
document.querySelector('#busca').addEventListener(______, (evento) => {
  document.querySelector('#eco').textContent = `Buscando por: ${______________}`;
});
```

**F5. O que aparece no console?** A pessoa aperta, nesta ordem, as teclas `a`, `Enter` e a seta para cima.

```js
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    console.log('enviar');
  } else if (e.key.startsWith('Arrow')) {
    console.log('mover');
  } else {
    console.log(e.key);
  }
});
```

---

## 5. Atividades da sua turma

Os **problemas complementares** desta aula e o **ticket do projeto contínuo** mudam a cada ano. Eles estão na pasta da sua turma, no arquivo `turmas/<ano>/atividades/aula-06.md`. A lista de turmas fica em [`turmas/`](../turmas/README.md).

---

## 6. Gabarito comentado

**F1.** a) `input`, que dispara a cada letra. b) `blur`, quando o campo perde o foco. c) `submit`, ouvido no formulário. d) `keydown`, conferindo `evento.key === 'p'`. e) `change`.

**F2.** Falta o `preventDefault()`: o formulário é enviado do jeito antigo e a página **recarrega**, apagando a mensagem e os campos. Correção:

```js
form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  mensagem.textContent = 'Cadastrado!';
});
```

**F3.** Os parênteses em `avisar()` **executam** a função na hora em que a página carrega, e o que vai para o `addEventListener` é o resultado dela (`undefined`). Entregue a função sem executar:

```js
botao.addEventListener('click', avisar);
```

**F4.**

```js
document.querySelector('#busca').addEventListener('input', (evento) => {
  document.querySelector('#eco').textContent = `Buscando por: ${evento.target.value}`;
});
```

**F5.**

```text
a
enviar
mover
```

A seta para cima tem `key` igual a `'ArrowUp'`, que começa com `'Arrow'`.

---

[← Aula 5](aula-05-dom.md) · [Sumário](README.md) · [Aula 7 →](aula-07-arrays-e-objetos.md)
