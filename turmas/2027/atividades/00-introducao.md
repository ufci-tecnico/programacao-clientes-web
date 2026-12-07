[← Atividades da turma 2027](README.md) · [Introdução da apostila](../../../apostila/00-introducao.md)

# Introdução — Atividades da turma 2027

**Leia antes:** [Introdução da apostila](../../../apostila/00-introducao.md), com o tutorial de Git e GitHub.

## Problemas complementares

**Prazo:** pull request aberto até o encontro 2 (11/3/2027).

- **pasta:** `turmas/2027/alunos/<seu-usuario>/atividades/aula-00/`, com uma subpasta por problema;
- **branch:** `atividades/aula-00-<seu-usuario>`;
- **pull request:** `Atividades — Aula 0 — problemas complementares`, com revisão de um colega de outra squad.

O passo a passo está na [Parte 5 da Introdução](../../../apostila/00-introducao.md#parte-5--como-entregar-os-problemas-complementares).

### Problema 1 — O ticket da taxa de entrega

O aplicativo de delivery **LancheJá** quer mostrar a **taxa de entrega** antes de o cliente fechar o pedido. A regra depende da distância em quilômetros (um número inteiro): até 2 km, entrega grátis; de 3 a 5 km, R$ 5,00; de 6 a 10 km, R$ 9,00; acima de 10 km, o app mostra "Fora da área de entrega". A distância precisa ser um número inteiro maior que zero.

Crie o arquivo `problema-1/ticket.md` com:

1. A **história de usuário**, no molde Como / quero / para.
2. Pelo menos **4 critérios de aceite** verificáveis, em formato de lista de tarefas (`- [ ]`).
3. **3 cenários** no formato Dado / Quando / Então, sendo pelo menos um de erro.
4. Uma **tabela com 6 casos de teste** (entrada e saída esperada), incluindo os limites entre as faixas.

Você ainda não precisa programar nada: este é o trabalho que a squad faz **antes** de abrir o editor de código.

### Problema 2 — O seu primeiro ciclo completo na fábrica

Este problema é o fluxo inteiro do tutorial, do começo ao fim.

1. Crie (ou complete) o arquivo `turmas/2027/alunos/<seu-usuario>/README.md` com: seu primeiro nome ou apelido (nunca o nome completo: o repositório é público), sua squad, seu papel neste trimestre e uma frase sobre o que você quer aprender em programação web.
2. Na pasta `atividades/aula-00/`, crie o `README.md` da entrega, explicando os dois problemas.
3. Abra o pull request da aula 00 com o modelo preenchido e peça revisão a um colega de outra squad.
4. **Revise o pull request de outro colega**: deixe pelo menos uma pergunta, uma sugestão e um elogio, e envie a revisão com **Approve** ou **Request changes**.
5. No `README.md` da sua entrega, cole o link da revisão que você fez.
6. Com o seu PR aprovado e os testes verdes, faça o merge e apague a branch.

## Gabarito comentado dos problemas complementares

### Problema 1 — resposta-modelo

**História:** Como **cliente do LancheJá**, quero **ver a taxa de entrega antes de fechar o pedido**, para **saber quanto vou pagar no total e não ter surpresa**.

**Critérios de aceite:**

- [ ] Distâncias de 1 a 2 km mostram "Entrega grátis".
- [ ] Distâncias de 3 a 5 km mostram "Taxa de entrega: R$ 5,00".
- [ ] Distâncias de 6 a 10 km mostram "Taxa de entrega: R$ 9,00".
- [ ] Distâncias acima de 10 km mostram "Fora da área de entrega" e o botão de finalizar fica desabilitado.
- [ ] Distância vazia, zero, negativa ou com vírgula mostra "Informe a distância em km" e nenhuma taxa.

**Cenários:**

- **Dado** um endereço a 2 km, **quando** o cliente abre o carrinho, **então** aparece "Entrega grátis".
- **Dado** um endereço a 7 km, **quando** o cliente abre o carrinho, **então** aparece "Taxa de entrega: R$ 9,00".
- **Dado** um endereço a 15 km, **quando** o cliente abre o carrinho, **então** aparece "Fora da área de entrega" e não dá para finalizar.

**Casos de teste:**

| Caso | Entrada (km) | Saída esperada | Por que testar |
| --- | --- | --- | --- |
| CT-01 | 2 | Entrega grátis | Último valor da faixa grátis |
| CT-02 | 3 | R$ 5,00 | Primeiro valor da segunda faixa |
| CT-03 | 5 | R$ 5,00 | Último valor da segunda faixa |
| CT-04 | 10 | R$ 9,00 | Último valor da terceira faixa |
| CT-05 | 11 | Fora da área de entrega | Primeiro valor fora da área |
| CT-06 | 0 | mensagem de erro | A distância precisa ser maior que zero |

Os casos CT-01 a CT-05 ficam exatamente nos limites entre as faixas, onde os erros de `<` e `<=` aparecem.

### Problema 2 — o que o professor confere

- [ ] `turmas/2027/alunos/<usuario>/README.md` com primeiro nome ou apelido, squad, papel e objetivo, sem dados pessoais.
- [ ] Branch com o nome `atividades/aula-00-<usuario>`.
- [ ] Pull request com o modelo preenchido e revisor de outra squad.
- [ ] Revisão feita no PR de um colega, com pergunta, sugestão e elogio, e link dela no README da entrega.
- [ ] Merge feito e branch apagada.

---

[← Atividades da turma 2027](README.md) · [Aula 1 →](aula-01.md)
