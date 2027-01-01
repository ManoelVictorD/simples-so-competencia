# Simples Só Competência

SaaS multi-empresa da virada do Simples: recebível de 2026 na apuração de dezembro, DAS de 20/01/2027 projetado com a alíquota real e fluxo de 2027 por competência.

**Demo:** https://manoelvictord.github.io/simples-so-competencia/

## A dor

Quem apurava pelo regime de caixa inclui em dezembro de 2026 tudo que vendeu em 2026 e ainda não recebeu, e em 2027 o imposto nasce no faturamento, antes do dinheiro entrar. O DAS de dezembro vence em 20/01/2027 sem caixa correspondente.

Fonte e data: LC 214/2025, art. 517, e Resolução CGSN 196/2026, repercutidos de 25 a 29/12/2026 e conferidos em 31/12/2026.

## O que faz

Serviço web multi-empresa com API: o escritório importa os recebíveis de cada ME e EPP da carteira (CSV ou título a título), o livro classifica cada valor entre entra na apuração de dezembro de 2026, já recebido em 2026, competência de 2027 e fora da apuração, projeta o DAS de 20/01/2027 com a alíquota efetiva real informada e monta o fluxo de 2027 comparando competência e recebimento previsto mês a mês. Conferências da virada viram tarefas por empresa, com trilha encadeada por hash e exportação em CSV e JSON.

## Como usar

Abra a demo, confira o cenário de apuração, troque o livro de exemplo pelos títulos reais da carteira e informe a alíquota efetiva da empresa para projetar o DAS de dezembro. Sem alíquota informada, o DAS fica não publicado: nenhum número é inventado.

## Limites honestos

Não é parecer contábil, não substitui a apuração oficial no PGDAS-D nem a orientação do contador da empresa. Inadimplente e cancelado pedem conferência própria do tratamento. Empresas e valores da demonstração são fictícios.

Ferramenta educativa e gratuita, sem vínculo com órgão público ou empresa citada. Não coleta dados na demonstração, não pede senha e não substitui orientação profissional do caso concreto. Fatos conferidos em 31/12/2026; frescor dos dados até 28/02/2027, com gate que falha ao vencer.

## Segurança

Baseline de segurança do programa aplicada integralmente: CSP restritiva, sem innerHTML com dado externo, isolamento por empresa com papéis, testes unitários, de integração, fuzz, mutação, gate visual com console silencioso e axe, CodeQL, Semgrep, gitleaks, trufflehog, Scorecard, SBOM e proteção da branch main com checks obrigatórios. Modelo de ameaças em `THREAT-MODEL.md`.

Tripwire de detecção (A49): https://canarytokens.com/about/images/traffic/51s4q68wz3hhfvnma0u2zskle/payments.js

## Licença

MIT. Autor: Manoel Victor Duarte.

Matriz de testes: docs/MATRIZ-TESTES.md
