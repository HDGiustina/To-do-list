# To-do-list

Lista de tarefas feita como estudo de Vue 3 e do fluxo completo entre interface e uma API local. É possível criar tarefas, marcar ou desmarcar como concluídas, editar e remover itens.

## Tecnologias

Vue 3, Vite, Pinia, Vue Router, Tailwind CSS, Axios e JSON Server. Os dados de exemplo estão em `api/database.json`.

## Executar localmente

Use Node.js e dois terminais na pasta do projeto:

```bash
npm ci
npx json-server@0.17.4 --watch api/database.json --port 3000
```

No segundo terminal:

```bash
npm run serve
```

Abra o endereço mostrado pelo Vite, normalmente `http://localhost:5173/`. A interface acessa o JSON Server em `http://localhost:3000/todos`; mantenha ambos ligados. Alterações feitas na lista são gravadas no arquivo `api/database.json`.

Para conferir a compilação: `npm run build`.

## Estrutura

- `src/views/HomeView.vue`: tela principal.
- `src/components`: formulário, tarefas e estados de carregamento/vazio.
- `src/stores/toDo.js`: estado e chamadas à API local.
- `api/database.json`: tarefas usadas na demonstração.

Este é um projeto de aprendizado, não um serviço publicado em produção.
