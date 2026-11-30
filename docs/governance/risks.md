# Registro de riscos

Baseline conceitual; controles abaixo são exigências planejadas, não mitigação comprovada. Fontes: [decisões](../discovery/decisions.md), [pendências](pending-items.md) e [evidências](../evidence/index.md). Responsável por resolução: implementação autorizada e revisão humana do projeto.

| ID | Risco e impacto | Tratamento exigido | Gate |
|---|---|---|---|
| R-01 | Crédito/execução duplicados por retry ou concorrência | Constraints duráveis, locks, idempotência e recuperação após commit incerto | Inicialização/Trading |
| R-02 | Efeitos parciais entre Wallet/Ledger/Portfolio | Contexto transacional único e rollback comprovado | Núcleo financeiro |
| R-03 | Perda decimal, arredondamento duplo, criação indevida de valor | Strings/NUMERIC/decimal, limites e políticas testadas | Cálculos/contratos financeiros |
| R-04 | Feed aparentemente conectado mas inválido | Freshness, sequência/saúde, ressincronização e bloqueio por par | Market Data/execução |
| R-05 | Requote ampliar autorização | Quantidade imutável, teto/líquido mínimo, nova confirmação e unicidade da intenção | Trading |
| R-06 | Acesso entre titulares, sessão revogada ainda utilizável, cache privado compartilhado | Autorização servidor, expiração/revogação em HTTP/SSE/SSR e testes de isolamento | Identidade/recursos privados |
| R-07 | Demo reutilizada indevidamente ou consumo ilimitado | Prova de posse, admissão concorrente, expiração e limites | Demo/publicação |
| R-08 | Exclusão da demo quebrar Ledger | Retenção e descarte do conjunto consistente, sem apagar lançamentos isolados | Limpeza |
| R-09 | Patrimônio parcial apresentado como total ou liquidação garantida | Cobertura/tempo explícitos; separar avaliação e estimativa de venda | Portfolio |
| R-10 | Uso/redistribuição/retenção de dados sem direitos | Verificação contratual antes do uso dependente; sem fallback sintético | Market Data/publicação |
| R-11 | Evidências perdidas ou claims exagerados | Relatório durável, índice, retenção; originais ausentes identificados | Todas as entregas |
| R-12 | VPS insuficiente, perda de dados ou custos não controlados | Capacidade medida, budgets aprovados, backup externo e restore reconciliado | Publicação |
| R-13 | Ferramentas incompatíveis ou lock fora da transação correta | Validação conjunta Prisma/Nest/TS/ESM/Vitest e SQL real | Foundations afetadas |
| R-14 | Overengineering ou MVP antecipado na Foundation | Uma mudança coesa; justificar abstrações; sem Redis/filas/microserviços por conveniência | Planejamento/revisão |
| R-15 | Escopo ampliado pelo agente ou staging de arquivos alheios | Autorizações explícitas, inspeção de não rastreados, seleção exata de arquivos | Toda escrita/Git |
| R-16 | Telemetria expor dados ou falhar no caminho financeiro | Sanitização, minimização e isolamento de falhas; replay off | Observabilidade |

Falhas de integridade financeira, autorização ou segurança crítica não podem ser aceitas como dívida para liberar a funcionalidade afetada. Dívida legítima futura deve registrar impacto, motivo, responsável e condição/prazo de revisão; não usar TODO sem rastreabilidade.

Não se identificou conflito que bloqueie a baseline documental. A existência de controle planejado não fecha um risco: a evidência e o aceite da entrega correspondente são necessários.
