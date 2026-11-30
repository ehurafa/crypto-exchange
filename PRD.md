# Product Requirements Document

Estado: produto planejado; discovery aprovado e encerrado. Fonte normativa: [25 decisões](docs/discovery/decisions.md). Este PRD define escopo, não duplica políticas financeiras completas.

## Objetivos e público

Oferecer experiência funcional de paper trading de criptoativos em BRL, usando dados reais autorizados e patrimônio exclusivamente virtual. Público: pessoas explorando simulação e recrutadores avaliando engenharia. O projeto deve apoiar aprendizado e defesa técnica em entrevistas, sem sacrificar integridade para acelerar entrega.

## Jornadas do MVP

- Conta convencional: cadastro, verificação de e-mail, login/logout, recuperação de senha e inicialização financeira autenticada.
- Demonstração: identidade individual temporária sem e-mail/senha, sessão protegida, carteira isolada e mesmo núcleo financeiro; nova experiência sem reset destrutivo.
- Descoberta: catálogo-alvo de cinco ativos, pesquisa, cotações, candles e atualização em tempo real, com indisponibilidade explícita.
- Negociação: estimativa de compra por quantidade/orçamento ou venda por quantidade; confirmação; execução integral ou rejeição; recuperação de resultado após falha de comunicação.
- Acompanhamento: saldos, movimentos, ordens/execuções, posições, custo, PnL e rentabilidade básica; cobertura patrimonial incompleta explicitada.
- Apoio: central de ajuda inicial, documentação de usuário, apresentação técnica baseada em evidências.

## Escopo por etapa

A Foundation entrega infraestrutura de engenharia mínima descrita no [roadmap](ROADMAP.md), sem autenticação completa, feed, Ledger, Wallet, Trading, Portfolio ou dashboard financeiro. O MVP entrega as jornadas acima, com crédito inicial e políticas estritamente conforme decisões. Recursos futuros não serão antecipados por conveniência tecnológica.

## Fora do MVP

Dinheiro real, depósitos/saques reais, transferências blockchain ou entre usuários, recargas virtuais, concessões recorrentes, Forex, múltiplas moedas de cotação, matching engine, cruzamento entre usuários, execuções parciais, reservas duradouras e ordens limitadas. Não usar conversões sintéticas ou failover automático de preços. USDT é ativo negociável em BRL, não moeda de cotação.

## Requisitos transversais

Monólito modular, domínio independente, TypeScript strict, segurança por titular, precisão financeira, atomicidade, rastreabilidade, TDD financeiro, revisão humana e evidências. UI responsiva, temas claro/escuro, semântica, navegação por teclado e objetivo WCAG 2.2 AA conforme Master Prompt. SEO nas páginas públicas; páginas privadas não indexáveis. Design System e Storybook incrementais.

Metas iniciais herdadas do Master Prompt: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 e Lighthouse Performance > 90 nas páginas públicas representativas. Condições de medição ainda precisam ser especificadas; não há resultado medido nem equivalência entre laboratório e uso real.

Datadog progressivo e GA4 com privacidade; serviços pagos dependem de aprovação; Session Replay inicialmente desativado. Falha de telemetria não pode comprometer a operação financeira. CI/CD progressivo, deploy autorizado separadamente.

## Limitações assumidas e aceitação

Preço/quantidade externos são observados, não reservados. Simulação não consome livro real. Patrimônio estimado não promete liquidação integral. Dados podem bloquear operação por par e impedir total completo. Sem fallback silencioso fictício. Adoção definitiva de provedor e direitos de uso pendentes.

Aceitação de cada jornada será detalhada em specs: resultado observável, cenários de sucesso/falha, invariantes e evidências. Disponibilidade de biblioteca ou checkbox concluído não constitui aceite. [Pendências](docs/governance/pending-items.md) delimitam bloqueios por etapa; [parâmetros](docs/finance/parameters.md) não devem receber valores presumidos.
