# Design: Simples Só Competência

Identidade de livro de fechamento contábil: papel pautado, verde de capa de livro-caixa, ferrugem de carimbo, faixa de números da virada no topo e livro de recebíveis como peça central. Estrutura, paleta e tipografia próprias, diferentes do modelo e dos irmãos do lote; nunca a paleta da marca do autor.

Dor: Quem apurava pelo regime de caixa inclui em dezembro de 2026 tudo que vendeu em 2026 e ainda não recebeu, e em 2027 o imposto nasce no faturamento, antes do dinheiro entrar. O DAS de dezembro vence em 20/01/2027 sem caixa correspondente.

Fonte e data: LC 214/2025, art. 517, e Resolução CGSN 196/2026, repercutidos de 25 a 29/12/2026 e conferidos em 31/12/2026.

Jornada: cenário de apuração à esquerda, anexo e forma de venda, regra da virada em três cartões, livro de recebíveis com resumo e projeção do DAS, fluxo de 2027, conferências, tarefas e trilha. Estados carregando, vazio, erro com recuperação e sucesso; foco visível; movimento reduzido respeitado; alvos de toque de 44 px; matriz de larguras 320 a 1920 mais paisagens no gate visual.

## Arsenal aplicado (referência, decisão, evidência)

- Referência estudada: ActivityWatch/activitywatch (arsenal, tópico dashboard, push 30/12/2026). Decisão sustentada: registro local e auditável, sem entregar o perfil a terceiro. Evidência no produto: trilha de eventos encadeada por hash na demonstração e no servidor (`registrarEvento`, `verificarTrilha`), exportação de prova em JSON e CSV, nenhum analytics.
- Referência estudada: thanos-io/thanos (arsenal, tópico observability, push 26/12/2026). Decisão sustentada: histórico consultável sem perder o presente, com alerta antes do vencimento. Evidência no produto: fluxo mensal de 2027 competência contra recebimento (`fluxoMensal2027`), alertas da virada com prazo do DAS (`alertasTransicao`) e conferências derivadas com urgência por data.
