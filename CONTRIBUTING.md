# Como contribuir

Este é o fluxo de trabalho da Friburgo Dev Jr. É o mesmo usado em fábricas de software de verdade, e vale para todas as turmas. O passo a passo com figuras está no [tutorial de Git e GitHub da apostila](apostila/00-introducao.md#parte-4--tutorial-git-e-github-na-prática).

## 1. O fluxo em 7 passos

```
issue → branch → commits → push → pull request → revisão → merge
```

1. **Pegue (ou abra) uma issue.** Todo trabalho começa num ticket: um laboratório do encontro, uma função nova para a caixa, um bug. Os tickets da sua turma têm a etiqueta `turma-<ano>`.
2. **Atualize a `main` e crie uma branch:**
   ```bash
   git switch main
   git pull
   git switch -c feat/validar-cpf
   ```
3. **Trabalhe em commits pequenos**, no padrão Conventional Commits:
   ```bash
   git add caixa/validacao/validarCPF.js caixa/validacao/validarCPF.test.js
   git commit -m "feat(caixa): adiciona validarCPF"
   ```
4. **Rode os testes antes de enviar:** `npm test` e `npm run lint`.
5. **Envie a branch:** `git push -u origin feat/validar-cpf`
6. **Abra o pull request** no site do GitHub (ou com `gh pr create`), preenchendo o modelo. Escreva `Closes #12` para fechar a issue automaticamente.
7. **Peça revisão a um colega de outra squad.** Responda aos comentários com novos commits na mesma branch. Depois da aprovação e com os testes verdes, faça o merge e apague a branch.

## 2. Nomes de branch

| Tipo de trabalho | Nome da branch | Exemplo |
| --- | --- | --- |
| Laboratório do encontro | `encontro-NN/<usuario>` | `encontro-03/mariasouza` |
| Problemas complementares | `atividades/aula-NN-<usuario>` | `atividades/aula-01-mariasouza` |
| Função nova na caixa | `feat/<nome-da-funcao>` | `feat/mascara-telefone` |
| Correção de bug | `fix/<o-que-corrige>` | `fix/validar-cpf-digitos-iguais` |
| Sistema da squad | `squad-<nome>/<tarefa>` | `squad-ipe/tela-de-estoque` |
| Documentação | `docs/<assunto>` | `docs/catalogo-da-caixa` |

## 3. Mensagens de commit (Conventional Commits)

Formato: `tipo(escopo): descrição no imperativo`

| Tipo | Quando usar | Exemplo |
| --- | --- | --- |
| `feat` | Algo novo | `feat(caixa): adiciona formatarData` |
| `fix` | Correção de bug | `fix(caixa): aceita CPF com pontos e traço` |
| `test` | Testes novos ou corrigidos | `test(caixa): cobre CPF com dígitos repetidos` |
| `docs` | Documentação | `docs: explica como usar buscarCEP` |
| `refactor` | Melhora o código sem mudar o comportamento | `refactor(estoque): troca for por filter` |
| `style` | Formatação, sem mudar lógica | `style: aplica Prettier` |
| `chore` | Configuração e tarefas de manutenção | `chore: atualiza vitest` |

Uma mudança que **quebra** o jeito de usar algo leva `!`: `feat(caixa)!: validarEmail passa a devolver um objeto`.

## 4. Versionamento Semântico (SemVer)

A caixa de ferramentas tem versão no formato **MAJOR.MINOR.PATCH**, por exemplo `1.4.2`.

| Parte | Sobe quando… | Exemplo na caixa | De → para |
| --- | --- | --- | --- |
| **PATCH** | Corrige um bug sem mudar o jeito de usar | `validarCPF` passa a recusar `111.111.111-11` | `1.4.2` → `1.4.3` |
| **MINOR** | Acrescenta algo novo, sem quebrar nada | Entra a função `mascaraCEP` | `1.4.3` → `1.5.0` |
| **MAJOR** | Muda o jeito de usar algo que já existia | `formatarMoeda(valor)` passa a exigir `formatarMoeda(valor, moeda)` | `1.5.0` → `2.0.0` |

Regras práticas:

- Enquanto a caixa está nascendo, a versão começa com `0` (`0.1.0`, `0.2.0`…): tudo ainda pode mudar.
- A versão `1.0.0` é a primeira considerada **estável** (fim do 1º trimestre de 2027).
- A numeração **continua** de um ano para o outro: a turma seguinte parte da última versão publicada. Mudar o jeito de usar uma função antiga é MAJOR, porque sistemas de turmas anteriores dependem dela.
- No pull request, marque o tipo de mudança: o professor usa essa marcação para decidir o número da próxima versão.
- Cada versão publicada vira uma **tag** (`v1.5.0`) e uma **release** no GitHub, com o resumo das mudanças copiado do `CHANGELOG.md`.

## 5. Onde fica o trabalho de cada um

Tudo o que é da sua turma fica em `turmas/<ano>/`:

| O quê | Pasta |
| --- | --- |
| Laboratório do encontro | `turmas/<ano>/alunos/<seu-usuario>/encontro-NN/` |
| Problemas complementares da apostila | `turmas/<ano>/alunos/<seu-usuario>/atividades/aula-NN/` |
| Sistema da squad | `turmas/<ano>/squads/<squad>/` |
| Retrospectivas e tech talks | `turmas/<ano>/docs/` |

As pastas das turmas anteriores são **acervo**: leia, copie ideias, importe funções da caixa, mas não altere. A apostila (`apostila/`) é permanente; correções nela entram por pull request aprovado pelo professor.

## 6. Como acrescentar uma função à caixa

1. Abra uma issue com o modelo **Nova função para a caixa** e veja no catálogo (`npm run catalogo`) se ninguém, desta turma ou de uma anterior, já fez algo parecido. Melhorar uma função que já existe também vale!
2. Crie **um arquivo por função**, dentro do módulo certo: `caixa/validacao/validarCPF.js`.
3. Escreva o comentário de documentação com as etiquetas da caixa. A etiqueta `@turma` diz o ano da turma que criou a função: é ela que mostra, no catálogo, a contribuição de cada ano.
   ```js
   /**
    * Confere se um CPF é válido pelos dígitos verificadores.
    * @autor mariasouza
    * @turma 2027
    * @encontro 6
    * @param {string} cpf - com ou sem pontos e traço
    * @returns {boolean}
    * @exemplo validarCPF('529.982.247-25') // true
    */
   export function validarCPF(cpf) { … }
   ```
4. Escreva o teste ao lado: `caixa/validacao/validarCPF.test.js` (obrigatório a partir do encontro 13).
5. Abra o pull request. Pelo menos **um colega de outra squad** revisa.

Para usar uma função da caixa no seu laboratório ou no sistema da squad, suba cinco pastas até a raiz do repositório (`encontro-NN` → `<seu-usuario>` → `alunos` → `<ano>` → `turmas`) e entre em `caixa/`:

```js
// em turmas/2027/alunos/mariasouza/encontro-06/main.js
import { validarCPF } from '../../../../../caixa/validacao/validarCPF.js';
```

Usar a função de um colega, ou de uma turma anterior, é a melhor forma de reconhecer o trabalho dele: o painel da turma conta quantas vezes cada função foi reaproveitada.

**Uma função de turma anterior tem um bug?** Corrija com um PR `fix(caixa): …` e mantenha o `@autor` e a `@turma` originais. Acrescente uma linha `@contribuicao <seu-usuario> (<ano>): <o que mudou>` no comentário, para o histórico ficar justo com todo mundo.

## 7. Como revisar um pull request

- Baixe a branch e rode: `git fetch && git switch feat/validar-cpf && npm test`.
- Confira o checklist do modelo de pull request.
- Comente o código, não a pessoa. Use os três tipos de comentário:
  - **Pergunta:** “O que acontece se o CPF vier com espaço?”
  - **Sugestão:** “Dá para trocar este `for` por um `every`.”
  - **Elogio:** “Gostei do nome das variáveis, ficou fácil de ler.”
- Aprove (**Approve**) só quando você usaria esse código no seu sistema.

## 8. Quando der conflito

Conflito acontece quando duas pessoas mudam a mesma linha. Não é erro: é conversa.

```bash
git switch main && git pull
git switch minha-branch
git merge main
# abra os arquivos marcados, escolha o que fica entre <<<<<<< e >>>>>>>
npm test
git add .
git commit -m "chore: resolve conflito com a main"
git push
```

Se o conflito for no código de um colega, chame a pessoa e resolvam juntos.
