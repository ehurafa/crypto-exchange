# Arquitetura conceitual

Estado: planejada, não implementada. Fonte: [decisões](../discovery/decisions.md), especialmente #005, #010–#019. Escolhas condicionais permanecem candidatas; detalhes físicos pertencem ao design de cada mudança e a ADRs quando justificados.

```mermaid
flowchart LR
    U[Navegador] --> RP[Origem comum e reverse proxy]
    RP --> WEB[Next.js - apps/web]
    RP --> API[NestJS Express - apps/api]
    WEB --> UI[packages/ui]
    WEB --> CT[packages/contracts]
    API --> CT
    API --> UC[Casos de uso]
    UC --> D[Domínio financeiro]
    UC --> PORT[Portas]
    AD[Adaptadores de persistência e mercado] --> PORT
    AD --> PG[PostgreSQL]
    AD --> MD[Provedor externo candidato]
```

Setas expressam responsabilidades/conexões conceituais, não modelo físico definitivo. Domínio não importa framework, ORM ou fornecedor. Configurações compartilhadas apenas com reutilização real; sem pacote shared genérico. Modelos de persistência não são contratos públicos.

## Responsabilidades

| Área | Responsabilidade | Limite |
|---|---|---|
| Identidade | Sessão, autenticação e autorização por titular | Next/SSR não substitui autorização da API |
| Market Data | Adaptar e validar feed, origem, continuidade e freshness | Não aprova execução financeira |
| Trading | Coordenar intenção, estimativa, confirmação e execução | Não duplica políticas financeiras |
| Wallet/Ledger | Disponibilidade e movimentos contabilizados | Mesmo contexto transacional; fronteiras internas claras |
| Portfolio | Custo e resultados derivados/reconstruíveis | Não lança reavaliação de mercado no Ledger |
| UI/contratos | Apresentação, validação preliminar e interfaces públicas | Servidor é autoridade financeira |

Conceitos de domínio são candidatos, não obrigação de classes/tabelas. Abstrações devem proteger comportamento ou fronteiras demonstráveis.

## Consistência

Uma execução coordena intenção, execução, movimentos, Ledger, Wallet e projeções financeiras obrigatórias em contexto transacional compartilhado. Transação curta READ COMMITTED com locks consistentes, atualizações condicionais e constraints. Revalidar após espera por locks. Rede externa não deve manter locks desnecessariamente. Histórico patrimonial amostrado não é igual à materialização atômica do custo e resultado realizado.

Ledger é fonte dos movimentos confirmados, equilibrados por ativo/moeda. Wallet é materialização reconciliável. Custo e resultado derivam das operações históricas ordenadas e valores contabilizados. Provedor é fonte externa das referências, cuja elegibilidade é responsabilidade do sistema. Logs/analytics não são fonte financeira. Strings decimais atravessam API; decimal no domínio; NUMERIC no banco; ver [parâmetros](../finance/parameters.md).

## Stack e evolução

Next App Router/React/TS strict/Tailwind; TanStack Query para estado remoto, React/URL para estado local, RHF/Zod. Nest/Express, Zod, OpenAPI e logging estruturado. pnpm Workspaces/Turbo. PostgreSQL 18/Prisma 7 e Decimal.js são candidatos sujeitos a validação. ESM, Pino, Caddy, GHCR, Lightweight Charts, ws/cliente nativo e SSE são candidatos nos respectivos escopos. Radix quando necessário; sem Redux inicial; Zustand/Socket.IO somente por necessidade demonstrada.

WebSocket externo e SSE candidato para navegador; comandos financeiros HTTP. Sessões opacas no PostgreSQL; origem comum; expiração/revogação alcançam conexões privadas. SSE exige snapshot/versionamento, reconexão, eventos perdidos, backpressure, múltiplas abas e proxy. Não antecipar filas, Redis, outbox, microsserviços ou Kubernetes.

VPS/Compose é direção futura, não provisionada. PostgreSQL inicialmente local; backups fora da máquina e restore reconciliado antes da publicação. Datadog/GA4 progressivos conforme [riscos](../governance/risks.md) e orçamento. Testes e limites tecnológicos: [toolchain](../toolchain/validation-plan.md).
