# Design

## Context

Ver proposal.md para motivação e limites. Workspace existente contém somente ferramentas de raiz: TypeScript strict, ESLint sobre configs, três tarefas Turbo root sem cache e CI frozen. Não existem apps nem testes de aplicações. Main 8236e34 e Workspace arquivada são a base; nenhum arquivo implementado é alterado por estes artefatos.

Referências: decisões #015 (fronteira web/API), #018 (stack condicional), #019 (cinco recortes), docs/architecture/overview.md, docs/toolchain/validation-plan.md e openspec/specs/workspace-tooling/spec.md. Caminhos de documentos nesta seção são relativos à raiz.

## Goals / Non-Goals

**Goals:** demonstrar ciclo de vida real de dois processos, DI do Nest, validação de ambiente, liveness e logs seguros, com testes e builds no agregado existente.

**Non-Goals:** criar camadas de domínio vazias, DTOs financeiros, pacotes compartilhados sem consumidores, proxy público, autenticação ou uma política global de contratos/erros HTTP. /health é endpoint operacional mínimo; HTTP Contract Foundation definirá OpenAPI e contratos públicos. A página web não chama a API nesta etapa, evitando introduzir CORS ou BFF sem necessidade.

## Decisions

### 1. Estrutura e dependências progressivas

Propor apps/web e apps/api como pacotes privados, sem geradores globais. App Router mínimo com layout/page e CSS local; nenhum fetch/font externo necessário ao build. API com bootstrap separado da criação da aplicação para permitir testes, um módulo de composição e health controller com provider injetado que representa estado operacional. Não criar repositórios, casos de uso financeiros ou interface para toda classe.

Alternativa: scaffold completo adicionaria dependências e exemplos a remover. Preferir autoria mínima após aprovação das versões; se um gerador se mostrar necessário, revisar seu inventário antes de executar. Tailwind/Storybook/RTL não têm consumidor necessário nesta página estática; reavaliar nas respectivas Foundations. Playwright é candidato para smoke acessível em navegador real; sua instalação e browser exigirão autorização no incremento correspondente.

### 2. Contrato operacional proposto

API: API_HOST padrão 127.0.0.1, API_PORT padrão 3001, LOG_LEVEL padrão info; aceitar níveis debug/info/warn/error. Porta inteira de 1 a 65535, host não vazio e sem whitespace. NODE_ENV deve ser development/test/production, padrão development. Validar uma projeção explícita do ambiente, não process.env inteiro. Zod é a direção aprovada para schema; somente nomes dos campos e código estável CONFIG_INVALID em erros, nunca valores recebidos. Defaults são operacionais locais propostos, não parâmetros financeiros.

Web: desenvolvimento em 127.0.0.1:3000 e produção local por comando start documentado; sem variáveis públicas ou secrets necessários. Porta substituível pelo comando. Não prometer validação customizada do ambiente web além do suporte do framework. Usar porta livre nos testes concorrentes, sem depender da disponibilidade de 3000/3001 no CI.

GET /health da API é liveness: status 200 e corpo exato {"status":"ok"}. Não acrescentar checks de banco/mercado, timestamps, métricas ou versões. SIGTERM/SIGINT devem liberar listeners; ativar hooks de shutdown do Nest, testar processo real e usar timeout finito com limpeza em finally nos harnesses. Nenhum timeout operacional de produto é definido por esse timeout de teste.

### 3. Logs

Preferência proposta: ConsoleLogger JSON nativo do Nest, com tradução explícita de info para o nível log quando necessário. A documentação oficial descreve essa capacidade; confirmar suporte na versão exata selecionada. Isso evita introduzir Pino antes de demonstrar necessidade. Pino permanece candidato futuro, não rejeitado nem instalado simultaneamente. Não registrar corpos, query completa, cookies ou authorization; sem middleware genérico de dump de requests. Usar allowlist de campos nos eventos próprios. Testes capturam stdout/stderr e verificam sentinelas e JSON. Logs próprios da API são estruturados; não prometer reformatação de toda saída de build/Next.

Fonte consultada em 2026-12-05: https://docs.nestjs.com/techniques/logger (JSON no logger nativo). Consulta documental não executa nem comprova esta combinação.

### 4. Módulos, DI e testes

Direção candidata ESM para API com compilação tsc NodeNext, decorators/metadados e reflect-metadata carregado antes do bootstrap. Não executar TypeScript com decorators por simples stripping do Node. Vitest é direção de testes, com @nestjs/testing e Supertest para HTTP real em servidor de teste. Preferir testar artefatos compilados por tsc para preservar emitDecoratorMetadata e não depender de transformação implícita do runner; testes de configuração puros podem importar módulos compilados. Não marcar integração DI comprovada só porque funções isoladas passaram.

Gate explícito: antes da implementação de apps, comprovar em experimento autorizado que versões exatas, ESM, decorators, resolução NodeNext e Vitest funcionam juntos, inclusive injeção de provider pelo container real. Se isso falhar, interromper o incremento afetado e apresentar revisão do design; não trocar para CommonJS/Jest, adicionar plugins transformadores ou relaxar strict silenciosamente. A estrutura das tasks prevê esse gate e não presume sucesso. Next mantém configuração de módulos do framework em seu pacote; compartilhar apenas flags strict, sem impor NodeNext ao bundler web.

Testes significativos: Red/Green/Refactor de config inválida, resposta health, sentinelas em logs e shutdown. Smoke de build/start das duas aplicações e página por HTTP; navegador real para semântica/foco quando houver controles. Não exigir teste que apenas espelhe constantes nem porcentagem de cobertura arbitrária. Testes de DI e processos não comprovam transações, locks ou domínio financeiro.

### 5. Versões e DoR técnico

Contrato instalado ainda preservado: Node 24.15.0/Corepack 0.34.6. A revisão documental abaixo propõe Node 24.23.0/Corepack 0.36.0, aguardando aprovação exata e execução. Preservar pnpm 11.13.0, TypeScript 6.0.3, ESLint 10.16.0 e demais versões existentes. Não escolher latest no install. Antes de qualquer instalação, elaborar matriz versionada e revisável: Next/React/React DOM e tipos, Nest common/core/platform-express/testing, Express/tipos se importados diretamente, reflect-metadata, rxjs, Zod, Vitest, Supertest/tipos, Playwright e plugin ESLint Next se necessário. Cada inclusão deve ter consumidor, versão exata, engines/peers/licença e fonte oficial. Não instalar toda a lista sem necessidade.

As versões da matriz foram aprovadas para futura experimentação, ainda sem validação conjunta; esse é o gate inicial de aprovação do incremento de compatibilidade, não uma alegação de DoR integral para instalar apps. A consulta oficial Next indica requisito mínimo de Node compatível em princípio com Node 24, mas não resolve peers de TypeScript/ESLint nem DI: https://nextjs.org/docs/app/getting-started/installation (consulta em 2026-12-05). O arquivo de evidências futuro deve distinguir documentação, metadados e experimentos. Avaliar advisories das novas versões e ferramentas do ambiente; as consultas anteriores não cobrem Node/Corepack/pnpm/OpenSpec. Sem mudanças globais automáticas.

### 6. Workspace e CI

Preservar pnpm check como entrada única. Adicionar tarefas reais de pacotes, mantendo tarefas root explícitas sem recursão e cache:false para todas. Build da API precede testes que importem dist; build web precede smoke de produção. Usar nomes distintos para testes de unidade/integração versus smoke pós-build, sem ciclos Turbo. Dev é tarefa persistente fora do check; não deixar servidores vivos ao final do CI. Ampliar lint para TS/TSX e formato com escopo explícito de arquivos fonte, sem formatar saídas geradas/lockfile/arquivo histórico. Não relaxar strict/peers.

CI conserva Actions por SHA, Node/Corepack/pnpm fixos, contents:read, frozen, ausência de cache e deploy. Instalação de browser, se necessária, será fixada pelo Playwright aprovado e documentada no incremento, sem Docker. Atualizar timeout somente com justificativa baseada em medição autorizada. CI remoto depende de autorização de publicação; não marcar tarefa remota por sucesso local.

## Risks / Trade-offs

- [Versões candidatas aprovadas documentalmente, ainda não validadas em conjunto] → gate documental e aprovação antes de instalar; plano completo estruturalmente não equivale a combinação validada.
- [ESM/Vitest/decorators incompatíveis] → experimento mínimo de DI e bootstrap antes de construir apps, revisão humana para alternativas.
- [Build Next alterar config ou acessar rede] → revisar diff, evitar fontes externas e registrar comportamento real sem esconder efeitos.
- [Liveness interpretado como readiness] → nome/documentação explícitos; não adicionar garantias financeiras ou de banco.
- [Logs vazarem entrada] → projeção/allowlist, teste com sentinelas, nenhum dump; falha bloqueadora do fluxo afetado.
- [Specs históricas interpretadas como proibição de apps futuras] → delta preserva os cenários condicionais sem apps e acrescenta execução com apps reais.

## Migration Plan

Não há migração de dados/deploy. Ordem: matriz exata revisada → experimento autorizado → API/config/health/logs → web mínima → integração de qualidade/CI → revisão e entrega. Instalações apenas em incrementos autorizados e com lockfile revisado. Recuperação de experimento deve remover somente arquivos temporários próprios e preservar alterações humanas; reversão de mudanças versionadas exige autorização Git. Nenhum commit, branch ou publicação é autorizado por este plano.

## Aprendizado

Bootstrap compõe dependências e abre o listener; separá-lo permite testar a aplicação sem iniciar um servidor de produção. DI resolve providers pelo container e precisa ser exercitada de verdade. Liveness informa que o processo atende; readiness exigirá dependências reais em outra etapa. Config validada falha cedo, antes de anunciar disponibilidade. Logs operacionais ajudam diagnóstico, mas não são Ledger nem prova de integridade financeira.

## Matriz documental — tarefa 1.1, 2026-12-06

### Resultado e condição de avanço

Avaliação documental concluída; não foi executada instalação, build, teste de aplicação ou spike. Esta seção complementa o design original, sem substituir requisitos nem declarar aprovação das versões. A frase anterior “não há versões exatas novas selecionadas” descreve o momento da proposta; as candidatas abaixo agora estão selecionadas para revisão, não instaladas.

Recomendar para avaliação: Next 16.5.0 com React/DOM 19.3.1; Nest common/core/platform-express/testing 12.6.3; reflect-metadata 0.2.2, rxjs 7.8.2, Zod 4.6.7; Vitest 5.1.2 com Vite 8.4.1; Supertest 7.3.2. Tipos e plugins exatos constam na matriz. Playwright 1.65.2 entra no incremento de navegador, não é necessário ao primeiro gate de HTTP/build/DI. Nenhuma candidata exige tecnicamente atualizar a base pelos engines/peers diretos selecionados; isso não comprova todo o grafo transitivo.

Dois pontos impedem aprovação irrestrita do conjunto: (a) eslint-config-next traz peers transitivos que excluem ESLint 10; (b) Node 24.15.0 tem correções de segurança posteriores publicadas, incluindo severidade alta. Preservar todas as versões atuais nesta tarefa; a autorização para experimento exige decisão prévia de runtime e composição de lint. Não aceitar riscos ou alterar requisitos silenciosamente. A conclusão documental de 1.1 não conclui o gate experimental 1.2.

### Método e estabilidade

Leitura de registry.npmjs.org, releases GitHub dos mantenedores, documentação oficial e advisories em 2026-12-06. O endpoint /latest foi usado apenas para descobrir candidatas; depois foram lidos metadados das versões exatas. Nenhum manifest/comando de instalação usa latest. Todas as versões propostas são releases sem sufixo prerelease; Next 16.5.0 (2026-12-02), React 19.3.1 (2026-10-14), Nest 12.6.3 (2026-11-26), Vitest 5.1.2 (2026-11-25), Vite 8.4.1 (2026-12-02) e Playwright 1.65.2 (2026-12-01) tiveram `prerelease:false` confirmado nas releases oficiais. Não selecionar React RC/canary só porque a faixa de peer do Next os admite.

“Não declarado” em engine/peer não significa suporte universal. “Tipos próprios” não prova compilação com todas as flags strict. Peers opcionais não são autorização para instalá-los. ESM abaixo descreve a distribuição/interop documental; execução conjunta continua pendente. Fontes de cada linha são o metadata oficial da versão, com versões e faixas preservadas literalmente.

### Pacotes candidatos e alternativas avaliadas

| Pacote e fonte oficial exata | Versão | Responsável/finalidade | Engines | Peers declarados | TS / ESM | Licença | Limite/justificativa |
|---|---|---|---|---|---|---|---|
| [next](https://registry.npmjs.org/next/16.5.0) | 16.5.0 | apps/web runtime — App Router, dev/build/start | node >=20.9.0 | sass ^1.3.0 (opcional); react ^18.2.0 \|\| 19.0.0-rc-de68d2f4-20241204 \|\| ^19.0.0; react-dom ^18.2.0 \|\| 19.0.0-rc-de68d2f4-20241204 \|\| ^19.0.0; @playwright/test ^1.51.1 (opcional); @opentelemetry/api ^1.1.0 (opcional); babel-plugin-react-compiler * (opcional) | TS integrado, sem peer TS; validar TS 6.0.3 no build; Consumo via bundler; pacote publicado sem type:module | MIT | SWC nativo e dependências opcionais por plataforma exigem teste WSL |
| [react](https://registry.npmjs.org/react/19.3.1) | 19.3.1 | apps/web runtime — Renderização da página; par de react-dom | node >=0.10.0 | Não declarados | Tipos externos @types/react; Exports condicionais; bundler Next | MIT | Fixar a mesma versão do React DOM; sem canary explícito |
| [react-dom](https://registry.npmjs.org/react-dom/19.3.1) | 19.3.1 | apps/web runtime — Renderização DOM/SSR | Não declarado | react ^19.3.1 | Tipos externos @types/react-dom; Exports condicionais para cliente/servidor | MIT | Peer react satisfeita pela versão pareada |
| [@types/react](https://registry.npmjs.org/%40types%2Freact/19.3.3) | 19.3.3 | apps/web dev — Tipos JSX/React | Não declarado | Não declarados | Declarações; TS 6 a validar sem supressão; Somente tipos, sem execução | MIT | Não habilitar exports canary/experimental |
| [@types/react-dom](https://registry.npmjs.org/%40types%2Freact-dom/19.3.0) | 19.3.0 | apps/web dev — Tipos React DOM | Não declarado | @types/react ^19.3.0 | Peer @types/react satisfeita; Somente tipos | MIT | Não é dependência de runtime |
| [@nestjs/common](https://registry.npmjs.org/%40nestjs%2Fcommon/12.6.3) | 12.6.3 | apps/api runtime — Decorators, módulos, logger JSON | Não declarado | rxjs ^7.1.0; class-validator >=0.13.2 (opcional); reflect-metadata ^0.1.12 \|\| ^0.2.0; class-transformer >=0.4.1 (opcional) | Declarações próprias; Nest 12 documenta TS 6; ESM nativo | MIT | class-validator/class-transformer são opcionais e excluídos |
| [@nestjs/core](https://registry.npmjs.org/%40nestjs%2Fcore/12.6.3) | 12.6.3 | apps/api runtime — Container IoC e bootstrap | node >= 20 | rxjs ^7.1.0; @nestjs/common ^12.0.0; reflect-metadata ^0.1.12 \|\| ^0.2.0; @nestjs/websockets ^12.0.0 (opcional); @nestjs/microservices ^12.0.0 (opcional); @nestjs/platform-express ^12.0.0 (opcional) | Declarações próprias; decorators legados emitidos por tsc; ESM nativo | MIT | Não incluir microservices/websockets; Node >=20 no registry não substitui guia ESM |
| [@nestjs/platform-express](https://registry.npmjs.org/%40nestjs%2Fplatform-express/12.6.3) | 12.6.3 | apps/api runtime — Adapter HTTP aprovado | Não declarado | rxjs ^7.1.0; @nestjs/core ^12.0.0; @nestjs/common ^12.0.0 | Declarações próprias e tipos Express; ESM nativo | MIT | Express 5.3.0 vem como dependência exata; não instalar Fastify simultaneamente |
| [@nestjs/testing](https://registry.npmjs.org/%40nestjs%2Ftesting/12.6.3) | 12.6.3 | apps/api dev — Container real em testes | Não declarado | @nestjs/core ^12.0.0; @nestjs/common ^12.0.0; @nestjs/microservices ^12.0.0 (opcional); @nestjs/platform-express ^12.0.0 (opcional) | Declarações próprias; mesmos major/patch Nest; ESM nativo | MIT | Não substitui testes de processo e HTTP |
| [express](https://registry.npmjs.org/express/5.3.0) | 5.3.0 | transitiva obrigatória da API — Servidor HTTP trazido pelo adapter | node >= 18 | Não declarados | Tipos em @types/express; CommonJS consumível pelo adapter ESM | MIT | Não adicionar dependência direta sem import próprio; versão fixa pelo adapter |
| [@types/express](https://registry.npmjs.org/%40types%2Fexpress/5.0.6) | 5.0.6 | apps/api dev — Tipos usados por declarações do adapter | Não declarado | Não declarados | Tipos Express 5, sem peer TS; Somente tipos | MIT | Conferir tipos transitivos e skipLibCheck:false |
| [reflect-metadata](https://registry.npmjs.org/reflect-metadata/0.2.2) | 0.2.2 | apps/api runtime — Reflection para design:paramtypes | Não declarado | Não declarados | Declarações próprias; emitDecoratorMetadata; CommonJS, import por efeito colateral antes do bootstrap | Apache-2.0 | Não substitui emissão de metadados pelo compilador |
| [rxjs](https://registry.npmjs.org/rxjs/7.8.2) | 7.8.2 | apps/api runtime — Peer obrigatório do Nest | Não declarado | Não declarados | Declarações próprias; Exports Node CJS e entradas ESM; interop a validar | Apache-2.0 | Nenhuma implementação de streaming financeiro nesta etapa |
| [zod](https://registry.npmjs.org/zod/4.6.7) | 4.6.7 | apps/api runtime — Validação explícita do ambiente | Não declarado | Não declarados | Declarações próprias; strict preservado; Dual ESM/CJS | MIT | Não introduzir @nestjs/config/Joi/class-validator sem necessidade |
| [vitest](https://registry.npmjs.org/vitest/5.1.2) | 5.1.2 | apps/api dev — Testes de config/DI/HTTP | node ^22.12.0 \|\| ^24.0.0 \|\| >=26.0.0 | vite ^6.4.0 \|\| ^7.0.0 \|\| ^8.0.0; jsdom * (opcional); happy-dom * (opcional); @vitest/ui 5.1.2 (opcional); @types/node ^22.0.0 \|\| >=24.0.0 (opcional); @edge-runtime/vm * (opcional); @opentelemetry/api ^1.9.0 (opcional); @vitest/coverage-v8 5.1.2 (opcional); @vitest/browser-preview 5.1.2 (opcional); @vitest/coverage-istanbul 5.1.2 (opcional); @vitest/browser-playwright 5.1.2 (opcional); @vitest/browser-webdriverio ^5.0.0-beta.5 \|\| >=5.0.0 (opcional) | Tipos próprios; não faz typecheck da aplicação; ESM; consumir JS compilado por tsc | MIT | Vite é peer obrigatório na v5; não presumir transformação de metadados |
| [vite](https://registry.npmjs.org/vite/8.4.1) | 8.4.1 | apps/api dev — Peer de Vitest fixado explicitamente | node ^20.19.0 \|\| >=22.12.0 | tsx ^4.8.1 (opcional); jiti >=1.21.0 (opcional); less ^4.0.0 (opcional); sass ^1.70.0 (opcional); yaml ^2.4.2 (opcional); stylus >=0.54.8 (opcional); terser ^5.16.0 (opcional); esbuild ^0.27.0 \|\| ^0.28.0 (opcional); sugarss ^5.0.0 (opcional); @types/node ^20.19.0 \|\| >=22.12.0 (opcional); sass-embedded ^1.70.0 (opcional); @vitejs/devtools ^0.7.1 \|\| ^0.8.0 (opcional) | Tipos próprios; transformação não substitui tsc; ESM nativo | MIT | Não é bundler da web; só infraestrutura de testes |
| [supertest](https://registry.npmjs.org/supertest/7.3.2) | 7.3.2 | apps/api dev — Asserções HTTP contra Nest real | node >=14.18.0 | Não declarados | Tipos externos @types/supertest; CommonJS; default import em ESM | MIT | Namespace import não é função; sem network mocks |
| [@types/supertest](https://registry.npmjs.org/%40types%2Fsupertest/7.2.1) | 7.2.1 | apps/api dev — Tipos das asserções HTTP | Não declarado | Não declarados | Declarações; tipos superagent transitivos; Somente tipos | MIT | Tipos superagent ^8.1 e runtime superagent ^10.4.1 exigem teste de tipos, não assumir equivalência |
| [@playwright/test](https://registry.npmjs.org/%40playwright%2Ftest/1.65.2) | 1.65.2 | apps/web dev, posterior ao gate — Smoke de navegador e ciclo de vida | node >=20 | Não declarados | Tipos próprios; Dual import/require | Apache-2.0 | Browser separado; não necessário ao primeiro gate HTTP/DI; necessário antes de 3.2 |
| [@next/eslint-plugin-next](https://registry.npmjs.org/%40next%2Feslint-plugin-next/16.5.0) | 16.5.0 | raiz dev, candidato condicional — Regras específicas Next em flat config explícito | Não declarado | Não declarados | Não compila TS; parser existente; CommonJS importável no config.mjs | MIT | Ausência de peer eslint não comprova API ESLint 10; testar print-config e negativo |
| [eslint-plugin-react-hooks](https://registry.npmjs.org/eslint-plugin-react-hooks/7.1.1) | 7.1.1 | raiz dev, candidato condicional — Regras Hooks no futuro TSX analisado | node >=18 | eslint ^3.0.0 \|\| ^4.0.0 \|\| ^5.0.0 \|\| ^6.0.0 \|\| ^7.0.0 \|\| ^8.0.0-0 \|\| ^9.0.0 \|\| ^10.0.0 | Não compila TS; parser existente; CommonJS | MIT | Peer ESLint 10 explícito; não equivale ao preset React/a11y completo |
| [eslint-config-next](https://registry.npmjs.org/eslint-config-next/16.5.0) | 16.5.0 | alternativa NÃO recomendada no conjunto atual — Preset completo Next | Não declarado | eslint >=9.0.0; typescript >=4.8.4 <6.1.0 (opcional) | Peer TS inclui 6.0.3; Config flat exportada | MIT | Bloqueio transitivo de peers ESLint 10; não instalar nem ignorar o conflito |
| [eslint-plugin-react](https://registry.npmjs.org/eslint-plugin-react/7.37.5) | 7.37.5 | somente análise do bloqueio transitivo — Regras React do preset | node >=4 | eslint ^3 \|\| ^4 \|\| ^5 \|\| ^6 \|\| ^7 \|\| ^8 \|\| ^9.7 | Parser TS separado; CommonJS | MIT | Peer não inclui ESLint 10 |
| [eslint-plugin-import](https://registry.npmjs.org/eslint-plugin-import/2.32.0) | 2.32.0 | somente análise do bloqueio transitivo — Resolução de imports do preset | node >=4 | eslint ^2 \|\| ^3 \|\| ^4 \|\| ^5 \|\| ^6 \|\| ^7.2.0 \|\| ^8 \|\| ^9 | Parser/resolver TS separado; CommonJS | MIT | Peer não inclui ESLint 10 |
| [eslint-plugin-jsx-a11y](https://registry.npmjs.org/eslint-plugin-jsx-a11y/6.10.2) | 6.10.2 | somente análise do bloqueio transitivo — Regras de acessibilidade do preset | node >=4.0 | eslint ^3 \|\| ^4 \|\| ^5 \|\| ^6 \|\| ^7 \|\| ^8 \|\| ^9 | Parser TS separado; CommonJS | MIT | Peer não inclui ESLint 10; testes de navegador não oferecem cobertura estática idêntica |

### Base existente — preservada

Node.js 24.15.0 é o runtime de referência atual, não pacote npm da aplicação. Licença principal MIT, com avisos de terceiros; suporte ESM/CJS e APIs de módulos conforme [documentação versionada](https://nodejs.org/docs/v24.15.0/api/). Engines do projeto >=24.15.0 <25 permanecem intactas. A compatibilidade funcional da linha não equivale a atualização de segurança.

| Pacote e fonte oficial exata | Versão | Responsável/finalidade | Engines | Peers declarados | TS / ESM | Licença | Limite/justificativa |
|---|---|---|---|---|---|---|---|
| [typescript](https://registry.npmjs.org/typescript/6.0.3) | 6.0.3 | raiz existente — Compilação e typecheck | node >=14.17 | Não declarados | 6.0.3 preservado; Compiler JS consumível por CLI | Apache-2.0 | NodeNext na API; bundler/ESNext na web |
| [eslint](https://registry.npmjs.org/eslint/10.16.0) | 10.16.0 | raiz existente — Lint flat config | node ^20.19.0 \|\| ^22.13.0 \|\| >=24 | jiti * (opcional) | Parser TS separado; CommonJS com entrada importável | MIT | jiti opcional não necessário ao .mjs |
| [typescript-eslint](https://registry.npmjs.org/typescript-eslint/8.74.0) | 8.74.0 | raiz existente — Parser/regras TS/TSX | node ^18.18.0 \|\| ^20.9.0 \|\| >=21.1.0 | eslint ^8.57.0 \|\| ^9.0.0 \|\| ^10.0.0; typescript >=4.8.4 <6.1.0 | Peer >=4.8.4 <6.1.0 inclui 6.0.3; CommonJS importável | MIT | Peer inclui ESLint ^10; subpacotes exatos 8.74.0 |
| [@types/node](https://registry.npmjs.org/%40types%2Fnode/24.19.4) | 24.19.4 | raiz existente — Tipos Node | Não declarado | Não declarados | Tipos compilados por TS 6; Somente tipos | MIT | 24.19.4 pode expor APIs posteriores ao runtime 24.15; não usar APIs sem conferir runtime |
| [turbo](https://registry.npmjs.org/turbo/2.11.13) | 2.11.13 | raiz existente — Grafo de tarefas | Não declarado | Não declarados | Não compila TS; CLI/binário; independente do formato dos apps | MIT | Cache:false e grafos sem ciclos |
| [prettier](https://registry.npmjs.org/prettier/3.10.1) | 3.10.1 | raiz existente — Formatação delimitada | node >=14 | Não declarados | Parser TS/TSX, não typecheck; Entradas CJS/ESM | MIT | Não ampliar automaticamente o escopo de escrita |
| [corepack](https://registry.npmjs.org/corepack/0.34.6) | 0.34.6 | ambiente existente — Bootstrap do gerenciador | node ^20.10.0 \|\| ^22.11.0 \|\| >=24.0.0 | Não declarados | Não compila TS; CLI | MIT | Sem atualização global ou alteração de shims nesta tarefa |
| [pnpm](https://registry.npmjs.org/pnpm/11.13.0) | 11.13.0 | ambiente existente — Workspaces e instalação exata | node >=22.13 | Não declarados | Não compila TS; Distribuição JS ESM | MIT | Usar shim Corepack/Node 24; standalone histórico Node 26 não é a estratégia |
| [@fission-ai/openspec](https://registry.npmjs.org/%40fission-ai%2Fopenspec/2.1.1) | 2.1.1 | ambiente existente — Governança dos artefatos | node >=22.20.0 | Não declarados | Não compila apps; ESM nativo | MIT | Dependências globais/bundled não auditadas integralmente |

### Dependências obrigatórias internas dos frameworks

Não promover automaticamente dependências transitivas a diretas. Snapshot dos manifests exatos, não lockfile resolvido: faixas permanecem faixas até a instalação autorizada. Todo o grafo será fixado pelo lockfile do experimento e revisto antes da incorporação ao produto.

- `next@16.5.0`: `postcss 8.5.23`, `@next/env 16.5.0`, `styled-jsx 5.1.6`, `@swc/helpers 0.5.24`, `caniuse-lite ^1.0.30001579`, `baseline-browser-mapping ^2.9.19`, `@next/safe-image-optimization 0.0.5`.
- `react-dom@19.3.1`: `scheduler ^0.28.0`.
- `@types/react@19.3.3`: `csstype ^3.2.2`.
- `@nestjs/common@12.6.3`: `uid 2.0.2`, `tslib 2.9.1`, `iterare 1.2.1`, `load-esm 1.0.3`, `file-type 22.3.0`, `@standard-schema/spec 1.1.0`.
- `@nestjs/core@12.6.3`: `uid 2.0.2`, `tslib 2.9.1`, `iterare 1.2.1`, `path-to-regexp 8.4.2`, `fast-safe-stringify 2.1.1`.
- `@nestjs/platform-express@12.6.3`: `cors 2.8.6`, `tslib 2.9.1`, `multer 2.5.0`, `express 5.3.0`, `path-to-regexp 8.4.2`.
- `@nestjs/testing@12.6.3`: `tslib 2.9.1`.
- `rxjs@7.8.2`: `tslib ^2.1.0`.
- `vitest@5.1.2`: `chai ^6.3.0`, `obug ^3.0.0`, `std-env ^4.3.0`, `tinyexec ^1.3.1`, `picomatch ^4.0.7`, `tinybench ^6.2.3`, `tinyglobby ^0.2.17`, `@types/chai ^5.2.2`, `expect-type ^1.4.0`, `magic-string ^1.4.5`, `@vitest/mocker 5.1.2`, `es-module-lexer ^2.3.2`, `why-is-node-running 3.2.1`.
- `vite@8.4.1`: `postcss ^8.5.34`, `rolldown ~1.3.4`, `picomatch ^4.0.7`, `tinyglobby ^0.2.17`, `lightningcss ^1.33.0`.
- `supertest@7.3.2`: `methods ^1.1.2`, `superagent ^10.4.1`, `cookie-signature ^1.2.2`.
- `@playwright/test@1.65.2`: `playwright 1.65.2`.

Next declara opcionais nativos @next/swc-* 16.5.0 por plataforma e sharp ^0.35.6; em WSL Linux x64/glibc, a seleção esperada é @next/swc-linux-x64-gnu 16.5.0, a confirmar no experimento. Rolldown/Lightning CSS do Vite e o browser Playwright também têm dependências de plataforma. A autorização futura deve cobrir download, integridade e execução desses binários, sem instalar pacotes de SO silenciosamente.

Não necessários neste recorte: Nest CLI/schematics, @nestjs/config, @nestjs/terminus, class-validator, class-transformer, Joi, Pino, Prisma, React Query, Zustand, Tailwind, Storybook, RTL/jsdom, coverage plugins e SWC de teste. Logging/liveness usam o próprio Nest; Zod valida uma projeção explícita do ambiente antes do listener. Fastify é alternativa HTTP possível, mas adicionaria desvio da direção Express aprovada e não resolve um problema demonstrado.

### Incompatibilidade de lint e alternativas para revisão

Evidência de registry: eslint-config-next@16.5.0 declara eslint >=9.0.0 e typescript >=4.8.4 <6.1.0. Porém depende de eslint-plugin-react ^7.37.0, eslint-plugin-import ^2.32.0 e eslint-plugin-jsx-a11y ^6.10.0. Versões estáveis observadas 7.37.5, 2.32.0 e 6.10.2 excluem ESLint 10 em seus peers. A documentação Next afirma suporte a ESLint 10 desde 16.4.0; essa afirmação não elimina a divergência dos manifests transitivos. Não foi executada instalação para comprovar o erro de resolução; trata-se de conflito declarado, suficiente para não prometer frozen/peers estritos com esse preset.

| Alternativa | Impacto | Recomendação |
|---|---|---|
| Compor flat config existente com @next/eslint-plugin-next 16.5.0 e eslint-plugin-react-hooks 7.1.1 | Preserva ESLint 10/TS 6 e permite regras específicas; requer validar APIs do plugin, print-config e negativos. Não inclui automaticamente todas as regras React/import/a11y do preset. | Preferida para revisão; não aplicada. Explicitar a cobertura e manter testes de semântica/acessibilidade do plano. |
| Usar eslint-config-next com uma versão ESLint 9 compatível | Altera base aprovada e suas evidências; exige revisão global da toolchain e repetição dos gates. | Não recomendar neste lote. Nenhum downgrade automático. |
| Aguardar peers transitivos compatíveis | Preserva preset integral, mas adia a integração de lint web. | Alternativa se o preset completo for requisito humano; não marcar tarefa de lint como concluída enquanto faltar. |

A [documentação oficial Next sobre plugin direto](https://nextjs.org/docs/app/api-reference/config/eslint#migrating-existing-config) descreve composição manual. O plugin não é substituto equivalente ao preset completo: aprovação da composição precisa ser explícita. Não remover verificações já existentes nem introduzir overrides/peerDependencyRules/force para obter sucesso. Nenhum requisito das specs foi alterado; se a revisão exigir cobertura adicional, atualizar o design antes da implementação correspondente.

### Next, TypeScript e pnpm/Turbo

App Router com layout/page mínimos; scripts futuros `next dev --hostname 127.0.0.1`, `next build` e `next start --hostname 127.0.0.1`. ESLint via CLI separada, pois next lint foi removido; build não substitui lint. O código versionado [writeConfigurationDefaults em v16.5.0](https://github.com/vercel/next.js/blob/v16.5.0/packages/next/src/lib/typescript/writeConfigurationDefaults.ts) aceita ESNext/Preserve e prefere resolução bundler com TypeScript moderno. O preset TS do Next admite 6.0.3 pelo peer; isso não certifica todos os tipos gerados. Tipos React/React DOM declaram baseline TS 5.6, Express 5.2 e Supertest 5.6, todos inferiores a 6.0.3, sem teto declarado; conferir compilação real.

Propor `module: ESNext`, `moduleResolution: Bundler`, `jsx: preserve`, `noEmit: true`, strict herdado para web. API usa NodeNext; não forçar uma configuração de módulos única aos dois processos. Não habilitar ignoreBuildErrors/skipLibCheck para esconder falhas. Verificar alterações automáticas de tsconfig feitas pelo Next, inclusive opções sugeridas, e preservar strict. API compila com tsc 6.0.3, emitindo JS ESM e imports relativos com .js.

pnpm mantém apps/* e packages/*; cada app privado declara suas dependências reais e a raiz conserva ferramentas comuns. Turbo deve separar compile/build, testes da API compilada e smoke pós-build para evitar ciclos; todos cache:false. O agregado continua pnpm check, sem chamadas recursivas a si mesmo. Sem instalação global, state manager ou contratos compartilhados vazios.

A [documentação Next/Vitest](https://nextjs.org/docs/app/guides/testing/vitest) distingue testes unitários de componentes síncronos de async Server Components, recomendando E2E para estes. Esta página mínima não justifica RTL/jsdom; o gate inicial usa HTTP real, e Playwright posterior cobre navegador/semântica. Não apresentar smoke HTTP como teste de teclado.

### Nest, módulos, decorators e DI

[Guia Nest 12](https://docs.nestjs.com/migration-guide): pacotes core são ESM, a linha documenta TypeScript 6 e testes ESM com Vitest; @nestjs/testing continua independente do runner. Não adotar CLI/oxlint/Jest só por serem defaults de scaffold. Nest core exige Node >=20 no registry, com ressalvas de require(esm) no guia; Node 24.15.0 satisfaz o requisito funcional, sujeito ao bloqueio de segurança separado.

CJS carrega módulos por require/module.exports; ESM usa import/export e regras próprias de resolução. Em API type:module + NodeNext, imports relativos emitidos precisam resolver como arquivos JS. Dependências CommonJS como Supertest usam default import, não namespace chamável. Reflection permite consultar em runtime metadados associados a classes; não recupera interfaces TypeScript apagadas. Decorators legados anotam classes/métodos/parâmetros; tsc com experimentalDecorators e emitDecoratorMetadata gera design:paramtypes, e reflect-metadata disponibiliza a API de leitura. Decorators padrão modernos não são intercambiáveis com essa emissão de metadados, conforme [TypeScript](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html).

DI fornece dependências ao objeto; o container IoC Nest conhece providers e resolve tokens. O teste deve obter o controller pelo container, comprovar o provider realmente injetado e acessar /health; instanciar controller com new ou mocks não comprova o mecanismo. Uma interface não é token de runtime: usar classe concreta ou token explícito, sem introduzir abstração fictícia para health.

Compilação de produção: tsc faz typecheck e emite JS/metadados. Transformação de testes: Vitest delega transformação a Vite e não garante o mesmo resultado. [Vite 8 documenta suporte parcial a emitDecoratorMetadata](https://vite.dev/guide/features.html#emitdecoratormetadata), sem inferência completa de tipos; logo não afirmar que todo Vitest perde metadados, nem que todo decorator funciona por padrão. [Vitest 5](https://vitest.dev/guide/migration/) passou a exigir Vite como peer; fixar 8.4.1 explicitamente evita resolução implícita variável.

Manter abordagem proposta: compilar API com tsc antes dos testes, testes .mjs importam exclusivamente dist, bootstrap carrega reflect-metadata antes das classes decoradas. Não usar alias para src que contorne a compilação. Assertar design:paramtypes e testar DI sem @Inject de conveniência que mascare a perda de metadados. Negative: compilar cópia com emitDecoratorMetadata:false e exigir falha da prova de metadados/DI. Isso isola produção versus transformação sem acrescentar um compilador agora.

Alternativa somente se necessário: unplugin-swc + @swc/core com legacyDecorator/decoratorMetadata, como na [receita oficial Nest](https://docs.nestjs.com/recipes/swc#vitest). Traz binários e segunda configuração de emissão; exige matriz própria antes de adoção. Injeção explícita por tokens para tudo poderia ocultar incompatibilidade de metadata e não é substituto do critério aprovado. CommonJS/Jest também não serão adotados silenciosamente.

ConsoleLogger JSON foi conferido no [código Nest v12.6.3](https://github.com/nestjs/nest/blob/v12.6.3/packages/common/services/console-logger.service.ts): opção json e serialização existem. Liveness usa controller/provider nativos, sem Terminus. Configuração usa Zod no bootstrap; não requer @nestjs/config. Existência no código oficial não comprova a saída nem a ausência de vazamento neste projeto.

### Segurança — evidências e bloqueio do runtime

Consulta autenticada somente de leitura: `gh api --method GET advisories -f ecosystem=npm -f affects=PACOTE@VERSAO -f per_page=100`, para os 34 pacotes/versões das duas tabelas, incluindo alternativas. Todas as respostas foram listas vazias; não ocorreu erro reportado nessas consultas. Controle sem versão para pnpm retornou 32 entradas, demonstrando que não se tratava de um endpoint universalmente vazio. Consultas dos repositórios nodejs/corepack e Fission-AI/OpenSpec retornaram zero advisories publicados; pnpm/pnpm retornou 37, a filtrar pelas versões afetadas. Resultados são um retrato da base consultada em 2026-12-06, não um novo pnpm audit do lockfile.

Corepack 0.34.6, pnpm 11.13.0 e @fission-ai/openspec 2.1.1 passaram a ter evidência específica de consulta por versão, sem advisory retornado. Isso não audita dependências internas/bundled nem scripts/binários, e não prova segurança integral. A futura instalação precisa avaliar o grafo transitivo efetivamente resolvido, integridades e lifecycle scripts; ele ainda não existe para as apps.

Node não foi tratado como o pacote npm homônimo. Fontes: [base oficial security-wg](https://github.com/nodejs/security-wg/blob/main/vuln/core/index.json), [outubro](https://nodejs.org/en/blog/vulnerability/october-2026-security-releases), [novembro](https://nodejs.org/en/blog/vulnerability/november-2026-security-releases) e [pré-anúncio de dezembro](https://nodejs.org/en/blog/vulnerability/december-2026-security-releases). O primeiro caminho tentado em nodejs/node/doc/api/vulnerabilities.json retornou 404; nenhuma evidência foi inferida dele.

A base security-wg consultada inclui faixas vulneráveis amplas e faixas patched separadas. Comparação com semver já existente no workspace usou `satisfies(24.15.0, vulnerable) && !satisfies(24.15.0, patched)`, obtendo 30 registros de junho a outubro. Esse número não é inventário exaustivo: o snapshot não continha os itens de novembro, consultados separadamente pelo aviso oficial, nem avalia explorabilidade de cada código no futuro recorte. A seleção inicial só por vulnerable foi refinada para excluir versões já corrigidas; não usar a contagem bruta como resultado.

Exemplos confirmados na base, todos corrigidos na linha 24 a partir de 24.22.1: CVE-2026-105482 (DNS, alta), CVE-2026-105483 e CVE-2026-106069 (validação TLS, altas), CVE-2026-111497 (decoder Brotli, alta). Node 24.15.0 precede essas correções. O aviso de novembro também lista correções HTTP/2/TLS e dependências. Aplicabilidade depende das APIs e entradas alcançáveis; um health simples local não prova imunidade da toolchain que também acessa rede.

**Não liberar automaticamente o experimento com Node 24.15.0.** Preservá-lo nesta tarefa por restrição do usuário não é aceitar seu risco. Recomendar uma decisão separada de atualização da referência Node 24, com revalidação de Corepack/CI e impactos na .node-version, scripts/asserts e documentação. Node [24.23.0](https://nodejs.org/en/blog/release/v24.23.0), publicado em 2026-11-30, é candidato para essa revisão, não foi instalado nem declarado seguro. Em 2026-12-06 há pré-anúncio de correções HIGH para a linha 24 em 2026-12-09; não inventar a versão futura nem tratar correções ainda não publicadas como aplicadas.

Alternativas: (A) revisão de runtime e confirmação das correções aplicáveis antes do experimento, recomendada; (B) aguardar a janela anunciada e reavaliar, atrasando o gate; (C) manter o runtime atual apenas como referência histórica e adiar execução. Não recomendar produção/exposição de rede ou aceitar risco crítico automaticamente. As consultas aqui não alteram versões nem o contrato do workspace.

### Experimento futuro 1.2 — proposta, NÃO executado

**Pré-condições:** aprovação desta matriz, decisão sobre runtime/segurança e composição de lint, autorização específica de arquivos temporários/downloads/execução e relatório. Se a referência Node mudar, revisar comandos/asserts antes de executar; o bloco abaixo conserva 24.15.0 apenas para tornar explícito o contrato atual, não autoriza usá-lo apesar do bloqueio. Não executar dois runtimes em paralelo nem atualizar globais.

**Hipóteses:** H1 engines/peers do conjunto resolvem juntos; H2 Next compila/inicia no Node escolhido com TS 6; H3 tsc NodeNext emite decorators/metadados e Nest resolve providers reais; H4 Vitest executa o dist compilado sem divergência; H5 config inválida falha antes do listener sem vazar sentinelas; H6 JSON logging e shutdown funcionam; H7 lint/types/format/build/test propagam falhas sem cache.

**Ambiente:** WSL Ubuntu 26.04 x86_64 observado; Node 24.15.0/Corepack 0.34.6/OpenSpec 2.1.1 responderam nesta leitura. pnpm 11.13.0 é o contrato do projeto via Corepack, sem nova execução de instalação. CI existente usa Ubuntu 24.04: sucesso no WSL não comprova o runner. Sem Docker, banco, credenciais, proxy externo ou bindings públicos.

**Isolamento e inventário:** usar diretório único mktemp fora do repositório. Raiz temporária: package.json privado com packageManager pnpm@11.13.0, pnpm-workspace.yaml com engineStrict/strictPeerDependencies/saveExact, lockfile próprio, turbo.json, tsconfig.base.json, eslint.config.mjs, prettier.config.mjs, .prettierignore. Copiar somente configurações necessárias, não .git, .env, .npmrc com credenciais nem node_modules. Fonte original somente lida. Raiz temporária conserva versões da base; frameworks são declarados exatamente nos respectivos apps. Não usar workspace:* apontando para fora do experimento.

Arquivos futuros da API temporária: package.json; tsconfig.json; src/main.ts, app.ts, app.module.ts, config.ts, health.controller.ts, health.service.ts; vitest.config.mjs; test/config.test.mjs, di-health.test.mjs, logging.test.mjs, lifecycle.test.mjs. Web: package.json, tsconfig.json, next-env.d.ts gerado, app/layout.tsx, page.tsx e globals.css. Harness: scripts/smoke.mjs e negative-checks.mjs; evidências capturadas com versões/exits/stdout sanitizados; dist/.next/.turbo/node_modules/store permanecem dentro da área descartável. Não criar apps no repositório nesta etapa.

Dependências diretas API: @nestjs/common/core/platform-express 12.6.3, reflect-metadata 0.2.2, rxjs 7.8.2, zod 4.6.7. Dev API: @nestjs/testing 12.6.3, @types/express 5.0.6, vitest 5.1.2, vite 8.4.1, supertest 7.3.2, @types/supertest 7.2.1. Web: next 16.5.0, react/react-dom 19.3.1; dev @types/react 19.3.3 e @types/react-dom 19.3.0. Raiz: ferramentas existentes intactas e os dois plugins recomendados, somente se aprovados. @playwright/test 1.65.2 fica fora deste gate inicial; o browser real continua obrigatório antes de concluir 3.2, não será substituído pelo smoke HTTP.

Scripts futuros: API build = tsc -p tsconfig.json; start = node dist/main.js; test = vitest run; typecheck = tsc --noEmit. Web dev/build/start = next dev/build/start, com localhost nos comandos de serviço. Raiz temporária check orquestra lint/typecheck/format:check/build/test/smoke com cache:false; api#test depende de api#build, smoke depende dos dois builds. Teste via Vitest importa dist, sem alias para src. Harness inicia processos, espera readiness por polling local limitado, envia sinais e sempre limpa filhos; não depende de sleep fixo ou porta presumidamente livre.

**Comandos propostos para a próxima autorização** (não executados; arquivos/harness acima serão escritos somente após autorização; não são scripts já existentes):

```bash
# Executar somente depois de resolver o gate de runtime/segurança.
set -euo pipefail
AF_REPO="$PWD"
AF_SPIKE="$(mktemp -d /tmp/crypto-af-compat.XXXXXXXX)"
AF_NODE_BIN="$(dirname "$(node -p 'process.execPath')")"
export PATH="$AF_NODE_BIN:$PATH"
test "$(node --version)" = 'v24.15.0'
test "$(corepack --version)" = '0.34.6'
test "$(pnpm --version)" = '11.13.0'
# Autorar somente o inventário temporário descrito acima; nenhuma escrita no repo.
# Primeira resolução para inspeção, sem scripts de instalação:
pnpm --dir "$AF_SPIKE" install --ignore-scripts --strict-peer-dependencies --store-dir "$AF_SPIKE/.store"
# Revisar lockfile, manifests/licenças/lifecycle/binários resolvidos e advisories.
# Só permitir scripts necessários com allowlist explícita revisada, nunca allow-all.
# Se algum script exigir nova autorização, parar a parte dependente.
pnpm --dir "$AF_SPIKE" install --frozen-lockfile --strict-peer-dependencies --store-dir "$AF_SPIKE/.store"
pnpm --dir "$AF_SPIKE" exec node --version
pnpm --dir "$AF_SPIKE" --filter @cryptoexchange/api build
pnpm --dir "$AF_SPIKE" --filter @cryptoexchange/api test
pnpm --dir "$AF_SPIKE" --filter @cryptoexchange/web build
node "$AF_SPIKE/scripts/smoke.mjs"
CI=true TURBO_TELEMETRY_DISABLED=1 pnpm --dir "$AF_SPIKE" check
node "$AF_SPIKE/scripts/negative-checks.mjs"
CI=true TURBO_TELEMETRY_DISABLED=1 pnpm --dir "$AF_SPIKE" check
# Após preservar evidências autorizadas, encerrar filhos e limpar somente a área própria:
case "$AF_SPIKE" in /tmp/crypto-af-compat.*) rm -rf -- "$AF_SPIKE" ;; *) exit 1 ;; esac
```

Não usar --ignore-scripts para alegar suporte a binários que dependem de lifecycle: esse primeiro passo serve apenas à inspeção. A segunda instalação só conta como evidência após scripts necessários explicitamente aprovados/executados e runtime/builds reais bem-sucedidos. Não executar approve-builds interativo ou alterar políticas fora do experimento sem revisar o inventário. Corepack/pnpm podem ler o cache existente do gerenciador; store de dependências isolado evita confundir reutilização com instalação limpa. Sem garantia offline; registrar rede e downloads.

**Positivos e critérios:** instalar com peers estritos; salvar hash do lockfile e repetir frozen sem alterações; compilar Next/API e iniciar cada um sem banco; web GET / 200 com API parada; API /health 200 e corpo exato; Reflect.getMetadata('design:paramtypes', HealthController) deve identificar HealthService e container deve injetá-lo; logs JSON com nível/instante/contexto, sem sentinelas; SIGTERM e SIGINT encerram processos e liberam portas; pnpm check executa tarefas reais e retorna 0, sem cache. Conferir imports ESM resolvidos no JS emitido e nenhuma execução direta de TS decorado pelo Node.

**Negativos em cópias temporárias separadas:** porta inválida e LOG_LEVEL inválido devem sair não zero antes de listener; porta ocupada não pode produzir evento de disponibilidade; ausência de metadados deve reprovar assert/DI; provider ausente deve fazer container falhar; variável não usada, erro TS e formato divergente devem reprovar o agregado individualmente; engines/peer propositalmente incompatíveis devem falhar sem force; divergência manifest/lock deve reprovar frozen; Authorization/Cookie/query/config com sentinelas não podem aparecer nos logs. Restaurar e repetir positivos; não presumir o mesmo exit code para todas as ferramentas, registrar o observado e exigir não zero nos negativos.

**Evidências e recuperação:** relatório durável com manifests exatos, grafo resolvido/lock hash, fontes, comandos, códigos, versões, trechos sanitizados, hipóteses e matriz de resultados; não manter prova necessária só em /tmp. Registrar fixtures e opções de compilação suficientes para reprodução. Se falhar, interromper o caso afetado e preservar diagnóstico antes da limpeza; matar somente processos próprios por PID, sem pkill amplo. Não mexer em caches globais nem no repositório para recuperar. Nenhum teste de banco, segurança financeira, implantação ou compatibilidade CI será inferido desse experimento local.

### Coerência OpenSpec e conclusão de 1.1

Proposal mantém Next/Nest mínimos e exclusões; application-runtime tem seis requisitos e 12 cenários, sem mudanças nesta tarefa. Delta workspace-tooling modifica somente Tarefas agregadas verificáveis, preserva seus dois cenários anteriores e adiciona um; os outros sete requisitos da Main Spec não são tocados. Main Spec original mantém oito requisitos/16 cenários; nenhum sync/archive executado. As 12 tasks permanecem na mesma ordem. A tarefa 1.1 entrega avaliação/matriz/plano, mesmo com bloqueios identificados; 1.2 só poderá ser autorizada depois das decisões pendentes. Não alterar requisitos para acomodar incompatibilidades.

A matriz é análise documental rastreável, não aceitação automática das candidatas nem comprovação da implementação. Comandos de experimento são proposta, não evidência de execução. Adoção definitiva exige instalação conjunta, compilação, execução e testes reais no ambiente autorizado.

### Verificações documentais executadas em 2026-12-06

- `openspec validate application-foundation --type change --strict --json`: exit 0, valid:true, sem issues.
- `openspec validate --specs --strict --json`: exit 0, workspace-tooling válida, sem issues.
- `openspec instructions apply --change application-foundation --json`: 1/12 concluída, 11 pendentes; somente 1.1 marcada.
- `git diff --check`: exit 0. Conferência adicional de whitespace nos seis artefatos não rastreados: sem linhas com espaços finais; diff Git sozinho não cobre esses arquivos.
- `node node_modules/prettier/bin/prettier.cjs --check SESSION.md`: exit 0, sem escrita.
- Contagem dos marcadores: Main Spec 8 requisitos/16 cenários; application-runtime 6/12; delta workspace-tooling 1 requisito modificado/3 cenários.
- Inventário Git: HEAD e referências locais main/origin/main em 8236e34a41cf350384de04f909990402af1d79cf; branch feat/application-foundation; staging vazio; SESSION modificado e os seis artefatos preexistentes ainda não rastreados. Apenas Design e checkbox de Tasks foram editados nesse conjunto.
- Arquivos rastreados diferentes de SESSION sem diff contra HEAD; lockfile SHA-256 fe59394710462476a15b1a57ab6abd168b12fa557619b48a62a161f028aa7172. Configurações, dependências, workflow, Main Spec e histórico preservados.

Esses comandos verificam documentação e inventário, não builds, testes, instalação frozen ou execução da Application Foundation. Não houve staging, commit, push, instalação ou execução do experimento.

## Revisão aprovada A/B/C e proposta de manutenção — 2026-12-06

Esta seção atualiza o plano do experimento e supera instruções prospectivas anteriores de manter Node 24.15.0/Corepack 0.34.6. Números nas evidências anteriores continuam históricos. Usuário aprovou a matriz para experimentação, ESM/NodeNext, tsc antes do Vitest, Nest Testing/Supertest e logger nativo, sem autorizar execução. Progresso permanece 1/12; Tasks não foi editado nesta revisão.

### Runtime recomendado e distribuição

Recomendar **Node 24.23.0 LTS**, publicado em 30/11/2026, como atualização exata disponível da linha 24. O [índice oficial](https://nodejs.org/dist/index.json) lista essa como a versão 24 mais recente na consulta de 06/12, com Linux x64, npm 11.21.3, OpenSSL 3.5.9 e ABI 137. A release não é marcada security, mas sucede as correções 24.17.0, 24.18.1, 24.22.1 e 24.22.3. [Release oficial](https://nodejs.org/en/blog/release/v24.23.0).

A distribuição inclui **Corepack 0.36.0**, engines `^22.22.2 || ^24.15.0 || >=26.0.0`, licença MIT, confirmado no [manifest versionado do Node](https://raw.githubusercontent.com/nodejs/node/v24.23.0/deps/corepack/package.json) e [registry](https://registry.npmjs.org/corepack/0.36.0). Recomendar esse Corepack incluído, sujeito a aprovação explícita; atualizar os guards 0.34.6 para 0.36.0. Alternativa: provisionar Corepack 0.34.6 separadamente, cujo engine admite Node 24.23, mas isso acrescenta instalação e divergência da distribuição; não é o menor escopo. Consulta GitHub Advisory Database `affects=corepack@0.36.0`, ecosystem npm, retornou lista vazia; não garante ausência de vulnerabilidades nem compatibilidade funcional com pnpm.

A release anunciada para **09/12/2026** ainda não foi publicada na data desta avaliação; o anúncio informa severidade máxima HIGH na linha 24 sem divulgar versão corrigida/CVEs. Logo 24.23.0 resolve correções já publicadas, mas não pode ser declarado livre do risco anunciado. Reconsultar antes da instalação; se houver nova release, apresentar nova versão para aprovação, sem trocar automaticamente. [Anúncio](https://nodejs.org/en/blog/vulnerability/december-2026-security-releases). Alternativa operacional: aguardar a publicação e revisar a proposta; não continuar deliberadamente o experimento em 24.15.0.

### Segurança: CVEs e aplicabilidade

A tabela registra os 30 registros do [índice oficial security-wg](https://github.com/nodejs/security-wg/blob/main/vuln/core/index.json) selecionados por versão vulnerável 24.15.0, excluindo faixas já corrigidas. Agrupamento por primeira versão 24 corrigida e severidade; não são 30 explorações comprovadas no projeto. O snapshot não continha os avisos de novembro, complementados abaixo. Correções incompletas posteriores não tornam antigas correções suficientes para o conjunto atual.

| Correção Node 24 | Severidade | CVEs |
|---|---|---|
| 24.17.0 | medium | CVE-2026-48615, CVE-2026-48619, CVE-2026-48937, CVE-2026-48928, CVE-2026-48930, CVE-2026-48934 |
| 24.17.0 | low | CVE-2026-48617, CVE-2026-48935, CVE-2026-48931 |
| 24.17.0 | high | CVE-2026-48618, CVE-2026-48933 |
| 24.18.1 | high | CVE-2026-56846, CVE-2026-56848, CVE-2026-58043 |
| 24.18.1 | low | CVE-2026-56847, CVE-2026-58039, CVE-2026-58044 |
| 24.18.1 | medium | CVE-2026-56850, CVE-2026-58040, CVE-2026-58041, CVE-2026-58042, CVE-2026-58045 |
| 24.22.1 | medium | CVE-2026-105481, CVE-2026-106072, CVE-2026-106074 |
| 24.22.1 | high | CVE-2026-105482, CVE-2026-105483, CVE-2026-106069, CVE-2026-111497 |
| 24.22.1 | low | CVE-2026-106073 |

Complemento do [boletim de novembro](https://nodejs.org/en/blog/vulnerability/november-2026-security-releases), que aponta 24.22.3 como correção:

| Severidade | CVEs |
|---|---|
| high | CVE-2026-123863, CVE-2026-123864, CVE-2026-123865, CVE-2026-123866, CVE-2026-126051, CVE-2026-123872, CVE-2026-123874 |
| medium | CVE-2026-123828, CVE-2026-123867, CVE-2026-123868, CVE-2026-123871, CVE-2026-123877, CVE-2026-123875 |
| low | CVE-2026-123829, CVE-2026-123862, CVE-2026-106071 |

As falhas de novembro abrangem HTTP/2, HTTPS/TLS, proxy, permissões e zlib. A exploração remota de 123866 descrita para mudanças introduzidas em 24.22 não deve ser atribuída automaticamente a 24.15; o boletim também descreve caminho por encerramento iniciado pela aplicação. O índice dist data 24.22.3 em 10/11, enquanto o boletim é intitulado 11/11: registrar ambos, sem inventar uma data única. Boletim também menciona atualizações de llhttp/undici/sqlite; este levantamento não inventaria integralmente CVEs transitivas.

Aplicabilidade ao CryptoExchange é condicional ao uso da API vulnerável:

- Clientes HTTPS/DNS, downloads e tráfego de ferramentas podem alcançar caminhos TLS/Agent/proxy; ausência de servidor público não elimina exposição de desenvolvimento/CI. URLs malformadas, certificados, resolução e reutilização de sessão são condições relevantes. Não foi demonstrado que pnpm/Corepack usem cada caminho vulnerável.
- HTTP/2/HTTPS/mTLS exigem serviços/configurações correspondentes; a Foundation propõe HTTP local simples, não HTTP/2 nem servidor TLS. Não afirmar exploração comprovada nesse escopo; manter atenção a ferramentas e mudanças futuras.
- Brotli (CVE-2026-111497, high) exige descompressão de entrada maliciosa; consumo de conteúdo externo por tooling merece consideração. Não foi executado exploit nem testada uma cadeia de download.
- Permission Model exige uso de suas flags/APIs; não é o mecanismo de isolamento adotado pelo CI. Falhas de snapshots/SEA exigem produção dessas imagens; sqlite exige uso da API; WebCrypto depende dos parâmetros/volumes envolvidos; zlib requer operações afetadas. Nenhuma dessas condições foi comprovada no produto ainda inexistente.
- Runner efêmero e contents:read reduzem persistência/privilégios, mas não corrigem runtime; código de dependências e PRs ainda executa. Preservar ausência de secrets/deploy e nunca usar pull_request_target para código não confiável.

### Compatibilidade e disponibilidade documental

24.23.0 está dentro de engines atuais `>=24.15.0 <25`, mas propor piso `>=24.23.0 <25` para rejeitar runtimes antigos. Isso preserva a linha e endurece o mínimo; não ampliar para 26. Peers não mudam só por esse patch/minor. A matriz mostra engines satisfeitos para pnpm 11.13.0 (>=22.13), OpenSpec 2.1.1 (>=22.20), Next 16.5.0 (>=20.9), Nest 12.6.3 (>=20), Vitest 5.1.2 (^24) e Vite 8.4.1 (>=22.12). TS 6.0.3, ESLint 10.16.0 e typescript-eslint 8.74.0 também admitem 24.23. Nenhuma instalação conjunta comprovada; ESM/DI e binários nativos continuam gates. @types/node 24.19.4 permanece, sem atualização desnecessária.

NVM observado 0.40.5; consulta somente leitura `nvm ls-remote 24.23.0` exibiu v24.23.0. A invocação Bash agregada retornou 3; portanto a linha impressa confirma listagem, não uma verificação integral com exit 0 nem instalação. O índice oficial confirma binário Linux x64. Usar versão exata explicitamente, pois NVM lê .nvmrc, não .node-version automaticamente. [NVM oficial](https://github.com/nvm-sh/nvm#usage).

[Manifest actions/node-versions](https://raw.githubusercontent.com/actions/node-versions/main/versions-manifest.json) contém 24.23.0 stable, LTS Krypton e linux-x64, release 24.23.0-46561907900. O [código do setup-node fixado](https://github.com/actions/setup-node/blob/8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce/src/distributions/official_builds/official_builds.ts) consulta esse catálogo e tem fallback nodejs.org. Disponibilidade documental confirmada; não houve execução no runner. O Node interno usado pela própria Action é distinto do Node de projeto selecionado; não trocar SHA da Action nesta manutenção.

### Inventário mínimo para futura autorização

| Arquivo | Alteração futura proposta |
|---|---|
| .node-version | 24.15.0 → 24.23.0 |
| package.json | engines.node >=24.23.0 <25; manter packageManager e todas as dependências |
| .github/workflows/ci.yml | node-version, guard node, guard .node-version e guard pnpm exec node → 24.23.0; guard Corepack → 0.36.0; preservar SHAs, permissões, frozen e sem cache |
| README.md | Referência/faixa, guards, bootstrap local e explicação do CI; preservar resultados históricos por SHA |
| SESSION.md | Estado observado após execução, autorização e pendências, sem declarar antecipadamente sucesso |
| openspec/changes/application-foundation/design.md | Promover proposta aprovada a procedimento e registrar resultados/limites sem apagar matriz histórica |
| openspec/changes/application-foundation/tasks.md | Sob autorização futura, explicitar manutenção verificada como pré-condição de 1.2; preservar 1.1 como avaliação histórica e os 12 critérios; não marcar 1.2 por atualização do Node |
| docs/toolchain/validation-report.md | Acrescentar evidências da manutenção, positivos/negativos/frozen/rollback e CI pendente |
| docs/evidence/index.md | Acrescentar referência ao novo registro, preservando anteriores |

Não alterar pnpm-lock.yaml, pnpm-workspace.yaml, dependências, configs lint/TS/Turbo nem artefatos arquivados nessa manutenção. Alterar engines na raiz não deve exigir mudança no grafo; comprovar frozen e hash. Proposal descreve explicitamente base observada, portanto conservar 24.15 ali como histórico. Main Spec e deltas não fixam versão numérica: não precisam mudar; oito requisitos/16 cenários preservados. docs/toolchain/validation-plan.md menciona versão histórica, não instrução vigente; não substituir números em massa. Não criar .nvmrc, scripts extras ou perfis de shell. Bootstrap permanece no README e workflow. O NVM criará diretório/cache da nova versão fora do repositório, incluindo npm/Corepack distribuídos e shims; aprovação deve cobrir essas escritas.

### Procedimento proposto, não executado

Antes: registrar hashes/inventário Git, PATH, nvm current/default, Node/Corepack/pnpm, globals da instalação antiga e caches; guardar cópias dos nove arquivos no estado imediatamente anterior à manutenção, incluindo alterações humanas não commitadas. Conferir fontes/advisories novamente. Carregar NVM existente com --no-use, sem instalar NVM. Não copiar globals nem default-packages; não alterar alias default nem remover 24.15.0.

Comandos futuros, depois de aprovação do runtime/Corepack e dos nove arquivos:

```bash
# Shell com NVM existente carregado; nenhuma instalação nesta avaliação.
nvm install 24.23.0 --skip-default-packages
nvm use 24.23.0
hash -r
test "$(node --version)" = 'v24.23.0'
test "$(corepack --version)" = '0.36.0'
CRYPTO_NODE_BIN="$(dirname "$(node -p 'process.execPath')")"
corepack enable --install-directory "$CRYPTO_NODE_BIN" pnpm
export PATH="$CRYPTO_NODE_BIN:$PATH"
COREPACK_DEFAULT_TO_LATEST=0 corepack install
test "$(pnpm --version)" = '11.13.0'
test "$(pnpm exec node --version)" = 'v24.23.0'
test "$(pnpm config get engineStrict)" = 'true'
test "$(pnpm config get strictPeerDependencies)" = 'true'
test "$(pnpm config get saveExact)" = 'true'
pnpm install --frozen-lockfile --strict-peer-dependencies
CI=true TURBO_TELEMETRY_DISABLED=1 pnpm check
git diff --check
```

NVM valida checksum do download; registrar URL/hash e não desabilitar integridade. Se Corepack incluído divergir ou assinaturas falharem, parar, não instalar global alternativo. O runtime novo não herda automaticamente OpenSpec instalado globalmente no prefixo antigo: inspecionar resolução; para manter 2.1.1 sem instalar, é possível executar sua entrada JS existente pelo Node novo, apenas após identificar o caminho local dinamicamente e conferir compatibilidade, sem versionar caminho da máquina. Se isso não for possível, solicitar provisionamento separado; não alegar validação OpenSpec no Node novo apenas por executar um shim antigo.

Critérios: versões exatas de binários e runtime de scripts; políticas true; frozen com lock hash inalterado; três tarefas root aprovadas sem cache; guard negativo com versão esperada divergente; engine negativo em fixture isolada, sem modificar o workspace; peers estritos preservados; nenhum arquivo fora do inventário. Registrar que o runtime antigo agora deve ser rejeitado pelo piso, mas não executar trabalho normal nele. Validação local não comprova CI remoto; publicação/execução remota exigem autorização própria. Em CI, setup-node selecionará 24.23.0 e os mesmos guards/bootstrap; nenhuma instalação npm global de Corepack é necessária com a distribuição observada.

Rollback: interromper execução em falha; conservar diagnóstico e 24.15.0 instalado. Restaurar somente edições da manutenção a partir das cópias prévias, não git reset/restore amplo. `nvm use 24.15.0` permite recuperação administrativa, sem considerar o runtime vulnerável liberado para desenvolvimento/CI; manter experimento bloqueado. Preservar globals/shims antigos e não desinstalar automaticamente a versão nova. Se alias default tiver mudado inesperadamente, restaurar seu valor registrado com aprovação operacional; não definir defaults arbitrários. Revalidar hashes, branch e staging; sem commit automático.

### Estratégia OpenSpec

Menor escopo: manutenção como pré-condição explícita da application-foundation existente, antes de 1.2, com evidência separada no relatório e autorização própria. Não altera intenção, capacidades ou critérios e mantém uma mudança principal ativa. Uma mudança independente seria justificável se a manutenção precisasse de entrega/integração urgente separada das aplicações; não necessária neste momento, não criada. Tasks poderá receber esclarecimento sob próxima autorização, sem nova contagem artificial ou checkbox de experimento concluído. Nesta atividade apenas Design e SESSION mudam.

### Plano 1.2 revisado: lint e dist sempre atual

Aprovação humana: manter ESLint 10.16.0/typescript-eslint 8.74.0; candidatas @next/eslint-plugin-next 16.5.0 e eslint-plugin-react-hooks 7.1.1. Não instalar eslint-config-next, não usar overrides/packageExtensions nem relaxar engines/peers. Preservar js.configs.recommended nos MJS existentes; escopar regras TypeScript a TS/TSX e ajustar regras base conflitantes conforme preset TS, sem desativação global. Regras Next/Hooks somente em apps/web/**/*.{ts,tsx,js,jsx}; não aplicar ao Nest ou ferramentas root. Manter ignores de saídas, acrescentando .next no experimento. Não importar preset React/import/a11y indiretamente; cobertura desses plugins não está presente. Testes semânticos posteriores não equivalem a toda sua análise estática.

Acrescentar ao experimento isolado já descrito (mesmos arquivos, manifests e critérios), após manutenção validada e autorização específica:

1. Substituir guards e engines propostos do experimento por Node 24.23.0/Corepack 0.36.0, somente se aprovados; pnpm e todas as demais candidatas permanecem. Nenhum comando histórico com 24.15 autoriza execução.
2. Instalar em área própria com peers estritos, revisar scripts nativos e repetir frozen; preservar hash do lock e inventário root. Sem Playwright/browser nesta etapa.
3. Antes de cada execução Vitest/HTTP da API, remover apenas apps/api/dist e tsbuildinfo próprios do experimento, compilar com tsc e encadear teste por && ou set -e. Configurar compilação não incremental e noEmitOnError:true nesse gate; não usar dist de checkout anterior. Conferir metadados e imports no JS recém-emitido. Scripts de teste devem impor esse build, inclusive chamada direta, e não apenas depender da memória do executor.
4. Negativo contra dist antigo: primeiro produzir build válido; introduzir erro TS controlado; executar entrada completa que limpa e recompila; exigir falha antes de iniciar Vitest ou listener, ausência de dist utilizável e registro de que testes não rodaram. Restaurar fonte, limpar/compilar e repetir positivos.
5. Executar `pnpm exec eslint --print-config apps/web/app/page.tsx`, equivalente para apps/api/src/health.controller.ts e eslint.config.mjs na cópia. Conferir presença Next/Hooks só na web e regras root/TS preservadas. Rodar lint explícito sobre TS e TSX reais; print-config sozinho não comprova aplicação.
6. Negativos em fixtures próprias: link HTML interno entre duas páginas temporárias para @next/next/no-html-link-for-pages; Hook chamado condicionalmente em componente React para react-hooks/rules-of-hooks. Exigir ruleId esperado e exit não zero; só então restaurar. Verificar positivo Nest e negativo root no-unused-vars; nenhum plugin web ativo na API. Se regra Next precisar configuração rootDir/pagesDir, explicitá-la na cópia sem mudar requisito ou mascarar falha.
7. Manter DI real via Nest Testing, design:paramtypes, compilação NodeNext, Vitest sobre JS, Supertest em HTTP real, build/start Next independente, configuração inválida sem listener, JSON/sentinelas, SIGTERM/SIGINT, portas liberadas e cleanup em finally com timeout. Todos os critérios anteriores continuam, inclusive negativos engines/peers/frozen e agregado sem cache.

Harnesses futuros smoke.mjs e negative-checks.mjs devem chamar a mesma sequência clean/build/test e registrar códigos/hashes; não executar Vitest após falha de build nem reutilizar processos. Evidências duráveis: versões, manifests/lock, config efetivo por consumidor, regra negativa, metadados/DI, chamadas HTTP, processos/limpeza e hashes antes/depois da Workspace. Nenhum experimento executado; 1.2 permanece pendente.

Validação desta revisão A/B/C: OpenSpec strict da mudança e das specs principais retornou exit 0, valid:true, issues vazio; Prettier --check SESSION e git diff --check retornaram 0. Comparação SHA-256 do inventário inicial/final confirmou exclusivamente Design e SESSION alterados, sem arquivo novo; Tasks, specs, arquivo histórico e configurações intactos. Staging vazio; feat/application-foundation em 8236e34; progresso 1/12. Consultas são documentais, não teste no runtime proposto.

### Manutenção autorizada e executada — 2026-12-06

A proposta Node 24.23.0/Corepack 0.36.0 foi aprovada e aplicada. Piso >=24.23.0 <25, guards local/CI e bootstrap atualizados; pnpm 11.13.0 e dependências preservados. Frozen e três gates root passaram sem cache; strict OpenSpec executado com Node novo passou. Evidências, falha inicial de PATH, negativos e limites em docs/toolchain/validation-report.md, seção Manutenção Node 24. Runtime anterior e alias default preservados; CI remoto pendente. Esta seção supera o estado de proposta acima, mantendo sua rastreabilidade. Task 1.2 continua não autorizada e pendente; não houve experimento, app, sync ou archive.

## Revisão documental do bloqueio de lint — 2026-12-08

Status: proposta para decisão humana, não substitui o critério experimental vigente de no-html-link-for-pages. Progresso 1/12; Specs, Main Spec, Tasks e checkboxes não alterados. Resultados positivos anteriores preservados, sem alegar gate completo. A investigação tornou desproporcional recomendar um patch apenas para demonstrar carregamento funcional do plugin.

### Causa, configuração e evidência upstream

Pacote afetado @next/eslint-plugin-next 16.5.0, também sem correção em 16.5.1: comparação anterior dos tarballs mostrou somente version diferente no package.json. Distribuição: dist/utils/url.js, funções getUrlFromAppDirectory, normalizeAppPath, normalizeURL e parseUrlForAppDir; consumidor dist/rules/no-html-link-for-pages.js. Fonte upstream correspondente: packages/eslint-plugin-next/src/utils/url.ts.

getUrlFromAppDirectory gera ^/about$ após normalizeAppPath remover o segmento page. A regra normaliza o href com normalizeURL, que remove query/fragment e acrescenta barra final: /about torna-se /about/. A expressão não corresponde. Reproduzido com apps/web/app/about/page.tsx existente e <a href="/about"> na página TSX, rule severity 2, flat config no root, settings.next.rootDir='apps/web/', parser typescript-eslint e Next 16.5.0. Não havia next.config customizado nem trailingSlash/basePath/pageExtensions configurados; JSX efetivamente analisado, como confirmado pelo negativo Hooks.

A documentação [no-html-link-for-pages](https://nextjs.org/docs/messages/no-html-link-for-pages) orienta usar next/link na navegação interna. As opções documentadas rootDir/pagesDir localizam arquivos; não configuram normalização de href. A implementação consultada não lê next.config.trailingSlash para essa comparação. Não foi encontrada configuração oficialmente suportada que corrija esta divergência mantendo App Router e o caso original. Mudar para Pages Router, criar rotas artificiais ou desabilitar regra não é solução equivalente.

[PR #94556](https://github.com/vercel/next.js/pull/94556), consultado via API: OPEN, merged:false. Descreve a mesma divergência e corrige ainda parseUrlForAppDir chamando indevidamente parseUrlForPages ao descer diretórios. Inclui suporte a pageExtensions, escopo maior que o necessário aqui. Outros resultados #100729/#97909/#99219 também estavam abertos e tratam extensões; não comprovam release corrigida. Consulta da release GitHub v16.5.1 retornou 404; a publicação npm e comparação anteriores continuam evidência válida, sem inferir inexistência do pacote.

### Alternativas e recomendação

| Opção | Benefício | Custo/limite | Avaliação |
|---|---|---|---|
| A — configuração suportada | Evitaria manutenção própria | rootDir/pagesDir não alteram a normalização; nenhuma solução documentada encontrada para a fixture | Não recomendar como correção comprovada |
| B — outra regra específica Next | Verifica parser, plugin, escopo e propagação de falha sem patch | Não comprova detecção de links internos; exige revisão humana explícita do caso experimental | Recomendada para este recorte |
| C — patch pnpm | Pode restaurar cobertura da regra de navegação | Manter código de terceiro, regressões, patch/lock e remoção futura; normalização isolada não cobre todos os defeitos | Reservar se cobertura dessa regra for exigida agora |
| D — esperar upstream | Evita patch próprio | Sem data garantida; posterga demonstração do plugin | Válida se não aceitar B nem custo de C |

Objetivo original da Foundation: integração funcional do plugin e falha propagada por defeito real, com qualidade existente preservada. Main Spec e deltas não exigem uma regra Next nominal; o Design escolheu no-html-link-for-pages como fixture. Logo B pode cumprir o objetivo com menor manutenção, mas não está automaticamente aprovada. Não editar o cenário vigente acima nesta atividade; após decisão, registrar substituição prospectiva explicitamente, preservando toda evidência de falso negativo.

Proposta B: @next/next/no-sync-scripts, documentada em [No Sync Scripts](https://nextjs.org/docs/messages/no-sync-scripts). Fonte publicada 16.5.0 inspecionada em memória: reporta elemento script com src sem async/defer. Propor negativo TSX <script src="/fixture.js" /> e positivos com async, defer e componente Script de next/script. Apenas análise estática, sem carregar script/rede ou acrescentar scripts à página do produto. Exigir ruleId específico e exit 1, não aceitar falha por outra regra; validar a severidade efetiva em print-config e correção exit 0. Se preset exigir escolha explícita de severidade, propô-la para aprovação antes de implementar, sem usar warning como aprovação artificial.

Manter no-html-link-for-pages habilitada conforme preset, conhecida como cobertura incompleta, sem afirmar correção. Preservar link apropriado em revisões de código e futuros testes de navegação; não ampliar páginas do produto para contornar lint. A nova fixture, print-config web/API/root, negativo Hooks, checkJs, negativo root e agregado continuam necessários. Nenhuma regra, verificação financeira, segurança de aplicação ou contrato HTTP é removido por essa proposta.

### Patch: alternativa contingente, não recomendado nesta etapa

Nenhum diff de patch foi aprovado ou aplicado. Caso C seja escolhida, preparar diff revisável no pacote exato 16.5.0 após avaliar conjuntamente normalização de URL e recursão App Router. O candidato normalizeURL(normalizeAppPath(url)) trata o caso simples, mas não é garantia para rotas aninhadas/dinâmicas/grupos ou escapes regex. Não transplantar todo o PR sem revisão nem modificar node_modules diretamente.

Ajuda da versão instalada pnpm 11.13.0 consultada somente por leitura: `pnpm patch <pkg>@<version> --edit-dir <dir>` prepara cópia editável; `pnpm patch-commit <dir> --patches-dir <dir>` gera patch. Proposta futura em workspace temporário: patch do pacote exato, registro patchedDependencies, arquivo patches e lockfile próprios; validar caminho/hash gerados e instalação frozen em cópia limpa com o mesmo patch, também em CI. Não usar overrides/packageExtensions/force para ocultar peers. Manifest de dependências mantém a versão exata, mas resolução passa a identificar o patch; lockfile não pode permanecer artificialmente anterior. No produto, esses arquivos e CI/evidências precisariam de autorização separada. Licença MIT: preservar avisos/licença; documentar alteração local. Rollback remove registro/patch e regenera lock somente sob autorização, restabelecendo o bloqueio conhecido. Remover patch apenas quando release oficial aprovada passar pela mesma suíte sem patch, com revisão de dependências e frozen. Nenhum fork permanente proposto.

### Regressões propostas, não executadas nesta revisão

| Caso | Resultado esperado da regra de navegação após eventual correção |
|---|---|
| <a> para rota existente /about e /about/ | Diagnóstico no-html-link-for-pages em ambos |
| Link de next/link para mesmas rotas | Sem diagnóstico dessa regra |
| URL externa https://example.invalid/about e //example.invalid/about | Sem diagnóstico dessa regra |
| <a href="/"> com raiz existente | Diagnóstico; preservar comportamento já correto |
| /about?x=1, /about#section, /about/?x=1#section | Diagnóstico equivalente ao caminho interno |
| Fragmento local #section | Sem falso positivo de navegação entre páginas |
| app/blog/[slug]/page.tsx e href /blog/post, com/sem barra | Diagnóstico para destino interno; testar padrão gerado e CLI real |
| Rotas aninhadas, route groups e src/app | Descoberta correta sem segmento page/grupo na URL pública |
| rootDir relativo/absoluto obtido dinamicamente em monorepo | Mesmo conjunto descoberto; sem caminho de máquina versionado |
| Pages Router de controle | Não regredir cobertura existente; não substituir App Router para passar |

basePath, rewrites e extensões customizadas não são usados no projeto; documentar como limites e acrescentar casos se o patch passar a tratá-los, sem prometer suporte universal. Uma URL inexistente não serve como único negativo da regra baseada em descoberta de rotas. Comparação antes/depois: mesmos manifests/fontes/config/Node e fixtures, processo ESLint novo para evitar cache de diretórios, registrar hashes e ruleId. Antes, manter evidência da falta de diagnóstico para /about; depois, exigir diagnóstico para a mesma fixture e preservar todos os positivos. Se qualquer caso necessário falhar, não concluir correção nem reduzir o teste. Para B, os mesmos princípios valem para script síncrono/async/defer; a suíte de navegação é diagnóstico conhecido, não alegada aprovada.

### React Hooks preservado

TS2322 vinha da incompatibilidade estrutural de configs.flat aninhado com o tipo Plugin aceito por defineConfig, não de falha comprovada das regras. Registro {meta: hooks.meta, rules: hooks.rules} retém as mesmas referências, identidade === conferida; presets de regras são compostos explicitamente. checkJs exit 0 e negativo condicional rules-of-hooks exit 1 já comprovados no relatório. Sem casts/any/supressões. Limite: não expõe o catálogo configs inteiro pelo objeto registrado; não prova todos os comportamentos/hooks futuros nem dispensa retestar atualizações. Regras Next/Hooks restritas à web; root/API preservados.

### Segurança e retomada

Consulta de 08/12/2026 ao [anúncio Node](https://nodejs.org/en/blog/vulnerability/december-2026-security-releases): continua previsão de releases em ou após 09/12, severidade máxima HIGH para linha 24, sem versão/CVEs divulgados. Índice oficial dist ainda lista 24.23.0 (30/11) como 24 mais recente. Nenhuma nova versão corrigida publicada foi encontrada; não atualizar runtime nem declarar o anúncio resolvido. Antes de executar nova rodada, reconsultar. Se publicada correção, apresentar versão exata, Corepack incluído, engines/guards/local/CI e evidências impactadas para aprovação. Esta proposta documental não libera automaticamente a retomada.

## Decisão vigente — alternativa B aprovada em 2026-12-08

Usuário aprovou explicitamente a revisão do caso negativo experimental. Esta decisão substitui prospectivamente a exigência de usar no-html-link-for-pages como prova negativa da integração Next na tarefa 1.2, inclusive o item 6 do plano revisado anterior. Os trechos anteriores de proposta pendente e o negativo original são registros históricos; não foram apagados nem convertidos em testes aprovados.

Caso vigente para futura execução: fixture TSX web com `<script src="/fixture.js" />`, exigindo diagnóstico `@next/next/no-sync-scripts` e exit 1. Positivos correspondentes: `<script src="/fixture.js" async />`, variante defer e componente Script importado de next/script, sem diagnóstico dessa regra e lint válido. Usar somente análise estática, sem servir/baixar o script nem incluir conteúdo no produto. Conferir a severidade efetiva e ruleId; uma falha causada por outra regra não satisfaz o negativo. Restaurar a fixture e repetir o positivo. Se a configuração efetiva não fornecer o comportamento esperado, investigar sem desabilitar verificações.

Manter no-html-link-for-pages habilitada conforme preset, com falso negativo conhecido e sem alegar correção ou cobertura equivalente. Não há patch, atualização para 16.5.1 ou fork aprovado. A suíte de navegação proposta para eventual correção permanece referência de diagnóstico, não novo requisito de implementação do produto nem prova concluída.

Preservar registro Hooks `{meta: hooks.meta, rules: hooks.rules}`, identidade das regras, checkJs/strict, versões aprovadas, peers/engines estritos, scopes web/API/root e negativo root. Permanecem todos os demais critérios do experimento: instalação/frozen, builds reais, ESM/DI/metadados, testes de JS compilado sem dist obsoleto, HTTP, configuração, logs, sinais/limpeza, agregado e propagação de falhas. Specs, Main Specs e Tasks não precisam mudar para essa escolha de fixture e permanecem intactos.

A aprovação desta alternativa é documental; a retomada do experimento revisado ainda requer autorização explícita. Antes de executar, reconsultar avisos oficiais do runtime conforme plano; nenhum estado de segurança novo foi inferido nesta aprovação. Progresso 1/12; tarefa 1.2 não marcada.

## Manutenção adicional aprovada — 2026-12-15

Node 24.24.0/Corepack 0.37.0 substituem a referência operacional 24.23.0/0.36.0. [Release oficial](https://nodejs.org/en/blog/release/v24.24.0) de segurança e [manifesto incluído](https://raw.githubusercontent.com/nodejs/node/v24.24.0/deps/corepack/package.json) sustentam a seleção. Piso engines >=24.24.0 <25; pnpm 11.13.0, dependências, lockfile, SHAs e políticas preservados. Aprovação abrangeu instalação NVM, shims/cache Corepack, oito arquivos e verificações locais; não abrange 2.1 nem repetição do experimento Nest/Next.

NVM confirmou checksum; versions/exec/frozen, três gates root e OpenSpec strict passaram. Fixture isolada rejeitou Node 24.23.0. Preservados alias default e instalações anteriores. CI remoto e revalidação conjunta dos apps no runtime novo continuam pendentes. Task 1.2 permanece como evidência histórica, 2/12; nenhuma checkbox nova. Detalhes no relatório. Recuperação deve restaurar somente o delta desta manutenção a partir das cópias prévias, preservando alterações humanas; runtimes antigos não ficam liberados para desenvolvimento por existirem como recuperação administrativa.
