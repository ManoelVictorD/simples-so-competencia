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

## Saúde e sinais
Saúde é conferida por `npm test` (25 testes, incluindo isolamento entre
empresas e entrada hostil), pelo gate visual `npm run qa:visual` com
console silencioso e axe, e pelo uptime do Pages no workflow
`uptime.yml`. Sinal de regressão: o total do livro de exemplo muda de
R$ 57.480,40, o DAS projetado muda sem troca de fonte, ou o frescor
vence em 28/02/2027. Métrica de disponibilidade e orçamento de erro
estão em `docs/SLO.md`.

## Escalação e contatos
Responsável pela operação é o mantenedor do repositório, acionado por
issue de alerta no GitHub para defeito de classificação e por relato
privado para dado de empresa exposto, conforme `SECURITY.md`. Quem
chamar primeiro é o mantenedor; contador do cliente entra só quando a
apuração já fechada pede retificação, nunca como suporte da ferramenta.
Prazo de primeira resposta e papéis estão em `docs/INCIDENT-RESPONSE.md`.
