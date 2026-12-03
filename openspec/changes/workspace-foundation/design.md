# Design

## Context

Ver [motivação e escopo](proposal.md) e [contrato observável](specs/workspace-tooling/spec.md). Base: main em de95df39a4d3d238138da3aee85b3678c3fbb58f, dois commits documentais, sem aplicações, manifests ou lockfile. Decisões #018/#019 e ROADMAP orientam o recorte. Planejamento em 2026-12-02; nenhuma dependência instalada para esta avaliação.

## Goals / Non-Goals

**Goals:** ferramentas da raiz com consumidores reais, instalação controlada e verificações demonstráveis; introdução gradual de pacotes quando surgirem responsabilidades reais.

**Non-Goals:** estrutura física vazia para simular aplicações; abstrações compartilhadas sem consumidor; antecipação de módulos financeiros, testes de aplicações ou do runtime de Next/Nest. Esta configuração não prova segurança ou integridade financeira do produto.

## Decisions

### Estrutura e dependências

Estrutura proposta para a implementação futura (nenhum destes arquivos novos é criado pelo planejamento):

```text
package.json                 # raiz privada, ferramentas e scripts
pnpm-workspace.yaml          # apps/* e packages/*; políticas de instalação
pnpm-lock.yaml               # único, gerado pela versão aprovada
.node-version                # runtime de referência
.gitignore                   # dependências, saídas, cache e secrets locais
.gitattributes               # texto LF; sem renormalizar histórico
.editorconfig                # UTF-8, LF, newline final, indentação
tsconfig.base.json          # opções strict realmente consumidas
tsconfig.json               # projeto das configurações executáveis
eslint.config.mjs           # lint flat config
prettier.config.mjs         # opções de formatação tipadas por JSDoc
.prettierignore              # arquivos gerados
turbo.json                  # tarefas reais da raiz
.github/workflows/ci.yml
README.md                    # atualizar execução e estrutura
CONTRIBUTING.md              # atualizar comandos e estado histórico
SESSION.md                   # estado real da implementação
docs/toolchain/validation-report.md  # criar somente com execução real
docs/evidence/index.md       # referenciar esse relatório
```

apps/web, apps/api, packages/ui e packages/contracts permanecem somente convenções documentadas para mudanças futuras. Não criar seus diretórios, .gitkeep ou manifests nesta Foundation. O grafo inicial tem somente a raiz privada e dependências de ferramentas. Futuras relações internas usarão `workspace:*`, declaradas pelo consumidor, sem imports por caminhos privados e sem depender de publicação externa. Pacotes de configuração só quando houver reutilização real; por ora dois tsconfigs na raiz permitem separar política strict do contexto Node das ferramentas.

Alternativa: criar packages/config e aplicações mínimas já agora demonstraria um grafo maior, mas anteciparia a Application Foundation e criaria consumidores artificiais. Um único gerenciador e lockfile evitam resolução divergente por npm/yarn.

### Versões candidatas e compatibilidade documental

| Ferramenta | Versão candidata | Evidência e limite |
|---|---|---|
| Node.js | 24.15.0 | Observado localmente; referência exata em .node-version/CI; engines do projeto >=24.15.0 <25 |
| pnpm | 11.13.0 | Observado; pacote declara Node >=22.13; packageManager exato |
| Turborepo | 2.11.13 | Manifest sem engines/peers declarados; binário/plataforma e execução ainda precisam de prova |
| TypeScript | 6.0.3 | Engine >=14.17; dentro do peer de typescript-eslint |
| ESLint | 10.16.0 | Node ^20.19.0 ou ^22.13.0 ou >=24 |
| @eslint/js | 10.0.1 | Mesma faixa de Node; peer eslint ^10.0.0 |
| typescript-eslint | 8.74.0 | ESLint ^8.57/^9/^10; TypeScript >=4.8.4 <6.1.0; Node ^18.18/^20.9 ou >=21.1 |
| Prettier | 3.10.1 | Node >=14 |
| @types/node | 24.19.4 | Tipos da linha 24 para configs Node; undici-types >=7.24.0 <7.24.7 transitivo |

Dependências diretas serão exatas, sem ^/~, em devDependencies. TypeScript tem licença Apache-2.0; demais pacotes da tabela, exceto runtime Node, declaram MIT nos metadados consultados. Licenças transitivas e scripts de instalação serão inspecionados ao resolver o grafo. Não habilitar execução irrestrita de scripts de dependências; necessidade concreta deve ser justificada.

TypeScript 7.0.2 apareceu como latest no registro, mas viola o peer <6.1.0: não é candidato desta combinação. Jiti é peer opcional do ESLint; configurações .mjs dispensam adicioná-lo sem uso. Tipos Node de minor posterior ao runtime não garantem existência de APIs novas: usar somente APIs disponíveis em 24.15.0 e verificar a execução. Compatibilidade de Next/Nest/Prisma não foi avaliada por esta matriz.

Fontes primárias consultadas em 2026-12-02, metadados lidos sem instalar pacotes:

- [pnpm 11.13.0](https://registry.npmjs.org/pnpm/11.13.0), [Turbo 2.11.13](https://registry.npmjs.org/turbo/2.11.13), [TS 6.0.3](https://registry.npmjs.org/typescript/6.0.3).
- [ESLint 10.16.0](https://registry.npmjs.org/eslint/10.16.0), [@eslint/js 10.0.1](https://registry.npmjs.org/@eslint/js/10.0.1), [typescript-eslint 8.74.0](https://registry.npmjs.org/typescript-eslint/8.74.0).
- [Prettier 3.10.1](https://registry.npmjs.org/prettier/3.10.1), [@types/node 24.19.4](https://registry.npmjs.org/@types/node/24.19.4).

Refinamento operacional aprovado após o incremento 1: o standalone @pnpm/exe local embute Node 26 e rejeita a faixa aprovada. Adotar Corepack 0.34.6, compatível com Node 24.15.0, para obter a distribuição JavaScript oficial pnpm 11.13.0 a partir de packageManager. Usar shims junto ao Node selecionado e precedência de PATH explícita na sessão; procedimento portátil no README. Não depender do caminho absoluto interno usado no diagnóstico. Não alterar perfis de shell ou instalar/atualizar ferramentas globais automaticamente.

Alternativas avaliadas: instalação npm global adiciona gestão de prefixo/PATH; bootstrap npm isolado adiciona diretório e manutenção; chamada interna anterior não é portátil. Corepack já disponível reduz preparação adicional e vincula a seleção ao contrato do projeto. Sua adoção implica cache/download e criação de shims, autorizados especificamente. Manter verificação de integridade/assinatura. Compatibilidade do bootstrap local agora comprovada no relatório; CI permanece documental.

### Instalação e lockfile

Raiz com private:true, packageManager pnpm@11.13.0 e engines definidos. pnpm-workspace.yaml reserva apps/* e packages/* e declara engineStrict/strictPeerDependencies/saveExact. Conferir leitura dessas opções na versão instalada antes de usá-las; a documentação online de pnpm 11 redirecionou para documentação atual, portanto não prova sozinha suporte histórico de opções. Não adicionar opções de seleção/download automático de runtime ou gerenciador.

Gerar o primeiro lockfile somente na implementação autorizada; inspecionar resoluções, integridades, peers, licenças e eventuais builds. Depois usar `pnpm install --frozen-lockfile --strict-peer-dependencies` em instalação limpa e CI. Verificar que manifest/lockfile não mudam. Um lockfile fixa resoluções; não garante disponibilidade do registro, ausência de vulnerabilidades nem repetição bit a bit de todo ambiente. Registrar plataforma/runtime e reavaliar versões antes da instalação; mudanças de combinação exigem explicação, sem substituição silenciosa.

### TypeScript, lint e formatação

Base com strict:true e noEmit para esta etapa. Projeto root usa allowJs/checkJs, module/moduleResolution NodeNext, target ES2022 e types node; inclui explicitamente eslint.config.mjs e prettier.config.mjs. As configurações são código real e serão verificadas, sem criar arquivo TypeScript fictício. JSDoc com os tipos exportados das ferramentas detecta opções incorretas. Opções específicas de framework/decorators ficam para Application Foundation. Não usar skipLibCheck/any/supressões para esconder incompatibilidades.

ESLint flat config em .mjs usa @eslint/js para os arquivos reais e regras recommended de typescript-eslint limitadas a arquivos TS futuros; não anunciar lint TS de aplicações nem habilitar análise type-aware sem projeto consumidor. Prettier tem configuração separada; não adicionar plugin ESLint de formatação. Conjunto explícito de formatação: novos manifests/configs formatáveis, ci.yml e documentação modificada nesta implementação (README, CONTRIBUTING, SESSION, validation-report e índice de evidências). Não executar prettier sobre toda a baseline ou sobre os originais das decisões. Excluir lockfile gerado, node_modules, .git e .turbo. Documentar o conjunto exato nos scripts finais.

### Scripts e grafo de tarefas

| Script | Trabalho real |
|---|---|
| lint | ESLint nos dois arquivos .config.mjs, sem cache |
| typecheck | tsc -p tsconfig.json --noEmit |
| format:check | Prettier --check no conjunto explícito |
| format | Prettier --write no mesmo conjunto, somente por ação explícita |
| check | turbo run lint typecheck format:check |

Registrar `//#lint`, `//#typecheck` e `//#format:check` como tarefas root, cada uma cache:false. O script check não é registrado como tarefa root nem chamado por componentes: isso evita recursão. Não existe dependência artificial entre verificações independentes. `turbo run lint typecheck format:check --dry=json` deverá demonstrar três tarefas root, seguido de execução real. Nenhum build/test/dev vazio será adicionado.

Workspaces resolve pacotes; Turbo ordena e executa tarefas desses pacotes. O grafo de dependências internas crescerá na Application Foundation; a existência de um glob não cria um pacote. [Registro de tarefas root](https://turborepo.dev/docs/crafting-your-repository/configuring-tasks#registering-root-tasks) é suportado documentalmente; o caso concreto sem pacotes filhos precisa ser executado.

Cache local de tarefas desativado inicialmente: custo pequeno e evidência explícita de execução. Cache remoto e cache de CI também desativados. Posterior ativação exige inputs, ambiente e outputs completos e teste de invalidação; tarefas de banco/rede não herdam cache sem análise. Store normal do gerenciador não equivale a cache de resultado de teste. Alternativa de shell sequencial é mais simples, mas não exercita a orquestração aprovada; Turbo permanece mínimo, sem pacotes de demonstração.

### CI e Git

Workflow futuro em ubuntu-24.04 hospedado, pull_request e push em main, com permissions contents:read, timeout e sem secrets de produto/deploy. Checkout sem persistir credenciais; setup-node com 24.15.0 e cache automático desativado. Conferir Corepack 0.34.6, habilitar shims pnpm e executar `COREPACK_DEFAULT_TO_LATEST=0 corepack install`; conferir versões/runtime, instalar frozen e executar verificações existentes naquele incremento. Falta de Corepack ou versão divergente deve falhar, sem instalação global automática. Nenhuma execução remota foi realizada nesta revisão.

Revisão explicitamente aprovada: substituir o bootstrap anteriormente previsto com pnpm/action-setup pelo Corepack, alinhando seleção local e CI. Não criar workflow neste incremento. Sem pull_request_target, continue-on-error ou cache indiscriminado. Manter as Actions restantes fixadas:

| Action | Tag candidata | SHA |
|---|---|---|
| actions/checkout | v7.0.1 | 3d3c42e5aac5ba805825da76410c181273ba90b1 |
| actions/setup-node | v7.2.0 | 8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce |

Referências: [Corepack 0.34.6](https://github.com/nodejs/corepack/tree/v0.34.6), [configuração de seleção do pnpm](https://github.com/nodejs/corepack/blob/v0.34.6/config.json), [checkout](https://github.com/actions/checkout/releases/tag/v7.0.1), [setup-node](https://github.com/actions/setup-node/releases/tag/v7.2.0). O runtime da Action não substitui a verificação do Node que executa as tarefas.

.gitignore protege .env e variações (permite exemplo futuro), dependências, saídas e caches. .gitattributes/.editorconfig padronizam texto sem executar renormalização em massa. Não mudar identidade/configuração global do Git, hooks, remotes ou proteção de main. GitHub Actions valida o checkout: não constitui deploy nem prova regras financeiras ainda inexistentes.

### Verificação, evidências e aprendizado

Não criar suíte que apenas espelha JSON/YAML. Executar: versões/runtime efetivos; instalação frozen limpa; mismatch controlado de manifest/lockfile; grafo Turbo e propagação de erro; lint/typecheck com defeitos temporários e restauração; formatação sem escrita e correção delimitada; diff final. Experimentos negativos em cópia temporária isolada dos arquivos reais, sem pacote artificial persistente e sem deixar defeitos na árvore. Registrar comandos exatos, códigos de saída, trechos úteis, versões e limitações em docs/toolchain/validation-report.md e referenciá-lo no índice. Não deixar a única evidência em /tmp.

CI remoto é gate de conclusão do requisito CI, dependente de autorização Git separada. Execução local e inspeção YAML não o substituem. Revisão humana do plano precede implementação; revisão do diff/evidências precede commits autorizados. TDD será aplicado quando houver comportamento de código relevante; aqui os cenários positivos/negativos das ferramentas fornecem a verificação proporcional.

## Risks / Trade-offs

- [Versões documentalmente compatíveis falharem juntas] → instalação e testes controlados; não ignorar peers.
- [Node embutido do pnpm divergir do runtime do projeto] → comprovar seleção de runtime antes da instalação; bloquear apenas a etapa afetada se necessário.
- [Configurações verificadas produzirem falsa confiança] → explicitar arquivos reais analisados e ausência de aplicações/testes financeiros.
- [Turbo não executar tarefas root como esperado] → conferir grafo e falha; não criar pacotes fictícios para contornar.
- [Formatação/Git alterar histórico] → conjunto explícito e revisão do diff, sem renormalização.
- [CI ainda não disponível] → registrar pendência e não marcar requisito como comprovado.

## Migration Plan

Após aprovação explícita: confirmar ambiente e gates; introduzir manifests/políticas; instalar e registrar lockfile; adicionar verificações; orquestrar; preparar CI; documentar e verificar. A mudança é aditiva, sem migração de dados. Reversão futura consiste em retirar somente os arquivos/trechos introduzidos, após autorização e preservação de alterações humanas; não executar reset/clean destrutivo. Commit de planejamento pode ser revisado separadamente; commits de implementação em blocos coesos após suas verificações, sempre com autorização Git específica.

## Readiness

Escopo, abordagem e critérios estão definidos. Runtime efetivo, leitura das opções, instalação conjunta e bootstrap Corepack local foram verificados no incremento 1 e seu refinamento operacional; tarefas de qualidade/orquestração e runner remoto permanecem pendentes. São verificações delimitadas da implementação, sem requerer spike separado agora. DoR completa depende de revisão das specs e autorização humana; planejamento validado não concede permissão de implementação. Docker/licenciamento/valores financeiros não bloqueiam este recorte, mas continuam pendentes nas etapas dependentes.
