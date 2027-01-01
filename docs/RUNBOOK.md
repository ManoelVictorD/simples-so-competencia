# Operação do Simples Só Competência

A ferramenta separa o recebível de 2026 que entra na apuração de dezembro, projeta o DAS de 20/01/2027 com a alíquota real e mostra o fluxo de 2027. Fonte: LC 214/2025, art. 517, e Resolução CGSN 196/2026, repercutidos de 25 a 29/12/2026 e conferidos em 31/12/2026.

## Subir e conferir
`npm start` serve a demonstração e a API na porta 4173. `npm test`, `npm run lint`, `npm run typecheck`, `npm run fuzz`, `npm run mutation`, `npm run check:frescor`, `npm run perf-budget` e `npm run qa:visual` rodam na raiz. O livro de exemplo tem total conhecido de R$ 57.480,40 entrando em dezembro: se mudar sem motivo, é regressão.

## Fonte vencida
`check:frescor` falha após 28/02/2027 de propósito: regra vencida gera apuração errada. Revisar a norma, atualizar `FONTE` em `src/lib/competencia.js`, os textos e esta página na mesma passada.

## Classificação errada relatada
Reproduzir com o título exato (emissão, recebimento, situação) em teste de `classificarRecebivel` antes de corrigir. `src/lib/competencia.js` decide, a tela só mostra.

## Incidente e rollback
Pages publica do `main` pelo workflow; rollback é reverter o commit e republicar. Dado de tenant vive em memória no servidor de demonstração: reiniciar limpa, e a exportação em JSON é a prova de quem operou. Avisar usuários quando a regra da fonte mudar, porque apuração já fechada pode pedir retificação com o contador.
