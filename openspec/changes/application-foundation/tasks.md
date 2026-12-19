# Tasks

Planejamento para revisão, sem autorização de implementação. Todos os itens começam pendentes. Instalações/spikes, escrita de apps e operações Git exigem autorização própria. Usar specs para comportamento e design para abordagem; registrar evidências por incremento em docs/toolchain/validation-report.md e docs/evidence/index.md, sem apagar histórico. Atualizar README/SESSION somente no escopo aprovado de cada incremento.

## 1. Compatibilidade e aprovação do conjunto

- [x] 1.1 Preparar matriz de versões exatas das dependências necessárias listadas no design, com engines/peers/licenças/fontes oficiais e advisories (incluindo limites das ferramentas do ambiente); depende da revisão deste plano; arquivos = design e relatório/índice quando autorizados; verificar compatibilidade documental com Node 24.15.0, TS 6.0.3, ESLint 10.16.0 e políticas atuais. Entregar comandos, inventário, recuperação e critérios do experimento para aprovação, sem instalar nesta tarefa.
- [x] 1.2 Pré-condição: manutenção Node 24.23.0/Corepack 0.36.0 verificada e registrada, sem equivaler à execução deste experimento. Após autorização específica da matriz/experimento, validar em área isolada ESM/NodeNext, Nest/Express, emitDecoratorMetadata, provider resolvido por @nestjs/testing e execução Vitest contra código compilado; verificar HTTP real com Supertest, build e start Next e frozen sem relaxar peers; registrar versões, logs, limitações e limpeza em relatório/índice. Depende 1.1. Falha interrompe implementação afetada e exige revisão do design; sucesso não autoriza apps automaticamente.

## 2. API mínima

- [x] 2.1 Após aprovação do gate 1.2 e autorização de implementação, criar apps/api privado e bootstrap/configuração validada com versões exatas aprovadas; arquivos = apps/api, lockfile e integração mínima de tarefas necessária; TDD de config válida, porta/nível inválidos e diagnóstico sem valores; comprovar que configuração inválida não abre listener, build/start no Node aprovado e instalação frozen. Documentar variáveis/defaults/comandos e resultados no mesmo incremento.
- [x] 2.2 Implementar GET /health com provider injetado pelo container Nest; depende 2.1; arquivos = controller/provider/testes da API e evidências; Red/Green/Refactor de status/corpo, integração sem mocks do container e sem acesso a banco/rede externa. Documentar que liveness não é readiness financeira.
- [x] 2.3 Implementar eventos JSON e shutdown; depende 2.2; arquivos = bootstrap/logging/testes da API, README e evidências; verificar JSON parseável, ausência de sentinelas em Authorization/Cookie/query/config inválida, SIGTERM/SIGINT, reuso da porta e falha de porta ocupada. Harness com timeout finito e limpeza em finally, sem processos órfãos. Registrar resultados positivos/negativos e limites.

## 3. Web mínima

- [x] 3.1 Criar apps/web privado com App Router/React/TS strict e página técnica em português conforme spec; depende 1.2 e autorização do incremento; arquivos = apps/web, lockfile, integração mínima de qualidade, README/evidências; verificar build/start, GET / retornando 200, identidade de simulação, idioma/região principal e funcionamento com API parada. Não incluir mocks financeiros, fontes remotas ou packages/ui.
- [x] 3.2 Validar acessibilidade e ciclo de vida web com smoke real; depende 3.1; arquivos = testes/harness e evidências; após autorização das dependências/browser, conferir página em navegador, nomes/foco de controles quando existentes, saída em porta ocupada e encerramento/liberação de porta. Documentar procedimento reproduzível e limpeza dos processos; nenhuma alegação de auditoria integral de acessibilidade.

## 4. Qualidade agregada e CI

- [x] 4.1 Consolidar pnpm check com lint TS/TSX, tipos, formato delimitado, testes e builds reais de web/API; depende 2.3 e 3.2; arquivos = package.json, turbo.json, ESLint/Prettier/ignore e scripts dos apps quando necessário, README/relatório/índice; verificar grafo sem ciclos/recursão, dependências de build antes dos testes de dist e smokes, cache:false e falha propagada com defeito isolado seguido de restauração. Não reformatar baseline/artefatos históricos nem incluir saída gerada.
- [x] 4.2 Preparar CI para o agregado ampliado; depende 4.1; arquivos = .github/workflows/ci.yml e evidências; preservar Actions por SHA, versões do runtime, bootstrap Corepack, frozen, peers estritos e permissions read; inspecionar YAML/ordem/limpeza e reproduzir comandos locais. Browser somente se aprovado, sem Docker. Documentar distinção entre validação local e remota e eventual justificativa de timeout.
- [x] 4.3 Após autorização de publicação, verificar CI remoto no SHA efetivamente revisado; depende 4.2; arquivos = evidências/SESSION autorizados; registrar instalação frozen, testes/builds/qualidade e conclusão por SHA. Não marcar por parser YAML ou sucesso local. Cenário de falha só por experimento autorizado; preservar evidências e restaurar qualquer fixture antes da entrega.

## 5. Revisão integrada

- [ ] 5.1 Conferir checkout limpo e matriz requisito/cenário → evidência; depende 4.3; arquivos = relatório/índice/SESSION/README conforme autorização; verificar frozen, pnpm check, builds/start/shutdown, strict OpenSpec, diff, fronteiras de imports, ausência de secrets/fixtures e preservação das decisões financeiras. Registrar limitações reais, inclusive advisories/ambiente e nenhuma garantia de banco ou domínio financeiro.
- [ ] 5.2 Preparar entrega para revisão humana; depende 5.1; arquivos = SESSION/relatório/índice; verificar inventário exato, requisitos atendidos, pendências por etapa e critérios de DoD, propor mensagem de commit e próxima autorização sem executar Git. Checkbox representa preparação verificável, não aprovação humana simulada.

## Workflow follow-up

- Revisão e autorização de implementação por incremento; planejamento não autoriza instalar, iniciar serviços ou escrever apps.
- Branch, staging/commit, push, merge, sync e archive dependem de autorizações explícitas próprias.
- Depois de concluída e revisada a implementação, sincronizar os deltas e arquivar somente sob autorização; não modificar Main Specs neste planejamento.
- Não iniciar HTTP Contract, Persistence ou Design System automaticamente. Não modificar Dev Academy.
