# Plano de validação da toolchain

Estado: plano, sem experimentos executados neste lote. Fonte: [#018](../discovery/decisions.md#decision-018) e [checkpoint](../discovery/final-checkpoint.md). Versões candidatas e observações anteriores não são comprovação da combinação instalada.

## Inspeção existente versus experimentos

| Etapa | Leitura/verificação do ambiente, sob escopo autorizado | Experimento com escrita/instalação: autorização separada |
|---|---|---|
| Base | WSL/SO/arquitetura, recursos, executáveis e versões Node/npm/pnpm | Workspace, instalação com versões fixas e lockfile reproduzível |
| OpenSpec | Versão/schema/configuração/instruções existentes | Ajustes de configuração e artefatos de mudança autorizada |
| Containers | Docker CLI, Compose e acesso ao daemon | Pull de imagens, volumes, bancos e containers de teste |
| Workspace | Compatibilidade pnpm/Turbo/TS e licenças oficiais | Tarefas, builds, cache e instalação limpa |
| Aplicações | Engines/peers Next/React/React DOM/Nest/Express/TS | Aplicações mínimas, ESM se viável, config/logging e teste de DI/decorators |
| Persistência | PostgreSQL 18/Prisma 7 candidatos e requisitos oficiais | NUMERIC sem Number, transação comum, READ COMMITTED, SELECT FOR UPDATE, SQL parametrizado, constraints, rollback, concorrência e pool |
| Decimal | Requisitos das políticas financeiras aprovadas | Decimal.js com magnitude/escalas aprovadas, HALF_EVEN, resíduos, serialização e NUMERIC; sem global mutável |
| UI | Tailwind/Storybook/React/Radix se necessário, licenças | Temas, componentes, build e acessibilidade |
| Qualidade | ESLint/Prettier/Vitest/RTL/Supertest/Playwright e nativas | Testes mínimos, Nest/DI e integração real; Testcontainers candidato |
| Tempo real futuro | Requisitos de ws/nativo e SSE/proxy | Sessão/revogação, snapshots, versão, perda de eventos, reconexão, backpressure e múltiplas abas |

A inspeção desta entrega limitou-se ao repositório e documentação, não executou este plano de compatibilidade. OpenSpec 2.1.1 foi observado na etapa anterior; Node 24.15.0, npm 12.0.2 e pnpm 11.13.0 foram referências históricas, a revalidar. Não declarar toolchain atual validada por esses números.

## Critérios e gates

Primeiro conferir documentação oficial atualizada, suporte, engines, peers, nativas, licenças e versões conjuntas. Depois autorizar o menor experimento que produza evidência necessária. Não atualizar globais automaticamente, ignorar peers, instalar múltiplos ORMs ou usar latest indiscriminadamente. Se Prisma falhar, apresentar impacto e alternativas Kysely/Drizzle antes da substituição.

Workspace exige runtime/gerenciador/orquestração coerentes. Application exige runtime/testes/DI. HTTP exige contrato e validação. Persistence exige garantias reais do banco. Design System exige sua própria compatibilidade. Mercado, Decimal financeiro completo e SSE privado não são pretexto para implementar MVP na Foundation.

Cada resultado futuro terá hipótese, procedimento, versões, critérios, saída/artefatos permitidos, limitações e revisão humana. Relatório futuro `docs/toolchain/validation-report.md` somente após execução autorizada; não criado neste lote. CI valida o que existir, crescendo por incremento. Cache de testes dependentes de banco/rede não é reutilizado indiscriminadamente. Ver [evidências](../evidence/index.md).
