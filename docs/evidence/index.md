# Índice e política de evidências

Relatos, artefatos e aprovação têm papéis distintos. Este índice registra disponibilidade real; não concede licença para retenção/publicação nem autorização de execução. Fonte: [#019](../discovery/decisions.md#decision-019).

| ID   | Evidência                                     | Localização                                                                                      | Estado/limitação                                                                                                                                                                                 |
| ---- | --------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| E-01 | Aprovações de discovery e refinamentos        | [Registro](../discovery/decisions.md)                                                            | Fontes por identificador de anexo/mensagem; não são teste de software                                                                                                                            |
| E-02 | Encerramento final e autorização documental   | [Checkpoint](../discovery/final-checkpoint.md)                                                   | Aprovação humana registrada; escopo restrito                                                                                                                                                     |
| E-03 | Relato do spike #014                          | [Relatório](../spikes/014-market-data.md)                                                        | Parcial; originais indisponíveis; licença de dados pendente                                                                                                                                      |
| E-04 | Inspeção e verificações da baseline           | [SESSION](../../SESSION.md) e relatório de entrega na conversa                                   | Revisão documental; resultados de ferramentas no histórico da interação                                                                                                                          |
| E-05 | Validação incremental da Workspace Foundation | [Relatório](../toolchain/validation-report.md)                                                   | Incremento 1: runtime, instalação frozen e rejeições de lockfile/engines/peers verificados; bootstrap Corepack local validado sem caminhos internos da máquina. Sem comprovação de produto ou CI |
| E-06 | Application Foundation — API mínima           | [Relatório](../toolchain/validation-report.md#application-foundation-21--api-mínima--2026-12-15) | Tarefas 2.1/2.2 locais; API 18 testes; liveness sem readiness; shutdown explícito e CI remoto pendentes                                                                                          |

## Classificação e destino

Evidência pública: relatório sanitizado e material permitido. Privada: armazenamento restrito e retenção definida antes de coletar. Temporária: descartável, nunca única cópia de evidência necessária. Artefatos de CI: prazo explícito e preservação do material necessário antes de expirar. Dados restritos por licença: não copiar/publicar sem permissão. Secrets não pertencem a relatórios/repositório. Dados pessoais: minimizar e restringir, usando dados sintéticos em testes quando aplicável.

Cada execução futura deverá identificar mudança/commit (quando existir), alterações locais, data/fuso, ambiente, versões, comando/procedimento, resultado, limitações e localização/retenção dos artefatos. Registrar responsável, política de acesso e expiração. Hash verifica integridade do arquivo, não prova sua origem ou correção.

Prazos numéricos de retenção ainda não aprovados. Não presumir armazenamento permanente nem usar apenas /tmp. Links locais devem apontar para arquivos reais; artefato ausente fica explicitamente indisponível. Não reapresentar resultado do relato como medição atual.

Quality Tooling (2026-12-03): o relatório E-05 também registra TypeScript, ESLint e Prettier com resultados positivos/negativos e isolamento das fixtures. Não inclui orquestração ou CI remoto.

Orquestração (2026-12-03): E-05 inclui grafo root, execução das três verificações, falha de lint propagada e duas reexecuções sem cache após restauração. CI permanece não implementado/não executado.

CI local (2026-12-03): E-05 registra tarefa 4.1, fontes das Actions/Corepack, inspeção YAML/shell, instalação frozen e check local, rejeição de versão divergente e limitações. Progresso 9/12; 4.2 e evidências remotas continuam pendentes. Commit de orquestração não encontrado; HEAD observado 29c7def com alterações locais preservadas.

Tentativa remota (2026-12-03): E-05 registra push de a0bcbca recusado pelo GitHub por ausência do escopo OAuth workflow. Nenhuma execução de CI; tarefa 4.2 pendente, progresso 9/12.

CI remoto concluído (2026-12-04): E-05 contém os runs 47244844662 (sucesso), 47244987343 (falha de lint esperada) e 47454509465 (sucesso após restauração), SHAs, ambiente, comandos e trechos dos logs. Tarefa 4.2 comprovada, progresso 10/12; PR #1 em rascunho, sem merge. Bloqueio de autenticação anterior resolvido pelo titular.

Revisão integrada (2026-12-04): E-05, seções IG-01–IG-04 e matriz de oito requisitos/16 cenários, registra instalação isolada de bbace89 com store reutilizado, runtime dos três scripts, negativos agregados de TypeScript/formato, restauração, hashes, segurança proporcional e revisão de runs remotos por leitura. Último head remoto verificado: 06c9446; bbace89 e estado final não recebem validação remota por inferência. Aprovação humana e CI do head final permanecem gates de encerramento; plano de sync/archive não executado.

Preparação final (2026-12-05): E-05 registra run 47456025392 aprovado para 0963bbf, incluindo a revisão integrada publicada. Tarefa 5.2 preparada e concluída; 12/12 tarefas não significam arquivamento, integração ou autorização de merge. Alterações posteriores precisam de nova execução remota antes da integração.

Arquivamento autorizado (2026-12-05): [spec principal](../../openspec/specs/workspace-tooling/spec.md) com oito requisitos/16 cenários e [histórico preservado](../../openspec/changes/archive/2026-12-05-workspace-foundation/proposal.md). Cinco artefatos comparados por SHA-256 antes/depois, sem alterações no movimento; tasks contém as 12 conclusões aprovadas. E-05 detalha comandos, strict e verificações locais. Encerramento ainda não versionado/publicado nem integrado; último CI remoto aprovado continua 0963bbf.

Integração confirmada (2026-12-05): E-05 registra publicação de 75e379d e [CI aprovado do PR](https://github.com/ehurafa/crypto-exchange/actions/runs/47560154933), consulta de advisories sem achados reportados e seus limites, merge squash do PR #1 em f652ee0 e [CI aprovado da main](https://github.com/ehurafa/crypto-exchange/actions/runs/47560493657). Essas evidências superam as pendências históricas de publicação/integração. Sincronização da main local permanece pendente pela divergência de histórico após squash.

Fechamento pós-merge (2026-12-05): E-05 registra sincronização local concluída em f652ee0, backup/main-before-workspace-sync em de95df3 e feature preservada em 75e379d. Workspace Foundation implementada/verificada/arquivada/integrada; 12/12 tarefas, oito requisitos e 16 cenários. Application Foundation não iniciada; demais Foundations pendentes. Limite explícito: não há evidência específica de consulta de advisories de Node.js, Corepack, pnpm e OpenSpec enquanto ferramentas do ambiente. Nenhuma nova auditoria neste fechamento; zero achados anteriores não representa garantia integral de segurança.

## Manutenção do runtime — 2026-12-06

[Registro da manutenção Node 24](../toolchain/validation-report.md#manutenção-node-24--2026-12-06): Node 24.23.0/Corepack 0.36.0, bootstrap pnpm 11.13.0, frozen, três gates root sem cache, negativos e OpenSpec strict. Preservados runtime antigo, dependências e lockfile. CI remoto e experimento application-foundation 1.2 pendentes; progresso 1/12. Limite: runtime novo não corrige automaticamente anúncio futuro de segurança de 09/12.

## Experimento Application Foundation 1.2 — 2026-12-07

[Execução parcial e reprodução](../toolchain/validation-report.md#application-foundation--experimento-12-parcial-2026-12-07): instalação/frozen, builds, DI/HTTP e ciclo de vida passaram; checkJs do plugin Hooks falhou e negativo Next não detectou o defeito. Fontes/manifestos/resultados preservados no relatório. Progresso 1/12, sem aprovação do agregado nem implementação de apps no projeto; próxima etapa depende de revisão da integração de lint.

## Diagnóstico de lint — 2026-12-07

[Correção Hooks e causa Next](../toolchain/validation-report.md#investigação-dos-bloqueios-de-lint--2026-12-07): projeção meta/rules preserva identidade e passa checkJs/negativo Hooks; regra Next 16.5.0 apresenta divergência entre regex de rota e barra final do href. Correção Next exige decisão sobre dependência; gate 1.2 permanece incompleto.

## Avaliação de patch release Next — 2026-12-08

[Comparação oficial 16.5.0/16.5.1](../toolchain/validation-report.md#avaliação-da-atualização-mínima-next--2026-12-08): somente o número da versão mudou; regra e utilitário idênticos, sem correção do bloqueio. Tarballs comparados em memória com integridade conferida, sem instalação/execução. Não recomendar atualização como solução; progresso 1/12.

## Revisão proporcional de lint — 2026-12-08

[Registro documental](../toolchain/validation-report.md#revisão-proporcional-do-bloqueio-next--2026-12-08) e [Design](../../openspec/changes/archive/2026-12-19-application-foundation/design.md): PR upstream relacionado ainda aberto; recomendação B no-sync-scripts depende de aprovação explícita. Nenhuma troca de critério, patch ou teste novo; 1/12 preservado.

## Alternativa B aprovada — 2026-12-08

[Registro da aprovação](../toolchain/validation-report.md#aprovação-da-alternativa-b--2026-12-08): novo negativo no-sync-scripts aprovado para execução futura, com histórico de falso negativo de navegação preservado. Não constitui evidência de teste executado; 1/12.

## Application Foundation 1.2 concluída — 2026-12-08

[Gate isolado concluído e reprodução](../toolchain/validation-report.md#application-foundation-12-concluída--2026-12-08): instalação/frozen, builds/DI/HTTP, logs/lifecycle, lint aprovado com no-sync-scripts e Hooks, agregado seis tarefas sem cache, negativos e restauração. Progresso 2/12; sem apps no projeto, sem CI remoto. Limitação conhecida da regra de navegação preservada.

## Retomada de 2026-12-15

Relatório de validação: seção “Fechamento do experimento 1.2 — consulta em 2026-12-15”. Preserva as verificações históricas e registra conferência Git/limpeza e publicação oficial de Node 24.24.0 em 09/12. Atualização do runtime e revalidação permanecem pendentes; nenhum novo app ou teste de compatibilidade executado nesta consulta.

## Manutenção Node 24.24.0 — 2026-12-15

Ver relatório, seção “Manutenção Node 24.24.0/Corepack 0.37.0 — 2026-12-15”: instalação NVM/checksum, bootstrap, guards/runtime, frozen/hash, três gates root, negativo de engine e OpenSpec strict. Tentativa inicial não zero registrada sem causa inferida. CI remoto e experimento Nest/Next no novo runtime pendentes; 2/12 preservado. Sem auditoria de segurança adicional ou implementação de apps.

## Revalidação isolada 1.2 — 2026-12-15

Relatório: “Revalidação isolada 1.2 com Node 24.24.0 — 2026-12-15”. Instalação estrita/frozen, builds/DI/HTTP, lifecycle e suíte negativa integral aprovados; agregado final 6/6 sem cache. Comandos, fontes anteriores reutilizadas, hashes e JSONs preservados. Nova resolução transitiva explicitada; nenhum app implementado no repositório. CI remoto e navegador pendentes; 2/12 preservado.

## Application Foundation 2.1 — API mínima — 2026-12-15

[Relatório da tarefa 2.1](../toolchain/validation-report.md#application-foundation-21--api-mínima--2026-12-15): config Zod validada, bootstrap Nest compilado, instalação frozen sem mudança no lockfile, 17/17 testes e `pnpm check` 3/3 sem cache. Progresso 3/12. Health, logs estruturados, shutdown explícito, Web e CI remoto não foram verificados nesta etapa.

## Application Foundation 2.2 — liveness — 2026-12-15

[Relatório da tarefa 2.2](../toolchain/validation-report.md#application-foundation-22--get-health--2026-12-15): 18/18 testes, incluindo GET `/health` contra AppModule/Nest DI real por HTTP local, status 200 e corpo exato. Nenhum mock, banco ou serviço externo; liveness não é readiness. Progresso 4/12; logs estruturados, shutdown explícito e CI remoto pendentes.

## Retificação e revisão — 2026-12-16

Ver relatório “Revisão da retomada pelo Copilot — 2026-12-16”. Usuário negou autorização de 2.2; progresso atual corrigido para 3/12 e checkbox reaberta. O registro 4/12 acima é histórico, não aceite. Health preservado sem aprovação. Revisão de 2.1 fortaleceu teste de listener/configuração e limite de cleanup, sem implementar 2.3.

## Tarefa 2.2 autorizada e adequada — 2026-12-16

Ver relatório “Tarefa 2.2 — adequação autorizada e verificada — 2026-12-16”. Autorização posterior registrada sem apagar desvio anterior; teste alinhado a Nest Testing/Supertest, metadados/DI real, provider ausente e HTTP com timeout. Negativo 404 seguido de restauração; 20/20 testes aprovados, frozen/hash, tipos e lint. Progresso atual 4/12; 2.3 não iniciada.

## Tarefa 2.3 — logging e shutdown — 2026-12-16

Ver relatório “Tarefa 2.3 — logging JSON e graceful shutdown — 2026-12-16”: Red 10 falhas/20 sucessos, Green 30/30, refatoração 34/34; níveis reais, JSON, sentinelas, configuração/porta inválidas, SIGTERM/SIGINT, rebind e nova API na mesma porta. Amostra real de logs/PIDs/sinais preservada no relatório; sem dependências novas ou alteração de lockfile. Progresso 5/12; CI remoto e tarefa 3.1 pendentes de autorização/execução.

## Tarefa 3.1 — web mínima — 2026-12-16

Ver relatório “Tarefa 3.1 — web mínima — 2026-12-16”: Next/App Router privado, build/start/smoke HTTP 1/1, pt-BR/main/conteúdo de simulação, sem iniciar API; tipos/lint/formato/frozen aprovados. Negativos Next/Hooks e escopos conferidos; API 34/34 preservada. Progresso 6/12; browser/acessibilidade e CI remoto não comprovados.

## Tarefa 3.2 — preparação parcial — 2026-12-17

Ver relatório “Tarefa 3.2 — preparação Playwright e bloqueio de sistema — 2026-12-17”: pacote 1.65.2 e browsers baixados, frozen/hash e audit registrados. Chromium não abriu por libasound.so.2 ausente; verificador oficial lista 36 dependências do Ubuntu. Nenhum pacote de SO instalado nem teste de navegador da aplicação aprovado; 6/12 preservado. Checkpoint anterior 693d0dc registrado, sem push.

Autorização complementar de 17/12: dependências oficiais do Chromium aprovadas, mas `sudo -n true` fora do sandbox exige autenticação interativa. Instalação ainda não executada; requer ação no terminal WSL do usuário. Evidência e limites no relatório; 6/12 preservado.

Preparação desbloqueada em 17/12: após instalação pelo usuário, dry-run oficial aprovado, ldd sem faltas e Chromium 159.0.8154.6 abriu/renderizou diagnóstico/fechou com exit 0. Histórico APT registra 21 instalações e 15 atualizações (retifica interpretação anterior dos 36 itens). Reprodutor e versões no relatório; nenhum teste da aplicação em navegador ainda, 6/12.

## Tarefa 3.2 — navegador e ciclo de vida — 2026-12-18

Ver relatório “Tarefa 3.2 — navegador real e ciclo de vida web — 2026-12-18”: seis testes aprovados após rebuild, Chromium em dois viewports, semântica/idioma, teclado sem controles, sinais 143/130 sem SIGKILL, porta reutilizada e ocupada rejeitada. Negativo no layout com idioma en falhou 2/2; restauração e suíte 6/6 positivas. Tentativa negativa só no HTML gerado não reproduziu defeito, registrada sem contar como sucesso. Progresso 7/12; CI/agregado e acessibilidade integral não comprovados.

## Tarefa 4.1 — qualidade agregada — 2026-12-18

Ver relatório “Tarefa 4.1 — qualidade agregada — 2026-12-18”: grafo com 13 comandos reais e builds prévios, zero cache Turbo; positivo API 34/34 e web 6/6. Negativo TS2322 propagado como exit 2, teste compilado impedido e dist/main.js ausente; fonte restaurada em finally. CI ampliado e execução remota continuam pendentes; histórico anterior preservado.

Fechamento 4.1: repetição após restauração 13/13 (13.501s), API 34/34, web 6/6; frozen/hash e OpenSpec strict aprovados. Progresso 8/12, pendências 4.2/4.3/5.1/5.2. Nove arquivos para revisão do microincremento, sem commit.

## Tarefa 4.2 — CI ampliado — 2026-12-18

Ver relatório “Tarefa 4.2 — preparação local do CI ampliado — 2026-12-18”: workflow prepara Chromium pelo Playwright fixado, preservando SHAs, runtime, bootstrap, frozen, peers, permissões e timeout. YAML/blocos Bash inspecionados; reprodução local distingue comandos executados de bootstrap omitido e instalação em dry-run. CI remoto continua pendente da tarefa 4.3; nenhum novo resultado de segurança ou execução GitHub alegado.

Fechamento local 4.2: versões/guards/frozen/dry-run aprovados; pnpm check 13/13, API 34/34, web 6/6, zero cache (14.226s). Lockfile intacto; OpenSpec strict e diff check aprovados; inventário de processos dos apps vazio. Progresso 9/12; runner limpo e CI remoto ainda não comprovados.

## Tarefa 4.3 — CI remoto aprovado — 2026-12-19

Ver relatório “Tarefa 4.3 — CI remoto por SHA — 2026-12-19”. [PR #2](https://github.com/ehurafa/crypto-exchange/pull/2) em rascunho; [run 50416619141](https://github.com/ehurafa/crypto-exchange/actions/runs/50416619141) success. Head b6ede74e9a376e276529571be31ff6cc80016dd9, base 8236e34; checkout testou merge temporário b35399d06345740457c70a2f512d0ad4d326687e, sem merge na main. Bootstrap/frozen/browser reais no runner, 13/13 tarefas e zero cache, API 34/34, web 6/6. Job 81s, agregado 21.489s. Progresso 10/12; revisão integrada e entrega ainda pendentes. Resumo durável preservado no relatório; logs brutos permanecem no GitHub, não arquivados integralmente no repositório.

## Revisão integrada e entrega — 2026-12-19

Ver relatório “Revisão integrada e entrega — tarefas 5.1/5.2 — 2026-12-19”: matriz dos sete requisitos/15 cenários da mudança, checkout inicialmente limpo em 61e6140, frozen/hash preservados, pnpm check 13/13 (13.912s), API 34/34 e web 6/6, strict aprovado. Imports, inventário de fixtures/segredos e decisões financeiras conferidos com limites explícitos; sem nova auditoria de advisories. Preparação técnica 12/12 não equivale a revisão humana, merge, archive ou release. CI remoto permanece associado a b6ede74/merge de teste b35399d; futuro head exige nova verificação.

## Encerramento OpenSpec — Application Foundation — 2026-12-19

Ver relatório “Encerramento OpenSpec — Application Foundation — 2026-12-19”. [Arquivo integral](../../openspec/changes/archive/2026-12-19-application-foundation/proposal.md): seis arquivos preservados byte a byte; 12/12 tarefas. Main Specs application-runtime 6 requisitos/12 cenários e workspace-tooling 8/17, total 14/29; strict aprovado e nenhuma mudança ativa. Sync/archive autorizados, sem integração à main ou release; CI do head final ainda pendente.

## Integração da Application Foundation — 2026-12-21

[PR #2](https://github.com/ehurafa/crypto-exchange/pull/2) integrado em `4cf5eff`. [CI do PR](https://github.com/ehurafa/crypto-exchange/actions/runs/50656594575) e [CI da main](https://github.com/ehurafa/crypto-exchange/actions/runs/50851789662) aprovados. O relatório registra a comparação das árvores, a sincronização local e a preservação da branch em `b74587f`.
