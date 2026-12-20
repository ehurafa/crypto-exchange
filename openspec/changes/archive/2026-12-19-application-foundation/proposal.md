# Proposal

## Why

A Workspace Foundation integrada fornece instalação e qualidade estática, mas ainda não executa aplicações. A segunda Foundation do roadmap deve comprovar inicialização, configuração, diagnóstico e build de web/API sem antecipar funcionalidades do paper trading, conforme decisões #018/#019.

## What Changes

- Introduzir apps/web (Next App Router/React) e apps/api (Nest/Express), mínimos e independentes de banco, mercado ou identidade.
- Oferecer página inicial técnica acessível, liveness da API, configuração validada antes de abrir a porta e logs operacionais estruturados sem segredos.
- Verificar comportamento e inicialização real com testes proporcionais, incluindo DI/decorators do Nest e falhas de configuração.
- Estender o workspace e CI a lint, tipos, formato, testes e builds reais das duas aplicações, mantendo frozen, versões exatas e cache desativado.
- Preservar os cenários históricos do workspace sem aplicações; acrescentar cenário para a etapa com aplicações.

## Capabilities

### New Capabilities

- `application-runtime`: inicialização, configuração, liveness, encerramento e diagnóstico operacional das aplicações mínimas.

### Modified Capabilities

- `workspace-tooling`: ampliar a verificação agregada para testes/builds quando aplicações reais existirem, preservando os cenários e invariantes da etapa anterior.

## Impact

Na futura implementação: apps/web, apps/api, configuração de tarefas/lint/formato, manifests/lockfile, CI, README, SESSION e evidências. Nenhum desses arquivos de implementação será modificado neste planejamento. Sem packages/shared, packages/contracts ou packages/ui artificiais.

Base observada: main 8236e34, limpa e sincronizada; Node 24.15.0/Corepack 0.34.6/pnpm 11.13.0 como contrato existente, TypeScript 6.0.3 e ESLint 10.16.0 fixados. Nenhuma mudança ativa anterior. ROADMAP e overview contêm descrições históricas de ausência de implementação, superadas para Workspace pelo Git e evidências; não serão reescritos fora deste escopo.

Gate antes de instalar: selecionar versões exatas compatíveis de Next/React/Nest/testes e dependências necessárias, conferir engines/peers/licenças/advisories e apresentar a matriz para aprovação. Compatibilidade documental não comprova execução. ESM e integração Vitest/DI permanecem condicionais; substituição tecnológica exige revisão, sem relaxar engines/peers ou atualizar a base silenciosamente.

Exclusões: autenticação, sessões, ordens, saldos, Ledger, dados de mercado, valores financeiros, OpenAPI/contratos públicos compartilhados, banco/ORM/migrations, Docker, proxy/deploy, Design System/Tailwind/Storybook, integrações de observabilidade e Dev Academy. Health é liveness local, não prontidão financeira. Docker/licenciamento de mercado não bloqueiam este recorte independente.

Aprovação deste plano não autoriza instalação, scaffolding, execução de spikes, implementação, branches, commits, publicação, sync ou archive. Entrega em incrementos revisáveis; Application Foundation só estará implementada após evidências reais e revisão humana.
