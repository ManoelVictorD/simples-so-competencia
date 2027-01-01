# API: Simples Só Competência

Base local `npm start` (porta 4173). Autenticação de demonstração por cabeçalhos `x-tenant`, `x-role` (admin, operador, leitor) e `x-actor`; token opcional em `SIMPLES_API_TOKEN`. Leitor não escreve. Acesso cruzado entre tenants responde 404. Inventário reconciliado com o código em `tests/rede-inventario.test.js`: rota fora do inventário é API sombra e reprova.

- `GET /api/saude`: saúde pública e data da fonte.
- `GET /api/mapa`: fonte registrada e frentes do tenant.
- `GET /api/obrigacoes`: mapa da virada por anexo, forma de venda e cenário, alertas, conferências derivadas, prontidão e alertas de tarefa. `?formato=csv` exporta as conferências.
- `GET /api/recebiveis`: livro do tenant, resumo da transição e fluxo de 2027. `?aliquota=8.5` projeta o DAS de dezembro; sem alíquota, DAS é null. `?formato=csv` exporta o livro classificado.
- `POST /api/recebiveis`: adiciona título validado (valor em centavos inteiros).
- `POST /api/recebiveis/importar`: importa CSV `empresa;descricao;valor;emissao;recebimento;situacao`, com erro relatado por linha.
- `DELETE /api/recebiveis/:id`: remove título do próprio tenant.
- `POST /api/itens`: adiciona frente de conferência do tenant.
- `GET /api/tarefas` e `POST /api/tarefas`: tarefas do tenant, duplicada aberta responde 409.
- `PATCH /api/tarefas/:id` e `DELETE /api/tarefas/:id`: concorrência otimista com ETag e If-Match, divergência responde 412.
- `GET /api/trilha`: trilha encadeada por hash do tenant.
- `GET /api/exportar`: prova completa do tenant em JSON.
- `DELETE /api/tenant`: purga do tenant, só admin.

Erros nomeados em JSON: 400 entrada inválida, 401 sem tenant válido, 403 papel sem escrita, 404 fora do tenant, 409 duplicada, 412 pré-condição, 429 limite de requisições.
