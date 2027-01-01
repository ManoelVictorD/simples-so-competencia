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
