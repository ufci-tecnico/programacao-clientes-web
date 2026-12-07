[← Sumário](README.md) · [Aula 1 →](aula-01-primeiros-passos.md)

# Introdução — Bem-vindo à Friburgo Dev Jr.

*Apostila de JavaScript · Programação de Clientes Web · Técnico em Informática · UFCIRJ Nova Friburgo*

Nesta disciplina, a turma funciona como uma **fábrica de software**: a **Friburgo Dev Jr.** Você não vai só "fazer exercício". Vai receber pedidos de clientes, trabalhar em equipe e entregar sistemas que funcionam, do mesmo jeito que acontece nas empresas de tecnologia.

A cada ano, a fábrica atende um **cliente** diferente, escolhido pelo professor: um comércio da cidade, um projeto social, um serviço da escola. O cliente da sua turma, o tema do trabalho e o calendário estão na **pasta da sua turma**, em [`turmas/`](../turmas/README.md). Cada aula traz uma parte desse trabalho.

Este repositório guarda o trabalho de **todas as turmas**, ano após ano. Você pode (e deve!) olhar os sistemas que as turmas anteriores construíram, e a **caixa de ferramentas** que você vai usar e ampliar começou a ser escrita por elas.

Esta introdução vem **antes da Aula 1** e explica como a fábrica trabalha: métodos ágeis, Scrum, squads, requisitos, testes, programação em par e o uso do Git e do GitHub. Volte a ela sempre que aparecer uma palavra estranha, como *sprint*, *pull request* ou *Definition of Done*. Todas estão no glossário, no fim desta introdução.

### Como cada aula está organizada

Todas as aulas seguem a mesma sequência:

1. **Introdução e analogia:** o que é o conceito e onde ele aparece na sua vida.
2. **Explicação passo a passo:** como funciona no JavaScript.
3. **Exemplos comentados:** código com comentários (`//`) em cada linha importante e o que aparece no console ou na tela.
4. **Exercícios de fixação:** perguntas rápidas para conferir se você entendeu. Você responde no caderno ou no console.
5. **Gabarito comentado** dos exercícios de fixação, no fim da aula. Tente resolver tudo antes de olhar!

Cada aula tem ainda uma parte que **muda a cada ano** e fica na pasta da sua turma, em `turmas/<ano>/atividades/`:

- **Problemas complementares:** desafios para resolver do zero, entregues no repositório por *pull request*, como um trabalho de verdade da fábrica. A Parte 5 desta introdução explica o passo a passo.
- **Projeto contínuo:** o ticket do cliente da turma ligado àquela aula. É o trabalho de verdade da fábrica e cresce de aula em aula.

### As caixas de destaque

> 💡 **Dica do Prof:** um atalho, um jeito mais fácil de lembrar ou um truque usado no mercado.

> ⚠️ **Atenção:** um erro muito comum. Leia com cuidado, porque ele costuma cair na prova.

> 🧩 **Vindo do C:** a comparação com o que você já aprendeu em C no ano passado.

> 🏭 **Na fábrica:** como aquilo é usado no dia a dia de uma empresa de software.

## Parte 1 — Como uma fábrica de software trabalha

### Métodos ágeis: entregar aos pedaços

Imagine que você vai organizar a festa de 15 anos da sua prima. Você pode planejar tudo sozinho durante meses e só mostrar no dia da festa. Se ela odiar a música, já era. Ou pode mostrar cada parte assim que ficar pronta: a lista de convidados, depois a playlist, depois a decoração. Se ela não gostar de algo, você ajusta cedo.

O segundo jeito é a ideia dos **métodos ágeis**. Em vez de passar meses construindo um sistema enorme e entregar tudo no fim, a equipe entrega **pedaços pequenos que já funcionam**, mostra ao cliente e ajusta o rumo.

Em 2001, um grupo de programadores escreveu o **Manifesto Ágil**, com quatro valores. Eles dizem que, sem jogar fora o lado direito, valorizamos mais o lado esquerdo:

| Valorizamos mais… | …do que |
| --- | --- |
| Pessoas e conversas | Processos e ferramentas |
| Software funcionando | Documentação enorme |
| Colaborar com o cliente | Brigar por contrato |
| Responder a mudanças | Seguir um plano à risca |

> 🏭 **Na fábrica:** o nosso "software funcionando" é a página que abre no navegador e faz o que o cliente pediu. Código que só funciona "na minha máquina" não conta como entregue.

### Scrum: as regras do jogo

Existem vários métodos ágeis. O mais usado no mercado é o **Scrum**. O nome vem do rúgbi: é a formação em que o time inteiro se junta e empurra a bola para a frente, todos ao mesmo tempo.

Pense no Scrum como as regras de uma temporada de um jogo online. A temporada é dividida em **rodadas curtas**. Cada rodada tem começo, meio e fim, e no fim dela você ganha uma recompensa. No Scrum, cada rodada se chama **sprint**. Nas empresas, um sprint costuma durar de 1 a 4 semanas. Na nossa fábrica, **um sprint dura um encontro** (as duas aulas de quinta-feira), e o projeto da squad junta vários sprints.

#### Os papéis do Scrum

| Papel | O que faz | Na nossa fábrica |
| --- | --- | --- |
| **Product Owner (PO)** | Fala pelo cliente, decide o que é mais importante e escreve os pedidos | O professor, no papel do cliente da turma |
| **Scrum Master** | Cuida para o processo funcionar e remove o que está travando a equipe | O aluno com o papel de **Facilitação** na squad |
| **Desenvolvedores** | Constroem o software: planejam, programam, testam | Todos os membros da squad |

#### Os artefatos: onde o trabalho fica escrito

- **Product Backlog:** a lista de tudo o que o cliente quer, em ordem de importância. É como a lista de missões de um jogo.
- **Sprint Backlog:** as missões que a squad escolheu fazer **neste** sprint, quebradas em tarefas pequenas.
- **Incremento:** o pedaço de software pronto no fim do sprint. Na nossa turma, é o código que entrou na `main` do repositório.
- **Quadro de tarefas (Kanban):** um quadro com colunas como *A fazer*, *Fazendo*, *Em revisão* e *Pronto*. Cada tarefa é um cartão que anda da esquerda para a direita. No GitHub, esse quadro se chama **Projects**.

#### Os eventos: o que acontece em cada sprint

| Evento | Quando | Duração na fábrica | Pergunta que responde |
| --- | --- | --- | --- |
| **Sprint Planning** (planejamento) | Começo do sprint | 10 min | O que vamos entregar hoje e como dividimos? |
| **Daily** (reunião diária) | No meio do trabalho, em pé | 2 min | O que fiz, o que vou fazer, o que me trava? |
| **Sprint Review** (demonstração) | Fim do sprint | 5 min por squad | O que ficou pronto? O cliente aprova? |
| **Retrospectiva** | Depois da review | 10 min | Como trabalhamos? O que manter, melhorar e experimentar? |

> 💡 **Dica do Prof:** a **review** fala do **produto** (o sistema ficou bom?). A **retrospectiva** fala da **equipe** (a gente trabalhou bem junto?). Não misture as duas.

#### Estimativa: o planning poker

Antes de começar uma tarefa, a squad estima o tamanho dela. Não em horas, mas comparando tarefas entre si: "esta é maior que aquela?". Cada pessoa mostra ao mesmo tempo uma carta com um número da sequência **1, 2, 3, 5, 8, 13**. Se as cartas forem muito diferentes, quem deu o menor e quem deu o maior número explicam o porquê, e a squad vota de novo. Uma tarefa com nota 13 é grande demais: quebre em tarefas menores.

O ciclo completo de um sprint na Friburgo Dev Jr. está na figura a seguir.

![O ciclo de um sprint na Friburgo Dev Jr.](img/00-ciclo-do-sprint.png)

### A squad: o seu time na fábrica

Em jogos como *Free Fire* ou *Valorant*, ninguém ganha sozinho. Cada pessoa tem uma função, todo mundo se comunica e o time vence junto. Nas empresas de software acontece o mesmo: o trabalho é feito por **squads** (a palavra inglesa para "esquadrão").

Uma **squad** é uma equipe pequena e completa, que consegue entregar uma parte do sistema do começo ao fim sem depender de outras equipes. Empresas como Spotify, Nubank e iFood se organizam assim.

Na Friburgo Dev Jr.:

- Cada squad tem **3 pessoas** e um **nome** escolhido pela equipe. Os nomes das squads da sua turma estão no README da pasta da turma.
- A squad tem uma pasta própria no repositório: `turmas/<ano>/squads/<nome-da-squad>/`.
- **Todo mundo programa.** Além disso, cada pessoa tem um **papel**, e os papéis **giram** a cada trimestre. Assim todos treinam liderança, qualidade e comunicação.

| Papel | Responsabilidades | Frase típica |
| --- | --- | --- |
| **Facilitação** | Conduz o planning e a daily, cuida do tempo, garante que todos falem e busca ajuda quando alguém trava. É o Scrum Master da squad. | "Faltam 15 minutos. Quem precisa de ajuda?" |
| **Qualidade** | Confere os critérios de aceite e a Definition of Done antes de cada entrega, organiza os testes e cuida das revisões de código. | "Testamos no celular? Tem erro no console?" |
| **Comunicação** | Apresenta a demo na review, escreve o README do sistema, registra a retrospectiva e conversa com o cliente e com as outras squads. | "Vou mostrar ao cliente como o cadastro funciona." |

> ⚠️ **Atenção:** quem facilita **não é chefe**. Ninguém na squad manda nos outros. As decisões são do time; quem facilita só ajuda o time a decidir.

#### O contrato de convivência

No primeiro encontro, cada squad escreve o seu **contrato de convivência**: as regras que o próprio time combina para trabalhar bem junto. Ele fica no `README.md` da squad e pode ser revisto em qualquer retrospectiva. Exemplos de cláusulas:

- "Se eu travar por mais de 10 minutos, peço ajuda."
- "Ninguém faz merge do próprio código sem revisão."
- "Criticamos o código, nunca a pessoa."
- "Quem faltar avisa no grupo e confere o que a squad fez."

#### Soft skills: o que também vale nota

As empresas contratam programadores que sabem trabalhar em equipe, não só os que digitam código rápido. Por isso, as suas **soft skills** também entram na avaliação (o peso de cada trimestre está no README da sua turma), por meio de uma rubrica com quatro critérios: **colaboração**, **liderança**, **disciplina** e **comunicação**. A rubrica usa o que fica registrado no GitHub (revisões feitas, issues abertas, retrospectivas) e o que o professor observa em sala.

## Parte 2 — Do pedido do cliente ao código testado

### Requisitos de software: o que o sistema precisa fazer

Quando você pede um lanche pelo aplicativo, você diz o que quer: "um X-burguer, sem cebola, entregue até as 20h". A lanchonete precisa entender exatamente esse pedido, senão o lanche chega errado. No software é igual. Antes de programar, a equipe precisa saber **o que** o cliente quer. Cada coisa que o cliente quer é um **requisito**.

Existem dois tipos de requisito:

| Tipo | O que descreve | Exemplo: uma confecção que vende para lojistas |
| --- | --- | --- |
| **Funcional** | Uma coisa que o sistema **faz** | "O sistema calcula o desconto do pedido conforme a quantidade de peças." |
| **Não funcional** | **Como** o sistema precisa ser: rapidez, segurança, facilidade de uso, aparelhos onde funciona | "O cadastro funciona no celular da vendedora." · "A mensagem de erro aparece em menos de 1 segundo." |

> 💡 **Dica do Prof:** para descobrir se um requisito é funcional, pergunte: "isso é uma ação que o sistema executa?". Se a resposta for "não, é uma qualidade do sistema", ele é não funcional.

#### A história de usuário

Nos métodos ágeis, os requisitos funcionais costumam ser escritos como **histórias de usuário**: uma frase curta, do ponto de vista de quem vai usar o sistema, sempre no mesmo molde:

> **Como** *\[quem usa\]*, **quero** *\[o que fazer\]*, **para** *\[por que isso importa\]*.

Exemplo, para uma confecção que vende roupas para lojistas:

> Como **vendedora da confecção**, quero **cadastrar os lojistas e ser avisada na hora quando digito algo errado**, para **não perder contato com clientes**.

As três partes respondem a três perguntas: **quem** (para quem estamos programando), **o quê** (a funcionalidade) e **por quê** (o valor para o cliente). O "por quê" ajuda a squad a tomar boas decisões quando o pedido não está totalmente claro.

#### Os critérios de aceite

Uma história sozinha é vaga. "Ser avisada quando digito algo errado" quer dizer o quê, exatamente? Os **critérios de aceite** são a lista de condições que o sistema precisa cumprir para o cliente dizer "está pronto, aceito". Eles transformam a história em algo que dá para conferir. Para a história acima:

- [ ] O nome precisa ter 3 letras ou mais.
- [ ] O telefone ganha a máscara `(22) 99876-5432` enquanto a pessoa digita.
- [ ] Quando a pessoa sai de um campo errado, a mensagem de erro aparece embaixo dele e some quando o campo é corrigido.
- [ ] Ao cadastrar com sucesso, aparece uma mensagem, o formulário é limpo e a página não recarrega.

> ⚠️ **Atenção:** um bom critério de aceite é **verificável**: dá para responder "sim" ou "não". "O sistema deve ser bonito" não é verificável. "Os botões têm pelo menos 44 pixels de altura, para dar para tocar no celular" é.

### Cenários: contando a história de um uso

Um **cenário** descreve uma situação concreta de uso do sistema, passo a passo, como a cena de um filme. A forma mais usada no mercado é o modelo **Dado / Quando / Então** (em inglês, *Given / When / Then*):

- **Dado** que… → a situação inicial, o que já existe antes da ação.
- **Quando**… → a ação que a pessoa faz.
- **Então**… → o resultado esperado.

Voltando à confecção do exemplo: ela dá desconto pela quantidade de peças do pedido: de 20 a 49 peças, 5%; de 50 a 99, 10%; 100 ou mais, 15%. Três cenários para essa regra:

> **Cenário 1 — pedido pequeno, sem desconto**
>
> - **Dado** um pedido de 10 peças que soma R$ 334,00
> - **Quando** a vendedora clica em "Calcular"
> - **Então** o desconto mostrado é R$ 0,00

> **Cenário 2 — pedido médio, 5% de desconto**
>
> - **Dado** um pedido de 25 pijamas que soma R$ 1.747,50
> - **Quando** a vendedora clica em "Calcular"
> - **Então** o desconto mostrado é R$ 87,38

> **Cenário 3 — quantidade inválida**
>
> - **Dado** que o campo de quantidade está vazio
> - **Quando** a vendedora clica em "Calcular"
> - **Então** aparece a mensagem "Informe a quantidade de peças" e nada é calculado

> 💡 **Dica do Prof:** sempre escreva pelo menos um cenário em que **tudo dá certo** (o "caminho feliz") e um em que **algo dá errado** (campo vazio, valor negativo, CPF inválido). Os bugs adoram se esconder no segundo tipo.

### Casos de teste: conferindo se funciona

Um **caso de teste** é um cenário transformado em uma verificação com **entrada** e **saída esperada** exatas. Pense no professor de matemática corrigindo a prova: ele sabe a resposta certa de cada questão antes de corrigir.

A squad monta uma tabela de casos de teste para cada função importante. O caso **CT-04** foi escolhido de propósito no **limite** entre duas faixas, porque é aí que o programador costuma errar `<` por `<=`:

| Caso | Entrada (subtotal, peças) | Saída esperada (desconto) | Por que testar |
| --- | --- | --- | --- |
| CT-01 | 334,00 · 10 | 0,00 | Menos de 20 peças: sem desconto |
| CT-02 | 1.747,50 · 25 | 87,38 | Faixa de 5%, com arredondamento dos centavos |
| CT-03 | 2.000,00 · 50 | 200,00 | Faixa de 10% |
| CT-04 | 1.000,00 · 20 | 50,00 | Limite exato: 20 peças já ganha 5% |
| CT-05 | 5.000,00 · 100 | 750,00 | Limite da faixa de 15% |

Existem dois jeitos de executar esses testes:

1. **Teste manual:** uma pessoa abre o sistema, digita as entradas e confere a saída. Quem tem o papel de Qualidade faz isso antes de cada entrega.
2. **Teste automatizado:** um programa testa o seu programa. Você escreve os casos uma vez e o computador os executa sempre que alguém muda o código. Na nossa turma usamos uma ferramenta chamada **Vitest**.

Assim fica o caso CT-02 como teste automatizado. Você vai aprender a escrever arquivos assim ao longo do ano; por enquanto, basta entender a ideia:

```js
// arquivo: caixa/formatacao/calcularDesconto.test.js
import { test, expect } from 'vitest';                       // ferramentas de teste
import { calcularDesconto } from './calcularDesconto.js';   // a função que vamos testar

test('CT-02: 25 peças ganham 5% de desconto', () => {      // o nome do caso de teste
  expect(calcularDesconto(1747.50, 25)).toBe(87.38);       // "espero que o resultado seja 87.38"
});
```

No terminal, o comando `npm test` executa todos os testes da turma:

```text
 ✓ caixa/formatacao/calcularDesconto.test.js (5 tests)
 Test Files  1 passed (1)
      Tests  5 passed (5)
```

> 🏭 **Na fábrica:** no nosso repositório, um robô (o **CI**, de *Integração Contínua*) roda `npm test` em todo pull request. Se algum teste falhar, aparece um ❌ vermelho e o GitHub **não deixa** fazer o merge. Ninguém consegue estragar a caixa de ferramentas sem querer.

## Parte 3 — Programando junto

### Pair programming: piloto e navegador

Num rali, o carro leva duas pessoas: o **piloto**, que dirige, e o **navegador**, que lê o mapa, avisa as curvas e enxerga o que vem pela frente. Na **programação em par** (*pair programming*) é igual: duas pessoas, **um único computador**.

| Papel | O que faz | O que não faz |
| --- | --- | --- |
| **Piloto** (*driver*) | Segura o teclado e o mouse, escreve o código e explica em voz alta o que está fazendo | Sair digitando sem explicar |
| **Navegador** (*navigator*) | Pensa no próximo passo, confere erros de digitação, consulta a documentação e lembra dos critérios de aceite | Ficar no celular ou tomar o teclado do piloto |

As regras da fábrica:

1. **Troquem de papel a cada 15 minutos.** Use um cronômetro. Os dois precisam pilotar.
2. **Pensem em voz alta.** O piloto narra ("agora vou pegar o valor do campo"); o navegador pergunta ("e se o campo vier vazio?").
3. **Uma tarefa por vez.** Terminou, façam o commit juntos antes de começar a próxima.
4. **Os dois assinam o commit.** Quem não está no teclado entra como coautor na última linha da mensagem: `Co-authored-by: Nome <email>`. Assim o GitHub conta o trabalho dos dois.

> 💡 **Dica do Prof:** o par produz menos linhas de código por hora do que duas pessoas sozinhas, mas produz **muito menos erros** e os dois aprendem. Empresas usam pair programming principalmente com quem está chegando no time, e é exatamente o seu caso.

### Revisão de código: quatro olhos veem mais que dois

Antes de um trabalho entrar na `main`, **outra pessoa lê o código** e aprova. Isso se chama **revisão de código** (*code review*). É como pedir para um amigo ler a sua redação antes de entregar: ele acha erros que você não enxerga mais, porque já leu o texto dez vezes.

Na fábrica, a revisão é feita no **pull request** do GitHub (o tutorial da Parte 4 mostra onde clicar), por **alguém de outra squad**. Use os três tipos de comentário:

- **Pergunta:** "O que acontece se o CPF vier com espaço no final?"
- **Sugestão:** "Dá para usar `somenteDigitos` da caixa aqui, em vez de repetir o `replace`."
- **Elogio:** "O nome `calcularFrete` deixou claro o que a função faz."

> ⚠️ **Atenção:** comente o **código**, nunca a **pessoa**. "Esta função não trata o campo vazio" ajuda. "Você esqueceu de novo" só machuca.

### Definition of Done: quando algo está "pronto"?

Para o aluno, "pronto" muitas vezes significa "funcionou uma vez no meu computador". Para a fábrica, não. A **Definition of Done** (DoD, "definição de pronto") é a lista que **toda** tarefa precisa cumprir antes de ser considerada entregue. Ela está no modelo de pull request do nosso repositório e entra em vigor a partir do encontro 5:

- [ ] Entrou por pull request, com commits no padrão da turma.
- [ ] Foi aprovado por alguém de outra squad.
- [ ] Os critérios de aceite do ticket foram testados, inclusive no celular (ou no modo dispositivo das DevTools).
- [ ] Nenhum erro aparece no console do navegador.
- [ ] Os testes passam (`npm test`).
- [ ] Toda função nova da caixa tem `@autor`, `@encontro` e `@exemplo`.

> 🏭 **Na fábrica:** os critérios de aceite mudam de ticket para ticket. A Definition of Done é a mesma para tudo. Os dois juntos dizem se o trabalho está pronto.

### Issue e ticket: como o trabalho chega até você

Quando você chama o suporte de uma operadora de celular, recebe um **número de protocolo**. Com esse número, qualquer atendente sabe qual é o seu problema, quem está cuidando dele e se já foi resolvido. Nas fábricas de software, todo trabalho também tem um "protocolo". No GitHub, ele se chama **issue**.

- Uma **issue** é um registro numerado (`#1`, `#2`, `#3`…) na aba **Issues** do repositório. Ela guarda um pedido, um problema ou uma ideia, com título, descrição, responsáveis, etiquetas e uma conversa por comentários.
- Um **ticket** é o nome que as empresas dão a um pedido de trabalho. Na nossa turma, **um ticket é uma issue escrita com o modelo "Ticket"**: ela traz a história de usuário, os critérios de aceite e a estimativa, e tem a etiqueta `ticket`.

Ou seja: **todo ticket é uma issue, mas nem toda issue é um ticket.** O repositório da turma tem três modelos de issue:

| Modelo | Etiqueta | Quem abre | Para quê |
| --- | --- | --- | --- |
| **Ticket** (história de usuário) | `ticket` | O professor, no papel de cliente (PO) | Um pedido do cliente: o laboratório do encontro ou uma parte do sistema da squad |
| **Nova função para a caixa** | `caixa` · `nova-funcao` | Qualquer aluno | Propor uma função para a caixa de ferramentas antes de programá-la, para ninguém fazer a mesma coisa duas vezes |
| **Bug** | `bug` | Qualquer pessoa | Avisar que algo não funciona como deveria |

#### O caminho de um ticket

1. **O cliente pede.** No começo de cada encontro, o professor abre os tickets do dia como issues e os coloca no quadro **Projects** da turma, na coluna *A fazer*.
2. **O trabalho chega até você.** O ticket é atribuído a você ou à sua squad (campo **Assignees**). O GitHub avisa no sininho 🔔 do canto superior direito e, se você deixou ligado, por e-mail. Para ver tudo o que é seu, abra a aba **Issues** e use o filtro `is:open assignee:@me`.
3. **Você assume.** Comente "Vou fazer" na issue e mova o cartão para *Fazendo*. Agora todo mundo sabe que a tarefa tem dono.
4. **Você trabalha numa branch** e abre um pull request. Na descrição do PR, escreva `Closes #12` (troque 12 pelo número da issue).
5. **O ticket fecha sozinho.** Quando o pull request é aprovado e entra na `main`, o GitHub fecha a issue #12 automaticamente, e o cartão vai para *Pronto*.

> 💡 **Dica do Prof:** encontrou um erro numa função da caixa feita por outra squad? **Não corrija escondido**: abra uma issue de **Bug** explicando como reproduzir o erro. Muitas vezes quem fez a função corrige mais rápido, e você ganha pontos de colaboração.

> ⚠️ **Atenção:** uma issue boa diz **o que você fez**, **o que esperava** e **o que aconteceu**. "Não funciona" não ajuda ninguém. "Chamei `validarCPF('529.982.247-25')`, esperava `true` e recebi `false`" ajuda muito.

## Parte 4 — Tutorial: Git e GitHub na prática

O **Git** é um programa que guarda o histórico do seu código, como os pontos de salvamento (*checkpoints*) de um jogo: se algo der errado, você volta para um ponto anterior. O **GitHub** é um site onde a turma inteira guarda esse histórico na nuvem e trabalha junto, como um Google Drive feito para código.

Este tutorial mostra o caminho completo de uma tarefa, da issue até o código entrar na `main`. As figuras são **desenhos simplificados das telas do GitHub**, com os botões mais importantes em destaque. O site muda de visual de vez em quando, mas os nomes dos botões costumam continuar os mesmos.

![O fluxo da fábrica, da issue ao merge](img/00-fluxo-da-fabrica.png)

O trabalho só entra na `main` depois do passo 6. Se o revisor pedir mudanças, você volta à sua branch, faz novos commits e eles entram no mesmo pull request.

### As palavras que você vai usar

| Palavra | O que é | Comparação |
| --- | --- | --- |
| **Repositório** (*repo*) | A pasta do projeto, com todo o histórico | O álbum com todas as versões de um trabalho |
| **Commit** | Um ponto de salvamento, com uma mensagem dizendo o que mudou | O checkpoint do jogo |
| **Branch** | Uma linha de trabalho paralela, onde você mexe sem atrapalhar ninguém | Um rascunho separado da redação oficial |
| **main** | A branch principal, com o código aprovado da turma | A versão oficial, a que vale |
| **Clone** | A cópia do repositório no seu computador | Baixar o projeto |
| **Push** | Enviar os seus commits do computador para o GitHub | Fazer upload |
| **Pull** | Trazer do GitHub as novidades dos colegas | Atualizar |
| **Pull request** (PR) | O pedido para juntar a sua branch na `main`, com revisão | "Professor, pode corrigir e aceitar?" |
| **Merge** | Juntar uma branch em outra | Colar o rascunho aprovado na versão oficial |

![Uma branch sai da main e volta pelo merge](img/00-branch-e-main.png)

A branch é o seu rascunho: você faz quantos commits quiser sem atrapalhar ninguém. Ela só volta para a `main` pelo merge de um pull request aprovado.

### Passo 1 — Prepare a sua conta (só uma vez)

1. Crie uma conta gratuita em **github.com** usando o seu e-mail. Escolha um nome de usuário sério, porque ele vai aparecer no seu currículo (por exemplo, `mariasouza`, e não `xX_mata_zumbi_Xx`). A idade mínima para ter conta no GitHub é 13 anos.
2. Proteja o seu e-mail: em **Settings → Emails**, marque **Keep my email addresses private**. Logo abaixo aparece o seu endereço *noreply*, parecido com `12345678+mariasouza@users.noreply.github.com`. Copie esse endereço: ele vai no próximo passo.
3. Aceite o **convite** do professor para entrar na organização da turma. Ele chega por e-mail e também aparece no sininho 🔔 do GitHub.
4. No computador do laboratório, abra o terminal e diga ao Git quem é você:

```bash
git config --global user.name "mariasouza"                                      # o seu usuário do GitHub
git config --global user.email "12345678+mariasouza@users.noreply.github.com"   # o endereço noreply do passo 2
```

> ⚠️ **Atenção:** o repositório da disciplina é **público**: qualquer pessoa na internet pode ler os commits. Por isso usamos o **usuário** e o e-mail **noreply**, e não o seu nome completo nem o seu e-mail pessoal. Pelo mesmo motivo, nunca coloque no repositório o seu telefone, endereço, foto ou documentos.

### Passo 2 — Copie o repositório para o seu computador (clone)

Na página do repositório `programacao-clientes-web`, clique no botão verde **Code**, escolha **HTTPS** e copie o endereço. Depois, no terminal:

```bash
git clone https://github.com/<organizacao>/programacao-clientes-web.git   # baixa o repositório
cd programacao-clientes-web                                               # entra na pasta
npm install                                                           # instala as ferramentas de teste
npm test                                                              # confere se está tudo funcionando
```

> 💡 **Dica do Prof:** o clone só é feito **uma vez** em cada computador. Nas próximas aulas, você só atualiza com `git pull` (Passo 3).

### Passo 3 — Atualize a main e crie a sua branch

Nunca trabalhe direto na `main`. Antes de começar uma tarefa, traga as novidades da turma e crie uma branch nova, com o nome no padrão da fábrica:

```bash
git switch main                          # vai para a branch principal
git pull                                 # traz o que os colegas já juntaram
git switch -c encontro-03/mariasouza     # cria a branch nova e já entra nela
```

| Tipo de trabalho | Nome da branch | Exemplo |
| --- | --- | --- |
| Laboratório do encontro | `encontro-NN/<usuario>` | `encontro-03/mariasouza` |
| Problemas complementares | `atividades/aula-NN-<usuario>` | `atividades/aula-01-mariasouza` |
| Função nova na caixa | `feat/<nome-da-funcao>` | `feat/mascara-telefone` |
| Correção de bug | `fix/<o-que-corrige>` | `fix/validar-cpf-digitos-iguais` |
| Sistema da squad | `squad-<nome>/<tarefa>` | `squad-ipe/tela-de-estoque` |

### Passo 4 — Trabalhe e faça commits pequenos

Programou uma parte e ela funciona? Faça um commit. Um commit por passo é melhor que um commit gigante no fim da aula.

```bash
git status                                   # mostra o que mudou (em vermelho: ainda não preparado)
git add turmas/2027/alunos/mariasouza/encontro-03/   # prepara os arquivos da sua pasta para o commit
git commit -m "feat(encontro-03): calcula o total do orçamento"   # salva o checkpoint
```

A mensagem segue o padrão **Conventional Commits**: `tipo(escopo): o que foi feito`. Os tipos mais usados são `feat` (algo novo), `fix` (correção), `test` (testes) e `docs` (documentação).

> ⚠️ **Atenção:** evite `git add .` sem olhar o `git status` antes. Você pode acabar enviando arquivos que não são seus, ou mexidos sem querer na pasta de um colega.

### Passo 5 — Envie a branch para o GitHub (push)

```bash
npm test                                     # os testes passam? então pode enviar
git push -u origin encontro-03/mariasouza    # envia a branch; o -u só é preciso no primeiro push
```

Nos próximos envios da mesma branch, basta `git push`.

### Passo 6 — Abra o pull request

1. Abra o repositório no GitHub. Logo depois de um push aparece uma faixa amarela com o botão verde **Compare & pull request**. Clique nele. (Se a faixa sumiu: aba **Pull requests** → **New pull request** → escolha a sua branch.)
2. Confira a direção no alto da página: **base: `main`** ← **compare: `sua-branch`**. A seta quer dizer "juntar a minha branch na main".
3. Escreva um **título** claro, que comece pelo encontro e diga o que o PR entrega, por exemplo `Encontro 3: calculadora de orçamento`.
4. Preencha o **modelo** que já aparece na descrição: o que o PR faz, `Closes #` com o número da issue, o tipo de mudança e a lista da Definition of Done (marque `[x]` no que você cumpriu).
5. Na coluna da direita, em **Reviewers**, escolha o colega de outra squad que vai revisar.
6. Clique em **Create pull request**.

![Tela de abrir um pull request, com os seis pontos do Passo 6](img/00-abrir-pull-request.png)

Depois de criado, o PR mostra embaixo a seção de **checks**: o robô de CI está rodando os testes. Em um ou dois minutos aparece ✅ (passou) ou ❌ (falhou). Se falhou, clique em **Details** para ver qual teste quebrou, corrija na mesma branch, faça commit e push de novo. O PR se atualiza sozinho.

### Passo 7 — Revise o pull request de um colega

Foi escolhido como revisor? O GitHub avisa no sininho 🔔. Para revisar:

1. Abra o PR e leia a descrição e a seção **Como testar**.
2. Se quiser testar no seu computador: `git fetch` e depois `git switch nome-da-branch-do-colega`. Abra a página e confira os critérios de aceite.
3. Vá na aba **Files changed**. Ela mostra cada arquivo com as linhas acrescentadas em verde (`+`) e as removidas em vermelho (`-`).
4. Para comentar uma linha, passe o mouse sobre ela e clique no **+ azul** que aparece à esquerda. Escreva a pergunta, sugestão ou elogio e clique em **Start a review**.
5. Terminou de ler? Clique no botão verde **Review changes**, no alto, à direita. Escreva um resumo e escolha uma opção:
   - **Comment:** só comenta, sem aprovar nem barrar.
   - **Approve:** você aprova; usaria esse código no seu sistema.
   - **Request changes:** há algo que precisa ser corrigido antes do merge.
6. Clique em **Submit review**.

![Tela de revisão de um pull request, com os pontos do Passo 7](img/00-revisar-pull-request.png)

> 🏭 **Na fábrica:** aprovar é assinar embaixo. Só clique em **Approve** se você testou e entendeu o código. Se ficou dúvida, pergunte antes.

### Passo 8 — Responda à revisão

Recebeu comentários? Ótimo: é assim que se aprende.

1. Faça as correções **na mesma branch**, com novos commits, e dê `git push`. Os commits novos entram automaticamente no mesmo PR; não é para abrir outro.
2. Responda cada comentário ("Corrigido no último commit" ou "Não mudei porque…") e clique em **Resolve conversation**. No nosso repositório, o merge só é liberado com todas as conversas resolvidas.
3. Peça uma nova olhada ao revisor clicando no ícone de setas 🔄 ao lado do nome dele, em **Reviewers**. Um push novo cancela a aprovação anterior, então o colega precisa aprovar de novo.

### Passo 9 — Faça o merge na main

No fim da aba **Conversation** do PR fica a caixa de merge. O botão só fica verde quando as três condições da fábrica estão cumpridas:

- [ ] ✅ Os testes passaram (check `testes`).
- [ ] ✅ Pelo menos **1 aprovação** de um colega.
- [ ] ✅ Todas as conversas da revisão estão resolvidas.

Com tudo verde, **quem abriu o PR** faz o merge:

1. Clique em **Merge pull request**.
2. Confira a mensagem e clique em **Confirm merge**. Aparece a etiqueta roxa **Merged**, e a issue ligada pelo `Closes #` é fechada.
3. Clique em **Delete branch**. A branch já cumpriu o seu papel; o histórico continua guardado na `main`.

![Caixa de merge antes e depois, com os pontos do Passo 9](img/00-merge.png)

### Passo 10 — Atualize o seu computador

O merge aconteceu no GitHub. O seu computador ainda não sabe disso:

```bash
git switch main                          # volta para a main
git pull                                 # traz o merge que acabou de acontecer
git branch -d encontro-03/mariasouza     # apaga a branch antiga do seu computador
```

Pronto: o ciclo recomeça no Passo 3 com a próxima tarefa.

### Quando der conflito

Um **conflito** acontece quando duas pessoas mudaram **a mesma linha** do mesmo arquivo. O Git não sabe qual versão é a certa e pede para um humano decidir. Não é erro: é uma conversa.

```bash
git switch main && git pull      # traz a main atualizada
git switch minha-branch          # volta para a sua branch
git merge main                   # junta a main na sua branch; o Git avisa onde há conflito
```

O arquivo com conflito fica marcado assim:

```text
<<<<<<< HEAD
const desconto = 0.05;           ← a sua versão
=======
const desconto = 0.10;           ← a versão que veio da main
>>>>>>> main
```

Apague as marcas `<<<<<<<`, `=======` e `>>>>>>>`, deixe só a versão certa (ou uma mistura das duas), rode `npm test` e finalize com `git add .`, `git commit -m "chore: resolve conflito com a main"` e `git push`. Se o conflito envolver o código de um colega, chame a pessoa e decidam juntos.

### Quando algo dá errado

| Mensagem ou situação | O que significa | O que fazer |
| --- | --- | --- |
| `rejected ... (fetch first)` no push | O GitHub tem commits que você ainda não tem | `git pull` e depois `git push` de novo |
| `Please tell me who you are` | O Git não sabe o seu nome | Refaça o Passo 1 (`git config`) |
| Fiz commit na `main` sem querer | A main local ficou diferente | `git switch -c minha-branch` (leva o commit junto) e chame o professor para arrumar a main local |
| O botão de merge está cinza | Falta uma das três condições do Passo 9 | Leia a mensagem acima do botão: ela diz o que falta |
| `Permission denied` ou `403` | A sua conta ainda não entrou na organização | Aceite o convite do Passo 1 |

> 💡 **Dica do Prof:** prefere clicar a digitar? O **VS Code** tem a aba **Source Control** (o ícone de três bolinhas ligadas), com botões para commit, push e pull. Os comandos de terminal deste tutorial fazem exatamente o mesmo.

## Parte 5 — Como entregar os problemas complementares

Os **exercícios de fixação** de cada aula são para você treinar: responda no caderno ou no console e confira no gabarito. Os **problemas complementares** são entregues no repositório da turma, seguindo o mesmo fluxo de qualquer trabalho da fábrica. Os enunciados e os prazos estão no arquivo de atividades da sua turma, em `turmas/<ano>/atividades/`.

### Onde colocar os arquivos

Dentro da sua pasta de aluno (na pasta da sua turma), crie uma pasta `atividades`, uma subpasta por aula (sempre com dois dígitos) e uma pasta por problema. No exemplo, a aluna `mariasouza` é da turma de 2027:

```text
turmas/2027/alunos/
└── mariasouza/
    ├── encontro-01/                ← os laboratórios das aulas presenciais
    └── atividades/
        └── aula-01/
            ├── README.md           ← o que você fez, dúvidas e o que achou difícil
            ├── problema-1/
            │   ├── index.html
            │   └── main.js
            └── problema-2/
                ├── index.html
                └── main.js
```

O `README.md` da aula responde, em poucas linhas: o que cada problema faz, como testar e qual foi a parte mais difícil. Se um problema não ficou completo, diga o que falta; entregar incompleto e explicado vale mais que não entregar.

### O passo a passo da entrega

1. Atualize a main e crie a branch da aula:

```bash
git switch main
git pull
git switch -c atividades/aula-01-mariasouza    # troque pelo número da aula e o seu usuário
```

2. Resolva os problemas, um commit por problema:

```bash
git add turmas/2027/alunos/mariasouza/atividades/aula-01/problema-1/
git commit -m "feat(atividades): resolve o problema 1 da aula 1"
```

3. Envie a branch com `git push -u origin atividades/aula-01-mariasouza`.
4. Abra o pull request com o título **`Atividades — Aula 1 — problemas complementares`**. No modelo, marque o tipo "Não afeta a caixa de ferramentas" e os itens da Definition of Done que se aplicam.
5. Peça revisão a **um colega de outra squad**. O professor também acompanha e pode comentar.
6. Responda à revisão (Passo 8 do tutorial). Com a aprovação e os testes verdes, faça o merge (Passo 9).

> ⚠️ **Atenção:** a entrega só conta quando o PR está **aberto até o prazo**. Um PR aberto no prazo e aprovado depois vale normalmente; um código que ficou só no seu computador não vale.

> 🏭 **Na fábrica:** o painel da turma conta suas entregas, revisões e merges. Revisar com cuidado os problemas dos colegas também entra na sua nota de soft skills.

## Exercícios de fixação da introdução

Responda no caderno. As respostas comentadas estão no [gabarito](#gabarito-comentado), no fim desta introdução.

**F1. Funcional ou não funcional?** Classifique cada requisito de um sistema de vendas:

- a) O sistema mostra a lista de pedidos atrasados.
- b) A página abre em menos de 2 segundos no 4G.
- c) O sistema calcula o troco da venda.
- d) O sistema funciona nos navegadores Chrome e Firefox.

**F2. Escreva a história de usuário.** A dona de uma loja de roupas disse: "Eu queria saber quais pijamas estão acabando, porque já perdi venda por falta de estoque." Reescreva o pedido no molde **Como …, quero …, para …**.

**F3. Qual evento do Scrum?** Diga se cada situação acontece no *planning*, na *daily*, na *review* ou na *retrospectiva*:

- a) "Hoje eu terminei a máscara do telefone e agora vou fazer o CPF."
- b) A squad mostra ao cliente o cadastro funcionando.
- c) "Da próxima vez, vamos combinar quem revisa antes de começar."
- d) A squad quebra o ticket em cinco tarefas e estima cada uma.

**F4. Qual papel da squad?** Diga se a atitude é de quem está em *Facilitação*, *Qualidade* ou *Comunicação*:

- a) Confere, antes do pull request, se há erros no console.
- b) Escreve o README do sistema e apresenta a demo.
- c) Percebe que um colega está travado há 15 minutos e chama ajuda.

**F5. Verificável ou não?** Quais destes critérios de aceite são verificáveis? Reescreva os que não são.

- a) O formulário deve ser fácil de usar.
- b) O botão "Cadastrar" fica desabilitado enquanto o CPF estiver inválido.
- c) O sistema deve ser rápido.

**F6. Coloque em ordem.** Numere os passos de 1 a 7, na ordem certa do fluxo da fábrica: ( ) fazer o merge · ( ) abrir o pull request · ( ) `git switch -c` · ( ) `git commit` · ( ) receber a aprovação · ( ) `git push` · ( ) `git pull` na main.

**F7. Complete os comandos.** Você vai fazer o laboratório do encontro 4. Seu usuário é `joaopedro`.

```bash
git switch ______
git ______
git switch -c ______________________
```

**F8. O que acontece?** Um pull request tem na descrição a linha `Closes #27`. O que essa linha faz, e em que momento?

## Atividades da sua turma

Os **problemas complementares** da introdução e o primeiro ticket do cliente mudam a cada ano. Eles estão na pasta da sua turma: `turmas/<ano>/atividades/00-introducao.md`. A lista de turmas fica em [`turmas/`](../turmas/README.md).

## Glossário da fábrica

| Termo | Significado |
| --- | --- |
| **Approve** | Botão da revisão no GitHub que aprova um pull request |
| **Assignee** | A pessoa responsável por uma issue ou pull request |
| **Backlog** | Lista de tudo o que o cliente quer, em ordem de importância |
| **Branch** | Linha de trabalho paralela no Git, separada da `main` |
| **Bug** | Erro no software: algo que não funciona como deveria |
| **Caixa de ferramentas** | A biblioteca de funções JavaScript que a turma constrói junta, na pasta `caixa/` |
| **Caso de teste** | Uma entrada e a saída esperada para conferir se o código funciona |
| **Cenário** | Situação de uso descrita como Dado / Quando / Então |
| **CI** (Integração Contínua) | O robô que roda os testes em todo pull request |
| **Clone** | Cópia do repositório no seu computador |
| **Code review** | Revisão do código por outra pessoa antes do merge |
| **Commit** | Ponto de salvamento no Git, com uma mensagem |
| **Conflito** | Quando duas pessoas mudam a mesma linha e o Git pede que um humano decida |
| **Critério de aceite** | Condição verificável que o cliente exige para aceitar a entrega |
| **Daily** | Reunião rápida, em pé: o que fiz, o que farei, o que me trava |
| **Definition of Done** (DoD) | Lista que toda tarefa precisa cumprir para estar "pronta" |
| **História de usuário** | Requisito escrito como "Como …, quero …, para …" |
| **Incremento** | O pedaço de software pronto no fim do sprint |
| **Issue** | Registro numerado de um pedido, problema ou ideia no GitHub |
| **Kanban** | Quadro de tarefas com colunas como A fazer, Fazendo e Pronto |
| **main** | A branch principal, com o código aprovado |
| **Merge** | Juntar uma branch em outra |
| **Pair programming** | Duas pessoas, um computador: piloto e navegador |
| **Planning poker** | Estimativa da squad com cartas 1, 2, 3, 5, 8, 13 |
| **Product Owner** (PO) | Quem fala pelo cliente e decide as prioridades |
| **Pull** | Trazer do GitHub as novidades dos colegas |
| **Pull request** (PR) | Pedido para juntar uma branch na `main`, com revisão |
| **Push** | Enviar os seus commits para o GitHub |
| **Repositório** | Pasta do projeto com todo o histórico |
| **Requisito** | Algo que o sistema precisa fazer (funcional) ou como precisa ser (não funcional) |
| **Retrospectiva** | Reunião sobre como a equipe trabalhou: manter, melhorar, experimentar |
| **Review** (Sprint Review) | Demonstração do que ficou pronto para o cliente |
| **Scrum** | Método ágil que organiza o trabalho em sprints, com papéis e eventos definidos |
| **Scrum Master** | Quem cuida do processo; na squad, o papel de Facilitação |
| **Sprint** | Ciclo curto de trabalho; na fábrica, um encontro |
| **Squad** | Equipe pequena e completa, com 3 pessoas na nossa turma |
| **Ticket** | Pedido de trabalho; na turma, uma issue com o modelo Ticket |

## Gabarito comentado

### Exercícios de fixação

**F1.** a) **Funcional**: é uma ação do sistema (mostrar a lista). b) **Não funcional**: fala de rapidez, não de uma ação. c) **Funcional**: calcular o troco é algo que o sistema faz. d) **Não funcional**: é uma qualidade (compatibilidade com navegadores).

**F2.** Uma resposta possível: *Como dona da loja, quero ver quais pijamas estão com estoque baixo, para repor antes de perder vendas.* O "para" vem da frase dela ("já perdi venda por falta de estoque") e mostra o valor do pedido.

**F3.** a) **Daily**: é o "o que fiz, o que vou fazer". b) **Review**: mostrar o produto ao cliente. c) **Retrospectiva**: fala de como a equipe trabalha. d) **Planning**: quebrar e estimar tarefas acontece no começo do sprint.

**F4.** a) **Qualidade**. b) **Comunicação**. c) **Facilitação**: cuidar para ninguém ficar travado é papel de quem facilita.

**F5.** Só o **b** é verificável: dá para testar e responder sim ou não. Reescritas possíveis: a) "Uma vendedora que nunca usou o sistema cadastra um cliente em menos de 2 minutos, sem ajuda." c) "A lista aparece em menos de 1 segundo com 500 clientes cadastrados."

**F6.** 1. `git pull` na main → 2. `git switch -c` → 3. `git commit` → 4. `git push` → 5. abrir o pull request → 6. receber a aprovação → 7. fazer o merge. O `git pull` vem primeiro para a branch nascer da versão mais nova da main.

**F7.**

```bash
git switch main
git pull
git switch -c encontro-04/joaopedro
```

O nome segue o padrão `encontro-NN/<usuario>`, com dois dígitos no número do encontro.

**F8.** A linha liga o pull request à issue #27. A issue **não** fecha quando o PR é aberto: ela fecha automaticamente **no momento do merge** na `main`.

---

[← Sumário](README.md) · [Aula 1 →](aula-01-primeiros-passos.md)
