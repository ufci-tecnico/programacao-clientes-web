# Programação de Clientes Web — Friburgo Dev Jr.

Repositório da disciplina **Programação de Clientes Web** do Curso Técnico em Informática da UFCIRJ Nova Friburgo.

Aqui a turma funciona como uma fábrica de software, a **Friburgo Dev Jr.** Cada ano letivo tem a sua pasta, com os laboratórios dos alunos, os sistemas das squads e o trabalho para o cliente daquele ano. Tudo fica guardado: quem chega pode ver o que as turmas anteriores construíram.

> A **caixa de ferramentas** é uma biblioteca de funções JavaScript que cresce a cada ano. Toda turma usa o que as anteriores criaram e deixa as suas próprias funções para as próximas. Uma função sua usada por outra squad, ou por uma turma futura, vale mais do que dez funções que ninguém usa.

## Turma atual

| Ano | Cliente e tema do trabalho | Pasta |
| --- | --- | --- |
| **2027** | Confecção de moda íntima de Nova Friburgo | [`turmas/2027/`](turmas/2027/README.md) |

As turmas anteriores estão listadas em [`turmas/`](turmas/README.md).

## Como o repositório está organizado

O que é **permanente** fica na raiz. O que **muda a cada ano** fica dentro de `turmas/<ano>/`.

```
programacao-clientes-web/
├── apostila/          ← PERMANENTE: teoria, exemplos e exercícios de fixação de cada aula
├── caixa/             ← PERMANENTE E CRESCENTE: a caixa de ferramentas de todas as turmas
├── turmas/
│   ├── README.md      ← lista de turmas e como cada ano funciona
│   ├── _modelo/       ← esqueleto copiado para abrir a pasta de um novo ano
│   ├── 2027/          ← tudo o que é da turma de 2027
│   │   ├── README.md      cliente, calendário, squads e avaliação
│   │   ├── turma.json     configuração da turma (usuários e squads)
│   │   ├── atividades/    problemas complementares e tickets de cada aula, com gabaritos
│   │   ├── alunos/        uma pasta por aluno: laboratórios e atividades
│   │   ├── squads/        uma pasta por squad: os sistemas para o cliente
│   │   └── docs/          tech talks e retrospectivas
│   └── 2028/ …
├── docs/              ← guia do professor
├── scripts/           ← catálogo da caixa e painel da turma
└── .github/           ← modelos de issue e pull request, automações (CI e painel)
```

## Começando

```bash
git clone https://github.com/<organizacao>/programacao-clientes-web.git
cd programacao-clientes-web
npm install
npm test
```

Depois, leia a [Introdução da apostila](apostila/00-introducao.md): ela explica como a fábrica trabalha e traz o tutorial de Git e GitHub. Em seguida, abra o README da sua turma em `turmas/<ano>/`.

## Regras de ouro

1. Ninguém faz commit direto na `main`: todo código entra por **pull request**.
2. Todo pull request precisa da **aprovação de um colega** e dos **testes passando** (o robô de CI confere).
3. Commits seguem o padrão **Conventional Commits** (`feat:`, `fix:`, `test:`, `docs:`…).
4. Trabalhe só na pasta da **sua turma**: na sua pasta de aluno, na pasta da sua squad ou na caixa. As pastas das turmas anteriores são um acervo para consulta e não são alteradas.
5. Na caixa, mudança no jeito de usar uma função que já existe só depois de discutir numa issue, porque turmas inteiras podem depender dela.
6. Pull requests pequenos, revisados com respeito: pergunte, sugira, elogie.
7. **Repositório público:** use só o seu usuário do GitHub e o e-mail *noreply*. Nunca coloque aqui nome completo, telefone, endereço, foto ou documentos.

## Comandos úteis

| Comando | O que faz |
| --- | --- |
| `npm test` | Roda todos os testes |
| `npm run lint` | Confere o padrão de código (ESLint) |
| `npm run catalogo` | Mostra o catálogo da caixa, com as funções de todas as turmas |
| `npm run catalogo -- --turma 2027` | Mostra só as funções criadas pela turma de 2027 |
| `npm run painel` | Gera o painel coletivo da turma atual em `painel-local/` |

## Versões da caixa

A caixa de ferramentas segue o **Versionamento Semântico** (`MAJOR.MINOR.PATCH`), contínuo de um ano para o outro. As versões publicadas ficam em [Releases](../../releases) e as mudanças, no [CHANGELOG.md](CHANGELOG.md), com a turma que fez cada uma.
