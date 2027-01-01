# Auditoria especializada do Simples Só Competência

Conferência no nascimento do repositório, lote de 02/01/2027, item a item com evidência executável ou documento nomeado.

| Item | Veredito | Evidência |
|---|---|---|
| AUD-01 produto e fonte | PASSA | dor, norma e datas em `docs/PRODUTO.md`, frescor com gate |
| AUD-02 domínio puro | PASSA | classificação, resumo e fluxo testados em `tests/competencia.test.js` |
| AUD-03 dinheiro exato | PASSA | centavos inteiros, valor extremo recusado, DAS null sem alíquota |
| AUD-04 interface e CLS | PASSA | aviso, faixa e fonte pré-renderizados, regressão em `tests/regressao-cls-fonte-vazia.test.js` |
| AUD-05 acessibilidade | PASSA | axe 0 críticas ou sérias, foco visível, cores forçadas, 44 px |
| AUD-06 segurança de entrada | PASSA | validação estrita, limite de corpo, rate limit, CSV sem fórmula |
| AUD-07 full-stack e contratos | PASSA | mesmo núcleo na interface e no servidor, inventário de API reconciliado |
| AUD-08 isolamento multi-empresa | PASSA | 404 cruzado, papéis e purga só admin provados em HTTP |
| AUD-09 supply chain | PASSA | Actions por SHA com actions.lock, Dependabot, Socket, SBOM |
| AUD-10 honestidade de número | PASSA | exemplo fictício declarado, DAS não publicado sem alíquota, erro de CSV por linha |

Ressalva honesta: autenticação por cabeçalhos é demonstração declarada; produção pede OIDC na borda mantendo o isolamento por tenant. Não é parecer contábil.

## Reauditoria nas disciplinas AUD-01 a AUD-09 (2027-01-01)

A tabela do nascimento usava numeração própria do produto. Abaixo, os
vereditos nas disciplinas oficiais, conferidos no HEAD publicado, com
testes locais rodados nesta passada (25 de 25) e baselines olhadas.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design e personalidade | PASSA | identidade de livro de fechamento contábil com papel pautado e verde de livro-caixa, tokens e motivo próprio em `docs/DESIGN.md`, folha de contato contra os irmãos do lote registrada no nascimento, sem arquétipo repetido nem diferença só de paleta |
| AUD-02 Layout visual | PASSA | screenshots desktop, tablet e celular olhados nesta passada em `tests/visual-baselines/`, rubrica de overflow, sobreposição e corte conferida no gate `scripts/qa-visual.mjs` |
| AUD-03 UX e navegação | PASSA | percurso exercitado de cenário, anexo, livro de recebíveis e projeção do DAS nos 3 viewports, estados carregando, vazio, erro e sucesso, foco visível e alvo de toque de 44 px |
| AUD-05 Front-end código | PASSA | console zero no gate visual, sem innerHTML com dado externo em `src/main.js`, estados e dados extremos nos 25 testes de `tests/`, lint e typecheck com comando próprio |
| AUD-08 Arsenal e referências | PASSA | cadeia referência, decisão e evidência em `docs/DESIGN.md`: ActivityWatch sustenta a trilha auditável local e thanos sustenta o fluxo mensal com alerta de vencimento |
| AUD-09 Cético independente | PASSA | refutação tentada nesta passada por agente distinto do construtor: testes relidos e rodados (25 de 25), baselines conferidas contra a identidade declarada e segunda verificação de isolamento entre empresas em `tests/servidor.test.js` |
