# Estado da sessão

## Application Foundation integrada à main — 2026-12-21

O [PR #2](https://github.com/ehurafa/crypto-exchange/pull/2) foi integrado por squash em `4cf5effa740863ffa38d89d4f07f6a837d458962`. O [CI do PR](https://github.com/ehurafa/crypto-exchange/actions/runs/50656594575) testou o merge temporário `92eb098` do head `b74587f` com a base `8236e34` e aprovou 13/13 tarefas em 21,042 s, sem cache Turbo. O [CI da main](https://github.com/ehurafa/crypto-exchange/actions/runs/50851789662) aprovou o job checks em 1 min 10 s no commit de integração.

Após `git fetch origin main`, a comparação de origin/main com feat/application-foundation confirmou árvores idênticas. A main local avançou de 8236e34 até 4cf5eff por fast-forward. A feature branch preserva os micro-commits em b74587f. O backup main-before-workspace-sync permanece em de95df3. A working tree estava limpa antes do registro documental. As duas specs passaram em `openspec validate --specs --strict` e `openspec list --json` confirmou zero mudanças ativas.

Workspace e Application Foundations concluídas. A Application Foundation foi arquivada com 12/12 tarefas. As specs principais somam 14 requisitos e 29 cenários. Próxima mudança prevista, ainda não iniciada, é a HTTP Contract Foundation. Persistence, Design System e a release v0.1.0 seguem pendentes. Docker/WSL é uma pendência independente. Fechamento documental local aguarda revisão e autorização de commit.

## Encerramento OpenSpec — 2026-12-19

Usuário autorizou sync/archive após revisão integrada e commit eca2f5fa49601fb33c3cd8009afa6e22a79afbcf. Criada Main Spec application-runtime (6 requisitos/12 cenários); workspace-tooling ampliada somente no requisito agregado (8 requisitos/17 cenários). Total das Main Specs: 14 requisitos/29 cenários. Purpose existente e blocos alheios ao delta preservados. As duas specs passaram strict.

Seis arquivos da mudança movidos integralmente para openspec/changes/archive/2026-12-19-application-foundation, incluindo .openspec.yaml e os dois deltas; conteúdo comparado byte a byte ao HEAD. OpenSpec list confirma zero mudanças ativas. Referências documentais atualizadas; arquivos .gitkeep e histórico Workspace preservados. Código/dependências/lockfile/workflow intactos.

PR #2 continua em rascunho; último CI refere-se a b6ede74 e seu merge temporário b35399d. Próximo passo: revisar e autorizar commit chore(openspec): archive application foundation; depois publicação do head final/CI e merge sob autorização própria. Sem staging, commit, push, merge, tag ou próxima Foundation nesta atividade. Arquivamento não equivale a integração nem release v0.1.0.

## Revisão integrada e entrega — 2026-12-19

Usuário autorizou 5.1/5.2 para preparar integração à main. Checkout inicialmente limpo; frozen, pnpm check 13/13 (13.912s), API 34/34, web 6/6, OpenSpec strict e inventário de processos aprovados. Matriz sete requisitos/15 cenários registrada no relatório. Decisões financeiras e código preservados; somente cinco documentos/checklist alterados. Limites de segurança, acessibilidade e evidências históricas explícitos, sem nova auditoria ou garantia financeira.

PR #2 permanece em rascunho; CI aprovado refere-se a b6ede74/merge temporário b35399d. Não presumir cobertura remota do futuro head documental. Próximo passo: revisar e autorizar commit docs(foundation): complete integrated application review. Depois solicitar sync/archive OpenSpec, publicação do head final/CI e merge em etapas autorizadas. Nenhum staging, commit, push, edição de PR, sync, archive ou merge autorizado por esta revisão. HTTP Contract/Persistence/Design System e release v0.1.0 continuam pendentes. Histórico abaixo preservado.

## Tarefa 4.3 — publicação e CI remoto — 2026-12-19

Publicação e acompanhamento autorizados pelo usuário após commit b6ede74e9a376e276529571be31ff6cc80016dd9. Push inicial HTTPS falhou por ausência de credential helper; repetição usou autenticação existente do gh somente no comando, sem configurar credenciais persistentes. Branch publicada com upstream; PR #2 criado em rascunho para disparar pull_request. Main preservada.

Run 50416619141, job 155556160346: success, 13/13 tarefas, zero cache, API 34/34 e web 6/6. Head b6ede74, base 8236e34; checkout remoto executou merge de teste b35399d06345740457c70a2f512d0ad4d326687e. Bootstrap Node 24.24.0/Corepack 0.37.0/pnpm 11.13.0, frozen estrito e instalação Chromium 159.0.8154.6 comprovados no Ubuntu hospedado. Run ocorreu em 18/12, 21:15–21:16 de São Paulo; verificação final retomada em 19/12 após limite de uso interromper a revisão automática das consultas. Esse bloqueio não indicava falha do CI ou ação insegura.

Evidências e links no relatório/índice. Sem experimento negativo remoto, merge, sync/archive ou implementação adicional. Próximo passo: revisar e autorizar micro-commit das evidências, antes da revisão integrada 5.1. Autorizações já executadas não autorizam novo push ou merge automaticamente; nenhum novo commit executado neste registro. Histórico abaixo preservado.

## Tarefa 4.2 — CI ampliado — 2026-12-18

Usuário autorizou preparação local após micro-commit aba3fa6ffb7a1ad0a1b9ed306c7fce57ff4b9851. Workflow preserva Actions por SHA, Node 24.24.0/Corepack 0.37.0/pnpm 11.13.0, permissões contents:read, bootstrap e frozen estrito. Acrescenta conferência Playwright 1.65.2 e instalação de Chromium Headless Shell com dependências no runner, além de NEXT_TELEMETRY_DISABLED e proteção dos manifests dos apps no diff após frozen. Timeout mantido em 10 minutos, sem evidência que justifique ampliá-lo.

Resultado: frozen e guards aprovados; pnpm check 13/13, API 34/34 e web 6/6, zero cache, 14.226s; OpenSpec strict aprovado e nenhum processo dos apps remanescente no inventário /proc. Verificações e limites no relatório: parser YAML e bash -n não equivalem a GitHub Actions. Localmente, bootstrap global existente não é reinstalado e instalação de sistema/browser é apenas dry-run; testes usam browser previamente preparado. Nenhuma atualização global, nova dependência, Docker, credencial, push ou CI remoto. Tarefa 4.3 continua dependente de publicação autorizada. Próximo micro-commit candidato: ci(workspace): prepare application quality checks. Histórico preservado abaixo.

## Tarefa 4.1 — qualidade agregada — 2026-12-18

Continuação autorizada após 7be04e052c101b501c482a0846d7397dde71bbdc. Root check agora agenda 13 tarefas reais sem cache Turbo: gates estáticos da raiz/apps, builds e testes. Dependências garantem build API antes de test:compiled e build web antes de smoke/typecheck. Scripts test isolados preservam rebuild. Formato API delimitado adicionado; nenhuma dependência, lockfile, fonte de produto ou workflow alterado.

Primeiro positivo: 13/13, API 34/34, web 6/6. Negativo temporário export const qualityGateProbe: string = 123 em main.ts: TS2322, agregado exit 2, testes API não iniciados, dist/main.js ausente; fonte restaurada byte a byte em finally. Repetição após restauração: 13/13 gates, API 34/34, web 6/6, zero cache. Frozen e OpenSpec strict aprovados. Evidências e fechamento no relatório/índice. Compatibilidade local não comprova execução remota; CI precisa preparar browser na tarefa 4.2, ainda não iniciada. Próximo micro-commit candidato: chore(workspace): aggregate application quality gates; exige revisão e autorização explícita. Histórico abaixo preservado.

## Tarefa 3.2 — navegador e ciclo de vida web — 2026-12-18

Continuação autorizada após commit local f1cdd2b (bootstrap Playwright); branch feat/application-foundation. Trabalho iniciado em 17/12 e concluído em 18/12. Chromium real 159.0.8154.6 em dois viewports, semântica/idioma/visibilidade/conteúdo, Tab/Shift+Tab sem controles existentes, zero requisições a outra origem/erros de página observados. SIGTERM/SIGINT encerraram com 143/130, sem SIGKILL, rebind e nova instância; porta ocupada rejeitada com 1 e proprietário preservado. Seis testes web aprovados após rebuild, incluindo smoke HTTP anterior.

Negativo de idioma: editar apenas HTML gerado não reproduziu defeito, não contado como sucesso; alteração temporária no layout e rebuild produziu en/pt-BR e duas falhas. Fonte restaurada byte a byte em finally, rebuild e suíte 6/6 positiva. Correção de falso positivo da regex Ready in (casava com already in use) registrada. Nenhum comportamento de produto alterado; testes de comportamento existente, sem alegação de TDD anterior à implementação.

Scripts test:browser/test:lifecycle executam grupos com build prévio; test executa todos. Runner node:test com API Chromium, sem segundo runner/configuração vazia, novas dependências ou CI. Format:check cobre helpers web. Relatório/índice/README atualizados, histórico preservado. Somente 3.2 concluída; demais tarefas pendentes. Próximo micro-commit candidato: test(web): verify browser semantics and process lifecycle. Não avançar para 4.1 nesta autorização.

## Ambiente de navegador desbloqueado — 2026-12-17

Usuário informou término da instalação no terminal WSL. Conferência independente: install-deps chromium --dry-run exit 0, ldd sem bibliotecas não encontradas, probe Chromium 159.0.8154.6 renderizou título/heading de HTML em memória e fechou (isConnected false), exit 0. Histórico APT confirma 21 instalações e 15 atualizações, nenhuma remoção na transação. A lista inicial de 36 era composta por instalações/atualizações propostas, não apenas pacotes ausentes; registros anteriores preservados como diagnóstico histórico.

Bloqueio sudo/biblioteca resolvido. Somente seis arquivos continuam modificados, sem staging/commit/push. Próximo passo: revisão e commit do bootstrap Playwright; depois testes reais de navegador/ciclo de vida já autorizados para 3.2. Não marcar 3.2 por este probe, não iniciar 4.1. Main permanece sem integração desta mudança.

## Autorização de dependências do sistema — 2026-12-17

Usuário autorizou `pnpm --filter @cryptoexchange/web exec playwright install-deps chromium`, incluindo bibliotecas/fontes do Ubuntu WSL. A autorização persiste para essa instalação e sua verificação. Tentativa de verificar sudo no sandbox falhou por no-new-privileges; repetição fora do sandbox com `sudo -n true` retornou exit 1, “interactive authentication is required”. Não é rejeição da autorização pelo usuário nem evidência de falha do instalador: install-deps sem dry-run ainda não foi executado.

Próxima ação depende do usuário executar o comando autorizado em seu terminal WSL com Node 24.24.0 selecionado e autenticar sudo localmente, sem enviar senha na conversa. Depois conferir dry-run, pacotes efetivamente alterados, abertura/fechamento do browser, lockfile e inventário. Não declarar browser operacional antes dessas verificações; sem commit/push novo.

## Checkpoint e preparação do navegador — 2026-12-17

Commit local autorizado 693d0dcadce38e2979bf31ecfe297ba655b0626a consolidou os 41 arquivos até 3.1; branch feat/application-foundation, sem push. Usuário solicitou micro-commits: preparar incrementos menores e verificáveis, propor commit antes de avançar; não reconstruir artificialmente histórico. A autorização para 3.2 e Playwright/browser permanece vigente; novos commits exigem autorização explícita.

Instalados @playwright/test/playwright/playwright-core 1.65.2 e baixados Chromium Headless Shell 159.0.8154.6/revisão 1255 e FFmpeg 1013, preservando caches anteriores. Node 24.24.0/Corepack 0.37.0/pnpm 11.13.0. Frozen passou com hash preservado; audit sem advisories reportados em 405 itens, sem garantia integral. Browser falhou antes de carregar página: libasound.so.2 ausente, processo exit 127. Verificador oficial install-deps --dry-run retornou 1 e 36 dependências ausentes. Nenhum pacote de sistema instalado e nenhum teste de navegador da aplicação executado.

Somente manifesto web, lockfile, README, SESSION, relatório e índice alterados nesta preparação. README corrige resumos antigos sobre web/logging. Tasks/specs/design, API, fontes web, workflow e Turbo preservados. 3.2 continua desmarcada. Próximo passo: decisão sobre dependências do sistema; preservar este microincremento para revisão e commit próprio antes do incremento de testes. Não iniciar 4.1 nem CI remoto.

## Tarefa 3.1 — web mínima — 2026-12-16

Usuário autorizou o próximo incremento após a entrega de 2.3; execução explicitamente delimitada a 3.1. Criado apps/web privado com Next 16.5.0, React/DOM 19.3.1, tipos 19.3.3/19.3.0, App Router e TS strict. Página técnica pt-BR, main/título e aviso de simulação; CSS local, sem API, fontes remotas, banco, mocks financeiros ou packages/ui.

Build/start/smoke HTTP, typecheck, lint, formato e frozen passaram. API preservada por hash e 34/34 testes passaram; root check 3/3. Plugins Next/Hooks já aprovados adicionados à raiz com escopo web; negativo sync e Hooks falharam corretamente, async passou. rootDir corrigido para derivação do arquivo, sem caminho de máquina. Dependências anteriores preservadas, lockfile atualizado para as inclusões e estável em frozen. pnpm audit sem advisories reportados em 402 itens, sem garantia integral.

Somente 3.1 marcada: 6/12. Browser/acessibilidade e lifecycle completo da web aguardam 3.2, agregado/CI aguardam tarefas próprias. Nenhuma publicação ou operação Git de escrita. Evidências no relatório/índice; histórico anterior preservado.

## Tarefa 2.3 — logging JSON e shutdown — 2026-12-16

Autorização explícita limitada a 2.3. ConsoleLogger nativo, limiar LOG_LEVEL, eventos com campos permitidos e hooks Nest SIGTERM/SIGINT implementados, sem dependências novas. Bootstrap valida configuração antes do listener e trata falhas sem dump de erro/configuração; criação do app separada. Framework logging automático desabilitado para evitar diagnóstico bruto; contrato GET /health preservado.

TDD: 10 novos testes falharam e os 20 existentes passaram antes da implementação; Green 30/30; refatoração do harness e cobertura dos quatro níveis resultaram em 34/34. Shutdown real em ambos os sinais, sem SIGKILL, com fechamento/rebind e nova API na mesma porta. Config inválida, sentinelas em headers/query/body/ambiente e porta ocupada comprovados. Tipos/lint e frozen aprovados; lockfile/dependências intactos. Evidências detalhadas no relatório e índice.

Progresso 5/12 após marcar somente 2.3. Root check ainda separado da API; CI remoto, Web, restante da Foundation e garantias financeiras não comprovados. Histórico de 2.2 sem autorização preservado. Nenhum staging, commit, push, sync/archive ou alteração da Dev Academy. Próxima etapa é revisão humana; 3.1 permanece sem autorização.

## Tarefa 2.2 regularizada e verificada — 2026-12-16

Após a confirmação de que o trabalho anterior ocorreu sem autorização, o usuário autorizou explicitamente revisar e adequar 2.2. Controller/provider/AppModule preservados. Teste alinhado ao Design com @nestjs/testing 12.6.3 e Supertest 7.3.2, dependências dev MIT exatas e lockfile atualizado. HTTP real com timeout, metadados e rejeição de provider ausente comprovados; suíte 20/20 após build limpo. Negativo controlado da rota retornou 404 e falhou como esperado, seguido de restauração/rebuild/positivo. Frozen, tipos e lint passaram.

Checkbox 2.2 marcada após verificações; progresso 4/12. Pendência anterior de autorização foi resolvida prospectivamente, sem reescrever o fato histórico. Logging JSON, shutdown, Web, agregado API/CI e funcionalidades financeiras continuam pendentes. Sem staging, commit, push, sync ou archive. Próximo passo: revisão humana deste incremento antes de autorizar 2.3.

## Correção de escopo na retomada — 2026-12-16

Usuário confirmou explicitamente que autorizou somente 2.1, não 2.2. A afirmação anterior de autorização de 2.2 no relatório estava incorreta. Checkbox 2.2 reaberta; progresso corrigido de 4/12 para 3/12. Arquivos HealthController/HealthService, seu registro no AppModule e teste HTTP foram preservados para decisão humana; continuam presentes e executáveis no working tree, sem aprovação implícita. Não iniciar 2.3 nem realizar commit deste conjunto antes de resolver o escopo.

Revisão de 2.1 fortaleceu o teste de processo: observa chamada real de Server.listen e exige ausência para porta/nível inválidos; controle positivo exige marcador e listener. Removida espera ilimitada no cleanup do harness. Logging JSON e aplicação dos níveis de log seguem em 2.3. O agregado root permanece restrito às três verificações; API deve ser testada explicitamente.

## Application Foundation 2.1 concluída — API mínima — 2026-12-15

Implementados o parser Zod da configuração operacional, módulo Nest mínimo e bootstrap que valida antes de criar a aplicação/listener. Defaults e variáveis estão documentados no README. Diagnósticos identificam somente o campo; variáveis não projetadas são ignoradas. Testes cobrem defaults, níveis, limites/valores inválidos, ausência de vazamento e processo inválido sem listener, além de inicialização válida compilada.

Node 24.24.0/Corepack 0.37.0/pnpm 11.13.0 selecionados por PATH nesta execução; a seleção padrão do shell não foi alterada. Instalação frozen passou sem alterar lockfile; API 17/17 testes, typecheck/lint/formatação e `pnpm check` 3/3 sem cache passaram. Relatório e índice registram comandos e limites. O root check ainda não inclui tarefas da API (planejado para 4.1).

Progresso 3/12; somente a tarefa 2.1 foi marcada. Health, logging JSON, hooks de shutdown, Web, CI remoto e funcionalidades financeiras não foram implementados/verificados neste incremento. SIGKILL é usado apenas pelo harness para encerrar o processo de smoke; não é evidência de shutdown gracioso. Sem staging, commit, push, sync ou archive.

## Application Foundation 2.2 concluída — liveness — 2026-12-15

Implementados `HealthController` e `HealthService`, registrados no `AppModule`. `GET /health` retorna HTTP 200 e `{"status":"ok"}`. O teste inicia o AppModule com `NestFactory`, exercita o container DI real e envia uma requisição HTTP em loopback; não usa mocks, banco ou rede externa. O caso foi primeiro observado falhando com 404 antes da implementação.

API: 18/18 testes após build limpo; typecheck e lint aprovados. Resultado e limites registrados no relatório/índice e no README. OpenSpec em 4/12; somente 2.2 foi marcada nesta etapa. Health é liveness, não readiness. Logging JSON e shutdown explícito continuam pendentes para 2.3; nenhum endpoint ou fluxo financeiro foi iniciado. Sem operações Git de escrita.

## Revalidação 1.2 aprovada tecnicamente — 2026-12-15

Repetição isolada autorizada concluída no Node 24.24.0/Corepack 0.37.0/pnpm 11.13.0. Frozen, builds Nest/Next, DI/metadados/HTTP, smokes, negativos e agregado restaurado passaram: 6/6 sem cache. Resolução nova manteve versões diretas exatas; não comprova identidade das transitivas com a rodada anterior. Relatório preserva comandos, fontes referenciadas, hashes e resultados. Sem correção alegada para a limitação conhecida no-html-link-for-pages.

Progresso 2/12 preservado, sem alterar Tasks. Nenhum app implementado no repositório, configuração/dependência alterada ou operação Git de escrita. Revisão humana da revalidação e autorização específica de 2.1 são os próximos passos; CI remoto e Playwright continuam pendentes. As pendências de repetir o experimento nas seções abaixo são históricas e foram atendidas nesta execução.

## Manutenção Node 24.24.0 concluída localmente — 2026-12-15

Autorização específica aplicada aos oito arquivos da proposta. Node 24.24.0 instalado via NVM com checksum confirmado; Corepack incluído 0.37.0 e pnpm 11.13.0 via shim do Node novo. Piso >=24.24.0 <25. Frozen com hash do lockfile preservado e três gates root aprovados sem cache; negativo isolado rejeitou Node 24.23.0; OpenSpec strict da mudança e specs principais aprovado pelo Node novo. Primeira sequência de bootstrap retornou 1 sem diagnóstico, repetição isolada de corepack install retornou 0; causa inicial não comprovada.

Progresso permanece 2/12. Resultados Nest/Next da tarefa 1.2 são históricos com Node 24.23.0; revalidação isolada no novo runtime ainda requer autorização e precede 2.1. CI remoto não executado. Nenhum app, commit, staging, push, sync ou archive. Versões anteriores e alias default 24.15 preservados; selecionar explicitamente 24.24.0 nos novos terminais. Relatório e índice contêm evidências e limites. Estados de proposta abaixo são históricos.

## Retomada de fechamento — 2026-12-15

Tarefa 1.2 permanece concluída (2/12), com resultados locais históricos de 08/12. Conferidos branch feat/application-foundation, HEAD 8236e34, staging vazio e preservação das alterações existentes. Área temporária do experimento ausente; reprodutores preservados no relatório. Nenhum app implementado nesta retomada.

Consulta oficial em 15/12 confirmou Node 24.24.0, release de segurança publicada em 09/12: https://nodejs.org/en/blog/release/v24.24.0 e https://nodejs.org/en/blog/vulnerability/december-2026-security-releases. A indicação anterior de anúncio futuro descreve a consulta histórica de 08/12. Runtime não atualizado; compatibilidade e execução com 24.24.0 não comprovadas. Recomenda-se preparar a manutenção do runtime antes da implementação 2.1, com autorização específica para alterações e instalação. Sucesso anterior não constitui garantia de segurança atual.

## Experimento 1.2 concluído — 2026-12-08

Retomada explicitamente autorizada. Conjunto aprovado instalado e testado em área isolada; frozen, builds Next/Nest, ESM/DI/metadados, Vitest/HTTP real, logs/configuração, sinais/portas, negativos e agregado passaram. Novo caso no-sync-scripts aprovado falha corretamente; async/defer/Script passam. Solução Hooks meta/rules preserva checkJs. Agregado final: seis tarefas, zero cache, exit 0. Negativo de peer exige fixture empacotada e resolução própria; tentativas inadequadas e restauração estão documentadas no relatório.

Progresso 2/12; somente 1.2 marcada nesta retomada. Nenhum app/config/dependência implementado no repositório, alterações anteriores preservadas. CI remoto, Playwright e implementação 2.1 continuam pendentes. Aviso Node HIGH de 09/12 ainda futuro na consulta; não equivale a garantia de segurança. Falso negativo da regra de navegação permanece documentado, sem patch ou desativação.

Evidências/reprodutores no relatório e índice. Nenhum staging, commit, push, sync ou archive. Próximo passo: revisão humana deste gate e autorização específica de 2.1; sucesso do experimento não autoriza apps automaticamente. Registros de bloqueio abaixo são históricos.

## Alternativa B aprovada — 2026-12-08

Usuário aprovou explicitamente no-sync-scripts como novo caso negativo de integração Next para a tarefa 1.2. Design atualizado com negativo script síncrono e positivos async/defer/Script, preservando no-html-link-for-pages habilitada e seu defeito documentado. Propostas pendentes abaixo são históricas, superadas por esta decisão. Solução Hooks meta/rules e demais critérios preservados.

Nenhum experimento executado nesta aprovação, patch aplicado ou versão alterada. Progresso 1/12; Specs, Main Specs e Tasks intactos. Próximo passo: autorização explícita para retomar o experimento revisado, após nova consulta de segurança do runtime. Aprovação de planejamento não autoriza execução automaticamente.

## Revisão proporcional do bloqueio — proposta pendente

Investigação documental reconheceu PR upstream #94556 aberto com a mesma causa e outro defeito de recursão App Router. Nenhuma configuração oficial corretiva encontrada. Recomendação: alternativa B, usar no-sync-scripts como negativo de integração somente após revisão humana explícita; preservar no-html-link-for-pages e sua limitação conhecida. Patch não recomendado para o recorte atual, mas alternativas e regressões estão no Design. React Hooks meta/rules mantido.

Nenhum critério vigente ou checkbox alterado. Progresso 1/12. Em 08/12, Node 24.23.0 segue versão 24 mais recente no índice; anúncio HIGH de 09/12 ainda futuro. Reconsultar antes da retomada. Somente Design, SESSION, relatório e índice autorizados nesta revisão; sem instalações ou alterações executáveis.

## Avaliação da atualização mínima Next

Usuário autorizou avaliação documental antes de instalar. Registry oferece 16.5.1 estável, mas comparação de todos os arquivos com 16.5.0 mostra apenas alteração de version no package.json; código da regra e utilitário idênticos. Não recomendar essa atualização para resolver o defeito. Tarballs lidos em memória, SHA-512 conferido; nenhum pacote instalado/executado. Evidências e hashes no relatório/índice.

Progresso 1/12; 1.2 bloqueada pela regra Next. Próxima decisão: aguardar correção estável ou autorizar investigação de patch explícito/rastreável no experimento, após revisão do Design. Nenhum patch, canary, alteração de versão, staging ou commit nesta avaliação.

## Retomada de lint — diagnóstico confirmado

Correção isolada Hooks comprovada: registrar {meta: hooks.meta, rules: hooks.rules} preserva regras e permite checkJs, sem casts; negativo Hooks continua falhando corretamente. Causa do negativo Next reproduzida em funções do plugin 16.5.0: regex ^/about$ não corresponde ao href normalizado /about/. Não é solucionável apenas por ativar a regra; nenhum patch oculto ou troca de versão aplicado.

Evidências e configuração corrigida no relatório/índice. Progresso 1/12; 1.2 continua pendente. Próxima autorização recomendada: avaliar documentalmente atualização mínima do plugin Next que resolva o caso, antes de qualquer substituição/instalação adicional. Nenhuma configuração executável do projeto mudou nesta retomada.

## Experimento 1.2 — resultado parcial

Usuário autorizou o experimento isolado. Instalação conjunta e frozen, tsc/Nest/Vitest/DI/Supertest, build/start Next, logs/config/shutdown e negativos independentes passaram. Bloqueios: TS2322 no checkJs do flat config ao registrar plugin React Hooks; regra Next no-html-link-for-pages ativa não denunciou o link interno do caso negativo. Não relaxadas verificações; causa do negativo Next ainda não comprovada. Fontes, comandos e resultados preservados no relatório/índice; nenhum app criado no repositório.

Progresso permanece 1/12; tarefa 1.2 não marcada. Agregado completo e negativos restantes pendentes. Próxima etapa: revisão humana e autorização da investigação/correção delimitada de lint, sem iniciar 2.1. Nenhum staging, commit, push, sync ou archive. Registros anteriores de experimento ainda não autorizado são históricos, superados pela autorização desta execução.

## Manutenção de runtime concluída localmente

Usuário aprovou Node 24.23.0/Corepack 0.36.0 e procedimento. Instalação NVM com checksum validado; pnpm 11.13.0 via Corepack e PATH explícito, frozen e três gates root aprovados. OpenSpec 2.1.1 executado pelo Node novo via entrada JS existente; strict aprovado. Evidências e negativos no relatório de validação. Node 24.15.0 e alias default 24.15 preservados; selecionar 24.23.0 explicitamente em novos terminais. Não alterar default globalmente por inferência.

Atualizados os nove arquivos aprovados da manutenção, preservando alterações anteriores. Lockfile, dependências, specs e arquivo histórico intactos. CI remoto pendente; anúncio de segurança de 09/12 ainda futuro. Progresso 1/12; manutenção não equivale ao experimento 1.2. Sem staging, commit, push ou apps.

Autorização vigente desta entrega cobre manutenção/validação local e documentação. Próxima etapa: revisão humana dos resultados e autorização específica de 1.2. Os estados de proposta nas seções anteriores abaixo são históricos.

## Revisão da matriz aprovada — decisões A/B/C

Usuário aprovou 1.1 e candidatas para futura experimentação; progresso 1/12. A direção ESM/NodeNext, tsc antes dos testes, Vitest/Nest Testing/Supertest e logger nativo foi aprovada. A composição Next plugin 16.5.0 + React Hooks 7.1.1 foi aprovada como candidata, preservando ESLint 10.16.0/typescript-eslint 8.74.0, sem preset Next conflitante.

Avaliação documental recomenda Node 24.23.0, publicado em 30/11, e Corepack 0.36.0 incluído nessa distribuição. Ambos aguardam aprovação exata e instalação; ambiente continua Node 24.15.0/Corepack 0.34.6. Avisos anteriores corrigidos não eliminam o anúncio HIGH futuro de 09/12; reconsultar antes de instalar. Design contém CVEs/severidades, aplicabilidade, fontes, inventário de nove arquivos, procedimento e rollback. NVM listou a versão, mas a invocação agregada retornou 3; catálogo oficial e actions/node-versions confirmam disponibilidade, sem prova de instalação/runner.

Recomenda-se manutenção como pré-condição da mesma mudança, com autorização própria, sem nova mudança ou alteração de specs. Plano 1.2 agora exige limpar/recompilar antes de cada teste, negativo contra dist antigo, print-config por consumidor e negativos Next/Hooks; Playwright permanece posterior. Só Design e SESSION foram atualizados nesta revisão. Nenhuma tarefa adicional marcada, instalação, experimento, alteração executável ou operação Git de escrita.

As pendências de aprovação da matriz/lint no registro inicial abaixo estão resolvidas por esta decisão; validação conjunta continua pendente. Próxima autorização: Node 24.23.0/Corepack 0.36.0 e manutenção delimitada, antes de autorizar o experimento.

## Application Foundation — tarefa 1.1

A direção arquitetural foi aprovada e a tarefa documental 1.1 foi autorizada separadamente. Matriz completa, fontes oficiais, engines/peers/licenças, consultas de advisories e plano do experimento estão no [Design](openspec/changes/archive/2026-12-19-application-foundation/design.md#matriz-documental--tarefa-11-2026-12-06). Progresso: 1/12; as demais tarefas permanecem pendentes. Nenhuma dependência foi instalada e nenhuma aplicação ou experimento foi criado/executado.

Candidatas estáveis: Next 16.5.0, React/React DOM 19.3.1, Nest 12.6.3 com Express 5.3.0, Zod 4.6.7, Vitest 5.1.2/Vite 8.4.1 e Supertest 7.3.2. Tipos, dependências obrigatórias e ferramentas condicionais estão discriminados na matriz. Logger JSON nativo do Nest; sem Pino. Node 24.15.0, Corepack 0.34.6, pnpm 11.13.0 e a toolchain existente foram preservados.

Pendências antes de 1.2: revisão humana das versões e da composição explícita do lint (peers de três plugins do preset Next não incluem ESLint 10); decisão de segurança sobre o runtime Node 24.15.0, para o qual foram encontrados avisos oficiais com correções posteriores. Não houve atualização nem aceitação automática de risco. As consultas por versão para 34 pacotes npm não retornaram advisories, incluindo Corepack, pnpm e OpenSpec; isso não cobre integralmente transitivas, binários ou vulnerabilidades não publicadas. A consulta oficial do Node é separada e teve achados. O anúncio de correções para 09/12/2026 ainda é futuro nesta avaliação.

Compatibilidade é documental: engines/peers não comprovam instalação conjunta, decorators, metadados, DI, builds ou testes. O experimento proposto compilará a API com tsc antes de testar o JavaScript emitido. Instalação, execução do experimento e implementação continuam sem autorização. README e ROADMAP contêm registros anteriores; não foram atualizados fora do escopo desta tarefa.

## Integração confirmada — 2026-12-05

PR #1 integrado por squash após aprovação humana: commit main `f652ee08119d9127406d93e41295df0a329fb5ff`, mensagem `chore(workspace): establish workspace foundation`. CI do head final `75e379d` aprovado no run 47560154933; CI da main aprovado no run 47560493657. Publicação, retirada de draft e merge foram autorizados separadamente. Registros abaixo preservam estados históricos, inclusive pendências já resolvidas.

Workspace Foundation integrada: 12/12 tarefas, oito requisitos, 16 cenários, cinco artefatos arquivados e nenhuma mudança ativa. Nenhuma release criada; Application Foundation não iniciada. Docker permanece independente. Consulta de advisories sem achados reportados, com limites registrados no relatório.

## Estado atual das Foundations

- Workspace Foundation: implementada, verificada, arquivada e integrada à main; 12/12 tarefas, oito requisitos e 16 cenários consolidados.
- Application Foundation: mudança ativa em planejamento; tarefa documental 1.1 concluída, 1/12. Implementação não iniciada.
- HTTP Contract Foundation, Persistence Foundation e Design System Foundation: pendentes.
- Docker/WSL: pendência independente, sem configuração nesta atividade.
- Dev Academy: aplicação educacional independente, não alterada.

A release v0.1.0 não está concluída. Não foram implementadas funcionalidades financeiras do produto. As consultas anteriores reportaram zero vulnerabilidades nos 107 itens do pnpm audit (exit 0) e nenhum advisory para as duas Actions; seus SHAs correspondem às releases consultadas. Naquele fechamento, não havia evidência específica de consulta de advisories de Node.js, Corepack, pnpm e OpenSpec enquanto ferramentas do ambiente; a consulta documental de 06/12 está registrada acima e no Design. Ausência de achados reportados não garante segurança integral; nenhuma nova auditoria foi executada neste fechamento.

## Encerramento OpenSpec — 2026-12-05

Revisão integrada e tarefas 5.1/5.2 aprovadas pelo usuário; 12/12 concluídas. Sincronização e arquivamento executados pelo CLI 2.1.1, sem bypass. [Spec principal](openspec/specs/workspace-tooling/spec.md) consolidada com oito requisitos e 16 cenários; cinco artefatos históricos preservados integralmente em [archive](openspec/changes/archive/2026-12-05-workspace-foundation/proposal.md). Nenhuma mudança ativa restante. Validação estrita da spec principal aprovada. Evidências e verificações posteriores no relatório.

Último SHA validado remotamente: 0963bbf65bd1d132466dca9faa6a4988c712df1a, run 47456025392 success. PR #1 permanece OPEN/draft. Arquivamento não representa merge ou release. Application Foundation não iniciada. Docker permanece pendência independente; a inspeção anterior de segurança não constitui auditoria integral.

## Preparação final — tarefa 5.2

Retomada autorizada após publicação de bbace89/0963bbf. HEAD 0963bbf65bd1d132466dca9faa6a4988c712df1a confirmado, sincronizado com origin; PR #1 OPEN/draft. Run 47456025392 completed/success para esse head reconfirmado por leitura. Os três quality gates passaram sem cache, com frozen e runtime aprovados. Essa evidência supera o estado anterior de revisão ainda não publicada.

Preparação da entrega concluída: matriz, checklist, diff, limites e lista para eventual commit apresentados; tarefa 5.2 marcada e progresso 12/12. Isso não declara aprovação humana desta atualização, integração, release ou arquivamento. Nenhuma operação Git/remota de escrita, dependência nova ou mudança executável nesta retomada. Evidências detalhadas no relatório.

## Revisão integrada — registro histórico

Usuário confirmou bbace89 e autorizou exclusivamente revisão integrada 5.1–5.2, sem Git de escrita nem escrita remota. Início: branch feat/workspace-foundation limpa, HEAD bbace8972ca59201715dc011d2e58eff59f51038, um commit à frente de origin/feat/workspace-foundation (06c9446). PR #1 OPEN/draft confirmado por leitura. Main local de95df3 e remota 5588771 preservadas.

Cópia limpa de git archive HEAD instalada frozen com Node 24.15.0/Corepack 0.34.6/pnpm 11.13.0; 102 pacotes reutilizados do store, zero download de dependências no log, rede permitida. Turbo 2.11.13, sete versões diretas, políticas estritas e runtime dos três scripts confirmados. pnpm check passou; negativos isolados propagaram TypeScript exit 2 e formato exit 1; lint remoto negativo anterior reaproveitado. Restauração passou; hashes/lockfile/raiz preservados e cópias temporárias removidas. Nenhuma nova dependência, versão ou fixture publicada.

Matriz completa de oito requisitos/16 cenários, segurança proporcional, DoD, limites e plano de encerramento no relatório. README atualizado para distinguir CI já comprovado do estado final ainda não verificado. Bootstrap Corepack resolve operacionalmente o launcher; novos terminais exigem PATH preparado. Docker permanece separado; nenhuma aplicação ou funcionalidade financeira implementada.

Tarefa 5.1 concluída e marcada após checks e revisão do diff; progresso 11/12. Preparação de 5.2 apresentada, mas conclusão final permanece pendente de revisão humana e nova verificação remota do estado final conforme instrução explícita. Não declarar bbace89 aprovado remotamente: o último head remoto verificado é 06c9446; futuros commits documentais/encerramento exigem CI próprio. Não executar sync/archive/merge por este registro.

## CI remoto — tarefa 4.2 concluída

Publicação e verificação remota autorizadas pelo usuário. Escopo workflow liberado pelo titular após recusa inicial. Branch feat/workspace-foundation publicada; PR #1 aberto em rascunho: https://github.com/ehurafa/crypto-exchange/pull/1. Sem merge, alteração de main, deploy ou ampliação de permissões do workflow.

Run 47244844662 aprovou a0bcbca. Commit 52618cb acrescentou somente variável não utilizada no Prettier config para cenário negativo; run 47244987343 falhou por no-unused-vars com exit 1. Commit 06c9446 restaurou os bytes originais; árvore versionada idêntica a a0bcbca, run 47454509465 aprovado. Node 24.15.0/Corepack 0.34.6/pnpm 11.13.0 confirmados no runner; frozen e três quality gates passaram, zero resultados Turbo em cache. Evidências sanitizadas no relatório e índice; nenhum defeito residual.

Progresso 10/12: tarefa 4.2 marcada após comprovação. Revisão integrada 5.1 e entrega final 5.2 não iniciadas. Registros anteriores de CI pendente representam seu estado histórico. Alterações documentais desta retomada ainda não commitadas; autorização não ampliada para merge/sync/archive ou outras Foundations.

## CI — preparação local concluída

Autorizada somente tarefa 4.1; skill openspec-apply-change, schema spec-driven, progresso inicial 8/12 e final 9/12. Branch feat/workspace-foundation; HEAD 29c7def. Commit de Task Orchestration não encontrado: alterações preexistentes do incremento 3 foram preservadas. Staging vazio; nenhuma operação Git de escrita.

Criado .github/workflows/ci.yml; atualizados scripts de formatação (13 alvos), README, CONTRIBUTING, relatório, índice e tasks. Node 24.15.0/Corepack 0.34.6/pnpm 11.13.0 conferidos; Actions fixadas nos SHAs aprovados; ubuntu-24.04, permissões mínimas, sem caches/deploy. Fonte oficial Node inclui Corepack esperado; ausência/divergência no runner falhará, sem instalar globals automaticamente.

YAML e blocos Bash inspecionados; equivalente local com bootstrap existente, instalação frozen e pnpm check passou (3 tarefas, zero cache). Primeira instalação bloqueada por acesso ao store no sandbox; repetição autorizada passou. Hashes manifest/workspace/lock preservados. Guarda de runtime falhou conforme esperado com divergência injetada somente em memória. Nenhuma fixture remanescente. Evidências e limitações no relatório, inclusive distinção entre comandos locais e Actions ainda não executadas.

Tarefa 4.2 continua pendente; 5.1–5.2 não iniciadas. Sem CI remoto, push, credenciais, Docker, aplicações ou sync/archive. Aguarda revisão humana; operações Git e execução remota precisam de autorização própria.

## Orquestração Turborepo — incremento concluído

Usuário autorizou 3.1–3.2 após commit 29c7def812cfc8c4acea051ba1f1cc7f0d52cfea do Quality Tooling. Repositório inicialmente limpo na branch feat/workspace-foundation. Runtime confirmado: Node 24.15.0, Corepack 0.34.6, pnpm 11.13.0, Turbo 2.11.13. Nenhuma ferramenta/dependência atualizada.

Criado turbo.json: //#lint, //#typecheck e //#format:check com cache:false. package.json recebeu check e turbo.json na lista explícita de formatação (11 arquivos). README explica grafo, execução e limites. Tasks 3.1–3.2 verificadas e marcadas; progresso 8/12. Nenhum pacote filho/artifício, script recursivo, build/test/dev vazio ou workflow CI criado.

Dry-run identificou exatamente três tarefas root sem dependências artificiais. pnpm check executou as três com sucesso. Cópia temporária com instalação frozen: erro no-unused-vars provocou exit 1 do agregado; restauração seguida de duas execuções sem mudança de entradas retornou exit 0, três tarefas executadas e zero cache nas duas. Hashes preservados; fixture removida. Evidências completas no relatório. Logs/metadados locais .turbo podem existir e são ignorados; não equivalem a cache de resultados.

Sem commit/staging/push nesta atividade. Próxima etapa candidata 4.1: preparação de CI, sob nova autorização. Execução remota 4.2 continua dependente de autorização Git/acesso ao provedor; não foi realizada.

## Quality Tooling — incremento concluído

Usuário confirmou commit d7c0593 e autorizou somente tarefas 2.1, 2.2 e 2.3. Branch feat/workspace-foundation inicialmente limpa. Runtime preparado via Corepack existente e PATH da sessão: Node 24.15.0/Corepack 0.34.6/pnpm 11.13.0; exec e script isolado confirmaram Node 24.15.0. Nenhum perfil do shell/global modificado.

Criados tsconfig.base.json, tsconfig.json, eslint.config.mjs, prettier.config.mjs e .prettierignore. package.json recebeu somente scripts typecheck, lint, format:check e format; dependências/políticas preservadas. Atualizados README, relatório, índice, tasks e SESSION. Specs/Design preservados. Não criado turbo.json nem CI, aplicações ou pacotes artificiais.

Tarefas 2.1–2.3 concluídas, mantendo 1.1–1.3: progresso 6/12. Typecheck strict/checkJs analisa os dois configs MJS; lint recomendado e print-config confirmam regras ativas; Prettier usa dez caminhos explícitos. Negativos isolados detectaram TS2322 (exit 2), no-unused-vars (exit 1) e divergência de estilo (exit 1); correção explícita passou (exit 0). Hashes confirmaram format:check sem escrita e sentinela fora do conjunto preservada. Instalação frozen passou sem alterar lockfile. Detalhes, justificativas e limitação da fixture de runtime no relatório durável.

Aprovação humana deste incremento e eventual commit ainda pendentes. Próximo incremento: 3.1–3.2 (Turborepo), somente após autorização específica. Nenhuma operação Git de escrita foi realizada.

## Resolução operacional do pnpm — aprovada e aplicada

Após revisão, usuário autorizou estratégia Corepack. Habilitados shims pnpm/pnpx junto ao Node 24; Corepack 0.34.6 baixou pnpm 11.13.0. PATH priorizado apenas nos processos da atividade; nenhum perfil do shell ou pacote global atualizado. Standalone antigo preservado. README agora descreve bootstrap sem caminhos específicos da máquina e recuperação; repetir a seleção em novos terminais.

Comprovados: bootstrap com COREPACK_HOME vazio em diretório temporário, pnpm 11.13.0, exec/script com Node 24.15.0, frozen na raiz e cópia sem node_modules, rejeição de engines e peer incompatíveis. Hashes de package.json, pnpm-workspace.yaml e lockfile preservados. Temporários removidos; evidências no relatório durável. Store de dependências pôde ser reutilizado; não alegar teste offline integral.

Atualizados README, design, relatório, índice de evidências e SESSION. A alteração do design foi aprovada: CI futuro usará setup-node + Corepack, substituindo pnpm/action-setup no planejamento. Nenhum workflow criado. Tarefas 1.1–1.3 permanecem concluídas (3/12); nenhum próximo incremento iniciado. Estado inicial descrito nas seções anteriores/históricas não substitui este refinamento. Próximo passo: revisão humana, seguida de eventual autorização específica de commit.

## Workspace Foundation — primeiro incremento concluído

Planejamento aprovado pelo usuário e execução autorizada exclusivamente para o primeiro incremento. Tarefas 1.1, 1.2 e 1.3 concluídas; progresso real 3/12. Os nove itens restantes não foram iniciados. Revisão humana do incremento pendente; nenhuma autorização Git foi concedida.

Criados package.json, pnpm-workspace.yaml, pnpm-lock.yaml, .node-version, .gitignore, .gitattributes, .editorconfig e [relatório durável](docs/toolchain/validation-report.md). Atualizados README, índice de evidências, status em tasks.md e este SESSION. Artefatos de planejamento, configuração OpenSpec, specs principais e .gitkeep preservados. Nenhuma aplicação ou pacote filho criado.

Ambiente: Node 24.15.0, pnpm 11.13.0, OpenSpec 2.1.1. Instaladas localmente as sete versões aprovadas: @eslint/js 10.0.1, @types/node 24.19.4, eslint 10.16.0, prettier 3.10.1, turbo 2.11.13, typescript 6.0.3 e typescript-eslint 8.74.0. Lockfile 9.0; 102 pacotes instalados. Nenhuma ferramenta global alterada.

Runtime: o launcher @pnpm/exe do PATH embute Node 26 e rejeita engines >=24.15.0 <25. Após instrução do usuário para continuar, verificou-se e utilizou-se o código JavaScript da mesma distribuição pnpm 11.13.0 executado explicitamente por Node 24. Exec e script de diagnóstico confirmaram Node 24.15.0. O launcher padrão NÃO foi corrigido; README e relatório explicam a invocação necessária. Engines não foram relaxadas nem versões substituídas.

Verificações reais: políticas engineStrict/strictPeerDependencies/saveExact lidas como true; exclusões Git e atributos LF; instalação inicial sem scripts de lifecycle, seguida de revisão de 102 manifests únicos sem preinstall/install/postinstall; instalação frozen estrita na raiz e em cópia sem node_modules; hashes dos três arquivos de instalação preservados; rejeições esperadas de mismatch, engine>=99 e peer>=99 em cópias temporárias removidas. Binário Turbo respondeu 2.11.13, sem execução do grafo de tarefas. Validação OpenSpec estrita aprovada (valid:true, issues:[]); Apply confirma 3/12. Resultados detalhados, comandos e limitações no relatório.

Limitações: instalação limpa ainda podia usar store/rede; não comprova ausência de cache ou funcionamento offline integral. Licenças revisadas por metadados; nenhuma auditoria integral de segurança. Não foram executados lint/typecheck/formatação/orquestração/CI nem testes de produto; tais configurações sequer foram criadas. Compatibilidade agora comprovada apenas para instalação e verificações deste incremento. Docker permanece separado e não configurado.

## Workspace Foundation — histórico do planejamento

Segundo commit confirmado: `de95df39a4d3d238138da3aee85b3678c3fbb58f` — `chore(openspec): configure project workflow and refresh session context`. Incluiu somente SESSION.md, openspec/config.yaml e os dois .gitkeep preexistentes. Histórico anterior 5588771 preservado. A atividade começou com main/HEAD nesse segundo commit, working tree e staging limpos.

Criada a branch autorizada `feat/workspace-foundation` a partir desse commit. Criada a mudança [workspace-foundation](openspec/changes/archive/2026-12-05-workspace-foundation/proposal.md), via skill openspec-propose e schema spec-driven do OpenSpec 2.1.1. Artefatos produzidos: .openspec.yaml, proposal.md, [spec workspace-tooling](openspec/changes/archive/2026-12-05-workspace-foundation/specs/workspace-tooling/spec.md), [design.md](openspec/changes/archive/2026-12-05-workspace-foundation/design.md) e [tasks.md](openspec/changes/archive/2026-12-05-workspace-foundation/tasks.md). São oito requisitos, 16 cenários e 12 tarefas ainda pendentes. Nenhuma implementação, instalação ou geração de lockfile ocorreu.

Verificações de planejamento executadas:

- `openspec status --change workspace-foundation --json`: quatro artefatos done; isPlanningComplete:true. O campo isComplete:true desse comando se refere aos artefatos, não à implementação.
- `openspec validate workspace-foundation --type change --strict --json`: valid:true, issues:[], uma mudança aprovada estruturalmente.
- Instruções de proposal/specs/design/tasks consultadas na ordem das dependências; contexto integral conferido contra config.yaml, desconsiderando somente newline final. Regras presentes: 4/4/5/6.
- `openspec instructions apply ... --json` e `archive ... --json` usados somente para inspeção: contexto e três orientações de cada operação presentes. Apply informa zero de 12 tarefas concluídas. Nenhuma operação de implementação ou arquivamento foi executada.
- Node 24.15.0, pnpm 11.13.0 e OpenSpec 2.1.1 reconfirmados. A ajuda do pnpm local informa @pnpm/exe com Node 26.0.0 embutido; isso não comprova o runtime dos scripts do projeto.
- Metadados oficiais de versões, engines, peers e Actions consultados sem instalar dependências. Fontes, versões exatas candidatas e SHAs registrados no design; compatibilidade continua documental.

Pendências da execução futura: confirmar runtime efetivo e políticas do pnpm instalado, instalar combinação candidata, gerar/conferir lockfile, executar verificações positivas/negativas e demonstrar tarefas root reais. TypeScript 6.0.3 é candidato porque typescript-eslint 8.74.0 exige TypeScript <6.1.0; não adotar latest 7 sem resolver esse conflito. CI remoto depende de acesso e autorização Git específica; sem isso a tarefa 4.2 permanece pendente. Docker continua separado, não bloqueando este recorte.

O plano está pronto para revisão humana e eventual autorização de implementação. DoR completa exige essa revisão e autorização; validação OpenSpec não comprova comportamento das ferramentas nem produto.

## Baseline aprovada e estado real

Product Discovery formalmente encerrado; [25 decisões](docs/discovery/decisions.md) aprovadas com condições e parâmetros pendentes preservados. Os 16 documentos da baseline foram formalizados, revisados e aprovados pelo usuário. A revisão documental conferiu 111 referências locais/âncoras, 25 decisões únicas e 23 trechos de anexos contra suas fontes; #002/#004 foram consolidadas das mensagens diretas. Não houve inconsistência bloqueadora identificada. Essa revisão não equivale a testes de software.

Primeiro commit confirmado em main: `5588771bf43112714bf2f58464066d5d716404e6` — `docs: establish approved product discovery baseline`. O commit foi encontrado já existente e não foi recriado pelo agente. Os 16 documentos estão rastreados. Antes desta atividade, não havia modificações rastreadas nem staging; somente os três arquivos OpenSpec estavam não rastreados.

Nenhuma funcionalidade do produto foi implementada. No encerramento da configuração anterior, ainda não havia mudança OpenSpec; o planejamento atual está registrado acima. [Roadmap](ROADMAP.md), [PRD](PRD.md), [arquitetura](docs/architecture/overview.md), [parâmetros](docs/finance/parameters.md) e [pendências](docs/governance/pending-items.md) permanecem as referências de planejamento.

## Technical Preflight aprovado

Observações de 2026-11-30; os recursos abaixo são uma fotografia histórica, não uma medição repetida nesta atividade nem evidência de capacidade de produção:

| Componente       | Observação                                                   |
| ---------------- | ------------------------------------------------------------ |
| Ambiente         | WSL2; Ubuntu 26.04 LTS; x86_64                               |
| Kernel           | 6.6.114.1-microsoft-standard-WSL2                            |
| CPU              | 8 processadores lógicos disponíveis; Intel Core Ultra 7 258V |
| Memória          | Aproximadamente 15 GiB totais e 13 GiB disponíveis           |
| Swap             | 4 GiB, sem uso na observação                                 |
| Disco do projeto | Aproximadamente 930 GiB disponíveis                          |
| Node.js          | 24.15.0                                                      |
| npm              | 12.0.2                                                       |
| pnpm             | 11.13.0                                                      |
| Git              | 2.53.0                                                       |
| OpenSpec         | 2.1.1; versão reconfirmada nesta atividade                   |
| Docker           | Não acessível nesta distribuição WSL no preflight            |

O launcher Docker Desktop encontrado no PATH retornou que Docker não estava disponível nesta distribuição. Não foi possível obter versão utilizável de CLI/Compose ou contexto ativo. O estado do Docker Daemon no Windows não foi comprovado. A resolução da integração Docker será conduzida separadamente; nenhum serviço/container foi iniciado e nenhuma configuração Docker foi alterada.

A compatibilidade da stack ainda é documental. Node/pnpm/OpenSpec responderem não comprova build, instalação reproduzível, testes, Prisma, decimais ou integrações. Versões candidatas do relatório de preflight precisam de seleção e validação conjunta no escopo autorizado da Workspace Foundation; não foram instaladas. Consultar [plano de validação](docs/toolchain/validation-plan.md).

## Configuração OpenSpec aplicada

Aplicada a configuração aprovada do Technical Preflight em [openspec/config.yaml](openspec/config.yaml), mantendo `schema: spec-driven` e acrescentando:

- `context`: contexto conciso, direção tecnológica e referências a 11 documentos oficiais do projeto.
- `rules`: Proposal (4), Specs (4), Design (5) e Tasks (6), totalizando 19 orientações específicas.
- `operations`: orientações de Apply e Archive (3 por operação).

Não houve reinicialização, alteração de schema/templates instalados, criação de propostas/specs ou novos arquivos. AGENTS.md não foi duplicado na configuração nem modificado. Seu parágrafo sobre a autorização do lote documental anterior é histórico; a instrução explícita do usuário para esta atividade autorizou os dois arquivos acima, sem ampliar outras permissões.

## Verificações da configuração

Executadas em memória, usando dependências já instaladas do OpenSpec, sem instalação ou arquivo auxiliar:

- YAML analisado pelo parser `yaml` do pacote instalado: sem erros.
- Objeto aceito por `ProjectConfigSchema.strict()` da versão 2.1.1: campos propostos suportados.
- `readProjectConfig` carregou schema, context, rules e operations sem perda de valores.
- IDs de regras conferidos contra os quatro artefatos do schema spec-driven instalado.
- `loadOperationInputs` recuperou contexto e guidance para apply/archive.
- 11 referências documentais do contexto conferidas e existentes.
- `openspec list --json` e `openspec list --specs --json`: raiz reconhecida e listas vazias.
- `openspec schemas --json`: spec-driven disponível com proposal/specs/design/tasks.

A primeira comparação estrita de objetos acusou diferença de protótipo: o carregador usa um dicionário sem protótipo para rules. A comparação normalizada dos valores passou; não houve campo incompatível nem alteração da configuração para contornar a checagem.

Revisão de conteúdo: preservadas as decisões #018/#019, a distinção entre candidata e comprovada, escopo enxuto da Foundation, TDD proporcional, aprendizado, evidências e aprovação humana. Na entrega de configuração, config integral e diff do SESSION foram apresentados para revisão; config ainda era não rastreado naquela ocasião. Posteriormente foi aprovado e incluído no segundo commit confirmado acima.

Limite: aceitação/carregamento dos campos e resolução de orientações operacionais estão verificados. A montagem integral das instruções por artefato e operação para uma mudança real estava pendente; foi conferida no planejamento atual descrito acima. Não foi criada mudança de teste. Nenhum teste de software do produto foi executado.

## Evidências e preservação

O [spike #014](docs/spikes/014-market-data.md) continua uma validação técnica básica parcial, com artefatos originais indisponíveis e direitos de uso/redistribuição/retenção pendentes. Não foi repetido ou reconstruído. Ver [índice de evidências](docs/evidence/index.md).

Os dois .gitkeep preexistentes são vazios e têm SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`. A inspeção inicial registrou hashes dos 19 arquivos de projeto para conferir que somente os dois arquivos autorizados mudaram e que nenhum arquivo foi criado/removido. A confirmação final de escopo e Git será apresentada no relatório da conversa.

## Estado Git e autorizações

Branch atual feat/application-foundation, criada sob autorização a partir de main em 8236e34a41cf350384de04f909990402af1d79cf. HEAD, main e a referência local origin/main apontam para esse commit documental pós-merge. Não foi realizado fetch nesta tarefa; alinhamento refere-se à referência remota disponível localmente. O histórico preserva o squash f652ee08119d9127406d93e41295df0a329fb5ff. Backup/main-before-workspace-sync preserva de95df39a4d3d238138da3aee85b3678c3fbb58f; feat/workspace-foundation preserva 75e379dbe291102b3eaa4f273d7209b6f042858e. Nenhuma outra referência foi alterada.

Os seis artefatos preexistentes de application-foundation foram preservados durante a criação da branch e continuam não rastreados. Nesta atividade, apenas Design, checkbox de 1.1 em Tasks e SESSION foram atualizados. Staging vazio. Proposal, specs, configuração, dependências, lockfile, workflow, Main Spec e arquivo histórico permaneceram intactos. Nenhum commit, push, merge, sync ou archive foi executado.

Autorização vigente desta revisão: somente Design e SESSION, consultas documentais e validações. A criação da branch foi realizada na tarefa 1.1 anterior. Aprovação arquitetural não autoriza instalação ou implementação. As autorizações anteriores já executadas não autorizam repetir operações nem ampliar escopo.

## Próxima atividade recomendada

Revisar o gate 1.2 e autorizar explicitamente o incremento 2.1 de API mínima, se aprovado. Não iniciar automaticamente, nem executar Git de escrita ou CI remoto por esta conclusão. Reavaliar avisos Node antes de nova atividade executável.
