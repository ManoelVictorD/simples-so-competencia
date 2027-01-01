# Dicionário de dados: Simples Só Competência

- Recebível: empresa, descrição, valorCentavos (inteiro), emissão (competência), recebimentoPrevisto, situação (a-receber, recebido, inadimplente, cancelado).
- Classe na virada: entra-dezembro, ja-recebido-2026, competencia-2027, fora. Derivada em `classificarRecebivel`, nunca digitada.
- Resumo da transição: somas por classe em centavos, alíquota efetiva informada ou null, DAS projetado em centavos ou null, vencimento 20/01/2027, total por empresa.
- Fluxo de 2027: mês, competência, recebimento previsto e aperto, em centavos.
- Conferência derivada: item, título, relevância, prazo com marca de revisão programada quando não confirmado, responsável sugerido, ação, natureza.
- Tarefa: título, prazo, responsável, item de origem, relevância, status.
- Trilha: sequência, instante, ator, ação, detalhe, hash anterior e hash.

Grão declarado: uma linha por título, uma por mês de 2027, uma por conferência, uma por tarefa e uma por registro da trilha. Valor não publicado é null, nunca zero inventado. Fonte: LC 214/2025, art. 517, e Resolução CGSN 196/2026, repercutidos de 25 a 29/12/2026 e conferidos em 31/12/2026.
