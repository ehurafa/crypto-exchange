# CryptoExchange

Plataforma planejada de negociação **exclusivamente simulada** de criptoativos, com dados reais de mercado sujeitos à validação e licença. Objetivo: produto funcional e case de engenharia fullstack, acompanhado de aprendizado de back-end.

## Estado real

Product Discovery encerrado: 25 decisões/subdivisões consolidadas. Workspace Foundation integrada. Application Foundation está em implementação incremental: `apps/api` tem bootstrap, configuração validada e liveness `GET /health`; logging JSON, shutdown por sinais e web mínima também foram verificados localmente. Smoke em Chromium e ciclo de vida web também foram verificados localmente. Integração dos gates das aplicações e CI permanecem pendentes. Nenhuma funcionalidade financeira do produto está implementada.

## Ambiente e instalação do workspace

Referência: Node.js 24.24.0 (`.node-version`); faixa suportada `>=24.24.0 <25`; pnpm 11.13.0 (`packageManager`); Corepack 0.37.0 para selecionar a distribuição JavaScript do gerenciador. .node-version não troca automaticamente o Node do terminal. Se as versões abaixo divergirem, interrompa o setup e revise o ambiente, sem atualizar globais automaticamente.

Bootstrap aprovado para Bash/Linux/WSL, na raiz do projeto. Execute cada comando conferindo seu resultado; pare ao primeiro erro:

```bash
test "$(node --version)" = "v24.24.0"
test "$(corepack --version)" = "0.37.0"

CRYPTO_PATH_BEFORE="$PATH"
CRYPTO_NODE_BIN="$(dirname "$(node -p 'process.execPath')")"
corepack enable --install-directory "$CRYPTO_NODE_BIN" pnpm
export PATH="$CRYPTO_NODE_BIN:$PATH"
hash -r
COREPACK_DEFAULT_TO_LATEST=0 corepack install

command -v pnpm
pnpm --version
pnpm exec node --version
pnpm exec node -p 'process.execPath'
pnpm install --frozen-lockfile --strict-peer-dependencies
```

Esperado: pnpm 11.13.0 pelo shim junto ao Node selecionado; exec usa Node 24.24.0 e o mesmo executável do terminal. Corepack lê packageManager e baixa o pacote pnpm no cache; não precisa da localização interna de uma instalação anterior. A versão e a distribuição do gerenciador são aspectos diferentes: o standalone @pnpm/exe observado embute Node 26 e rejeita engines do projeto. Não desative verificações ou amplie a faixa para acomodá-lo.

`corepack enable` cria shims pnpm/pnpx no ambiente Node; `export PATH` dá prioridade a eles somente na sessão. Os perfis do shell não são alterados. Em cada novo terminal com NVM carregado, execute `nvm use "$(cat .node-version)"` e repita a preparação; não suponha que o PATH de uma sessão anterior persistiu. Não executar comandos de instalação global sem autorização própria. Se Corepack 0.37.0 não estiver disponível, interrompa e prepare seu provisionamento separadamente.

Recuperação desta habilitação, quando os shims não existiam antes: `corepack disable --install-directory "$CRYPTO_NODE_BIN" pnpm`, seguido de `export PATH="$CRYPTO_PATH_BEFORE"` e `hash -r`. O cache pode permanecer. Preserve shims preexistentes em outros ambientes; não remova ferramentas alheias.

A estratégia de CI prevista usa setup-node 24.24.0, confere Corepack 0.37.0 e repete seleção, bootstrap e instalação frozen. O workflow .github/workflows/ci.yml está preparado; CI remoto histórico foi comprovado em 06c9446 com Node 24.15.0/Corepack 0.34.6, após cenário negativo e restauração; Node 24.24.0/Corepack 0.37.0 ainda não foi verificado remotamente; commits documentais posteriores e o estado final precisam de nova execução remota. Evidências locais, bootstrap com cache Corepack vazio e limitações no [relatório de validação](docs/toolchain/validation-report.md).

package.json declara a raiz privada e versões diretas exatas das ferramentas. pnpm-workspace.yaml define os padrões apps/* e packages/* e políticas estritas de engines/peers, além de saveExact para futuras inclusões. O lockfile único registra resoluções transitivas e integridades: frozen rejeita divergências em vez de atualizar o grafo silenciosamente. Atualizações deliberadas do grafo precisam de escopo autorizado e revisão do diff.

A raiz, `apps/api` e `apps/web` são os pacotes atuais. `packages/ui` e `packages/contracts` permanecem destinos futuros; não foram criados pacotes artificiais. Quando existirem consumidores, suas dependências internas usarão workspace:*, sem publicação externa para resolver o monorepo.

## Web mínima

`apps/web` usa Next 16.5.0/App Router e React 19.3.1, com TypeScript strict e CSS local. A página em português identifica o CryptoExchange como ambiente em construção para simulação; não apresenta saldos, preços, ordens ou controles fictícios. Não chama a API, não exige banco ou credenciais e não baixa fontes remotas.

```bash
pnpm --filter @cryptoexchange/web dev
pnpm --filter @cryptoexchange/web build
pnpm --filter @cryptoexchange/web start
pnpm --filter @cryptoexchange/web test
pnpm --filter @cryptoexchange/web test:browser
pnpm --filter @cryptoexchange/web test:lifecycle
pnpm --filter @cryptoexchange/web typecheck
pnpm --filter @cryptoexchange/web lint
pnpm --filter @cryptoexchange/web format:check
```

Dev/start usam 127.0.0.1:3000; porta alternativa por `pnpm --filter @cryptoexchange/web start --port 3100`. `test` recompila e executa seis testes reais: smoke HTTP, dois tamanhos de tela no Chromium, SIGTERM, SIGINT e porta ocupada. `test:browser` e `test:lifecycle` recompilam e executam somente o respectivo grupo. Todos usam processos próprios e portas efêmeras em loopback; não iniciam a API. Execute build antes do typecheck num checkout novo, pois Next gera next-env.d.ts e tipos em .next; esses artefatos não são versionados.

Os testes de navegador conferem título, pt-BR, main/h1 acessíveis e visíveis, aviso de simulação, ausência de overflow horizontal em 1280×800 e 375×812, erros JavaScript e requisições a outra origem. A página atual não tem controles: Tab/Shift+Tab são exercitados e a ausência de controles é verificada explicitamente; qualquer controle futuro exigirá teste de nome acessível e foco visível. Não é auditoria completa de acessibilidade, leitor de tela, contraste ou compatibilidade entre browsers. O viewport estreito não equivale a um dispositivo móvel real.

O runner continua `node:test`, usando Chromium pela API exportada de @playwright/test. O harness de processos é compartilhado somente entre os testes web; fecha browser/servidor em finally, aguarda encerramento, limita captura e tempos de espera. SIGKILL é contingência de limpeza, e o caminho positivo exige que não tenha sido usado. Testes de sinais verificam falha de nova conexão, rebind e nova instância na mesma porta; não comprovam drenagem de requisições longas. Não há serviço persistente nem artefatos de relatório/screenshot gerados por padrão.

Lint reutiliza regras root/TypeScript e aplica Next/Hooks somente à web. rootDir é derivado da localização de eslint.config.mjs, funcionando também ao executar dentro do pacote. A limitação conhecida de no-html-link-for-pages permanece; não houve patch nem atualização do plugin. Gates dos apps continuam explícitos até 4.1, sem alterar Turbo ou CI nesta tarefa.

### Preparação do navegador

Playwright está fixado em `@playwright/test@1.65.2` no pacote web. Após selecionar o runtime aprovado e instalar pelo lockfile, o comando abaixo baixa somente Chromium Headless Shell e seu componente FFmpeg, preservando browsers anteriores:

```bash
pnpm --filter @cryptoexchange/web exec playwright install chromium --only-shell --no-remove
pnpm --filter @cryptoexchange/web exec playwright install-deps chromium --dry-run
```

A versão do pacote determina a revisão do browser; não configurar caminho absoluto nem reutilizar arbitrariamente um Chromium antigo. O segundo comando apenas verifica dependências do sistema e retorna não zero quando faltam pacotes. No WSL observado em 17/12, a falha inicial por ausência de `libasound.so.2` foi resolvida após instalação autorizada das dependências oficiais pelo usuário. O verificador passou e Chromium 159.0.8154.6 abriu, renderizou HTML de diagnóstico e fechou. A transação instalou 21 pacotes e atualizou 15; a lista inicial de 36 itens não representava somente pacotes ausentes. Após esse bootstrap, a tarefa 3.2 acrescentou os testes reais de navegador descritos acima, com cobertura semântica limitada. Em outro ambiente, a instalação das dependências de sistema é uma etapa administrativa separada. Detalhes e alternativas no relatório de validação.

## API mínima

`apps/api` é um pacote privado NestJS/Express, independente de banco e serviços externos. A configuração é validada antes da criação da aplicação/listener e projeta somente estas variáveis:

| Variável    | Padrão        | Validação                                             |
| ----------- | ------------- | ----------------------------------------------------- |
| `API_HOST`  | `127.0.0.1`   | Não vazio e sem espaços em branco                     |
| `API_PORT`  | `3001`        | String decimal que representa inteiro entre 1 e 65535 |
| `LOG_LEVEL` | `info`        | `debug`, `info`, `warn` ou `error`                    |
| `NODE_ENV`  | `development` | `development`, `test` ou `production`                 |

Valores inválidos encerram o processo com diagnóstico `CONFIG_INVALID <CAMPO>`, sem incluir o valor recebido. Variáveis não listadas, inclusive secrets não utilizados, não são lidas por este incremento.

Comandos locais, após selecionar o Node/Corepack aprovados:

```bash
pnpm --filter @cryptoexchange/api build
pnpm --filter @cryptoexchange/api test
API_HOST=127.0.0.1 API_PORT=3001 LOG_LEVEL=info NODE_ENV=development pnpm --filter @cryptoexchange/api start
```

`test` limpa e recompila `dist` antes da suíte; `start` executa o build atual. A tarefa 2.3 implementa eventos JSON e hooks SIGTERM/SIGINT. O agregado `pnpm check` inclui os gates da API e da web, conforme a seção de orquestração local.

A revisão e adequação da tarefa 2.2 foram autorizadas em 16/12. Implementação verificada localmente e incluída no checkpoint 693d0dc; integração à main permanece pendente.

`GET /health` responde HTTP 200 com o JSON exato `{"status":"ok"}`. É somente liveness: não consulta banco ou mercado e não declara readiness financeira. O teste usa @nestjs/testing e Supertest com container Nest real e HTTP em loopback, timeout de resposta/deadline, sem mocks ou serviços externos. Também confere metadados de injeção e rejeição do controller sem provider.

### Logs operacionais e encerramento

ConsoleLogger nativo do Nest emite uma linha JSON por evento, com `level`, `pid`, `timestamp` (epoch em milissegundos), `context` e `message`. Exemplo ilustrativo de formato, não evidência de execução:

```json
{
  "level": "log",
  "pid": 1234,
  "timestamp": 1797448433224,
  "context": "Bootstrap",
  "message": { "event": "API_READY" }
}
```

`LOG_LEVEL` é um limiar: debug permite debug/log/warn/error; info permite log/warn/error; warn permite warn/error; error permite somente error. O nível info da configuração corresponde a `log` no JSON nativo. Nenhum evento verbose/fatal é emitido por este recorte. Em warn/error, a ausência de API_READY é filtragem esperada; a verificação operacional de liveness continua sendo HTTP.

Eventos próprios: API_STARTING (debug), API_READY (log, somente após listen), API_SHUTDOWN_STARTED e API_SHUTDOWN_COMPLETED (log, nos hooks de lifecycle), CONFIG_INVALID e API_START_FAILED (error). API_CLEANUP_FAILED é o diagnóstico de contingência se app.close falhar durante recuperação de startup; esse ramo não foi reproduzido com falha real.

A allowlist de message contém event, signal somente SIGTERM/SIGINT nos eventos de shutdown e message com código/campo em CONFIG_INVALID. Não são copiados ambiente, requisições, cabeçalhos, bodies, queries ou objetos Error. Logs automáticos do framework estão desabilitados; eventos próprios usam o logger JSON nativo. Isso reduz detalhes diagnósticos (não há stack/cause bruta), preservando o contrato de não divulgar valores sensíveis. Não há middleware de logging de requisições.

Para observar o ciclo de vida diretamente: execute `pnpm --filter @cryptoexchange/api build`, depois `node apps/api/dist/main.js` em primeiro plano. Ctrl+C envia SIGINT; de outro terminal, envie SIGTERM somente ao PID desse processo, identificado no log. Nest executa BeforeApplicationShutdown, fecha o servidor HTTP e executa OnApplicationShutdown; emite o mesmo sinal novamente para finalizar o processo. No Linux, a saída pode ser representada pelo sinal (130/143 no shell), mesmo após limpeza bem-sucedida. Não há process.exit no bootstrap próprio.

SIGKILL não executa hooks; é usado exclusivamente como contingência do harness de testes se o filho não encerrar dentro do prazo. Os testes capturam até 65536 caracteres por stream, usam timeout de saída/readiness e requisições abortáveis, aguardam close do filho e verificam portas reutilizáveis. Esses limites pertencem aos testes, não são SLAs operacionais. Não há shutdown de banco/filas ou prazo global de drenagem de requisições longas implementado nesta etapa.

Logging registra diagnósticos do processo. Observabilidade completa incluiria métricas, traces e infraestrutura; auditoria financeira exigirá Ledger e evidências duráveis de negócios. Nenhuma dessas garantias é fornecida pelos logs atuais.

TypeScript, lint e formatação estão configurados para os consumidores reais deste incremento. A API tem scripts próprios de build, test, typecheck e lint; o script `check` da raiz agrega somente as verificações de configuração existentes, sem ainda incluir as tarefas da aplicação. `.gitignore` exclui dependências, saídas e `.env`; `.gitattributes` define texto LF sem renormalização retroativa; `.editorconfig` orienta edição UTF-8/LF e indentação de dois espaços.

## Navegação

- [Produto e escopo](PRD.md) e [roadmap](ROADMAP.md).
- [Decisões aprovadas](docs/discovery/decisions.md) e [checkpoint final](docs/discovery/final-checkpoint.md).
- [Arquitetura conceitual](docs/architecture/overview.md).
- [Instruções para agentes](AGENTS.md), [contribuição](CONTRIBUTING.md) e [estado de sessão](SESSION.md).
- [Parâmetros financeiros](docs/finance/parameters.md), [pendências](docs/governance/pending-items.md) e [riscos](docs/governance/risks.md).
- [Plano de validação da toolchain](docs/toolchain/validation-plan.md).
- [Spike de mercado: resultado parcial e limitações](docs/spikes/014-market-data.md), [evidências](docs/evidence/index.md).
- [Trilha educacional e workflow](docs/learning/development-workflow.md).

## Fontes de verdade

Decisões registram aprovações; PRD delimita produto; parâmetros centralizam valores; roadmap organiza entregas; SESSION registra execução. Futuras specs detalharão comportamentos e ADRs explicarão escolhas técnicas. Nenhum desses documentos substitui evidência de teste.

Documentação e ensino em português; código, identificadores, caminhos, branches e commits em inglês. Não há licença de redistribuição de dados de mercado concedida por este README. Publicação, serviços e movimentações Git exigem autorização própria.

## Qualidade estática do workspace

`pnpm run typecheck` executa TypeScript strict com checkJs sobre eslint.config.mjs e prettier.config.mjs; não gera arquivos. tsconfig.base.json contém políticas compartilháveis; tsconfig.json escolhe NodeNext/ES2022 apenas para estas ferramentas. Futuras aplicações terão suas próprias opções de módulos, JSX e decorators. Verificações positivas/negativas no relatório de validação.

`pnpm run lint` verifica os dois arquivos de configuração com ESLint flat config. Regras JS recommended detectam, por exemplo, variáveis não usadas. typescript-eslint recommended está delimitado a TS; não há lint baseado em tipos habilitado nem aplicação TS analisada nesta etapa. Typecheck e lint têm responsabilidades complementares.

`pnpm run format:check` verifica sem escrever; `pnpm run format` altera explicitamente os arquivos listados no script. O conjunto é: package.json, pnpm-workspace.yaml, turbo.json, .github/workflows/ci.yml, os dois tsconfigs, as duas configurações MJS, README, CONTRIBUTING, SESSION, relatório de validação e índice de evidências. Não se usa prettier sobre a árvore inteira. Artefatos OpenSpec, decisões históricas, lockfile e arquivos gerados ficam fora.

Prettier usa aspas simples, ponto e vírgula e trailing commas; proseWrap:preserve evita refluência automática dos parágrafos. EditorConfig fornece indentação de dois espaços, UTF-8, LF e newline final. ESLint não duplica essas regras de apresentação.

Esses comandos são verificações locais de qualidade (quality gates), agregadas pelo Turborepo e executadas também pelo workflow CI nas condições registradas. Cenários negativos isolados comprovam que detectam defeitos conhecidos. Para o futuro back-end financeiro, tipos estritos ajudam a detectar valores ausentes e contratos inconsistentes, mas não provam arredondamento, transações, concorrência ou autorização: esses comportamentos exigirão testes próprios.

## Orquestração local

Após preparar o runtime/Corepack e o Chromium com suas dependências de sistema (procedimento acima), execute `pnpm check`. O comando `turbo run lint typecheck format:check test:compiled smoke` executa 13 tarefas reais: lint/tipos/formato da raiz e de cada app (9), dois builds, testes compilados da API e smoke completo da web. As três tarefas da raiz continuam registradas como //#lint, //#typecheck e //#format:check. check não é uma tarefa Turbo, evitando recursão.

`test:compiled` depende do build da API; `smoke` e typecheck da web dependem do build web, que gera os tipos Next. Cada build executa uma vez no grafo. Os scripts `pnpm --filter @cryptoexchange/api test` e `pnpm --filter @cryptoexchange/web test` continuam construindo antes de testar quando usados isoladamente. `test:compiled` e `smoke` são etapas internas sobre saída existente: executá-los diretamente sem rebuild pode testar artefatos antigos; prefira check ou test.

Todas as tarefas usam cache:false. Logs/metadados em `.turbo` são ignorados e não equivalem à reutilização de resultados. Isso não desativa caches internos das ferramentas, como Next. NEXT_TELEMETRY_DISABLED pode atravessar o ambiente estrito do Turbo para o build. Uma falha produz exit não zero no agregado; tarefas concorrentes podem ser interrompidas. Inspecione o grafo com `pnpm exec turbo run lint typecheck format:check test:compiled smoke --dry=json`: entradas NONEXISTENT representam scripts ausentes no outro pacote e não são tarefas executadas. O dry-run não substitui testes reais.

O formato da raiz mantém os 13 arquivos explícitos; os apps delimitam manifests, configurações, fontes e testes próprios. Não se incluem dist, .next ou documentos históricos em formatação ampla. O agregado apenas verifica formato, sem escrita. Cache futuro exige análise própria de inputs, ambiente, outputs e invalidação.

## CI de verificação

O agregado ampliado foi validado localmente na tarefa 4.1 de Application Foundation. A tarefa 4.2 prepara o workflow para instalar Chromium Headless Shell e dependências de sistema via Playwright 1.65.2, depois do frozen e antes de pnpm check. Usa `pnpm --filter @cryptoexchange/web exec playwright install --with-deps --only-shell chromium`, conferindo a versão antes da instalação; a revisão do browser acompanha o pacote fixado. A instalação administrativa destina-se ao runner efêmero. Não exige nova Action, cache ou Docker. Os runs históricos abaixo pertencem à Workspace Foundation e não comprovam CI dos apps; a execução remota do workflow ampliado permanece pendente da tarefa 4.3.

O workflow [Workspace checks](.github/workflows/ci.yml) executará em pull_request e push em main. Um job checks usa ubuntu-24.04 hospedado e timeout de 10 minutos para checkout, seleção de Node 24.24.0, conferência de Corepack 0.37.0, bootstrap de pnpm 11.13.0, instalação frozen estrita e pnpm check. Falhas de versões, instalação ou qualidade encerram o job sem ignorar erros. O runner fornece PATH pelo setup-node; não há caminho absoluto da máquina local.

Actions checkout/setup-node estão fixadas por SHA; contents:read é a única permissão concedida e checkout não persiste credenciais. Não há pull_request_target, secrets de produto, deploy, cache de CI ou cache de resultados Turbo. Tokens automáticos do provedor são usados pelas Actions conforme seus defaults, sem configurar credenciais pessoais. Ausência ou divergência de Corepack falha; não há instalação global automática nem desativação de assinaturas.

CI (Continuous Integration) verifica alterações com comandos comuns; CD entregaria/publicaria o produto e está fora deste workflow. Workflow é a definição YAML; trigger é o evento; runner é a máquina efêmera; job agrupa steps; step executa shell ou uma action reutilizável. Checkout disponibiliza o código do evento. Bootstrap prepara o gerenciador antes das dependências. SHA fixa o código da Action, enquanto permissões limitam seu token. Exit code diferente de zero reprova os quality gates. O shell Bash explícito aplica erro imediato/pipefail aos passos.

A validação local confere YAML, comandos e paridade; não executa checkout/setup-node no GitHub nem prova o comportamento do runner. Tarefa 4.2 foi comprovada pelos runs 47244844662, 47244987343 e 47454509465 (sucesso, falha de lint e sucesso após restauração). A revisão integrada local partiu de bbace89; posteriormente, o run 47456025392 aprovou o head 0963bbf. O estado final precisará de nova execução remota antes da integração. Nenhum build de aplicação ou teste financeiro é anunciado.

## Encerramento OpenSpec

A instalação frozen e as verificações integradas foram repetidas em cópia limpa do conteúdo versionado de bbace89, com store reutilizado. O relatório contém a matriz dos oito requisitos e 16 cenários, limitações e gates de encerramento. Aprovação do CI em um SHA não valida automaticamente commits posteriores. Revisão humana, publicação autorizada do estado final, nova execução remota, sincronização/arquivamento autorizados e integração são etapas distintas.

O launcher standalone antigo continua fora da estratégia aprovada: Corepack resolve operacionalmente o runtime do pnpm e o PATH precisa ser preparado em novos terminais. Docker segue pendência independente. Nenhuma aplicação, build de produto ou funcionalidade financeira foi implementada.

Revisão humana aprovada e 12/12 tarefas concluídas. A [spec principal workspace-tooling](openspec/specs/workspace-tooling/spec.md) consolida oito requisitos e 16 cenários; a [mudança histórica](openspec/changes/archive/2026-12-05-workspace-foundation/proposal.md) preserva os cinco artefatos. Não há mudança ativa. Commit/publicação deste encerramento, CI do SHA final, revisão e merge permanecem pendentes; arquivamento não integra a branch à main.

## Entrega da Application Foundation

Revisão integrada local concluída em 19/12/2026: 12/12 tarefas técnicas, com sete requisitos e 15 cenários rastreados no relatório de validação. API e web mínimas verificadas; nenhuma funcionalidade financeira implementada. Encerramento OpenSpec autorizado em 19/12: specs sincronizadas e mudança [arquivada](openspec/changes/archive/2026-12-19-application-foundation/proposal.md), sem mudanças ativas. As Main Specs [application-runtime](openspec/specs/application-runtime/spec.md) e [workspace-tooling](openspec/specs/workspace-tooling/spec.md) totalizam 14 requisitos/29 cenários. PR #2 em rascunho, sem integração à main; revisão do encerramento e publicação final pendentes. O CI aprovado do head b6ede74 não substitui a verificação do head final antes do merge. HTTP Contract, Persistence e Design System permanecem próximas Foundations; esta entrega não conclui v0.1.0.
