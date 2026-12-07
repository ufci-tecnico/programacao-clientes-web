[← Aula 8](aula-08-lacos.md) · [Sumário](README.md) · [Aula 10 →](aula-10-funcoes-de-alta-ordem.md)

# Aula 9 — Guia da maratona relâmpago: o primeiro sprint

Esta aula é diferente: ela **não traz conteúdo novo**. É o guia do dia da **maratona relâmpago**, quando a squad vive um **sprint completo** da fábrica em um único encontro: planejar, programar, revisar, demonstrar ao cliente e avaliar o próprio trabalho.

Tudo o que você vai usar já foi visto nas Aulas 1 a 8 e na [Introdução](00-introducao.md). O que vale nota hoje é **trabalhar como uma fábrica**: dividir o trabalho, integrar o código de todos e entregar algo que funciona no fim do tempo.

O desafio da sua turma (o ticket, as opções e as regras de avaliação) está em `turmas/<ano>/atividades/aula-09.md`.

---

## 1. Antes do dia

**Cada pessoa:**

- [ ] Releia as Aulas 5 a 8 (DOM, eventos, arrays e laços): elas são a base de qualquer sistema da maratona.
- [ ] Confira se o repositório está atualizado e funcionando no computador do laboratório: `git switch main`, `git pull`, `npm install`, `npm test`.
- [ ] Rode `npm run catalogo` e anote **três funções da caixa** que podem ser úteis. A maratona exige reaproveitar funções de colegas.

**A squad:**

- [ ] Confirme quem está em cada papel neste trimestre: Facilitação, Qualidade e Comunicação.
- [ ] Combine quem traz o cronômetro (o do celular serve).

---

## 2. A linha do tempo do sprint

São cerca de 100 minutos. Quem está em **Facilitação** cuida do relógio.

| Tempo | Etapa | O que acontece | Quem conduz |
| --- | --- | --- | --- |
| 0 a 10 min | **Planning** | Ler o ticket, escolher a opção, quebrar em tarefas, estimar e dividir | Facilitação |
| 10 a 40 min | **Desenvolvimento 1** | Programar em pares, commits pequenos | Todos |
| 40 a 42 min | **Daily** | Em pé: o que fiz, o que vou fazer, o que me trava | Facilitação |
| 42 a 70 min | **Desenvolvimento 2** | Terminar, integrar, abrir o pull request, revisar | Todos; Qualidade revisa |
| 70 a 90 min | **Review** | Demonstração de 2 minutos por squad para o cliente | Comunicação |
| 90 a 100 min | **Retrospectiva** | Manter, melhorar, experimentar | Todos |

> 🏭 **Na fábrica:** num sprint de verdade, o tempo é **fixo** e o que muda é o escopo. Se faltar tempo, a squad entrega **menos funcionalidades**, mas entrega funcionando. Nunca "quase tudo, mas quebrado".

---

## 3. Planning (10 minutos)

### 3.1 Entender o pedido

Leiam a história de usuário e os critérios de aceite **em voz alta**. Cada critério é uma pergunta que a demo vai responder com "sim" ou "não". Se algo não estiver claro, perguntem ao cliente (o professor) **agora**, e não aos 60 minutos.

### 3.2 Quebrar em tarefas

Uma boa tarefa:

- cabe em **15 a 30 minutos**;
- tem um resultado que dá para **ver** ou **testar** ("o botão soma o item na tabela");
- começa com um **verbo** ("Criar", "Calcular", "Mostrar").

Um exemplo, para uma história inventada ("Como **organizador do torneio**, quero **registrar o placar de cada partida e ver a classificação**, para **saber quem vai para a final**"):

| # | Tarefa | Estimativa | Quem |
| --- | --- | --- | --- |
| 1 | Criar a página com o formulário de placar (time A, time B, gols) | 2 | Ana e Beto |
| 2 | Guardar cada partida num array de objetos | 1 | Ana e Beto |
| 3 | Calcular os pontos de cada time (vitória 3, empate 1) com um laço | 3 | Caio |
| 4 | Mostrar a classificação numa tabela | 2 | Caio |
| 5 | Validar o formulário (gols não negativos, times diferentes) | 2 | Ana |
| 6 | Criar uma função nova para a caixa, com teste | 3 | Beto |

### 3.3 Estimar e dividir

Estimem com as cartas **1, 2, 3, 5, 8, 13**, comparando o tamanho das tarefas entre si, e não em minutos (veja o *planning poker* na Introdução). Uma tarefa 8 ou 13 é grande demais: quebrem em duas.

Dividam as tarefas para que **cada pessoa tenha trabalho desde o primeiro minuto** e para que as tarefas dependam pouco umas das outras. Anotem tudo na folha de planning, ou num quadro do GitHub Projects.

> 💡 **Dica do Prof:** comece pelas tarefas que entregam o **mínimo funcionando** (no exemplo, as tarefas 1, 2 e 4). Validação, estilo e extras vêm depois. Se o tempo acabar, a demo ainda mostra algo que funciona.

---

## 4. Desenvolvimento (cerca de 60 minutos, com a daily no meio)

### 4.1 Organização do código e do Git

- **Uma branch da squad** para a maratona, criada a partir da `main` atualizada. O nome está no ticket da turma (normalmente `squad-<nome>/maratona`).
- Cada par trabalha num **arquivo diferente** sempre que possível (por exemplo, um no `main.js` e outro numa função nova da caixa). Assim, quase não há conflito.
- **Commits pequenos**, um por tarefa, no padrão `feat(maratona): …`.
- **Antes de cada `git push`, faça `git pull`** para trazer o que os colegas já enviaram. Se aparecer conflito, resolvam juntos (veja "Quando der conflito" na Introdução).

### 4.2 Reaproveitar a caixa

A maratona pede que a squad use funções da caixa criadas por **outras** pessoas. Para usar uma:

1. Encontre a função: `npm run catalogo`, ou abra a pasta `caixa/`.
2. Leia o comentário dela: o que recebe, o que devolve, o `@exemplo`.
3. Importe no seu `main.js`, lembrando que o `<script>` precisa de `type="module"`:

```js
import { formatarMoeda } from '../../../../../caixa/formatacao/formatarMoeda.js';
```

Conte as pastas com cuidado: o `import` sobe da pasta do sistema até a raiz do repositório. A partir de `turmas/<ano>/squads/<squad>/maratona/`, são **cinco** `../`. O `CONTRIBUTING.md` traz outros exemplos.

Se a função tiver um bug, **não mude escondido**: abra uma issue de Bug ou um pull request de correção.

### 4.3 A daily (2 minutos, em pé)

Cada pessoa responde, em até 30 segundos:

1. **O que eu fiz** desde o planning?
2. **O que vou fazer** agora?
3. **O que está me travando?**

Os problemas **não são resolvidos na daily**: quem facilita anota e, logo depois, junta quem pode ajudar. Se a squad estiver atrasada, a daily é a hora de **cortar escopo**: o que dá para deixar de fora e ainda cumprir os critérios principais?

### 4.4 Integrar e revisar

Com uns 20 minutos de antecedência, a squad junta tudo:

1. Todos fazem `git pull` e testam o sistema **juntos**, no mesmo computador.
2. Quem está em **Qualidade** confere os critérios de aceite um por um, abre o console para procurar erros e testa no modo celular das DevTools.
3. A squad abre o **pull request**, preenchendo o modelo, e pede revisão a alguém de **outra squad**.
4. Com a aprovação e os testes passando, a squad faz o merge.

---

## 5. Review: a demo de 2 minutos

Quem está em **Comunicação** apresenta ao cliente. Um roteiro que funciona:

1. **Para quem e o quê** (15 s): "Fizemos o *X* para o *Y*."
2. **Mostrar funcionando** (1 min): percorra os critérios de aceite na ordem, mostrando cada um na tela. Teste antes!
3. **Como a fábrica trabalhou** (30 s): quais funções da caixa a squad reaproveitou e qual função nova criou.
4. **O que ficou de fora** (15 s): seja honesto. "Não deu tempo de *Z*; seria a próxima tarefa."

> ⚠️ **Atenção:** nunca demonstre código que ninguém testou. Uma demo que quebra na frente do cliente é pior que uma demo menor que funciona.

---

## 6. Retrospectiva (10 minutos)

A squad conversa sobre **como trabalhou** (e não sobre o produto, que já foi discutido na review). Três colunas:

| Manter | Melhorar | Experimentar |
| --- | --- | --- |
| O que funcionou e vamos repetir? | O que atrapalhou hoje? | O que vamos tentar diferente no próximo sprint? |

Regras: todo mundo fala; criticamos o **processo**, nunca a pessoa; cada item de "Experimentar" vira uma **ação concreta** ("na próxima, cada par trabalha num arquivo diferente").

Quem está em **Comunicação** registra a retrospectiva num arquivo `.md` em `turmas/<ano>/docs/retrospectivas/`, por pull request.

---

## 7. Erros comuns na maratona

| Erro | Consequência | Como evitar |
| --- | --- | --- |
| Começar a programar sem planning | Duas pessoas fazem a mesma coisa; ninguém faz outra | Os 10 minutos de planning são obrigatórios |
| Tarefas grandes demais | Aos 60 minutos, nada está pronto | Quebrar até caberem em 15 a 30 minutos |
| Todos no mesmo arquivo | Conflitos a cada push | Dividir por arquivo; `git pull` antes de `git push` |
| Integrar só no fim | O sistema não funciona quando as partes se juntam | Juntar e testar a cada tarefa pronta |
| Gastar tempo com o visual | O sistema fica bonito e incompleto | Primeiro funcionando, depois bonito |
| Esconder um problema | A squad descobre tarde demais | Falar na daily: "estou travado em…" |

---

## 8. Checklist final da squad

- [ ] Os critérios de aceite principais funcionam e foram testados por quem está em Qualidade.
- [ ] Nenhum erro no console do navegador.
- [ ] Pelo menos as funções da caixa exigidas pelo ticket foram reaproveitadas por `import`.
- [ ] A função nova da caixa tem comentário completo (`@autor`, `@turma`, `@encontro`, `@exemplo`) e teste.
- [ ] Tudo entrou por pull request, revisado por outra squad.
- [ ] A demo foi apresentada e a retrospectiva foi registrada.

---

[← Aula 8](aula-08-lacos.md) · [Sumário](README.md) · [Aula 10 →](aula-10-funcoes-de-alta-ordem.md)
