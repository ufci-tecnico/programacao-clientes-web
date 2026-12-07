# Pasta das squads

Cada squad tem uma pasta com o nome da equipe (`squads/ipe/`, `squads/manaca/`…), onde ficam os sistemas desenvolvidos para o cliente da turma:

```
squads/
└── ipe/
    ├── README.md                 ← membros, papéis do trimestre, contrato de convivência
    ├── 1-cadastro-de-clientes/
    ├── 2-controle-de-estoque/
    └── 3-projeto-final/
```

- Todo sistema tem um `README.md` com: cliente, histórias de usuário, como rodar, funções da caixa usadas e declaração de uso de IA.
- Para usar a caixa: `import { … } from '../../../../../caixa/<modulo>/<funcao>.js';` (cinco pastas acima do sistema).
- Membros aparecem só pelo usuário do GitHub: o repositório é público.
- Sistemas usam as funções da caixa por `import`, nunca por cópia: assim, quando alguém corrige um bug na caixa, todos os sistemas melhoram.
- Branches de squad: `squad-<nome>/<tarefa>`.
