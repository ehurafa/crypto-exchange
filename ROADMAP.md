# Roadmap

Fonte: [decisões #001, #018 e #019](docs/discovery/decisions.md). Sequência conceitual aprovada, sem datas prometidas e sem autorização automática de implementação. Estado atual: baseline documental; nenhuma Foundation implementada.

| Versão | Entrega | Estado |
|---|---|---|
| v0.1 — Foundation | Base de engenharia verificável | Planejada |
| v0.2 — MVP Paper Trading | Jornadas do [PRD](PRD.md) | Planejada |
| v0.3 — Advanced Trading | Limitadas, cancelamentos, reservas e processamento avançado conforme novas specs | Futura |
| v0.4 — Advanced UX | Alertas, notificações, sessões avançadas, MFA, relatórios e internacionalização conforme priorização | Futura |
| v1.0 — Portfolio Release | Produto e case técnico revisados, operáveis e demonstráveis | Futura |

## Cinco mudanças candidatas da Foundation

| Ordem | Candidata | Resultado verificável | Dependência |
|---|---|---|---|
| 1 | Workspace Foundation | pnpm/Turbo, tarefas, TS, lint/formatação e CI inicial apropriado | Baseline revisada, preparo OpenSpec e toolchain básica |
| 2 | Application Foundation | Next/Nest mínimos, configuração, health checks e logs | Workspace e compatibilidade runtime/testes |
| 3 | HTTP Contract Foundation | Contrato público mínimo, OpenAPI e teste de integração | Application; não exige domínio financeiro/banco |
| 4 | Persistence Foundation | PostgreSQL local, migrations e comprovações do adaptador | Application, Docker e candidatos validados |
| 5 | Design System Foundation | Tokens, temas, componentes acessíveis e Storybook | Workspace e compatibilidade React/Storybook |

Uma mudança principal em andamento. Design System não depende do núcleo financeiro. Cada incremento traz suas verificações e documentação; CI evolui junto às entregas. Não concentrar testes no fechamento.

## Próximos passos e gates

Revisão humana do lote → eventual commit documental autorizado → preparação/validação da toolchain e configuração OpenSpec autorizadas → proposta Workspace autorizada → revisão dos artefatos → autorização de implementação. O OpenSpec já tem estrutura mínima: não reinicializar indiscriminadamente.

Antes da v0.2: especificar e validar identidade, Market Data, núcleo financeiro e Portfolio conforme [pendências](docs/governance/pending-items.md). Disponibilidade/licença do feed não bloqueia workspace local, mas bloqueia o uso dependente. Não contratar VPS durante a Foundation.

## Critérios de v0.1.0

Cinco recortes aceitos; versões/lockfile controlados; setup reproduzível; builds, tipos, lint e testes pertinentes aprovados; caminho de migrations e adaptador demonstrados; contrato coerente; Storybook/componentes verificados; CI validado; docs e evidências preservadas; ausência de defeitos bloqueadores; revisão humana. Integração Git, tag e publicação exigem autorização. Não equivalem à publicação do MVP.

As capacidades avançadas (expansão do catálogo, TWR/MWR, drawdown, benchmarks, anualização, multimoedas e escala) são possibilidades sujeitas a necessidade e nova especificação, não compromissos de implementação antecipada.
