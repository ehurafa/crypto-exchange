# CryptoExchange

Plataforma planejada de negociação **exclusivamente simulada** de criptoativos, com dados reais de mercado sujeitos à validação e licença. Objetivo: produto funcional e case de engenharia fullstack, acompanhado de aprendizado de back-end.

## Estado real

Product Discovery encerrado: 25 decisões/subdivisões consolidadas. Workspace Foundation em implementação incremental: contrato de instalação, qualidade estática e orquestração na raiz; CI remoto comprovado nos commits registrados; revisão final, nova execução remota do estado final e integração ainda pendentes. Aplicações não foram criadas. Não há funcionalidade do produto implementada.

## Ambiente e instalação do workspace

Referência: Node.js 24.15.0 (`.node-version`); faixa suportada `>=24.15.0 <25`; pnpm 11.13.0 (`packageManager`); Corepack 0.34.6 para selecionar a distribuição JavaScript do gerenciador. .node-version não troca automaticamente o Node do terminal. Se as versões abaixo divergirem, interrompa o setup e revise o ambiente, sem atualizar globais automaticamente.

Bootstrap aprovado para Bash/Linux/WSL, na raiz do projeto. Execute cada comando conferindo seu resultado; pare ao primeiro erro:

```bash
test "$(node --version)" = "v24.15.0"
test "$(corepack --version)" = "0.34.6"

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

Esperado: pnpm 11.13.0 pelo shim junto ao Node selecionado; exec usa Node 24.15.0 e o mesmo executável do terminal. Corepack lê packageManager e baixa o pacote pnpm no cache; não precisa da localização interna de uma instalação anterior. A versão e a distribuição do gerenciador são aspectos diferentes: o standalone @pnpm/exe observado embute Node 26 e rejeita engines do projeto. Não desative verificações ou amplie a faixa para acomodá-lo.

`corepack enable` cria shims pnpm/pnpx no ambiente Node; `export PATH` dá prioridade a eles somente na sessão. Os perfis do shell não são alterados. Em cada novo terminal, selecione Node 24 e repita a preparação; não suponha que o PATH de uma sessão anterior persistiu. Não executar comandos de instalação global sem autorização própria. Se Corepack 0.34.6 não estiver disponível, interrompa e prepare seu provisionamento separadamente.

Recuperação desta habilitação, quando os shims não existiam antes: `corepack disable --install-directory "$CRYPTO_NODE_BIN" pnpm`, seguido de `export PATH="$CRYPTO_PATH_BEFORE"` e `hash -r`. O cache pode permanecer. Preserve shims preexistentes em outros ambientes; não remova ferramentas alheias.

A estratégia de CI prevista usa setup-node 24.15.0, confere Corepack 0.34.6 e repete seleção, bootstrap e instalação frozen. O workflow .github/workflows/ci.yml está preparado; CI remoto foi comprovado em 06c9446, após cenário negativo e restauração; commits documentais posteriores e o estado final precisam de nova execução remota. Evidências locais, bootstrap com cache Corepack vazio e limitações no [relatório de validação](docs/toolchain/validation-report.md).

package.json declara a raiz privada e versões diretas exatas das ferramentas. pnpm-workspace.yaml define os padrões apps/* e packages/* e políticas estritas de engines/peers, além de saveExact para futuras inclusões. O lockfile único registra resoluções transitivas e integridades: frozen rejeita divergências em vez de atualizar o grafo silenciosamente. Atualizações deliberadas do grafo precisam de escopo autorizado e revisão do diff.

A raiz é o único pacote atual. apps/web, apps/api, packages/ui e packages/contracts são destinos futuros; diretórios e pacotes artificiais não foram criados. Quando existirem consumidores, suas dependências internas usarão workspace:*, sem publicação externa para resolver o monorepo.

TypeScript, lint e formatação estão configurados para os consumidores reais deste incremento. O script check agrega as verificações existentes; não existem scripts build/test/dev de aplicações. .gitignore exclui dependências, saídas e .env; .gitattributes define texto LF sem renormalização retroativa; .editorconfig orienta edição UTF-8/LF e indentação de dois espaços.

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

Após preparar o runtime/Corepack, execute `pnpm check`. O comando `turbo run lint typecheck format:check` agenda três tarefas reais da raiz, registradas como //#lint, //#typecheck e //#format:check em turbo.json. Elas executam os scripts existentes e podem rodar em paralelo. check não é registrado como tarefa, evitando recursão. Não há pacotes filhos ou dependências artificiais entre verificações independentes.

Cada tarefa usa cache:false: toda execução refaz as verificações, sem reutilizar resultados locais ou remotos. Logs/metadados em .turbo podem existir e são ignorados pelo Git; não equivalem a reutilização de resultados. Uma falha de componente produz exit diferente de zero no agregado; outras tarefas concorrentes podem ser interrompidas. O grafo pode ser inspecionado com `pnpm exec turbo run lint typecheck format:check --dry=json`, que não substitui execução real.

O conjunto explícito de format/format:check inclui turbo.json, .github/workflows/ci.yml e CONTRIBUTING.md (13 arquivos). A orquestração não cria testes de produto. Cache futuro exigirá análise de inputs, ambiente, outputs e invalidação; testes de banco/rede não herdam cache automaticamente.

## CI de verificação

O workflow [Workspace checks](.github/workflows/ci.yml) executará em pull_request e push em main. Um job checks usa ubuntu-24.04 hospedado e timeout de 10 minutos para checkout, seleção de Node 24.15.0, conferência de Corepack 0.34.6, bootstrap de pnpm 11.13.0, instalação frozen estrita e pnpm check. Falhas de versões, instalação ou qualidade encerram o job sem ignorar erros. O runner fornece PATH pelo setup-node; não há caminho absoluto da máquina local.

Actions checkout/setup-node estão fixadas por SHA; contents:read é a única permissão concedida e checkout não persiste credenciais. Não há pull_request_target, secrets de produto, deploy, cache de CI ou cache de resultados Turbo. Tokens automáticos do provedor são usados pelas Actions conforme seus defaults, sem configurar credenciais pessoais. Ausência ou divergência de Corepack falha; não há instalação global automática nem desativação de assinaturas.

CI (Continuous Integration) verifica alterações com comandos comuns; CD entregaria/publicaria o produto e está fora deste workflow. Workflow é a definição YAML; trigger é o evento; runner é a máquina efêmera; job agrupa steps; step executa shell ou uma action reutilizável. Checkout disponibiliza o código do evento. Bootstrap prepara o gerenciador antes das dependências. SHA fixa o código da Action, enquanto permissões limitam seu token. Exit code diferente de zero reprova os quality gates. O shell Bash explícito aplica erro imediato/pipefail aos passos.

A validação local confere YAML, comandos e paridade; não executa checkout/setup-node no GitHub nem prova o comportamento do runner. Tarefa 4.2 foi comprovada pelos runs 47244844662, 47244987343 e 47454509465 (sucesso, falha de lint e sucesso após restauração). A revisão integrada local partiu de bbace89; posteriormente, o run 47456025392 aprovou o head 0963bbf. O estado final precisará de nova execução remota antes da integração. Nenhum build de aplicação ou teste financeiro é anunciado.

## Encerramento OpenSpec

A instalação frozen e as verificações integradas foram repetidas em cópia limpa do conteúdo versionado de bbace89, com store reutilizado. O relatório contém a matriz dos oito requisitos e 16 cenários, limitações e gates de encerramento. Aprovação do CI em um SHA não valida automaticamente commits posteriores. Revisão humana, publicação autorizada do estado final, nova execução remota, sincronização/arquivamento autorizados e integração são etapas distintas.

O launcher standalone antigo continua fora da estratégia aprovada: Corepack resolve operacionalmente o runtime do pnpm e o PATH precisa ser preparado em novos terminais. Docker segue pendência independente. Nenhuma aplicação, build de produto ou funcionalidade financeira foi implementada.

Revisão humana aprovada e 12/12 tarefas concluídas. A [spec principal workspace-tooling](openspec/specs/workspace-tooling/spec.md) consolida oito requisitos e 16 cenários; a [mudança histórica](openspec/changes/archive/2026-12-05-workspace-foundation/proposal.md) preserva os cinco artefatos. Não há mudança ativa. Commit/publicação deste encerramento, CI do SHA final, revisão e merge permanecem pendentes; arquivamento não integra a branch à main.
