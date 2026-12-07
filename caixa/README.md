# Caixa de ferramentas

Biblioteca de funções JavaScript construída pelas turmas da disciplina, **ano após ano**. Cada turma usa o que as anteriores criaram e acrescenta as suas funções. Todo mundo pode usar; todo mundo pode melhorar.

A etiqueta `@turma` de cada função diz o ano da turma que a criou. Para ver a contribuição de cada ano: `npm run catalogo` (todas as turmas) ou `npm run catalogo -- --turma 2027` (só uma).

## Módulos

| Pasta | Para quê | Exemplos |
| --- | --- | --- |
| `formatacao/` | Mostrar dados para pessoas | `formatarMoeda`, `formatarData`, `mascaraTelefone` |
| `validacao/` | Conferir dados digitados | `validarEmail`, `validarCPF`, `validar(valor, regras)` |
| `listas/` | Trabalhar com vetores de objetos | `filtrarPor`, `ordenarPor`, `somarPor`, `agruparPor` |
| `dom/` | Montar e atualizar a tela | `mostrarMensagem`, `renderizarTabela`, `criarCard`, `mostrarAviso` |
| `api/` | Conversar com servidores | `requisitar`, `buscarCEP`, `tratarErroHTTP` |
| `armazenamento/` | Guardar dados no navegador | `salvarLocal`, `lerLocal` |
| `tempo/` | Controlar o tempo | `debounce` |

## Regras da caixa

1. **Uma função por arquivo**, com o mesmo nome da função: `validacao/validarCPF.js`.
2. **Comentário de documentação** com `@autor` (seu usuário do GitHub), `@turma` (o ano da sua turma), `@encontro`, `@param`, `@returns` e `@exemplo`.
3. **Teste ao lado** (`validarCPF.test.js`), obrigatório a partir do encontro 13.
4. **Nada de dependências externas**: só JavaScript puro, que roda no navegador e no Node.
5. **Mudou o jeito de usar uma função existente?** Discuta numa issue antes, marque o PR como MAJOR e avise quem usa a função. Lembre que sistemas de turmas anteriores também podem usá-la.
6. **Corrigiu uma função de outra pessoa ou de outra turma?** Mantenha `@autor` e `@turma` originais e acrescente `@contribuicao <seu-usuario> (<ano>): <o que mudou>`.

Para ver todas as funções, com autor e situação dos testes: `npm run catalogo`.
