# Pendências por etapa

Fonte: [decisões](../discovery/decisions.md) e [checkpoint](../discovery/final-checkpoint.md). Estado inicial: aberto salvo indicação explícita. Responsável pela preparação: agente no escopo autorizado; aprovação de política/tecnologia: responsável humano do projeto. Valores estão somente em [parâmetros](../finance/parameters.md).

| ID | Etapa bloqueada | Pendência | Critério de resolução |
|---|---|---|---|
| P-01 | Próxima etapa após documentos | Revisão humana desta baseline | Aceite ou correções especificamente autorizadas |
| P-02 | Workspace | Runtime, pnpm/Turbo/TS, scripts, versões/licenças e cache | Matriz de compatibilidade e experimentos autorizados aprovados |
| P-03 | Aplicações mínimas | Next/React, Nest/Express, ESM, configuração, Pino e Vitest/DI | Builds e testes mínimos significativos reais |
| P-04 | HTTP Contract | Contratos públicos, runtime validation, erros e OpenAPI canônico | Contrato e comportamento verificados sem fonte duplicada |
| P-05 | Persistence | PostgreSQL/Prisma candidatos e garantias transacionais | NUMERIC/strings, contexto comum, locks, constraints, rollback, concorrência e pool comprovados |
| P-06 | Design System | React/Tailwind/Storybook, tokens/temas/componentes | Build e verificações acessíveis, incluindo revisão manual pertinente |
| P-07 | Identidade | Bibliotecas, hashing, sessões, tokens, CSRF, e-mail e abuso | Specs/parametrização aprovadas e testes por titular/revogação/recuperação |
| P-08 | Demonstração | Prova de posse, admissão concorrente, duração, retenção e descarte | Isolamento e limites robustos; sem apagar lançamentos isoladamente |
| P-09 | Market Data | Continuidade, topo, relógios, freshness, histórico e direitos | Evidências autorizadas dos requisitos por par; catálogo sem substituição silenciosa |
| P-10 | Núcleo financeiro | FIN-01–FIN-10 e FIN-16–FIN-17; postagem, constraints e contexto | Parâmetros aprovados; invariantes em PostgreSQL real e propriedades |
| P-11 | Portfolio | FIN-11–FIN-15; ordenação, reconstrução e eventos | Custo reconciliável, cobertura/tempo explícitos, histórico sem fabricação |
| P-12 | Publicação | Região/provedor, licença, domínio/TLS, e-mail, secrets, capacidade, custos, backups e restore | Direitos confirmados, recuperação testada/reconciliada e autorização de deploy |
| P-13 | Planejamento OpenSpec | Conferir versão/schema e adaptar contexto existente | Autorização separada e configuração revisada; nenhuma reinicialização automática |

## Dependências abertas do mercado

Eventos de negócios XRP via WebSocket não observados; lacunas de sequência; desconexão involuntária; heartbeat; expiração da conexão; validação independente de topo; cobertura histórica; clock skew/sincronização e precisão temporal; freshness; disponibilidade na região futura; uso/redistribuição/retenção. Ver [spike](../spikes/014-market-data.md). Não refazer experimento sem autorização.

## Gates proporcionais

Taxa e TTL não bloqueiam documentação/workspace. Escalas financeiras bloqueiam contratos/cálculos financeiros definitivos, não um HTTP mínimo. Licenciamento bloqueia usos de dados que dele dependam e publicação, não componentes locais sem feed. Restore é gate de publicação, não autorização para contratar durante Foundation. Criação documental foi autorizada; não há outro bloqueador conceitual identificado para este lote.

## Pendências já refinadas

Não reabrir arredondamento, média ponderada, baixa integral de custo, referência patrimonial, retorno simples ou READ COMMITTED como escolhas em branco: decisões posteriores já as resolveram. O restante é parametrização, design ou validação. Registrar evidência concreta antes de propor substituição de tecnologia ou regra aprovada.
