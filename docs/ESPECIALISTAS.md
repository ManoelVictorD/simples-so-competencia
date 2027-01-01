# Especialistas por disciplina do Simples Só Competência

Verificação no nascimento do repositório, lote de 02/01/2027, cada disciplina com veredito e evidência na mesma linha. N/A somente por superfície inexistente, com o motivo.

| Especialista | Disciplina | Veredito | Evidência |
|---|---|---|---|
| ESP-01 | Produto e requisitos | PASSA | dor datada e fonte em `docs/PRODUTO.md`, frescor reprovando vencimento em `scripts/check-frescor.mjs` |
| ESP-02 | Arquitetura de software | PASSA | núcleo puro `src/lib/competencia.js` compartilhado entre interface e servidor, decisão em `docs/ARQUITETURA.md` |
| ESP-03 | UX, UI e design system | PASSA | identidade de livro de fechamento com tokens em `src/styles.css`, estados carregando, vazio e erro no QA visual |
| ESP-04 | Front-end | PASSA | `src/main.js` sem innerHTML, CSP no HTML, console silencioso no gate visual |
| ESP-05 | Back-end e API | PASSA | contrato em `docs/API.md` reconciliado com o código, isolamento e papéis em `tests/servidor.test.js` |
| ESP-06 | Dados e BI | PASSA | dicionário em `docs/DICIONARIO-DE-DADOS.md`, dinheiro em centavos, DAS null sem alíquota, exportação por tenant |
| ESP-07 | Mobile e PWA | PASSA | manifest instalável com maskable, atalhos para âncoras reais, service worker versionado, matriz de larguras no QA visual |
| ESP-08 | Desktop | N/A | sem aplicativo desktop: superfície inexistente, produto web com servidor local |
| ESP-09 | IoT e embarcados | N/A | sem firmware nem hardware: superfície inexistente |
| ESP-10 | Cloud, DevOps e SRE | PASSA | workflows por SHA com actions.lock, Pages, uptime, SLO e rollback documentados |
| ESP-11 | Segurança ofensiva | PASSA | HTTP adversarial na suíte, canário A49 plantado sem acesso, `docs/TESTE-ADVERSARIO.md` |
| ESP-12 | Segurança defensiva e AppSec | PASSA | CodeQL, Semgrep, Gitleaks, TruffleHog, Trivy, Socket e ZAP no CI |
| ESP-13 | Privacidade, LGPD e governança de IA Aplicada | PASSA | minimização por tenant, purga só admin, demonstração local sem analytics em `PRIVACY.md` |
| ESP-14 | QA e testes | PASSA | unidade, HTTP adversarial, fuzz, mutação com break, injeção de falha de rede e QA visual executáveis |
| ESP-15 | Performance | PASSA | budget de bytes gzip medido e reprovando estouro em `scripts/perf-budget.mjs` |
| ESP-16 | Acessibilidade | PASSA | axe com 0 críticas ou sérias na matriz de larguras, foco visível, cores forçadas e alvos de 44 px |
| ESP-17 | Código limpo e higiene | PASSA | lint, format-check, typecheck de contratos, coverage com threshold ratchet e mutação no CI |
| ESP-18 | Documentação e DX | PASSA | README, THREAT-MODEL com catálogo A57 a A64, matriz de testes e limites honestos |
| ESP-19 | Release e supply chain | PASSA | release por tag com SBOM e atestação, Dependabot, dependency review e Socket |
| ESP-20 | Observabilidade e incidente | PASSA | trilha de auditoria por tenant, uptime com issue de alerta e `docs/INCIDENT-RESPONSE.md` |
| ESP-21 | Dados, ML e IA Aplicada | PASSA | `docs/DATASET-CARD.md` com fonte e validade, `docs/MODEL-CARD.md` registra que não há modelo próprio |

Nenhuma disciplina aplicável ficou sem veredito nesta passada.

## Arsenal aplicado (referência, decisão, evidência)

- ActivityWatch/activitywatch: registro local e auditável. Evidência: trilha encadeada por hash e exportação de prova, sem analytics. Detalhe em `docs/DESIGN.md`.
- thanos-io/thanos: histórico consultável com alerta antes do vencimento. Evidência: fluxo mensal de 2027 e alertas da virada com prazo do DAS. Detalhe em `docs/DESIGN.md`.
