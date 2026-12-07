# Pasta dos alunos

Cada aluno tem uma pasta com o **mesmo nome do seu usuário no GitHub**. Dentro dela, uma pasta por encontro e uma pasta para as atividades da apostila:

```
turmas/<ano>/alunos/
└── mariasouza/
    ├── README.md            ← apresentação e insígnias (só apelido, sem dados pessoais)
    ├── encontro-01/         ← laboratório do encontro 1
    │   ├── index.html
    │   └── main.js
    ├── encontro-03/
    │   └── …
    └── atividades/          ← problemas complementares da apostila
        ├── aula-00/
        └── aula-01/
            ├── README.md
            ├── problema-1/
            └── problema-2/
```

- O nome da pasta do encontro e da aula tem sempre **dois dígitos**: `encontro-01`, `encontro-09`, `aula-01`.
- Trabalhe **só na sua pasta**. Para usar o código de um colega, importe da caixa de ferramentas: `import { … } from '../../../../../caixa/<modulo>/<funcao>.js';`
- O painel da turma usa essas pastas para saber quais laboratórios cada aluno entregou.
- O repositório é **público**: no README, use apelido ou primeiro nome, nunca nome completo, foto, telefone ou endereço.

Veja `_exemplo/` para um modelo.
