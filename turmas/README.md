# Turmas

Cada ano letivo da disciplina tem uma pasta aqui. Ela guarda tudo o que é **daquela turma**: o cliente e o tema do trabalho, o calendário, os problemas complementares, os laboratórios dos alunos e os sistemas das squads.

As pastas dos anos anteriores ficam como **acervo**: qualquer turma pode estudar o que as anteriores construíram. A caixa de ferramentas não fica aqui: ela está na raiz do repositório, em [`caixa/`](../caixa/README.md), e cresce com a contribuição de todas as turmas.

## As turmas

| Ano | Cliente e tema do trabalho | Situação | Pasta |
| --- | --- | --- | --- |
| 2027 | Confecção de moda íntima de Nova Friburgo | em andamento | [2027](2027/README.md) |

## O que é permanente e o que muda a cada ano

| Permanente (raiz do repositório) | Muda a cada ano (`turmas/<ano>/`) |
| --- | --- |
| A apostila: teoria, exemplos, exercícios de fixação e seus gabaritos (`apostila/`) | O cliente, o tema do trabalho e o calendário (`README.md`) |
| A caixa de ferramentas, que cresce a cada turma (`caixa/`) | A configuração da turma: usuários e squads (`turma.json`) |
| O fluxo de trabalho, os modelos de issue e de PR, as automações (`CONTRIBUTING.md`, `.github/`) | Os problemas complementares, os tickets e os gabaritos de cada aula (`atividades/`) |
| O guia do professor (`docs/`) | Os laboratórios e as atividades de cada aluno (`alunos/`) |
| | Os sistemas das squads para o cliente (`squads/`) |
| | Tech talks e retrospectivas (`docs/`) |

## Como é a pasta de uma turma

```
turmas/2027/
├── README.md          ← cliente, tema, calendário, squads e avaliação
├── turma.json         ← usuários do GitHub, squads e datas (lido pelo painel)
├── atividades/        ← por aula: problemas complementares, ticket do projeto e gabarito
│   ├── README.md          calendário das aulas e prazos
│   ├── 00-introducao.md
│   └── aula-01.md …
├── alunos/
│   └── <usuario>/
│       ├── README.md      apresentação (só apelido, sem dados pessoais)
│       ├── encontro-01/   laboratórios dos encontros
│       └── atividades/    problemas complementares, uma pasta por aula
├── squads/
│   └── <squad>/           os sistemas da squad para o cliente
└── docs/
    ├── tech-talks.md
    └── retrospectivas/
```

## Como aproveitar o acervo

- **Antes de começar um sistema**, veja o que as turmas anteriores fizeram em `turmas/<ano>/squads/`. Um bom programador lê muito código antes de escrever o seu.
- **Antes de criar uma função**, procure no catálogo (`npm run catalogo`): talvez uma turma anterior já tenha feito, e você pode usar, testar melhor ou corrigir.
- **Não altere** as pastas das turmas anteriores. Para usar uma ideia, copie para a pasta da sua turma e cite de onde veio no README.

## Privacidade

Este repositório é **público** e muitos alunos são menores de idade. Por isso:

- cada aluno aparece só pelo **usuário do GitHub**, e os commits usam o e-mail *noreply* do GitHub (veja o Passo 1 do tutorial, na Introdução da apostila);
- o `turma.json` tem só usuários e squads: nomes e e-mails ficam com o professor, fora do repositório;
- ninguém coloca no repositório nome completo, telefone, endereço, foto, documentos ou dados reais de clientes;
- o painel publicado mostra só números da turma; os dados individuais ficam com o professor.

## Abrindo a pasta de um novo ano

O professor copia `_modelo/` para `turmas/<ano>/`, preenche o README, o `turma.json` e as atividades, e acrescenta o ano à tabela acima. O passo a passo completo está no [guia do professor](../docs/GUIA-DO-PROFESSOR.md#3-abrindo-um-novo-ano-letivo).
