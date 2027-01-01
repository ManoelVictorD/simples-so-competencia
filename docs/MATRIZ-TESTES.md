# Matriz de testes: Simples Só Competência

- Unidade de domínio (`tests/competencia.test.js`): fonte e datas, mapa por anexo e cenário, classificação título a título, resumo com DAS só com alíquota, fluxo de 2027, validação e valor extremo, importação CSV com erro por linha, formatação, urgência, tarefas, trilha e exportação segura contra fórmula.
- Integração HTTP (`tests/servidor.test.js`): saúde, isolamento multi-empresa com 404 cruzado, papéis, duplicada 409, livro e importação, ETag com If-Match 412, entrada hostil, corpo grande, travessia de caminho, cache no-store em rota autenticada.
- Rede e inventário (`tests/rede-inventario.test.js`): injeção de falha com retry limitado e inventário de endpoints reconciliado com código e `docs/API.md`, sem API sombra.
- Regressão CLS (`tests/regressao-cls-fonte-vazia.test.js`): aviso, faixa de números e fonte pré-renderizados.
- Fuzz (`scripts/fuzz.mjs`): 2000 perfis e títulos com invariantes, DAS nunca inventado sem alíquota.
- Mutação dirigida (`scripts/mutation-check.mjs`): mutantes de classificação, DAS, urgência e alertas com break de 100%.
- Coverage com threshold ratchet medido em `package.json`.
- Gate visual (`scripts/qa-visual.mjs`): matriz 320, 390, 430, 768, 1024, 1280, 1440 e 1920 mais paisagens e zoom de 200%, console silencioso, axe sem violação crítica ou séria, alvos de 44 px, estados carregando, vazio e erro.
- Segurança no CI: CodeQL, Semgrep, Gitleaks, TruffleHog, Trivy, Socket, ZAP, Scorecard, SBOM, actions.lock e canário A49.
- Frescor (`scripts/check-frescor.mjs`): falha quando o recorte da fonte vence em 28/02/2027.
