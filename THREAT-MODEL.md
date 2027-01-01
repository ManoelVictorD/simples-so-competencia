# Modelo de ameaças: Simples Só Competência

## Ativos
Código público, integridade da demo, confiança de quem usa a ferramenta, recebíveis e tarefas de cada empresa no servidor multi-empresa e dados digitados no próprio aparelho na demonstração (nunca enviados).

## Ameaças e prevenções
- Injeção e XSS: sem innerHTML com dado externo, saída sempre via textContent, CSP `default-src 'self'` sem unsafe-inline, CSV exportado com neutralização de fórmula, testes adversários no CI.
- Vazamento entre empresas: todo registro vive dentro do tenant, acesso cruzado responde 404, papel leitor não escreve, purga só admin, prova em `tests/servidor.test.js`.
- Vazamento de dado pessoal: demonstração local sem rede para terceiros, sem analytics, privacidade documentada em PRIVACY.md.
- Dependência comprometida: lockfile, Dependabot, Socket, secret scanning com push protection, Actions fixadas por SHA com actions.lock.
- Conteúdo falso ou vencido: fonte e data em cada fato, frescor até 28/02/2027 com gate que falha ao vencer, recorte declarado e DAS sem alíquota como null, nunca zero inventado.
- Abuso do serviço: limite de corpo de 64 KiB, rate limit por tenant, validação estrita de valor em centavos e datas, erro visível sem eco de entrada.
- Cópia ou clone malicioso do repo: tripwire A49 abaixo, plantado idêntico no README, nunca acessado pela equipe.

Tripwire de detecção (A49): https://canarytokens.com/about/images/traffic/51s4q68wz3hhfvnma0u2zskle/payments.js

## Fora de escopo
Não é parecer contábil e não substitui a apuração oficial nem a orientação do contador. A autenticação por cabeçalhos é de demonstração: em produção, OIDC na borda mantendo o isolamento por tenant.

## Cobertura A57 a A64
- A57 injeção e XSS: sem innerHTML com dado externo, CSP restritiva, testes adversários.
- A58 vazamento: isolamento por tenant com 404 cruzado, sem analytics, segredos fora do repositório.
- A59 dependência comprometida: lockfile, Dependabot, secret scanning, Actions por SHA com actions.lock.
- A60 conteúdo vencido: fonte e data em cada fato, frescor com gate que falha ao vencer.
- A61 abuso de entrada: limites duros de tamanho e valor, rejeição com motivo.
- A62 cópia maliciosa: tripwire A49 plantado, nunca acessado pela equipe.
- A63 número inventado: DAS sem alíquota fica null e declarado, nunca zero.
- A64 acessibilidade e estados: foco visível, aria-live, vazio, erro e carregando na interface.
