# Validação da Workspace Foundation — incremento 1

Data: 2026-12-02 (America/Sao_Paulo). Executor: agente Codex; revisão humana pendente. Branch feat/workspace-foundation, origem de95df39a4d3d238138da3aee85b3678c3fbb58f, com planejamento e SESSION previamente não commitados. Escopo autorizado: tarefas 1.1–1.3; sem qualidade, orquestração ou CI. Relatório público sanitizado; mantido no repositório, sem prazo de retenção numérico inventado.

## Runtime e tarefa 1.1

| Comando / contexto                                                                        | Resultado observado                                                                                     |
| ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| node --version                                                                            | v24.15.0; exit 0                                                                                        |
| node -p process.execPath                                                                  | Node do NVM, caminho termina em .nvm/versions/node/v24.15.0/bin/node; exit 0                            |
| pnpm --version                                                                            | 11.13.0; exit 0                                                                                         |
| pnpm exec node --version e pnpm exec node -p process.execPath na raiz sem manifest        | ERR_PNPM_RECURSIVE_EXEC_NO_PACKAGE; exit 1                                                              |
| Mesmos exec e script probe em diretório temporário com engines >=24.15.0 <25              | Launcher @pnpm/exe rejeita com ERR_PNPM_UNSUPPORTED_ENGINE; Expected >=24.15.0 <25, Got v26.0.0; exit 1 |
| pnpm config get engineStrict / strictPeerDependencies / saveExact no diretório temporário | true para cada opção; exit 0                                                                            |
| node <distribuição instalada>/dist/pnpm.mjs --version                                     | 11.13.0; exit 0                                                                                         |
| node <distribuição instalada>/dist/pnpm.mjs exec node --version                           | v24.15.0; exit 0, usando store temporário isolado                                                       |
| Mesma invocação com exec node -p process.execPath                                         | Mesmo executável Node 24 do terminal; exit 0                                                            |
| Mesma invocação com run probe                                                             | version v24.15.0 e mesmo execPath; exit 0                                                               |

Procedimento reproduzível: TemporaryDirectory fora do repositório contendo manifest privado com engines.node `>=24.15.0 <25`, packageManager `pnpm@11.13.0` e script `probe: node -p "JSON.stringify({version:process.version,execPath:process.execPath})"`; workspace com engineStrict/strictPeerDependencies/saveExact:true. Executar as variantes acima; diretório removido ao encerrar. Nenhum pacote de demonstração foi adicionado ao workspace.

O runtime interno do launcher standalone é 26; o mesmo código JavaScript do pnpm executado explicitamente por Node 24 aceita a política e executa scripts com 24.15.0. Nenhum global foi alterado ou reinstalado. Esta invocação explícita será usada no incremento; o launcher padrão continua incompatível e não foi declarado corrigido. Não foi alargada a faixa de engines.

Limites do diagnóstico: a primeira invocação JavaScript encontrou ERR_SQLITE_ERROR ao acessar store externo ao sandbox; repetição com store temporário gravável passou. Uma consulta automática de atualização falhou por rede restrita, sem impedir o probe. Isso não comprova instalação de dependências. O pnpm pode iniciar verificação/instalação automática antes de exec/run; no diagnóstico o manifest não tinha dependências.

## Dependências antes da instalação

Metadados oficiais consultados em https://registry.npmjs.org/<pacote>/<versão>, sem usar latest ou instalar para inspecionar:

| Pacote            | Versão  | Engine Node                   | Peers relevantes                       | Licença    |
| ----------------- | ------- | ----------------------------- | -------------------------------------- | ---------- |
| pnpm              | 11.13.0 | >=22.13                       | nenhum                                 | MIT        |
| turbo             | 2.11.13 | não declarada                 | nenhum                                 | MIT        |
| typescript        | 6.0.3   | >=14.17                       | nenhum                                 | Apache-2.0 |
| eslint            | 10.16.0 | ^20.19.0 ou ^22.13.0 ou >=24  | jiti opcional                          | MIT        |
| @eslint/js        | 10.0.1  | mesma de ESLint               | eslint ^10.0.0 opcional                | MIT        |
| typescript-eslint | 8.74.0  | ^18.18.0 ou ^20.9.0 ou >=21.1 | eslint ^8.57/^9/^10; TS >=4.8.4 <6.1.0 | MIT        |
| prettier          | 3.10.1  | >=14                          | nenhum                                 | MIT        |
| @types/node       | 24.19.4 | não declarada                 | nenhum                                 | MIT        |

Nenhum pacote direto consultado declara preinstall/install/postinstall. Turbo distribui binários opcionais por plataforma, incluindo @turbo/linux-64; execução nativa precisa ser validada, sem confundir sua versão com comprovação de orquestração. Jiti não é necessário neste incremento. pnpm não será adicionado como devDependency: é gerenciador já disponível. As sete ferramentas constituem o grafo de instalação previsto na tarefa 1.3; suas configurações/comportamentos ficam para os incrementos seguintes. Licenças transitivas, integridade do lockfile e scripts serão conferidos após resolução sem executar scripts de instalação não revisados.

## Contrato do workspace — tarefa 1.2

Criados package.json, pnpm-workspace.yaml, .node-version, .gitignore, .gitattributes e .editorconfig; README atualizado. Manifest privado com sete versões diretas exatas, packageManager pnpm@11.13.0 e engines >=24.15.0 <25. Sem scripts fictícios, aplicações ou pacotes filhos.

Verificações executadas: config get engineStrict/strictPeerDependencies/saveExact na raiz retornou true (exit 0); parse JSON e inventário conferiram sete dependências e ausência de apps/packages; git check-ignore --no-index confirmou exclusão de node_modules, .turbo, dist, coverage, .env e .env.local; .env.example não ignorado (exit 1 esperado); git check-attr text eol -- package.json retornou text:auto/eol:lf. Não houve renormalização, staging ou alteração de configuração global.

## Instalação e verificações — tarefa 1.3

Instalação inicial: `node "$PNPM_CLI" install --ignore-scripts --strict-peer-dependencies`, exit 0; sete versões aprovadas instaladas, 102 pacotes adicionados. Scripts de instalação foram desativados somente na primeira resolução para inspeção, não para suprimir engines/peers. Inspeção posterior de 102 manifests únicos instalados: nenhum preinstall/install/postinstall; licenças declaradas {"MIT": 75, "BSD-2-Clause": 6, "ISC": 5, "Apache-2.0": 13, "BlueOak-1.0.0": 2, "BSD-3-Clause": 1}. Nenhuma aprovação irrestrita de scripts. A inspeção de licenças é de metadados, não parecer jurídico nem auditoria de segurança integral. Binário @turbo/linux-64 presente; `node_modules/.bin/turbo --version` retornou 2.11.13.

PNPM_CLI nesta execução aponta para `$HOME/.local/share/pnpm/store/v11/links/@pnpm/exe/11.13.0/e3baadde13625000e6c5b70406ca7a6869b3a2e94bb8bebfdf35596439289272/node_modules/@pnpm/exe/dist/pnpm.mjs`. Esse caminho é específico desta máquina, não um contrato portátil.

### frozen-root

Comando: `node "$PNPM_CLI" install --frozen-lockfile --strict-peer-dependencies`; exit 0.

```text
Already up to date
Done in 34ms using pnpm v11.13.0
```

### frozen-clean-copy

Comando: `node "$PNPM_CLI" install --frozen-lockfile --strict-peer-dependencies`; exit 0.

```text
✓ Lockfile passes supply-chain policies (verified 1m ago)
Lockfile is up to date, resolution step is skipped
Progress: resolved 1, reused 0, downloaded 0, added 0
Packages: +102
++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
Progress: resolved 102, reused 0, downloaded 100, added 100
Progress: resolved 102, reused 0, downloaded 102, added 102, done

devDependencies:
+ @eslint/js 10.0.1
+ @types/node 24.19.4
+ eslint 10.16.0
+ prettier 3.10.1
+ turbo 2.11.13
+ typescript 6.0.3
+ typescript-eslint 8.74.0

Done in 1.5s using pnpm v11.13.0
```

### negative-lock-mismatch

Comando: `node "$PNPM_CLI" install --frozen-lockfile --strict-peer-dependencies`; exit 1.

```text
✓ Lockfile passes supply-chain policies (verified 1m ago)
[ERR_PNPM_OUTDATED_LOCKFILE] Cannot install with "frozen-lockfile" because pnpm-lock.yaml is not up to date with <ROOT>/package.json

Note that in CI environments this setting is true by default. If you still need to run install in such cases, use "pnpm install --no-frozen-lockfile"

  Failure reason:
  specifiers in the lockfile don't match specifiers in package.json:
* 1 dependencies are mismatched:
  - prettier (lockfile: 3.10.1, manifest: 3.10.0)
```

### negative-engine

Comando: `node "$PNPM_CLI" install --frozen-lockfile --strict-peer-dependencies`; exit 1.

```text
[ERR_PNPM_UNSUPPORTED_ENGINE] Unsupported environment (bad pnpm and/or Node.js version)

Your Node version is incompatible with "<temporário>".

Expected version: >=99
Got: v24.15.0

This is happening because the package's manifest has an engines.node field specified.
To fix this issue, install the required Node version.
```

### negative-peer

Comando: `node "$PNPM_CLI" install --lockfile-only --offline --strict-peer-dependencies --ignore-scripts`; exit 1.

```text
✓ Lockfile passes supply-chain policies (verified 1m ago)
Progress: resolved 1, reused 0, downloaded 0, added 0
Progress: resolved 107, reused 0, downloaded 0, added 0, done
[ERR_PNPM_PEER_DEP_ISSUES] Unmet peer dependencies

✕ unmet peer typescript
  Installed: 6.0.3
  Wanted:
    >=99:
      typescript-eslint@8.74.0
hint: To disable failing on peer dependency issues, add the following to pnpm-workspace.yaml in your project root:

  strictPeerDependencies: false
```

Método: cópia de manifest/workspace/lockfile para TemporaryDirectory sem node_modules, usando store normal já populado (não comprova instalação sem cache/rede). Hashes dos três arquivos preservados após frozen na cópia e na raiz. Negativos: trocar prettier 3.10.1 por 3.10.0 apenas na cópia; restaurar manifest e exigir engine>=99; restaurar e apontar typescript-eslint para cópia temporária de seu manifest com peer typescript>=99 e scripts removidos. A rejeição ocorreu pelo motivo esperado em cada caso, sem force ou relaxamento de peers. Temporários removidos ao encerrar. Nenhuma dependência aprovada teve sua versão alterada na raiz.

Hashes SHA-256 finais:

- `package.json`: `4059e52a39b4032ca5746420b29dd359bd9458e11d7f449d54596046224025ca`
- `pnpm-workspace.yaml`: `e64339f1a9ab710dcf19c88e76268465238a10e9703f4373c356251cd05345bb`
- `pnpm-lock.yaml`: `fe59394710462476a15b1a57ab6abd168b12fa557619b48a62a161f028aa7172`

## Fechamento do incremento

`node "$PNPM_CLI" list --depth 0 --json` confirmou as sete versões diretas exatas. Primeira consulta no sandbox falhou com ERR_SQLITE_ERROR; repetida com acesso ao store, passou (exit 0). Não confundir restrição de acesso do executor ao store com incompatibilidade das dependências.

`openspec validate workspace-foundation --type change --strict --json`: valid:true, issues:[], exit 0. Instruções Apply: 3/12 tarefas concluídas, nove pendentes. `git diff --check`: exit 0. Regras e cenários dos incrementos seguintes não foram considerados comprovados.

Limitação operacional remanescente: o `pnpm` standalone padrão continua rejeitando engines. Esta entrega funciona com a invocação JavaScript explícita descrita acima; nenhuma correção global está incluída. A abordagem mantém versões e política aprovadas, mas o caminho local não é portátil. Reavaliar instalação/seleção normal do gerenciador em atividade autorizada se desejado.

Os hints de relaxamento de peers impressos nos logs negativos não foram seguidos. A mensagem de políticas de supply chain do pnpm é saída da ferramenta, não comprovação de auditoria integral de segurança. Nenhum script de qualidade, config TypeScript/ESLint/Prettier/Turbo ou workflow CI foi criado neste incremento.

Entrega pronta para revisão do incremento e eventual versionamento autorizado, com a limitação do launcher explícita. Próximo incremento: 2.x, sob nova autorização. Mensagem candidata: `chore(workspace): establish dependency and runtime foundation`. Nenhum staging/commit/push executado.

## Resolução operacional com Corepack — 2026-12-02

Estratégia aprovada pelo usuário. Corepack 0.34.6 existente; Node 24.15.0; pnpm 11.13.0 obtido no cache via corepack install. Criados shims pnpm/pnpx no diretório do Node selecionado; PATH priorizado somente nos processos desta atividade. Nenhum perfil de shell, pacote global, versão de dependência ou política financeira foi alterado. O standalone antigo permanece disponível, mas não é selecionado quando o procedimento documentado é aplicado.

Comandos de preparação: `corepack enable --install-directory "$(dirname "$(node -p process.execPath)")" pnpm`; preceder PATH com o diretório do Node; `COREPACK_DEFAULT_TO_LATEST=0 corepack install`. Nenhuma variável de desativação de assinatura foi definida.

Teste isolado: TemporaryDirectory com cópia de manifest/workspace/lockfile, sem node_modules e com COREPACK_HOME novo. O bootstrap baixou novamente o gerenciador; o store de dependências continuou acessível, portanto não é prova de instalação offline ou totalmente sem cache. Script runtime:probe existiu somente na cópia temporária. Para negativos, engine>=99 e cópia de manifest typescript-eslint com peer typescript>=99. Temporários removidos após testes.

### frozen-root

`pnpm install --frozen-lockfile --strict-peer-dependencies` — exit 0.

```text
Already up to date
Done in 267ms using pnpm v11.13.0
```

### bootstrap-cache-vazio

`corepack install` — exit 0.

```text
Adding pnpm@11.13.0 to the cache...
```

### pnpm-version

`pnpm --version` — exit 0.

```text
11.13.0
```

### frozen-copia-limpa

`pnpm install --frozen-lockfile --strict-peer-dependencies` — exit 0.

```text
✓ Lockfile passes supply-chain policies (verified 10m ago)
Lockfile is up to date, resolution step is skipped
Progress: resolved 1, reused 0, downloaded 0, added 0
Packages: +102
++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
Progress: resolved 102, reused 102, downloaded 0, added 102, done

devDependencies:
+ @eslint/js 10.0.1
+ @types/node 24.19.4
+ eslint 10.16.0
+ prettier 3.10.1
+ turbo 2.11.13
+ typescript 6.0.3
+ typescript-eslint 8.74.0

Done in 486ms using pnpm v11.13.0
```

### exec-version

`pnpm exec node --version` — exit 0.

```text
v24.15.0
```

### exec-path

`pnpm exec node -p process.execPath` — exit 0.

```text
<node24>/bin/node
```

### script-runtime

`pnpm run runtime:probe` — exit 0.

```text
{"version":"v24.15.0","execPath":"<node24>/bin/node"}
$ node -p "JSON.stringify({version:process.version,execPath:process.execPath})"
```

### engine-incompativel

`pnpm install --frozen-lockfile --strict-peer-dependencies` — exit 1.

```text
[ERR_PNPM_UNSUPPORTED_ENGINE] Unsupported environment (bad pnpm and/or Node.js version)

Your Node version is incompatible with "<temporário>/workspace".

Expected version: >=99
Got: v24.15.0

This is happening because the package's manifest has an engines.node field specified.
To fix this issue, install the required Node version.
```

### peer-incompativel

`pnpm install --lockfile-only --offline --strict-peer-dependencies --ignore-scripts` — exit 1.

```text
✓ Lockfile passes supply-chain policies (verified 10m ago)
Progress: resolved 1, reused 0, downloaded 0, added 0
Progress: resolved 107, reused 0, downloaded 0, added 0, done
[ERR_PNPM_PEER_DEP_ISSUES] Unmet peer dependencies

✕ unmet peer typescript
  Installed: 6.0.3
  Wanted:
    >=99:
      typescript-eslint@8.74.0
hint: To disable failing on peer dependency issues, add the following to pnpm-workspace.yaml in your project root:

  strictPeerDependencies: false
```

Hashes SHA-256 de package.json, pnpm-workspace.yaml e pnpm-lock.yaml preservados, iguais aos registrados no incremento1. Corepack conseguiu baixar/executar o gerenciador sem relaxamento de integridade. A estratégia equivalente de CI foi revisada documentalmente, mas nenhum workflow ou execução remota foi criado. Tarefas1.1–1.3 permanecem concluídas; nove tarefas não iniciadas. A limitação do caminho interno está superada pelo bootstrap documentado; novos terminais precisam priorizar os shims como descrito no README.

## Quality Tooling — 2026-12-03

Origem d7c0593; branch feat/workspace-foundation inicialmente limpa. Escopo aprovado 2.1–2.3, sem Turbo/CI. Runtime via shims Corepack e PATH da sessão: node 24.15.0, corepack 0.34.6, pnpm 11.13.0, pnpm exec node 24.15.0 (todos exit 0). Nenhuma alteração global/perfil.

### Tarefa 2.1 — TypeScript

Base compartilhável: strict, noUncheckedIndexedAccess, exactOptionalPropertyTypes, noImplicitReturns, noFallthroughCasesInSwitch e forceConsistentCasingInFileNames. As duas primeiras opções adicionais ajudam a detectar acessos ausentes e diferenciar propriedade ausente de undefined; as demais evitam retornos incompletos, fallthrough e diferenças de caixa entre sistemas. Sem decorators/JSX/opções de framework. Root específico de ferramentas: ES2022/NodeNext, allowJs/checkJs/noEmit, types node e files explícitos. noEmit evita geração de JS; não impõe essa política às futuras aplicações.

`pnpm run typecheck`: exit 0. `pnpm exec tsc -p tsconfig.json --listFilesOnly`: exit 0, confirmou eslint.config.mjs e prettier.config.mjs além de bibliotecas/tipos importados. Configuração Prettier tem JSDoc Config; defineConfig tipa a configuração ESLint. Sem skipLibCheck ou supressões.

Negativo isolado: copiar os quatro arquivos para TemporaryDirectory e vincular node_modules existente; substituir singleQuote:true por string invalid em prettier.config.mjs; executar tsc -p <temporário>/tsconfig.json --noEmit. Exit2 esperado e observado:

```text
../../../..<temporário>/prettier.config.mjs(3,3): error TS2322: Type 'string' is not assignable to type 'boolean'.
```

Cópia removida; configurações originais preservadas. Não é teste de regras financeiras nem de aplicações.

### Tarefa 2.2 — ESLint

Flat config usa defineConfig/globalIgnores, @eslint/js recommended para MJS e typescript-eslint recommended delimitado a TS. Sem lint type-aware neste incremento: arquivos reais são configs MJS, já verificados por checkJs; não existe projeto TS de aplicação que justifique análise com type information. Regras TS estão preparadas mas não foram apresentadas como análise de aplicações inexistentes. Nenhuma regra de formatação duplicada. Ignorados node_modules, dist, coverage e .turbo.

`pnpm run lint`: exit 0. `pnpm exec eslint --print-config` para cada um dos dois consumidores: exit 0, no-unused-vars severidade 2. Negativo: cópias reais isoladas, adicionar const unusedProbe=1 ao Prettier config; executar eslint eslint.config.mjs prettier.config.mjs; exit 1 observado:

```text

<temporário>/prettier.config.mjs
  11:7  error  'unusedProbe' is assigned a value but never used  no-unused-vars

✖ 1 problem (1 error, 0 warnings)

```

Fixture removida e arquivos do projeto preservados. Ausência de violações não é auditoria de segurança nem prova de autorização, precisão ou atomicidade financeira.

### Tarefa 2.3 — Prettier

Scripts format:check/format usam lista explícita idêntica de dez arquivos: package.json, pnpm-workspace.yaml, tsconfig.base.json, tsconfig.json, eslint.config.mjs, prettier.config.mjs, README.md, SESSION.md, docs/toolchain/validation-report.md e docs/evidence/index.md. Sem glob da árvore inteira. CONTRIBUTING não foi modificado e não entrou no conjunto. Workflow ainda não existe; será incluído somente no incremento autorizado correspondente. .prettierignore exclui dependências/saídas, Git, lockfile, OpenSpec e discovery.

Config: singleQuote:true, semi:true, trailingComma:all, proseWrap:preserve. EditorConfig fornece espaços 2/LF; nenhuma configuração contraditória. Formatação aplicada exclusivamente ao conjunto explícito, sem alterar conteúdo das evidências históricas.

Positivo: pnpm run format:check, exit 0; hashes dos dez arquivos idênticos antes/depois, comprovando ausência de escrita. Negativo: copiar conjunto/config/EditorConfig para TemporaryDirectory, retirar espaço de singleQuote:true; executar o mesmo conjunto com prettier --check: exit 1, identificação de prettier.config.mjs e bytes preservados. Correção explícita --write: exit 0; novo --check: exit 0. Arquivo sentinela outside.mjs, fora da lista, permaneceu inalterado. Temporários removidos.

Saída negativa:

```text
Checking formatting...
[warn] prettier.config.mjs
[warn] Code style issues found in the above file. Run Prettier with --write to fix.
```

A formatação não avalia corretude de negócio. Lint/typecheck/formatação permanecem comandos independentes, sem Turbo ou CI.

### Verificação integrada do incremento de qualidade

Corepack install e pnpm install --frozen-lockfile --strict-peer-dependencies: exit 0, grafo já atualizado. pnpm run typecheck e pnpm run lint após formatação: exit 0. Dependências diretas continuam as sete versões anteriores; nenhuma dependência adicionada.

Runtime de scripts: primeira fixture, com cópia de manifest e symlink de node_modules, foi recusada pelo pnpm com ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY (exit 1) durante verificação automática. Não foi desativada a confirmação nem forçada limpeza. Diagnóstico repetido em diretório temporário com manifest privado sem dependências, mesma versão de packageManager/engines e script runtime:probe; pnpm run runtime:probe passou (exit 0), informando Node 24.15.0 e executável do Node selecionado. Diretórios temporários removidos. Esse ajuste é do isolamento da verificação, não alteração das políticas do workspace.

Progresso 6/12; implementação de Turbo, CI e aplicações não iniciada. Tarefas concluídas com verificações executáveis, sem suíte artificial que apenas espelha configuração.

Fechamento: pnpm run format:check, pnpm run typecheck, pnpm run lint, openspec validate workspace-foundation --type change --strict --json e git diff --check passaram (exit 0); OpenSpec valid:true/ issues:[]. Comparação com HEAD confirmou pnpm-lock.yaml e pnpm-workspace.yaml inalterados e package.json alterado somente em scripts. Staging vazio; nenhum commit realizado.

## Orquestração Turborepo — 2026-12-03

Origem 29c7def; branch feat/workspace-foundation inicialmente limpa. Autorizadas somente 3.1–3.2. Node 24.15.0, Corepack 0.34.6, pnpm 11.13.0 e Turbo 2.11.13 reconfirmados. PATH preparado apenas na sessão. TURBO_TELEMETRY_DISABLED=1 usado nos comandos de verificação, sem configuração global.

### Tarefa 3.1 — grafo e execução

Criado turbo.json com três tarefas root (//#lint, //#typecheck, //#format:check), todas cache:false; script check chama turbo run lint typecheck format:check. Acrescentado turbo.json à lista explícita de formatação. Sem pacote artificial, build/test/dev vazio ou tarefa check recursiva.

`pnpm exec turbo run lint typecheck format:check --dry=json`: exit 0; packages:["//"], três taskIds esperados, dependencies/dependents vazios, resolvedTaskDefinition.cache:false e cache.local/remote:false. Os comandos resolvidos são ESLint nos dois MJS, tsc no projeto root e Prettier na lista explícita.

`pnpm check`: exit 0; três tarefas executadas com comandos reais, saída cache bypass/force executing e Remote caching disabled. Lint, tipos e formatação passaram. A expressão force executing pertence à saída do Turbo com cache:false, não a uma flag para ignorar incompatibilidades. README documenta execução, grafo, cache e propagação.

### Tarefa 3.2 — falha, restauração e reexecução

Método: copiar os 11 alvos de formatação, configs auxiliares e lockfile para TemporaryDirectory; instalar frozen na cópia sem node_modules. Não criar Git ou pacotes filhos. Adicionar const unusedProbe=1 apenas ao prettier.config.mjs copiado; executar pnpm check e exigir falha com no-unused-vars. Restaurar bytes originais e executar duas vezes sem modificar entradas entre elas. Todos os hashes da cópia e da raiz foram preservados após restauração. Temporário removido. Store/rede puderam ser usados; isso não demonstra instalação sem cache de pacotes.

#### instalacao-isolada

`pnpm install --frozen-lockfile --strict-peer-dependencies`: exit 0.

```text
✓ Lockfile passes supply-chain policies (verified 1d ago)
Lockfile is up to date, resolution step is skipped
Progress: resolved 1, reused 0, downloaded 0, added 0
Packages: +102
++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
Progress: resolved 102, reused 102, downloaded 0, added 102, done

   ╭───────────────────────────────────────────────╮
   │                                               │
   │     Update available! 11.13.0 → 12.26.0.      │
   │     Changelog: https://pnpm.io/v/12.26.0      │
   │   To update, run: corepack use pnpm@12.26.0   │
   │                                               │
   ╰───────────────────────────────────────────────╯


devDependencies:
+ @eslint/js 10.0.1
+ @types/node 24.19.4
+ eslint 10.16.0
+ prettier 3.10.1
+ turbo 2.11.13
+ typescript 6.0.3
+ typescript-eslint 8.74.0

Done in 631ms using pnpm v11.13.0
```

#### falha-lint-propagada

`pnpm check`: exit 1.

```text
• turbo 2.11.13
   • Packages in scope: //
   • Running lint, typecheck, format:check in 1 package
   • Remote caching disabled

//:typecheck: cache bypass, force executing d4d6d55e8f298fc7
//:format:check: cache bypass, force executing d013c9633e253999
//:lint: cache bypass, force executing d7cdfe93cb8c103f
//:format:check: $ prettier --check package.json pnpm-workspace.yaml turbo.json tsconfig.base.json tsconfig.json eslint.config.mjs prettier.config.mjs README.md SESSION.md docs/toolchain/validation-report.md docs/evidence/index.md
//:lint: $ eslint eslint.config.mjs prettier.config.mjs
//:typecheck: $ tsc -p tsconfig.json --noEmit
//:format:check: Checking formatting...
//:format:check: All matched files use Prettier code style!
//:lint:
//:lint: <temporário>/prettier.config.mjs
//:lint:   11:7  error  'unusedProbe' is assigned a value but never used  no-unused-vars
//:lint:
//:lint: ✖ 1 problem (1 error, 0 warnings)
//:lint:
//:lint: [ELIFECYCLE] Command failed with exit code 1.
//:typecheck: [ELIFECYCLE] Command failed.

 Tasks:    1 successful, 3 total
Cached:    0 cached, 3 total
  Time:    1.268s
Failed:    //#lint

[ELIFECYCLE] Command failed with exit code 1.
$ turbo run lint typecheck format:check
//#lint:  ERROR  command (<temporário>/) <home>/.nvm/versions/node/v24.15.0/bin/pnpm run lint exited (1)
 ERROR  run failed: command  exited (1)
```

#### apos-restauracao-1

`pnpm check`: exit 0.

```text
• turbo 2.11.13
   • Packages in scope: //
   • Running lint, typecheck, format:check in 1 package
   • Remote caching disabled

//:typecheck: cache bypass, force executing e5aa385d4571aa02
//:format:check: cache bypass, force executing d5cc00dc908df2f6
//:lint: cache bypass, force executing 048595e1e77b598f
//:lint: $ eslint eslint.config.mjs prettier.config.mjs
//:typecheck: $ tsc -p tsconfig.json --noEmit
//:format:check: $ prettier --check package.json pnpm-workspace.yaml turbo.json tsconfig.base.json tsconfig.json eslint.config.mjs prettier.config.mjs README.md SESSION.md docs/toolchain/validation-report.md docs/evidence/index.md
//:format:check: Checking formatting...
//:format:check: All matched files use Prettier code style!

 Tasks:    3 successful, 3 total
Cached:    0 cached, 3 total
  Time:    4.648s

$ turbo run lint typecheck format:check
```

#### apos-restauracao-2

`pnpm check`: exit 0.

```text
• turbo 2.11.13
   • Packages in scope: //
   • Running lint, typecheck, format:check in 1 package
   • Remote caching disabled

//:lint: cache bypass, force executing 048595e1e77b598f
//:format:check: cache bypass, force executing d5cc00dc908df2f6
//:typecheck: cache bypass, force executing e5aa385d4571aa02
//:lint: $ eslint eslint.config.mjs prettier.config.mjs
//:format:check: $ prettier --check package.json pnpm-workspace.yaml turbo.json tsconfig.base.json tsconfig.json eslint.config.mjs prettier.config.mjs README.md SESSION.md docs/toolchain/validation-report.md docs/evidence/index.md
//:typecheck: $ tsc -p tsconfig.json --noEmit
//:format:check: Checking formatting...
//:format:check: All matched files use Prettier code style!

 Tasks:    3 successful, 3 total
Cached:    0 cached, 3 total
  Time:    4.424s

$ turbo run lint typecheck format:check
```

Ambas as execuções restauradas identificaram três tarefas reais com cache bypass/force executing, 3 successful e 0 cached. A falha de lint propagou código não zero pelo script check. Nenhuma flag force, relaxamento de qualidade ou alteração de política foi utilizado. O cache de resultados está desativado; arquivos operacionais .turbo não representam reaproveitamento de resultado.

## Preparação local do CI — 2026-12-03

Tarefa 4.1 autorizada; progresso inicial 8/12. Branch feat/workspace-foundation, HEAD 29c7def (Quality Tooling). O commit de Task Orchestration solicitado para conferência não existe no histórico local: seis modificados e turbo.json não rastreado já estavam presentes e foram preservados. Nenhuma operação Git de escrita nesta atividade. Tarefa 4.1 concluída localmente: 9/12; 4.2 (CI remoto), 5.1 e 5.2 continuam pendentes.

### Configuração e fontes verificadas

Criado .github/workflows/ci.yml: pull_request e push em main; um job checks no ubuntu-24.04 hospedado, timeout de 10 minutos; contents:read; checkout sem persistir credenciais. Sem pull_request_target, continue-on-error, secrets de produto, tokens pessoais, deploy ou caches de CI. Turbo continua cache:false nas três tarefas. SHA fixa o código das Actions, mas ubuntu-24.04 é uma imagem mantida pelo provedor, não snapshot imutável.

Inputs conferidos nos manifests oficiais dos SHAs aprovados, sem substituição de versões:

- [checkout action.yml](https://raw.githubusercontent.com/actions/checkout/3d3c42e5aac5ba805825da76410c181273ba90b1/action.yml): persist-credentials suportado; runtime da Action node24.
- [setup-node action.yml](https://raw.githubusercontent.com/actions/setup-node/8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce/action.yml): node-version, check-latest e package-manager-cache suportados; runtime node24. Cache automático explicitamente desativado; nenhum input cache configurado.
- [Corepack incluído no Node 24.15.0](https://raw.githubusercontent.com/nodejs/node/v24.15.0/deps/corepack/package.json): versão 0.34.6 e engines ^20.10.0 || ^22.11.0 || >=24.0.0. Compatibilidade documental confirmada; disponibilidade efetiva na distribuição entregue pelo runner será conferida pelos guards remotos.

Ordem: checkout → setup-node → versões/contrato e corepack enable/install → políticas e instalação frozen → pnpm check. Corepack ausente/divergente provoca falha; nenhuma instalação global automática adicionada. COREPACK_DEFAULT_TO_LATEST=0 preserva seleção pelo packageManager; nenhuma verificação de assinatura/integridade desativada. Token automático das Actions permanece limitado a contents:read; não foram configuradas credenciais locais ou secrets.

### Verificações locais executadas

- Parse com PyYAML 6.0.3 BaseLoader (evita interpretar on como booleano YAML 1.1), inspeção de gatilhos, permissões, runner, timeout, SHAs de 40 caracteres, inputs e comando final: exit 0. bash -n de cada bloco run: exit 0. Não existe actionlint disponível; nenhuma ferramenta especializada instalada. Parse/inspeção não equivale a execução pelo GitHub.
- Prettier --write restrito aos arquivos modificados do incremento; workflow e CONTRIBUTING incluídos nos scripts format/format:check. Conjunto final de 13 arquivos, sem glob da baseline.
- Blocos run extraídos do YAML e executados via bash --noprofile --norc -eo pipefail -c, com CI=true e env do job. PATH local recebeu o diretório obtido de node -p process.execPath; não foi versionado caminho absoluto. Shims existentes reutilizados: corepack enable não foi repetido no ambiente local. Checkout/setup-node não foram executados localmente.
- node --version: v24.15.0; corepack --version: 0.34.6; .node-version e packageManager conferidos. COREPACK_DEFAULT_TO_LATEST=0 corepack install e pnpm --version: exit 0, pnpm 11.13.0.
- Guards pnpm config get engineStrict/strictPeerDependencies/saveExact: true; exit 0. pnpm install --frozen-lockfile --strict-peer-dependencies: primeira tentativa exit 1, ERR_SQLITE_ERROR ao abrir store externo ao sandbox; repetição com acesso autorizado exit 0, Already up to date, 393ms. Nenhuma política relaxada. pnpm exec node --version: v24.15.0, exit 0.
- O guard git diff --exit-code do workflow não foi aplicado contra HEAD local, que contém alterações autorizadas ainda não commitadas. Equivalente local: hashes SHA-256 de package.json, pnpm-workspace.yaml e pnpm-lock.yaml idênticos antes/depois da instalação e check. O guard remoto verificará o checkout efetivamente publicado.
- pnpm check: exit 0; lint executou ESLint nos dois MJS, typecheck executou tsc -p tsconfig.json --noEmit, format:check executou Prettier --check nos 13 alvos. Resultado: 3 successful, 3 total; 0 cached, 3 total; 4.903s. Nenhuma escrita de formatação pelo CI.
- Negativo do guard: bloco de bootstrap extraído do YAML, apenas valor esperado de Node substituído por v0.0.0 em memória. Bash retornou exit 1 antes de corepack enable/install, sem escrever fixture. É teste da guarda, não execução real em outro Node. Propagação de falha componente pelo pnpm check já demonstrada em 3.2; workflow usa o comando diretamente e não ignora erros.

### Estado atual da toolchain e limites

Resolvido operacionalmente: incompatibilidade do standalone Node 26 pelo bootstrap Corepack/Node 24, sem remover instalação antiga ou alterar perfis. Novos terminais precisam seguir o README. Instalação frozen, políticas estritas, verificações estáticas e orquestração sem cache comprovadas localmente. Erro de store foi restrição de acesso do executor e passou após autorização; não representa dependência incompatível. Nenhuma dependência/versão ou lockfile foi alterado neste incremento.

Pendente: execução remota 4.2 com URL/ID, SHA publicado e cenários sucesso/falha; disponibilidade efetiva de Node/Corepack/Actions no runner; revisão integrada 5.1–5.2 e aprovação humana. A validação local utiliza dependências/store existentes, não comprova runner limpo nem instalação sem cache de pacotes. Docker permanece separado e não configurado. Nenhuma aplicação, build de produto ou teste financeiro foi implementado/verificado. Registros históricos acima foram preservados e descrevem seus respectivos momentos.

Fechamento: pnpm exec/check também encontraram o bloqueio de store no sandbox; repetição com acesso autorizado passou. pnpm check final: exit 0, 3 successful/0 cached, 4.498s. openspec validate workspace-foundation --type change --strict --json: exit 0, valid:true, issues:[]. git diff --check: exit 0. Comparação SHA-256 com início da atividade confirmou somente sete arquivos existentes modificados (CONTRIBUTING, README, SESSION, relatório, índice, tasks e package.json) e ci.yml novo; turbo.json preexistente, lockfile, workspace, versões e Proposal/Specs/Design preservados. Staging vazio. Nenhuma execução remota ou staging/commit ocorreu.

## Tentativa de CI remoto — 2026-12-03

Tarefa 4.2 autorizada pelo usuário após commit a0bcbca6b8671359ac0836e10d83e70a89607d6b. Branch feat/workspace-foundation inicialmente limpa, progresso 9/12. Origin confirmado: https://github.com/ehurafa/crypto-exchange.git, repositório público, main remota em 5588771. Nenhum PR da branch encontrado.

Consultas gh no sandbox falharam por resolução/rede; repetidas com acesso autorizado confirmaram autenticação válida. O primeiro git push -u origin feat/workspace-foundation falhou (exit 128) por ausência de helper HTTPS. Repetição com helper apenas no comando, sem persistir configuração: `git -c credential.helper= -c 'credential.helper=!gh auth git-credential' push -u origin feat/workspace-foundation`. GitHub recusou (exit 1): OAuth App sem escopo workflow não pode criar/atualizar .github/workflows/ci.yml. Nenhuma credencial ou permissão foi alterada.

Bloqueio: autenticação precisa de permissão workflow para publicar o arquivo aprovado. Não houve branch publicada, PR criado, execução remota, cenário negativo remoto ou merge. Não existem URL/ID/logs de execução para registrar. Tarefa 4.2 permanece pendente; 5.1–5.2 não iniciadas. Remediação exige intervenção do titular na autenticação, sem enviar tokens à conversa; autorização da atividade persiste, mas não implica ampliação automática de permissões.

## CI remoto — tarefa 4.2, retomada em 2026-12-04

Após intervenção do titular, escopo workflow disponível. Publicada feat/workspace-foundation com helper gh apenas no comando; nenhum token gravado pelo agente. Criado [PR #1 em rascunho](https://github.com/ehurafa/crypto-exchange/pull/1), base main, sem merge. A autorização de publicação/verificação compreendeu cenário positivo, defeito controlado e restauração; alterações locais das evidências ficaram fora dos commits de diagnóstico.

| Cenário                  | Head SHA                                 | Execução                                                                           | Resultado observado                      |
| ------------------------ | ---------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------- |
| Configuração válida      | a0bcbca6b8671359ac0836e10d83e70a89607d6b | [47244844662](https://github.com/ehurafa/crypto-exchange/actions/runs/47244844662) | success; 3 successful, 3 total; 0 cached |
| Falha controlada de lint | 52618cb40ca360dcef0757bab4b50af308f13929 | [47244987343](https://github.com/ehurafa/crypto-exchange/actions/runs/47244987343) | failure; no-unused-vars, exit 1          |

As duas execuções ocorreram em 2026-12-03, America/Sao_Paulo (logs UTC em 2026-12-04 01:36–01:37). Fonte: gh run list, gh run view --json e gh run view --log/--log-failed. O provedor omitiu a lista steps no JSON e o cliente exibiu UNKNOWN STEP; os blocos e comandos dos logs permitiram identificar a execução efetiva. Não foram inventados nomes de steps retornados pela API.

Ambiente observado: Ubuntu 24.04.5 LTS, imagem ubuntu-24.04 versão 20261129.29.1, runner 2.338.2, Git 2.56.1. Actions nos dois SHAs aprovados. Node 24.15.0 baixado pelo setup-node; Corepack 0.34.6 e pnpm 11.13.0 confirmados. Bootstrap e guards passaram; frozen instalou 102 pacotes, no primeiro run reused 0/downloaded 102. Verificação git diff de manifest/workspace/lock passou. Permissões do token: Contents read e Metadata read (implícita do GitHub). Nenhuma configuração de deploy.

O checkout do PR usa refs/pull/1/merge: no primeiro run, SHA efetivamente testado 8feebe779fb972ce752e898989f6f80bc25b7e66, composição de a0bcbca com main 5588771, não merge realizado na branch main. A coluna Head identifica a origem do PR. Cache de dependências do workflow e resultados Turbo desativados; mensagens de cache de instalação do Node/Corepack e Cache mode:write do runner não significam reuso de resultados de qualidade.

Trechos relevantes preservados do primeiro log: `node: v24.15.0`; `0.34.6`; `11.13.0`; `Lockfile is up to date, resolution step is skipped`; `3 successful, 3 total`; `0 cached, 3 total`. ESLint analisou os dois MJS, tsc executou noEmit e Prettier --check verificou os 13 alvos sem escrita. Tempo do agregado: 5.01s.

Negativo: commit exclusivo de prettier.config.mjs acrescentou `const ciFailureProbe = true;`. Instalação passou; formatação passou; lint reportou `11:7 error 'ciFailureProbe' is assigned a value but never used no-unused-vars`, `Failed: //#lint`, `Process completed with exit code 1`. Typecheck concorrente foi interrompido, sem diagnóstico de erro de tipos. Agregado: 1 successful/3 total, 0 cached, 1.878s. Isso comprova propagação de falha no provedor, sem relaxar qualidade.

Restauração publicada em 06c944691c4d76f288ea1b2a3c83b1e39f6dcdd5, removendo somente a variável de diagnóstico. `git diff a0bcbca HEAD --exit-code` retornou 0: árvores versionadas idênticas. Sem reset, force push, alteração do workflow ou fixture residual; os dois commits mantêm rastreabilidade do teste.

Restauração comprovada em [run 47454509465](https://github.com/ehurafa/crypto-exchange/actions/runs/47454509465): success, head 06c944691c4d76f288ea1b2a3c83b1e39f6dcdd5, checkout sintético do PR iniciado por 3f23d40. Execução em 2026-12-04, America/Sao_Paulo (2026-12-05 00:27–00:28 UTC). Mesma imagem/runner, Node 24.15.0/Corepack 0.34.6/pnpm 11.13.0; frozen passou; 3 successful, 3 total; 0 cached, 3 total; 5.697s. Este log identifica os steps por nome normalmente.

Tarefa 4.2 concluída com 10/12; revisões 5.1–5.2 pendentes. PR #1 aberto em rascunho, main inalterada; nenhuma integração, release ou teste financeiro declarado. Evidências essenciais sanitizadas preservadas neste relatório, sem depender exclusivamente da retenção dos logs do GitHub. Alterações documentais de fechamento aguardam revisão/commit específico.

## Revisão integrada — 2026-12-04

Escopo autorizado: tarefas 5.1–5.2, exclusivamente revisão e documentação. Origem bbace8972ca59201715dc011d2e58eff59f51038, feat/workspace-foundation, árvore limpa e staging vazio; um commit à frente do remoto. PR #1 OPEN/draft confirmado somente por leitura. Main local de95df3 e main remota 5588771 preservadas; essa diferença preexistente não é merge da Foundation.

### Resumo executivo

Resolvidos: bootstrap portátil do pnpm via Corepack (sem alargar engines), verificação estática real, orquestração sem cache e CI remoto positivo/negativo/restaurado. PATH deve ser preparado em cada novo terminal. Comprovados: instalação frozen e execução integrada no HEAD local, política estrita, rastreabilidade dos 16 cenários e ausência do defeito de diagnóstico na árvore final. Limitações: store reutilizado, consulta de vulnerabilidades não realizada, imagem de runner mutável e verificações restritas a ferramentas/configurações. Pendentes: aprovação humana desta revisão, versionamento/publicação autorizados, CI do SHA final, conclusão da DoD, sincronização/arquivamento e merge autorizados. Docker permanece independente; não há aplicação ou funcionalidade financeira implementada.

### IG-01 — instalação e verificação isoladas

Cópia gerada de `git archive HEAD` (bbace89), extraída com filtro seguro em TemporaryDirectory, sem node_modules/.turbo herdados, sem criar branch/worktree/commit. Bootstrap documentado: conferir Node/Corepack; `corepack enable --install-directory "$CRYPTO_NODE_BIN" pnpm`, PATH priorizando o diretório obtido de process.execPath, `COREPACK_DEFAULT_TO_LATEST=0 corepack install`. Shims existentes habilitados de forma idempotente; nenhum perfil do shell ou versão global alterado. Não houve variável de desativação de assinaturas.

Ambiente de execução: Bash/WSL existente; CI=true, TURBO_TELEMETRY_DISABLED=1 e NO_COLOR=1 nos processos de verificação. Node 24.15.0, Corepack 0.34.6, pnpm 11.13.0 e Turbo 2.11.13 confirmados (exit 0). engineStrict/strictPeerDependencies/saveExact retornaram true. Frozen `pnpm install --frozen-lockfile --strict-peer-dependencies`: exit 0; 102 reused, 0 downloaded, 102 added. Store/cache Corepack existentes reutilizados e rede permitida; nenhum pacote de dependência baixado conforme log, sem afirmar teste offline nem ausência absoluta de chamadas de rede.

Sete devDependencies instaladas exatamente como declaradas: @eslint/js 10.0.1, @types/node 24.19.4, eslint 10.16.0, prettier 3.10.1, turbo 2.11.13, typescript 6.0.3 e typescript-eslint 8.74.0. Inspecionados 102 manifests únicos resolvidos: nenhum preinstall/install/postinstall. Sem nova ferramenta, versão ou política. Metadados não constituem auditoria integral de código, binários ou vulnerabilidades.

`pnpm exec turbo run lint typecheck format:check --dry=json`: exit 0, exatamente //#lint, //#typecheck e //#format:check, cache:false. `pnpm check`: exit 0; executou lint, tsc --noEmit e Prettier --check, 3 successful/3 total, 0 cached, 4.554s. Não se repetiram os comandos componentes separadamente, pois suas execuções reais aparecem no agregado.

Runtime dos scripts observado por módulo CJS temporário externo ao workspace, carregado via NODE_OPTIONS=--require somente nessa execução. O módulo apenas imprimiu npm_lifecycle_event/process.version/process.execPath, sem modificar configurações. Linhas RUNTIME_PROBE confirmaram lint, typecheck e format:check com v24.15.0 e o mesmo executável Node selecionado. Não é script de produto adicionado ao repositório.

### IG-02 — negativos integrados e restauração

Evidências anteriores de lint, mismatch do lockfile, engine/peer e correção de formatação eram suficientes e foram reaproveitadas. Complementados somente os negativos de TypeScript e formato através do agregado:

- TypeScript: acrescentado à cópia de prettier.config.mjs um export `typeProbe = 'invalid'` anotado JSDoc como number. `pnpm check`: exit 2, TS2322, Failed: //#typecheck; lint/formato passaram (2 successful/3 total, 0 cached). O verificador auxiliar esperava indevidamente exit 1 e interrompeu após registrar o resultado; o requisito exige qualquer código não zero. Arquivo restaurado por finally e primeira cópia removida. Isso foi discrepância do verificador, não falha da propagação nem justificativa para alterar critério.
- Formatação: nova cópia do mesmo HEAD, nova instalação frozen com store existente; somente espaço em singleQuote:true removido. `pnpm check`: exit 1, Code style issues, Failed: //#format:check; outras tarefas concorrentes puderam ser interrompidas. Hash/bytes do arquivo inválido preservados pelo check.
- Após restaurar bytes originais, `pnpm check`: exit 0, 3 successful/3 total, 0 cached, 4.347s. Hashes de todos os arquivos versionados da cópia e da raiz preservados; diretórios temporários e módulo de diagnóstico removidos. Lockfile SHA-256 fe59394710462476a15b1a57ab6abd168b12fa557619b48a62a161f028aa7172, igual ao incremento 1. Nenhuma fixture publicada ou mantida no repositório.

### IG-03 — evidências remotas e distinção de estados

Leitura atual por gh run view --json confirmou associação exata: 47244844662 → a0bcbca, success; 47244987343 → 52618cb, failure; 47454509465 → 06c9446, success. URLs e logs essenciais permanecem na seção CI remoto acima. PR #1 continua em draft, head 06c9446, main remota 5588771. `git diff a0bcbca 06c9446 --quiet`: exit 0, restauração integral. bbace89 difere de 06c9446 exclusivamente em SESSION, índice, relatório e tasks; não foi publicado nem validado remotamente. Esta revisão acrescenta documentação ainda não commitada; o futuro SHA final não existe e não recebe resultado remoto por inferência.

### IG-04 — segurança, escopo e baseline

Inspeção do workflow: contents:read, checkout sem persistência de credenciais, Actions por SHA de 40 caracteres, pull_request e push em main, runner hospedado Ubuntu, timeout 10 minutos; nenhum pull_request_target, secrets de produto, deploy, continue-on-error ou cache de resultados. Código de PR é executado em contexto sem permissões de escrita concedidas pelo YAML; não se verificaram políticas administrativas do provedor. A fixação por SHA não é auditoria do código da Action.

Busca heurística nos arquivos rastreados por formatos de tokens GitHub/AWS, cabeçalhos de chave privada e URLs com credenciais não encontrou correspondências; nenhum .env rastreado. Revisão dos trechos públicos não identificou tokens nem dados pessoais novos desnecessários. Isso não garante ausência de todos os formatos de segredo nem substitui scanner especializado/histórico integral. Não se imprimiram valores sensíveis. Logs históricos de diagnóstico mantêm caminhos sanitizados/relativos e seus limites de proveniência.

Comparação com 5588771 confirmou que somente CONTRIBUTING, README, SESSION e índice de evidências da baseline foram atualizados nos incrementos autorizados. Decisões, parâmetros, PRD, ROADMAP, arquitetura e AGENTS preservados. Não existem apps/packages artificiais. Proposal, Specs e Design não foram alterados por esta revisão. Sem instalação de ferramentas novas, configuração Docker, Dev Academy ou operações Git/remotas de escrita.

Recomendação de segurança futura: antes de integrar e ao atualizar dependências, executar auditoria do lockfile contra advisories atuais, revisar aplicabilidade, dependências transitivas/binários e Actions. Requer escopo próprio caso introduza ferramentas ou alterações; nenhum resultado de ausência de vulnerabilidades é alegado aqui.

### Matriz de rastreabilidade — oito requisitos, 16 cenários

Resultados abaixo valem para o recorte/SHAs evidenciados, não para o futuro commit final nem para funcionalidades financeiras. Comprovado por execução difere de atendimento documental de uma orientação.

| Requisito                  | Cenário                                       | Implementação                                     | Tarefas                | Evidência                                                   | Resultado                                          | Limitação                                                            |
| -------------------------- | --------------------------------------------- | ------------------------------------------------- | ---------------------- | ----------------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------------------------- |
| R1 Instalação reproduzível | Checkout limpo                                | packageManager, lockfile e frozen                 | 1.2–1.3, 5.1           | IG-01; frozen-clean-copy; run 47454509465                   | Comprovado nos estados testados                    | Store local reutilizado; rede permitida                              |
| R1                         | Manifest incompatível com lockfile            | --frozen-lockfile                                 | 1.3                    | negative-lock-mismatch, exit 1                              | Comprovado; evidência reaproveitada                | Fixture isolada do incremento 1                                      |
| R2 Versões controladas     | Ambiente compatível                           | engines, .node-version, devDependencies, Corepack | 1.1–1.3, 4.1, 5.1      | IG-01; versões e runtime dos três scripts                   | Comprovado                                         | Seleção de PATH manual em novo terminal                              |
| R2                         | Dependência incompatível                      | engineStrict e strictPeerDependencies             | 1.3                    | engine-incompativel; peer-incompativel                      | Comprovado; evidência reaproveitada                | Fixtures de engine/peer; não todas as combinações                    |
| R3 Organização             | Foundation sem aplicações                     | Raiz privada; globs apps/* e packages/*           | 1.2, 3.1, 5.1          | Inventário versionado; grafo IG-01                          | Comprovado                                         | Grafo intencionalmente contém só a raiz                              |
| R3                         | Orientação para futuras dependências internas | README: destinos e workspace:*                    | 1.2, 5.1               | Leitura do README                                           | Atendido documentalmente                           | Não comprova pacotes futuros inexistentes                            |
| R4 Tarefas agregadas       | Execução do grafo inicial                     | check e três tarefas root cache:false             | 3.1, 5.1               | IG-01; dry-run e execução real                              | Comprovado                                         | Somente consumidores reais atuais                                    |
| R4                         | Falha de uma tarefa                           | Exit codes propagados pelo Turbo                  | 3.2, 4.2, 5.1          | IG-02 TS exit 2/formato exit 1; run 47244987343 lint exit 1 | Comprovado                                         | Concorrentes podem ser interrompidas                                 |
| R5 Verificação estática    | Configuração válida                           | tsconfig strict/checkJs; ESLint nos dois MJS      | 2.1–2.2, 5.1           | IG-01 e restauração IG-02; run 47454509465                  | Comprovado                                         | Sem aplicação TS/Nest/Next                                           |
| R5                         | Defeito deliberado controlado                 | TS2322; no-unused-vars                            | 2.1–2.2, 3.2, 4.2, 5.1 | IG-02; run 47244987343                                      | Comprovado                                         | Defeitos conhecidos; não garantia geral de corretude                 |
| R6 Formatação              | Divergência de estilo                         | Prettier --check, 13 caminhos explícitos          | 2.3, 4.1, 5.1          | IG-02 formato exit 1; bytes preservados                     | Comprovado                                         | Não analisa regras de negócio                                        |
| R6                         | Correção solicitada                           | format --write no mesmo conjunto                  | 2.3                    | Tarefa 2.3: correção exit 0 e sentinela externa preservada  | Comprovado; evidência reaproveitada                | Correção continua ação explícita, nunca CI                           |
| R7 CI                      | Validação de alteração                        | ci.yml: PR/push main, frozen e check              | 4.1–4.2                | Runs 47244844662 e 47454509465; IG-03                       | Comprovado nos SHAs registrados                    | SHA final ainda exige nova execução; evento push main não exercitado |
| R7                         | Falha no CI                                   | Shell erro imediato; sem continue-on-error        | 4.2                    | Run 47244987343; IG-03                                      | Comprovado                                         | Falha injetada de lint; não teste de toda indisponibilidade externa  |
| R8 Documentação/evidências | Retomada por outro desenvolvedor              | README, SESSION e relatório                       | 1.2, 4.1, 5.1–5.2      | IG-01 executa procedimento; matriz e resumo atual           | Atendido no recorte local; revisão humana pendente | Não houve teste com outro desenvolvedor independente                 |
| R8                         | CI ainda não executado                        | Separação local/remoto e registros históricos     | 4.1–4.2, 5.1–5.2       | Seções históricas; distinção 06c9446/bbace89/estado final   | Atendido: evidências delimitadas por SHA           | DoD final não declarada sem revisão e CI final                       |

### DoD e preparação da entrega

Implementação funcional deste recorte concluída; verificações locais e cenários remotos nos SHAs registrados comprovados. Evidências técnicas dos oito requisitos cobertas, com limites na matriz. Tarefa 5.1 concluída após fechamento dos checks desta revisão; progresso 11/12. A preparação de 5.2 está apresentada, mas seu checkbox permanecerá pendente por prudência diante da instrução explícita desta atividade sobre revisão humana/execução remota adicional: DoD final e estado final publicado ainda não foram aprovados/verificados. Não se alterou a descrição nem se reduziu critério para atingir 12/12.

Revisão humana deste resultado pendente. Arquivamento e sincronização não executados. Mudança não integrada à main, sem release. O PR continua em rascunho; CI complementa revisão, não decide sozinho clareza, segurança e escopo. Aprovação dos incrementos anteriores não aprova automaticamente o diff deste encerramento.

### Plano de encerramento — não executado

OpenSpec observado: 2.1.1. Consultados `openspec instructions archive --change workspace-foundation --json` e `openspec archive --help`. Guidance exige verificação, revisão humana, autorização própria e coerência; proíbe contornar validações. A ajuda informa que archive arquiva a mudança e atualiza main specs; não há necessidade de presumir comando sync de CLI inexistente.

1. Revisão humana desta matriz/diff; resolver pendências identificadas. Autorizar commit documental dos cinco arquivos desta revisão e publicação separadamente. Candidato: docs(workspace): record integrated foundation review. Publicar também bbace89, sem reescrever os commits de diagnóstico; atualizar descrição do PR com escopo final/evidências reais e executar CI do head publicado.
2. Após aprovação e CI correspondentes, reavaliar 5.2/DoD, registrar gates atendidos e obter autorização explícita para sincronização/arquivamento. Não marcar 5.2 apenas por intenção futura. Caso qualquer arquivo mude após CI, exigir nova execução sobre o head final.
3. Sincronização e arquivamento numa operação autorizada `openspec archive workspace-foundation`, mantendo prompts e validações; não usar --skip-specs nem --no-validate. Revisar incorporação dos oito requisitos/16 cenários em openspec/specs/workspace-tooling/spec.md; confirmar Purpose e remover marcadores de delta conforme operação da ferramenta, sem mudar comportamento.
4. Arquivos previstos: criar openspec/specs/workspace-tooling/spec.md; mover .openspec.yaml, proposal.md, design.md, tasks.md e specs/workspace-tooling/spec.md de openspec/changes/workspace-foundation/ para openspec/changes/archive/<data>-workspace-foundation/ (confirmar nome gerado na execução). Preservar os .gitkeep. Atualizar SESSION, índice e referências locais que apontem para a mudança ativa, incluindo README/relatório se afetados. Fazer uma busca de links antes de autorizar lista final do commit de encerramento.
5. Validar specs consolidadas e estrutura pelo CLI instalado, pnpm check e git diff --check; conferir inventário completo. Commit separado de sincronização/arquivo/referências, candidato docs(openspec): archive workspace foundation. Publicação e atualização do PR sob autorização; nova execução remota após esse último commit. Não confundir sucesso anterior com validação do arquivo/sincronização.
6. Revisão humana final, SHA aprovado igual ao último head com CI verde, ausência de bloqueadores, DoD registrada e autorização explícita de merge. Squash segue candidato da governança; preservar logs/SHAs originais das execuções no relatório. Nunca integrar só porque o contador de tasks chegou a 12.

Arquivos desta revisão para eventual commit: README.md, SESSION.md, docs/toolchain/validation-report.md, docs/evidence/index.md e openspec/changes/workspace-foundation/tasks.md. Nenhuma ação da sequência foi autorizada por este plano.

### Aprendizado aplicado

Rastreabilidade liga, por exemplo, a regra de rejeitar manifest divergente ao frozen e à evidência ERR_PNPM_OUTDATED_LOCKFILE. Regressão repete verificações válidas após mudanças para detectar perda de comportamento; a restauração seguida de pnpm check é um exemplo. Verificação integrada executa componentes juntos: TS2322 chegando ao exit 2 do agregado demonstra algo além de tsc isolado. DoD combina comportamento, evidência, qualidade e revisão humana; terminar implementação não publica nem integra mudanças. PR reúne diff, discussão e CI do SHA revisado. Sincronizar specs transforma o delta em contrato consolidado; arquivar preserva o histórico da mudança concluída. Nenhuma dessas operações substitui teste ou aprovação.

Fechamento local: pnpm check após consolidação documental passou (exit 0, 3 successful/3 total, 0 cached, 4.701s); OpenSpec strict valid:true/issues:[] e git diff --check passaram. Conferência do inventário preservou todos os arquivos fora dos cinco autorizados, sem não rastreados nem staging. Progresso confirmado por instructions apply: 11/12; 5.2 não marcada. Revisão de formatação final dos documentos e validação estrutural repetidas após registro do resultado, sem repetir testes comportamentais inalterados.

## Preparação final da entrega — tarefa 5.2, 2026-12-05

Retomada autorizada pelo usuário após revisão integrada, commit 0963bbf e publicação autorizada. HEAD observado 0963bbf65bd1d132466dca9faa6a4988c712df1a, sincronizado com origin, árvore inicialmente limpa e staging vazio. Reconfirmados por leitura gh run view: [run 47456025392](https://github.com/ehurafa/crypto-exchange/actions/runs/47456025392), head 0963bbf65bd1d132466dca9faa6a4988c712df1a, completed/success. PR #1 OPEN/draft. Nenhuma escrita remota nesta retomada.

Evidência do run consultada na publicação anterior: checkout sintético e87d0ef (PR, não merge na main); Node v24.15.0; frozen concluído com pnpm 11.13.0; 3 successful/3 total, 0 cached/3 total, 9.06s. Execução em 2026-12-04 America/Sao_Paulo (2026-12-05 00:40 UTC). Este run inclui bbace89 e 0963bbf; supera a pendência de CI desses commits, sem estender aprovação a alterações futuras.

Reavaliação de 5.2: dependências 5.1 e 4.2 satisfeitas; matriz dos oito requisitos/16 cenários, preservação da baseline, segurança proporcional, diff e checklist da DoD já apresentados na revisão integrada. Preparação da entrega concluída, com lista exata e limites abaixo. Checkbox marcado pela conclusão dessa preparação e pedido de revisão, não por simulação de aprovação humana ou por declaração de merge/DoD integral. A prudência registrada na revisão anterior é histórica; a verificação remota que faltava ao HEAD publicado agora existe.

Checklist atual: implementação deste recorte concluída; verificações locais e remotas registradas; cenários positivos/negativos comprovados nos estados descritos; nenhuma fixture residual; decisões e parâmetros preservados; limitações de auditoria e Docker mantidas. Revisão humana desta atualização, autorização de sincronização/arquivamento, publicação do encerramento e CI do SHA final continuam gates externos à preparação. Nenhuma aplicação ou funcionalidade financeira foi criada.

Arquivos desta entrega: SESSION.md, docs/toolchain/validation-report.md, docs/evidence/index.md e openspec/changes/workspace-foundation/tasks.md. Commit candidato: docs(workspace): finalize review handoff. Nenhum staging/commit/push realizado. Não repetir instalação e testes comportamentais sem mudanças executáveis; conferir formatação documental, OpenSpec strict, diff e inventário.

Encerramento proposto permanece o plano anterior: revisão humana → autorização explícita → sincronização/arquivamento via openspec archive workspace-foundation com validações → revisão de spec consolidada, cinco artefatos movidos e referências → commit/publicação autorizados → CI do último head → revisão e autorização de merge. Pode-se reunir esta atualização documental com o futuro commit de encerramento após autorização, evitando um commit exclusivamente para registrar cada nova execução de CI. Nunca atribuir o resultado de 0963bbf ao futuro SHA.

## Sincronização e arquivamento — 2026-12-05

Usuário aprovou revisão integrada e 12/12 tarefas, autorizando sincronização, archive e documentação diretamente afetada. Estado inicial confirmado: feat/workspace-foundation, HEAD/origin 0963bbf65bd1d132466dca9faa6a4988c712df1a, staging vazio e quatro documentos modificados de 5.2. Leitura por gh confirmou PR #1 OPEN/draft e run 47456025392 completed/success para esse SHA. Nenhuma escrita remota realizada.

Comandos e resultados:

- `openspec --version`: 2.1.1; status/instructions archive/specs e ajuda consultados; artefatos completos e `openspec list --json` com 12/12.
- `openspec validate workspace-foundation --type change --strict --json`: aprovado antes do movimento, sem issues.
- `openspec archive workspace-foundation --json`: recusou por confirmação obrigatória (`archive_confirmation_required`), sem arquivar; list confirmou mudança ainda ativa, specs ainda vazias. Essa recusa não foi validação da spec principal.
- `openspec archive workspace-foundation --json --yes`: sucesso, oito requisitos adicionados, nenhuma modificação/remoção/renomeação de requisito. `--yes` confirma a operação já autorizada; não desativa validações. Não foram usados skip-specs/no-validate nem sincronização duplicada.
- `openspec validate --specs --strict --json`: workspace-tooling aprovado, zero issues. `openspec list --json`: changes vazio.
- Comparação Python/SHA-256 contra snapshot anterior: cinco artefatos preservados byte a byte, inclusive tasks 12/12; Purpose e todos os blocos de requisitos/cenários idênticos entre delta e main spec. Oito requisitos e 16 cenários; nenhum requisito novo.

Estrutura anterior: `openspec/changes/workspace-foundation/` com .openspec.yaml, proposal.md, design.md, tasks.md e specs/workspace-tooling/spec.md; specs principais apenas com .gitkeep. Estrutura posterior: os cinco arquivos em `openspec/changes/archive/2026-12-05-workspace-foundation/`, mais `openspec/specs/workspace-tooling/spec.md`. Os dois .gitkeep permanecem. Caminhos antigos mencionados nas seções anteriores são registros históricos, não instruções atuais. Links de retomada em SESSION foram atualizados; README e índice apontam para main spec e archive.

Delta Specs descrevem alterações propostas; Main Specs consolidam o contrato vigente. Próximas mudanças devem consultar a spec principal antes de propor deltas. Archive preserva a proposta, design, tarefas e delta como histórico; não faz merge Git. A implementação, dependências, lockfile e configurações não foram alterados nesta atividade.

Pendências: revisão deste diff, commit e publicação autorizados, CI sobre o SHA final, revisão do PR e merge. Application Foundation não iniciada. Docker independente e não configurado. A inspeção anterior de segurança não equivale a auditoria integral de vulnerabilidades.

Proposta antes do merge: consultar advisories oficiais/GitHub Advisory Database para versões diretas e transitivas do lockfile, e avisos/release notes dos repositórios oficiais actions/checkout e actions/setup-node para os SHAs usados. Registrar fonte, data, versões afetadas, alcance no CI e decisão; opcionalmente executar `pnpm audit --json` com autorização para consulta ao registry, sem atualizar dependências. Qualquer correção requer avaliação de impacto, autorização específica e repetição dos gates pertinentes. Nenhuma consulta de advisories ou auditoria foi executada neste arquivamento.

Verificações posteriores concluídas: `CI=true TURBO_TELEMETRY_DISABLED=1 pnpm check`, com diretório do Node aprovado priorizado no PATH, saiu 0: lint, typecheck e format:check, três tarefas aprovadas e zero cache. Comparação SHA-256 dos demais arquivos rastreados confirmou implementação, dependências, lockfile, configurações e .gitkeep intactos. Nove documentos (quatro de encerramento e cinco Markdown OpenSpec) tiveram destinos relativos de links verificados, sem arquivos ausentes; âncoras e URLs externas não foram validadas nesse teste. `git diff --check` passou. Diff documental revisado; o inventário Git mostra quatro documentos modificados, cinco origens removidas e seis arquivos não rastreados (cinco destinos do movimento e a main spec), com staging vazio. Não houve remoção do conteúdo histórico.

## Publicação, advisories e integração — 2026-12-05

Encerramento versionado em 75e379dbe291102b3eaa4f273d7209b6f042858e e publicado mediante autorização. Push HTTPS inicial falhou por helper ausente; repetição com `git -c credential.helper= -c 'credential.helper=!gh auth git-credential' push origin feat/workspace-foundation` passou sem alterar configuração persistente. [Run 47560154933](https://github.com/ehurafa/crypto-exchange/actions/runs/47560154933) aprovou esse SHA: Node 24.15.0, Corepack 0.34.6, pnpm 11.13.0, frozen com peers estritos, três quality gates aprovados e zero cache.

Consulta autorizada: `pnpm audit --json` saiu 0, sem advisories e com todas as contagens de severidade em zero; metadata contabilizou 107 itens. Consultas GET à GitHub Advisory Database, ecosystem=actions e affects=actions/checkout ou actions/setup-node, retornaram listas vazias. Releases oficiais v7.0.1/v7.2.0 consultadas; refs das tags corresponderam aos SHAs completos do workflow. Ausência de achados reportados não prova ausência de vulnerabilidades; não houve auditoria integral, instalação nem atualização de dependências.

PR #1 retirado de draft e posteriormente integrado, com aprovações humanas separadas. `gh pr merge 1 --squash --match-head-commit 75e379dbe291102b3eaa4f273d7209b6f042858e` utilizou título `chore(workspace): establish workspace foundation`. Resultado: commit f652ee08119d9127406d93e41295df0a329fb5ff na main. [Run 47560493657](https://github.com/ehurafa/crypto-exchange/actions/runs/47560493657), disparado automaticamente pelo push da integração, concluiu success; bootstrap, instalação e quality gates aprovados. PR MERGED; branch feature preservada; nenhuma release criada.

Retomada pós-merge: fetch confirmado; `git merge-base --is-ancestor main origin/main` saiu 1. Main local de95df3 e origin/main f652ee0 divergiram pelo squash. `git diff feat/workspace-foundation origin/main` vazio, comprovando igualdade de conteúdo versionado. Sem reset ou merge local adicional. Atualização documental feita na feature existente; alinhamento da main pendente de autorização para preservar a referência antiga e reposicionar a branch. Application Foundation não iniciada; Docker permanece independente.

## Fechamento documental pós-merge — 2026-12-05

Sincronização local concluída na atividade anterior, sob autorização específica: `git branch backup/main-before-workspace-sync main`, `git branch -f main origin/main` e `git switch main`. Backup preserva de95df39a4d3d238138da3aee85b3678c3fbb58f; feature preserva 75e379dbe291102b3eaa4f273d7209b6f042858e; main e origin/main apontam para f652ee08119d9127406d93e41295df0a329fb5ff. Hashes das três alterações documentais foram conferidos antes/depois, sem perda. Isso resolve a pendência de sincronização descrita no registro anterior, mantendo a divergência histórica explicada e preservada no backup.

Workspace Foundation implementada, verificada, arquivada e integrada: 12/12 tarefas, oito requisitos, 16 cenários, Main Spec consolidada e cinco artefatos históricos em archive/2026-12-05-workspace-foundation. Application Foundation é a próxima mudança, não iniciada. HTTP Contract Foundation, Persistence Foundation e Design System Foundation pendentes. Docker/WSL é pendência independente. Dev Academy é aplicação educacional independente e não foi alterada. Nenhuma release v0.1.0 concluída.

Limite de segurança confirmado por leitura dos registros: `pnpm audit --json` retornou exit 0 e nenhuma vulnerabilidade reportada nos 107 itens contabilizados; consultas das duas Actions retornaram nenhum advisory. SHAs conferidos: checkout v7.0.1 = 3d3c42e5aac5ba805825da76410c181273ba90b1; setup-node v7.2.0 = 8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce. Não foram encontradas evidências específicas de consulta de advisories para Node.js 24.15.0, Corepack 0.34.6, pnpm 11.13.0 ou OpenSpec 2.1.1 enquanto ferramentas do ambiente. Validação de versões/runtime não cobre essa lacuna. Não inferir segurança integral da ausência de achados reportados. Nenhuma nova auditoria ou atualização executada neste fechamento.

Escopo documental desta atividade: somente SESSION.md, docs/toolchain/validation-report.md e docs/evidence/index.md; registros históricos e alterações preexistentes preservados. Commit candidato, ainda não executado: `docs(workspace): record foundation integration and handoff`. CI remoto comprovado refere-se aos SHAs registrados, não a um futuro commit documental.

Verificações deste fechamento: `CI=true TURBO_TELEMETRY_DISABLED=1 pnpm check`, priorizando o diretório do Node aprovado no PATH, exit 0, três tarefas aprovadas (lint/typecheck/format:check), zero cache, 4.568s. `openspec validate --specs --strict --json`: workspace-tooling valid:true, issues vazio; `openspec list --json`: nenhuma mudança ativa. `git diff --check` aprovado. Comparação byte a byte de todos os demais arquivos rastreados contra HEAD confirmou implementação, configurações, dependências, lockfile, workflow, Main Spec e cinco artefatos históricos intactos. Inventário limitado aos três documentos autorizados, staging vazio e nenhum arquivo não rastreado. Diff dos três documentos revisado; formatação documental reconferida após registro destes resultados. Sem staging, commit, push ou alteração de branches nesta atividade.

## Manutenção Node 24 — 2026-12-06

Usuário aprovou Node 24.23.0/Corepack 0.36.0 e o procedimento delimitado. NVM 0.40.5 instalou o binário https://nodejs.org/dist/v24.23.0/node-v24.23.0-linux-x64.tar.xz; checksum SHA-256 conferido pelo NVM (Checksums matched). Node v24.23.0, npm 11.21.3 incluído e Corepack 0.36.0 confirmados. Node 24.15.0 e alias default 24.15 preservados; sem cópia de globals, mudança de perfil ou remoção da instalação anterior. Novos terminais devem selecionar explicitamente a versão do projeto.

Comandos executados: `nvm install 24.23.0 --skip-default-packages`; `nvm use 24.23.0`; `corepack enable --install-directory "$(dirname "$(node -p 'process.execPath')")" pnpm`; `COREPACK_DEFAULT_TO_LATEST=0 corepack install`. O PATH foi priorizado com o diretório de process.execPath, conforme README. A primeira validação omitiu essa prioridade e parou no guard; uma primeira fixture negativa também usou o standalone Node 26, portanto foi descartada como evidência do novo runtime. Repetição com PATH correto confirmou pnpm 11.13.0 e pnpm exec node v24.23.0. Nenhuma verificação desabilitada.

engineStrict/strictPeerDependencies/saveExact true. `pnpm install --frozen-lockfile --strict-peer-dependencies`: exit 0, lockfile atualizado não foi necessário, dependências existentes reutilizadas. `CI=true TURBO_TELEMETRY_DISABLED=1 pnpm check`: exit 0, três tarefas root aprovadas, zero cache, 4.412s na primeira execução positiva. Não representa instalação limpa nem nova auditoria de supply chain; mensagem de verificação anterior do pnpm não equivale a consulta atual de advisories.

Negativos: guard com versão esperada v0.0.0 retornou 1; fixture temporária com engines >=25 <26, políticas estritas e `pnpm install --offline --frozen-lockfile` retornou ERR_PNPM_UNSUPPORTED_ENGINE/exit 1 e Got v24.23.0 antes da instalação. Fixture removida. Testa rejeição de engine incompatível, não execução do projeto no runtime antigo. Novo piso >=24.23.0 <25 exclui 24.15.0; não executar desenvolvimento normal nele.

Workflow local atualizado com Node 24.23.0/Corepack 0.36.0; SHAs/permissões/frozen preservados. OpenSpec 2.1.1 executado pelo Node novo usando entrada JS da instalação anterior, sem reinstalar global: strict da mudança e da Main Spec aprovados. CI remoto permanece pendente. A manutenção não executa Next/Nest, não conclui 1.2 e não altera versões de dependências.

Lockfile preservado: SHA-256 fe59394710462476a15b1a57ab6abd168b12fa557619b48a62a161f028aa7172. Cópias prévias dos arquivos e hashes para recuperação em /tmp/crypto-runtime-before-tdqdcowk; resultados essenciais estão registrados aqui. Rollback operacional não foi necessário nem testado integralmente. Nenhum staging/commit/push. Anúncio HIGH de 09/12 reconfirmado como futuro; atualização não garante eliminação de vulnerabilidades ainda não corrigidas.

Verificação final após documentação: pnpm check exit 0, três tarefas, zero cache, 4.287s. Probe CJS temporário via NODE_OPTIONS registrou RUNTIME lint/typecheck/format:check v24.23.0; removido ao terminar. OpenSpec strict reconfirmado. Comparação SHA-256 com cópias anteriores identificou exatamente os nove arquivos autorizados; demais arquivos intactos e staging vazio. Diff executável revisado: somente referências de runtime/Corepack e piso engines, sem alteração de Actions ou permissões. git diff --check aprovado.

## Application Foundation — experimento 1.2 parcial, 2026-12-07

Autorização específica recebida após manutenção local. Branch feat/application-foundation, HEAD 8236e34, alterações anteriores preservadas; schema spec-driven, progresso 1/12. Área isolada /tmp/crypto-af-compat.2szlsy4z, store próprio, sem .git/.env/credenciais ou node_modules copiados. Node 24.23.0/Corepack 0.36.0/pnpm 11.13.0 confirmados via PATH do Node aprovado. Nenhuma aplicação criada no repositório. O experimento não foi concluído: bloqueios de lint abaixo, tarefa 1.2 desmarcada.

### Resultados reais

| Verificação                                                     | Resultado                                                                                                                                        |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Instalação conjunta --ignore-scripts --strict-peer-dependencies | Exit 0; 406 resolvidos, 334 downloads, 332 adicionados; sem relaxar políticas                                                                    |
| Inspeção lifecycle                                              | Manifests instalados inspecionados, sem preinstall/install/postinstall encontrados; nenhum allow-all ou script extra habilitado                  |
| Consulta pnpm audit --json                                      | Nenhum advisory reportado, contadores de severidade zero; metadata totalDependencies 406. Não garante segurança integral ou cobre o runtime Node |
| Frozen sem --ignore-scripts                                     | Exit 0, repetido; lockfile temporário preservado                                                                                                 |
| tsc API + Vitest                                                | Exit 0; dois arquivos, três testes: config, metadados/DI/HTTP real e provider ausente                                                            |
| Next build                                                      | Exit 0, Next 16.5.0/Turbopack, compilação e TypeScript aprovados, rota / estática                                                                |
| API sinais                                                      | SIGTERM e SIGINT encerraram e liberaram portas; códigos -15/-2 no subprocess Python, não exit 0 artificial                                       |
| Web independente                                                | GET / 200 com API parada, pt-BR/main/identidade; SIGTERM exit 143 e porta liberada                                                               |
| Config inválida e porta API ocupada                             | Exit 1; sem listener/READY indevido; campos inválidos sem sentinela                                                                              |
| Logging API                                                     | Linhas JSON parseáveis com timestamp/contexto; READY presente no positivo; Authorization/Cookie/query/sentinelas ausentes                        |
| Lint TS/TSX positivo                                            | CLI aceitou fontes e configs; não prova typecheck do flat config                                                                                 |
| Escopos print-config                                            | 38 regras Next/Hooks ativas na web; zero dessas regras na API/root                                                                               |
| Hooks e root negativos                                          | Exit 1, rules-of-hooks e no-unused-vars identificados                                                                                            |
| Dist antigo                                                     | Build limpo com erro TS falhou antes do Vitest; dist/main.js ausente; restauração passou                                                         |
| Metadados ausentes                                              | Testes falharam com emitDecoratorMetadata false; restauração passou                                                                              |
| Root tsc/checkJs                                                | Exit 2, TS2322 em eslint.config.mjs: tipos do plugin React Hooks incompatíveis com Plugin do defineConfig                                        |
| Next negativo                                                   | Exit 0, nenhum diagnóstico para <a href="/about"> com página App Router correspondente; esperado exit 1. NÃO aprovado                            |

Limites: nenhum pnpm check agregado completo do experimento foi declarado aprovado. Formatação agregada/propagação, negativos de engine/peer/frozen do experimento, demais smokes e revisão completa de transitivas permanecem pendentes. Os negativos da manutenção anterior não são atribuídos a este experimento. Playwright/CI remoto não executados. Não houve correção de tipos via cast, any, supressão, skipLibCheck ou checkJs desativado.

### Bloqueios e próxima decisão

O plugin React Hooks 7.1.1 exporta configs.flat aninhado cuja declaração não satisfaz a forma de Plugin esperada pelo ESLint 10.16.0 no defineConfig. Lint em runtime e validação de tipos são verificações distintas. Candidato a investigar: registrar apenas a superfície meta/rules do plugin ou outra composição oficialmente suportada, preservando todas as regras e checkJs; não aplicado. Exige validar que tipos das próprias regras também são compatíveis, sem presumir solução.

A regra Next no-html-link-for-pages consta com severidade 2 e settings.next.rootDir apps/web/, mas o caso negativo não reportou erro. Código instalado inspecionado usa resolução de diretórios e avaliação estática de href; causa ainda não comprovada. Não substituir silenciosamente o negativo por um mais fácil, nem declarar cobertura apenas por print-config. Próxima atividade recomendada: investigação restrita da composição/configuração e eventual revisão do Design sob aprovação, seguida de repetição do gate.

### Comandos e reprodução

Preparar PATH priorizando dirname de process.execPath do Node 24.23.0; COREPACK_DEFAULT_TO_LATEST=0. Usar diretório mktemp próprio, manifests exatos abaixo e pnpm-workspace.yaml com apps/*, engineStrict/strictPeerDependencies/saveExact true. Não usar scripts de produto ou fontes fora do experimento.

```bash
pnpm install --ignore-scripts --strict-peer-dependencies --store-dir "$AF_SPIKE/.store"
pnpm audit --json
pnpm install --frozen-lockfile --strict-peer-dependencies --store-dir "$AF_SPIKE/.store"
pnpm --filter @cryptoexchange/api test
NEXT_TELEMETRY_DISABLED=1 pnpm --filter @cryptoexchange/web build
python3 lifecycle.py
pnpm exec eslint --print-config apps/web/app/page.tsx > web-lint.json
pnpm exec eslint --print-config apps/api/src/health.controller.ts > api-lint.json
pnpm exec eslint --print-config eslint.config.mjs > root-lint.json
pnpm exec eslint eslint.config.mjs prettier.config.mjs apps/api/src apps/web/app
pnpm exec tsc -p tsconfig.json --noEmit
python3 negative.py
```

O primeiro negative.py interrompeu no assert do caso Next; a segunda execução registrou explicitamente essa falha e continuou somente negativos independentes, sem converter o resultado em aprovação. Todos os arquivos-fonte deliberadamente inválidos foram restaurados em finally. Processos foram encerrados por PID/grupo próprio com timeout, sem pkill amplo.

Lockfile temporário SHA-256: `cf85d1fd0761c15e6008f15e549d1b9a7a5d32ba2bdec23143b5fc3109b3a5a7`. Repositório e lockfile original foram comparados por hash antes da escrita das evidências: nenhuma alteração pelo experimento. Lockfile original continua fe59394710462476a15b1a57ab6abd168b12fa557619b48a62a161f028aa7172.

#### Registro: package.json

```text
{
  "name": "crypto-af-experiment",
  "private": true,
  "packageManager": "pnpm@11.13.0",
  "engines": {
    "node": ">=24.23.0 <25"
  },
  "devDependencies": {
    "@eslint/js": "10.0.1",
    "@types/node": "24.19.4",
    "eslint": "10.16.0",
    "prettier": "3.10.1",
    "turbo": "2.11.13",
    "typescript": "6.0.3",
    "typescript-eslint": "8.74.0",
    "@next/eslint-plugin-next": "16.5.0",
    "eslint-plugin-react-hooks": "7.1.1"
  },
  "scripts": {}
}

```

#### Registro: pnpm-workspace.yaml

```text
packages:
  - apps/*
engineStrict: true
strictPeerDependencies: true
saveExact: true

```

#### Registro: apps/api/package.json

```text
{
  "name": "@cryptoexchange/api",
  "private": true,
  "type": "module",
  "dependencies": {
    "@nestjs/common": "12.6.3",
    "@nestjs/core": "12.6.3",
    "@nestjs/platform-express": "12.6.3",
    "reflect-metadata": "0.2.2",
    "rxjs": "7.8.2",
    "zod": "4.6.7"
  },
  "devDependencies": {
    "@nestjs/testing": "12.6.3",
    "@types/express": "5.0.6",
    "vitest": "5.1.2",
    "vite": "8.4.1",
    "supertest": "7.3.2",
    "@types/supertest": "7.2.1"
  },
  "scripts": {
    "build": "node -e \"require('node:fs').rmSync('dist',{recursive:true,force:true})\" && tsc -p tsconfig.json",
    "start": "node dist/main.js",
    "test": "pnpm build && vitest run",
    "typecheck": "tsc -p tsconfig.json --noEmit"
  }
}

```

#### Registro: apps/web/package.json

```text
{
  "name": "@cryptoexchange/web",
  "private": true,
  "dependencies": {
    "next": "16.5.0",
    "react": "19.3.1",
    "react-dom": "19.3.1"
  },
  "devDependencies": {
    "@types/react": "19.3.3",
    "@types/react-dom": "19.3.0"
  },
  "scripts": {
    "dev": "next dev --hostname 127.0.0.1",
    "build": "next build",
    "start": "next start --hostname 127.0.0.1",
    "typecheck": "tsc --noEmit"
  }
}

```

#### Registro: root-types.log

```text
eslint.config.mjs(10,72): error TS2322: Type '{ meta: { name: string; version: string; }; rules: { 'component-hook-factories': RuleModule; 'exhaustive-deps': { meta: { type: "suggestion"; docs: { description: string; recommended: true; url: string; }; fixable: "code"; hasSuggestions: true; schema: { ...; }[]; }; create(context: RuleContext): { ...; }; }; 'rules...' is not assignable to type 'Plugin'.
  Types of property 'configs' are incompatible.
    Type '{ recommended: { plugins: string[]; rules: RulesConfig; }; 'recommended-latest': { plugins: string[]; rules: RulesConfig; }; flat: { recommended: ReactHooksFlatConfig; "recommended-latest": ReactHooksFlatConfig; }; }' is not assignable to type 'Record<string, LegacyConfigObject<RulesConfig, RulesConfig> | ConfigObject<RulesConfig> | ConfigObject<RulesConfig>[]>'.
      Property 'flat' is incompatible with index signature.
        Type '{ recommended: ReactHooksFlatConfig; "recommended-latest": ReactHooksFlatConfig; }' is not assignable to type 'LegacyConfigObject<RulesConfig, RulesConfig> | ConfigObject<RulesConfig> | ConfigObject<RulesConfig>[]'.

```

#### Registro: negative-results.json

```text
[
  {
    "case": "scope-web",
    "webRules": 38
  },
  {
    "case": "scope-api",
    "webRules": 0
  },
  {
    "case": "scope-root",
    "webRules": 0
  },
  {
    "case": "hooks-negative",
    "exit": 1
  },
  {
    "case": "next-negative",
    "exit": 0,
    "expectedRuleReported": false
  },
  {
    "case": "root-lint-negative",
    "exit": 1
  },
  {
    "case": "stale-dist",
    "exit": 1,
    "vitestNotRun": true
  },
  {
    "case": "metadata-negative",
    "exit": 1
  },
  {
    "case": "api-restored",
    "exit": 0
  }
]
```

#### Registro: lifecycle-results.json

```text
[
  {
    "case": "api-SIGTERM",
    "exit": -15,
    "portReleased": true,
    "sentinelAbsent": true
  },
  {
    "case": "api-SIGINT",
    "exit": -2,
    "portReleased": true,
    "sentinelAbsent": true
  },
  {
    "case": "invalid-API_PORT",
    "exit": 1,
    "portReleased": true,
    "sentinelAbsent": true
  },
  {
    "case": "invalid-LOG_LEVEL",
    "exit": 1,
    "portReleased": true,
    "sentinelAbsent": true
  },
  {
    "case": "web-independent",
    "exit": 143,
    "portReleased": true,
    "sentinelAbsent": true
  },
  {
    "case": "occupied-api",
    "exit": 1
  }
]
```

### Fontes do experimento preservadas para reprodução

Scripts abaixo são evidência da área temporária, não código incorporado ao produto. Substituir o caminho do checkout em prepare.py ao reproduzir. Configurações-base lidas do checkout no estado anterior à tarefa; suas versões e flags estão preservadas na Workspace Foundation. Os manifests iniciais são os acima sem scripts (scripts não alteram resolução do lockfile).

#### Fonte: prepare.py

```python
from pathlib import Path
import json,shutil
p=Path(__file__).parent
repo=Path('/home/gomes/PROJECTS/crypto-exchange')
def w(f,s):
 q=p/f;q.parent.mkdir(parents=True,exist_ok=True);q.write_text(s.strip()+'\n')
def j(f,d):w(f,json.dumps(d,indent=2))
for f in ['tsconfig.base.json','tsconfig.json','prettier.config.mjs']:shutil.copy2(repo/f,p/f)
w('.prettierignore','node_modules\n.store\ndist\n.next\n.turbo\n')
w('eslint.config.mjs', '''import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';
import next from '@next/eslint-plugin-next';
import hooks from 'eslint-plugin-react-hooks';
export default defineConfig(
 globalIgnores(['**/node_modules/**','**/dist/**','**/.next/**','**/.store/**','**/.turbo/**']),
 { files:['**/*.mjs'], extends:[js.configs.recommended] },
 { files:['**/*.ts','**/*.tsx'], extends:[tseslint.configs.recommended] },
 { files:['apps/web/**/*.{ts,tsx,js,jsx}'], plugins:{'@next/next':next,'react-hooks':hooks},
 settings:{next:{rootDir:'apps/web/'}}, rules:{...next.configs.recommended.rules,...next.configs['core-web-vitals'].rules,...hooks.configs.recommended.rules}}
);''')
api=json.loads((p/'apps/api/package.json').read_text());api['scripts']={'build':'node -e "require(\'node:fs\').rmSync(\'dist\',{recursive:true,force:true})" && tsc -p tsconfig.json','start':'node dist/main.js','test':'pnpm build && vitest run','typecheck':'tsc -p tsconfig.json --noEmit'};j('apps/api/package.json',api)
j('apps/api/tsconfig.json',{'extends':'../../tsconfig.base.json','compilerOptions':{'target':'ES2022','module':'NodeNext','moduleResolution':'NodeNext','experimentalDecorators':True,'emitDecoratorMetadata':True,'outDir':'dist','rootDir':'src','noEmitOnError':True,'incremental':False,'skipLibCheck':False,'types':['node'],'esModuleInterop':True},'include':['src/**/*.ts']})
w('apps/api/src/config.ts','''import { z } from 'zod';
const schema = z.object({
 API_HOST:z.string().min(1).regex(/^\\S+$/).default('127.0.0.1'),
 API_PORT:z.coerce.number().int().min(1).max(65535).default(3001),
 LOG_LEVEL:z.enum(['debug','info','warn','error']).default('info'),
 NODE_ENV:z.enum(['development','test','production']).default('development'),
});
export function parseConfig(env: NodeJS.ProcessEnv) {
 const result=schema.safeParse({API_HOST:env.API_HOST,API_PORT:env.API_PORT,LOG_LEVEL:env.LOG_LEVEL,NODE_ENV:env.NODE_ENV});
 if(!result.success) throw new Error('CONFIG_INVALID '+result.error.issues.map(x=>x.path.join('.')).join(','));
 return result.data;
}''')
w('apps/api/src/health.service.ts',"import { Injectable } from '@nestjs/common';\n@Injectable()\nexport class HealthService { status(){ return {status:'ok'}; } }")
w('apps/api/src/health.controller.ts',"import { Controller, Get } from '@nestjs/common';\nimport { HealthService } from './health.service.js';\n@Controller('health')\nexport class HealthController { constructor(private readonly health:HealthService){} @Get() status(){return this.health.status();} }")
w('apps/api/src/app.module.ts',"import { Module } from '@nestjs/common';\nimport { HealthController } from './health.controller.js';\nimport { HealthService } from './health.service.js';\n@Module({controllers:[HealthController],providers:[HealthService]})\nexport class AppModule {}")
w('apps/api/src/app.ts',"import 'reflect-metadata';\nimport { NestFactory } from '@nestjs/core';\nimport { ConsoleLogger } from '@nestjs/common';\nimport { AppModule } from './app.module.js';\nimport { parseConfig } from './config.js';\nexport async function createApp(config: ReturnType<typeof parseConfig>) {\n const logger=new ConsoleLogger({json:true,logLevels:config.LOG_LEVEL==='debug'?['debug','log','warn','error']:config.LOG_LEVEL==='info'?['log','warn','error']:config.LOG_LEVEL==='warn'?['warn','error']:['error']});\n const app=await NestFactory.create(AppModule,{logger,abortOnError:false});\n app.enableShutdownHooks();\n return {app,logger};\n}")
w('apps/api/src/main.ts',"import 'reflect-metadata';\nimport { parseConfig } from './config.js';\nimport { createApp } from './app.js';\ntry {\n const config=parseConfig(process.env);\n const {app,logger}=await createApp(config);\n try { await app.listen(config.API_PORT,config.API_HOST); logger.log('READY','Bootstrap'); } catch {await app.close(); throw new Error('START_FAILED');}\n} catch(error:unknown) {\n console.error(JSON.stringify({level:'error',timestamp:Date.now(),context:'Bootstrap',message:error instanceof Error && error.message.startsWith('CONFIG_INVALID')?error.message:'START_FAILED'}));\n process.exitCode=1;\n}")
w('apps/api/vitest.config.mjs',"import { defineConfig } from 'vitest/config';\nexport default defineConfig({test:{include:['test/*.test.mjs'],testTimeout:10000,hookTimeout:10000}});")
w('apps/api/test/di-health.test.mjs',"import 'reflect-metadata';\nimport { expect,test } from 'vitest';\nimport { Test } from '@nestjs/testing';\nimport request from 'supertest';\nimport { AppModule } from '../dist/app.module.js';\nimport { HealthController } from '../dist/health.controller.js';\nimport { HealthService } from '../dist/health.service.js';\ntest('metadata and real container HTTP',async()=>{\n expect(Reflect.getMetadata('design:paramtypes',HealthController)).toEqual([HealthService]);\n const module=await Test.createTestingModule({imports:[AppModule]}).compile();\n const app=module.createNestApplication();\n try {await app.listen(0,'127.0.0.1'); await request(app.getHttpServer()).get('/health').expect(200).expect({status:'ok'}); expect(module.get(HealthService)).toBeInstanceOf(HealthService);}finally{await app.close();}\n});\ntest('missing provider rejected',async()=>{await expect(Test.createTestingModule({controllers:[HealthController]}).compile()).rejects.toThrow();});")
w('apps/api/test/config.test.mjs',"import {test,expect} from 'vitest';\nimport {parseConfig} from '../dist/config.js';\ntest('defaults and invalid values',()=>{expect(parseConfig({}).API_PORT).toBe(3001);for(const key of ['API_PORT','LOG_LEVEL']){expect(()=>parseConfig({[key]:'SECRET_SENTINEL'})).toThrow('CONFIG_INVALID');try{parseConfig({[key]:'SECRET_SENTINEL'});}catch(e){expect(e.message).not.toContain('SECRET_SENTINEL');}}});")
web=json.loads((p/'apps/web/package.json').read_text());web['scripts']={'dev':'next dev --hostname 127.0.0.1','build':'next build','start':'next start --hostname 127.0.0.1','typecheck':'tsc --noEmit'};j('apps/web/package.json',web)
j('apps/web/tsconfig.json',{'extends':'../../tsconfig.base.json','compilerOptions':{'target':'ES2022','lib':['dom','dom.iterable','esnext'],'module':'ESNext','moduleResolution':'Bundler','jsx':'preserve','noEmit':True,'skipLibCheck':False,'esModuleInterop':True,'resolveJsonModule':True,'isolatedModules':True,'plugins':[{'name':'next'}]},'include':['next-env.d.ts','app/**/*.tsx','.next/types/**/*.ts'],'exclude':['node_modules']})
w('apps/web/app/layout.tsx',"import type { ReactNode } from 'react';\nimport './globals.css';\nexport const metadata={title:'CryptoExchange — experimento'};\nexport default function Layout({children}:{children:ReactNode}) {return <html lang=\"pt-BR\"><body>{children}</body></html>;}")
w('apps/web/app/page.tsx',"export default function Page(){return <main><h1>CryptoExchange</h1><p>Ambiente em construção para simulação.</p></main>;}")
w('apps/web/app/globals.css','body { font-family: sans-serif; }')

```

#### Fonte: lifecycle.py

```python
import subprocess,os,time,socket,urllib.request,json,signal
from pathlib import Path
p=Path(__file__).parent
results=[]
def port():
 with socket.socket() as s:s.bind(('127.0.0.1',0));return s.getsockname()[1]
def free(n):
 with socket.socket() as s:return s.connect_ex(('127.0.0.1',n))!=0
def run(name,web=False,override=None,expect_failure=False,sig=signal.SIGTERM):
 n=port();env=dict(os.environ,API_PORT=str(n),NEXT_TELEMETRY_DISABLED='1');env.update(override or {})
 cmd=['node','dist/main.js'] if not web else ['node','node_modules/next/dist/bin/next','start','--hostname','127.0.0.1','--port',str(n)]
 f=p/(name+'.log')
 with f.open('w') as log:
  proc=subprocess.Popen(cmd,cwd=p/'apps'/('web' if web else 'api'),env=env,stdout=log,stderr=subprocess.STDOUT,start_new_session=True)
  try:
   if expect_failure:
    code=proc.wait(timeout=10);assert code!=0;assert free(n);body=''
   else:
    deadline=time.monotonic()+20
    while True:
     try:
      req=urllib.request.Request('http://127.0.0.1:'+str(n)+('/' if web else '/health?secret=SECRET_SENTINEL'),headers={'Authorization':'SECRET_SENTINEL','Cookie':'token=SECRET_SENTINEL'})
      with urllib.request.urlopen(req,timeout=1) as r: assert r.status==200;body=r.read().decode()
      break
     except OSError:
      if proc.poll() is not None or time.monotonic()>deadline:raise
      time.sleep(.1)
    if web:assert 'CryptoExchange' in body and 'pt-BR' in body and '<main' in body
    else:assert json.loads(body)=={'status':'ok'}
    os.killpg(proc.pid,sig);code=proc.wait(timeout=10);assert free(n)
  finally:
   if proc.poll() is None:os.killpg(proc.pid,signal.SIGKILL);proc.wait()
 text=f.read_text();assert 'SECRET_SENTINEL' not in text
 if not web:
  lines=[json.loads(l) for l in text.splitlines() if l.strip()];assert lines and all('context' in l and 'timestamp' in l for l in lines)
  if not expect_failure:assert any(l.get('message')=='READY' for l in lines)
 results.append({'case':name,'exit':code,'portReleased':free(n),'sentinelAbsent':True})
for sig in [signal.SIGTERM,signal.SIGINT]:run('api-'+sig.name,sig=sig)
for key in ['API_PORT','LOG_LEVEL']:run('invalid-'+key,override={key:'SECRET_SENTINEL'},expect_failure=True)
run('web-independent',web=True)
# occupied API port: no false READY, cleanup
with socket.socket() as s:
 s.bind(('127.0.0.1',0));s.listen();n=s.getsockname()[1]
 r=subprocess.run(['node','dist/main.js'],cwd=p/'apps/api',env=dict(os.environ,API_PORT=str(n)),text=True,capture_output=True,timeout=10)
 assert r.returncode!=0 and '"message":"READY"' not in r.stdout
 results.append({'case':'occupied-api','exit':r.returncode})
(p/'lifecycle-results.json').write_text(json.dumps(results,indent=2));print(json.dumps(results,indent=2))

```

#### Fonte: negative.py

```python
from pathlib import Path
import subprocess,json,hashlib
p=Path(__file__).parent
results=[]
def run(args,cwd=p):
 r=subprocess.run(args,cwd=cwd,text=True,capture_output=True,timeout=60);return r
# config scopes
for name in ['web','api','root']:
 d=json.loads((p/(name+'-lint.json')).read_text());rules=d['rules'];active=[k for k,v in rules.items() if k.startswith(('@next/next/','react-hooks/')) and v[0]!=0];assert bool(active)==(name=='web');results.append({'case':'scope-'+name,'webRules':len(active)})
# hooks negative
f=p/'apps/web/app/negative.tsx'
try:
 f.write_text('"use client";\nimport {useState} from "react";\nexport default function Negative({flag}:{flag:boolean}) {if(flag){useState(0);}return null;}\n')
 r=run(['pnpm','exec','eslint',str(f),'-f','json']);assert r.returncode==1 and 'react-hooks/rules-of-hooks' in r.stdout;results.append({'case':'hooks-negative','exit':r.returncode})
finally:f.unlink(missing_ok=True)
# Next link negative, real app destination
about=p/'apps/web/app/about/page.tsx';about.parent.mkdir();about.write_text('export default function About(){return <main>About</main>;}\n')
f=p/'apps/web/app/page.tsx';old=f.read_bytes()
try:
 f.write_text('export default function Page(){return <main><a href="/about">About</a></main>;}\n')
 r=run(['pnpm','exec','eslint',str(f),'-f','json']);(p/'next-negative.json').write_text(r.stdout);results.append({'case':'next-negative','exit':r.returncode,'expectedRuleReported':'@next/next/no-html-link-for-pages' in r.stdout})
finally:f.write_bytes(old);about.unlink();about.parent.rmdir()
# root lint negative
f=p/'prettier.config.mjs';old=f.read_bytes()
try:
 f.write_bytes(old+b'\nconst unusedNegative = 1;\n');r=run(['pnpm','exec','eslint',str(f),'-f','json']);assert r.returncode==1 and 'no-unused-vars' in r.stdout;results.append({'case':'root-lint-negative','exit':1})
finally:f.write_bytes(old)
# clean build gate stops old dist
f=p/'apps/api/src/health.service.ts';old=f.read_bytes()
try:
 assert (p/'apps/api/dist/main.js').exists();f.write_bytes(old+b'\nexport const invalid: string = 1;\n');r=run(['pnpm','test'],p/'apps/api');(p/'stale-negative.log').write_text(r.stdout+r.stderr);assert r.returncode!=0 and not (p/'apps/api/dist/main.js').exists() and 'RUN  v' not in r.stdout;results.append({'case':'stale-dist','exit':r.returncode,'vitestNotRun':True})
finally:f.write_bytes(old)
# missing metadata rejected
f=p/'apps/api/tsconfig.json';old=f.read_bytes()
try:
 d=json.loads(old);d['compilerOptions']['emitDecoratorMetadata']=False;f.write_text(json.dumps(d));r=run(['pnpm','test'],p/'apps/api');(p/'metadata-negative.log').write_text(r.stdout+r.stderr);assert r.returncode!=0 and 'FAIL' in r.stdout+r.stderr;results.append({'case':'metadata-negative','exit':r.returncode})
finally:f.write_bytes(old)
r=run(['pnpm','test'],p/'apps/api');assert r.returncode==0;results.append({'case':'api-restored','exit':0});(p/'negative-results.json').write_text(json.dumps(results,indent=2));print(json.dumps(results,indent=2))

```

Verificações finais da entrega parcial: OpenSpec strict da mudança e da Main Spec aprovados; Prettier --check dos três documentos e git diff --check aprovados. Hashes comprovaram que somente SESSION, relatório e índice mudaram nesta tarefa, preservando todas as alterações anteriores, Tasks e lockfile. Staging vazio. Processos próprios encerrados e diretório temporário/store removidos após preservação das fontes e resultados acima. Nenhuma fixture permaneceu no workspace. Progresso 1/12, sem alegar conclusão do experimento.

## Investigação dos bloqueios de lint — 2026-12-07

Autorização recebida para investigar/corrigir lint isoladamente preservando versões/checkJs/cobertura. Experimento reconstruído das fontes preservadas acima em nova área temporária, sem reutilizar instalação anterior: 406 resolvidos, 334 baixados, 332 adicionados; instalação --ignore-scripts --strict-peer-dependencies exit 0. Node 24.23.0/Corepack 0.36.0/pnpm 11.13.0, dependências diretas mantidas. Nova resolução transitiva não é alegada como idêntica ao lockfile temporário já removido; esta rodada valida lint, não repete o gate completo.

### Correção Hooks comprovada na área isolada

Reprodução inicial: tsc -p tsconfig.json --noEmit voltou a retornar TS2322. Corrigido somente o registro do plugin no flat config:

```js
'react-hooks': { meta: hooks.meta, rules: hooks.rules }
```

Em vez do objeto completo hooks, registrar a superfície de plugin sem o catálogo configs. O catálogo aninhado configs.flat provocava incompatibilidade estrutural, embora as regras fossem compatíveis. Identidade de meta e rules confirmada por comparação === com o objeto original; nenhuma regra omitida, clone modificado, cast, any, supressão ou desativação de checkJs. tsc do root passou (exit 0), lint de configs/API/TSX passou (exit 0). Negativo Hook condicional retornou exit 1 com react-hooks/rules-of-hooks. print-config manteve 38 regras Next/Hooks ativas na web, zero dessas regras na API e configs root. Configuração do produto não foi alterada.

### Causa Next comprovada, correção pendente de decisão

Reproduzido o mesmo link HTML interno /about com apps/web/app/about/page.tsx. ESLint exit 0, nenhum diagnóstico, regra ativa com severidade 2. Inspeção da distribuição instalada @next/eslint-plugin-next 16.5.0, dist/utils/url.js e dist/rules/no-html-link-for-pages.js, seguida de execução das próprias funções auxiliares:

```json
{
  "regex": ["/^\\/about$/", "/^\\/$/"],
  "href": "/about/",
  "matches": false,
  "unnormalizedMatches": true
}
```

O gerador de regex de App Router remove o segmento page e produz ^/about$, enquanto normalizeURL acrescenta barra ao href, produzindo /about/. A própria expressão aceita /about, mas não /about/. Isso explica a não detecção da fixture; não é apenas erro de diretório nem ausência de ativação. A inspeção não prova que todas as rotas/regras Next sejam afetadas.

Não editar node_modules, não aplicar patch oculto, não trocar o caso negativo, não substituir por regra mais simples e não afirmar cobertura suficiente. Alternativas para decisão: avaliar documentalmente patch release do plugin que corrija esse caso, mantendo ESLint/TS e validando peers; ou propor patch explícito e rastreável da dependência, com custo de manutenção e autorização próprios. Nenhuma alternativa foi aplicada ou declarada disponível/corrigida sem verificação.

### Configuração completa corrigida somente para Hooks

```js
import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';
import next from '@next/eslint-plugin-next';
import hooks from 'eslint-plugin-react-hooks';
export default defineConfig(
  globalIgnores([
    '**/node_modules/**',
    '**/dist/**',
    '**/.next/**',
    '**/.store/**',
    '**/.turbo/**',
  ]),
  { files: ['**/*.mjs'], extends: [js.configs.recommended] },
  { files: ['**/*.ts', '**/*.tsx'], extends: [tseslint.configs.recommended] },
  {
    files: ['apps/web/**/*.{ts,tsx,js,jsx}'],
    plugins: {
      '@next/next': next,
      'react-hooks': { meta: hooks.meta, rules: hooks.rules },
    },
    settings: { next: { rootDir: 'apps/web/' } },
    rules: {
      ...next.configs.recommended.rules,
      ...next.configs['core-web-vitals'].rules,
      ...hooks.configs.recommended.rules,
    },
  },
);
```

Comandos: pnpm exec tsc -p tsconfig.json --noEmit; pnpm exec eslint eslint.config.mjs prettier.config.mjs apps/api/src apps/web/app; pnpm exec eslint --print-config para página, controller e config; negativos reais e comparação de identidade via import do plugin/config. Fixtures restauradas/removidas em finally. Hashes confirmaram repositório intacto antes das evidências. Sem servidor, app no produto, mudança executável, staging ou commit nesta retomada. Tarefa 1.2 continua desmarcada, progresso 1/12; agregado completo e critérios restantes dependem da resolução do bloqueio Next. Não iniciar 2.1.

Encerramento desta rodada: OpenSpec strict da mudança, Prettier --check dos três documentos e git diff --check passaram. Hashes confirmaram somente SESSION/relatório/índice alterados nesta rodada; Tasks, configurações, lockfile e alterações anteriores preservados. Staging vazio. Diretório temporário/store removidos após preservação das evidências; não houve servidores nesta investigação. Tentativa de leitura do código oficial v16.5.1 via ferramenta web retornou erro de acesso; não há evidência nesta rodada de que essa versão resolva o defeito, e nenhuma atualização foi proposta como comprovada.

## Avaliação da atualização mínima Next — 2026-12-08

Autorizada somente avaliação antes de instalar. Registry oficial consultado em https://registry.npmjs.org/@next%2feslint-plugin-next: versões estáveis 16.5.0 e 16.5.1 na linha 16.5; latest apontava para 16.5.1, canary para 16.6.0-canary.9. Tags usadas apenas para descoberta, não estratégia de instalação. 16.5.1 publicada em 2026-12-07T12:55:15.216Z. Licença MIT; engines e peers não declarados; mesmas dependências exatas fast-glob 3.3.1 e @eslint-community/eslint-utils 4.9.1. Ausência de peers não prova compatibilidade em execução.

Tarballs oficiais 16.5.0 e 16.5.1 lidos em memória por urllib/tarfile, sem extração em disco, instalação ou execução do código baixado. SHA-512 conferido contra dist.integrity em ambos; não equivale a verificação independente de assinatura/proveniência. Comparação de todos os arquivos: somente package/package.json mudou, exclusivamente version 16.5.0 → 16.5.1. O código e as declarações são idênticos. Consequentemente, esta atualização não oferece correção para o negativo Next já reproduzido.

Hashes SHA-256 iguais nas duas versões:

- dist/utils/url.js: 219194728597d02d8f7cecafd14d91e681c99f9fa169e5b7577bdf866993ef5a.
- dist/rules/no-html-link-for-pages.js: 208fc2667f9a65fc85aa2d779c83df4a864f99a9e781c03d6af136d70ea655a8.

Consulta GitHub Advisory Database, ecosystem npm, affects=@next/eslint-plugin-next@16.5.1: lista vazia. Não é auditoria integral. Tentativa de fonte GitHub raw v16.5.1 via ferramenta web falhou; análise realizada sobre a distribuição oficial npm efetivamente publicada, não sobre código presumido do GitHub.

Resultado: não recomendar 16.5.1 para resolver este bloqueio; nenhuma nova versão aprovada, instalada ou executada. Não adotar canary automaticamente. Opções: aguardar correção estável oficial ou aprovar patch explícito/rastreável inicialmente apenas no experimento. Candidato conceitual para investigar: normalizar também a rota no gerador de regex, normalizeURL(normalizeAppPath(url)), mantendo o mesmo negativo /about e adicionando regressões para raiz, slash e rotas aninhadas. Essa mudança não foi aplicada/testada; patch da dependência requer revisão do Design e autorização específica, sem edição silenciosa de node_modules nem substituição da fixture. Progresso 1/12; gate 1.2 pendente.

## Revisão proporcional do bloqueio Next — 2026-12-08

Investigação documental autorizada; Design atualizado com causa, configurações, alternativas A–D, plano de regressão e recomendação B pendente de decisão. Main Specs/Specs/Tasks/checkboxes preservados. Consulta GitHub identificou PR #94556 OPEN/merged:false, que descreve exatamente normalização divergente e recursão App Router; propostas abertas não equivalem a release. Release endpoint v16.5.1 respondeu 404; não invalida publicação npm e comparação anterior de código idêntico.

Documentação oficial rootDir/pagesDir trata descoberta de diretórios; não encontrada configuração suportada que resolva o falso negativo no App Router. Código no-sync-scripts 16.5.0 inspecionado em tarball na memória: condição script/src sem async/defer. Nenhum código baixado executado, dependência instalada ou patch aplicado. Ajuda pnpm 11.13.0 patch/patch-commit consultada, nenhum desses comandos de escrita executado. Detalhes e fontes no Design.

Recomendação revisada: comprovar integração por negativo específico no-sync-scripts após aprovação humana, preservando regra de links e limitação conhecida. Não é substituição já realizada nem alegação de cobertura equivalente. React Hooks meta/rules preservado; resultados anteriores não repetidos nesta revisão. Runtime: índice dist ainda 24.23.0; aviso de 09/12 continua futuro/HIGH, sem release corrigida nova constatada. Progresso 1/12; nenhum experimento nesta atividade.

## Aprovação da alternativa B — 2026-12-08

Aprovação humana explícita recebida para a revisão do caso negativo de integração Next. Design registra no-sync-scripts como fixture prospectiva, substituindo o requisito experimental nominal anterior sem apagar seu falso negativo. Positivos async/defer/Script previstos; nenhum resultado novo inventado. no-html-link-for-pages permanece habilitada e conhecida como incompleta; não houve patch ou atualização. Hooks meta/rules e demais critérios preservados. Specs/Tasks/checkboxes intactos, progresso 1/12. Esta entrega registra decisão, não retomada autorizada do experimento.

## Application Foundation 1.2 concluída — 2026-12-08

Retomada explicitamente autorizada após aprovação da alternativa B. Experimento reconstruído a partir das fontes preservadas, em /tmp/crypto-af-compat.a1xkop8n, store próprio; nenhuma aplicação ou dependência acrescentada ao projeto. Node v24.23.0, Corepack 0.36.0, pnpm 11.13.0 conferidos. Índice oficial Node ainda listava 24.23.0 como último 24; aviso HIGH de 09/12 segue anúncio futuro. Não há garantia de segurança integral ou aprovação de deploy.

Versões diretas mantidas conforme matriz, inclusive plugin Next 16.5.0 e Hooks 7.1.1, sem patch/fork. Preparação inicial --ignore-scripts com peers estritos: exit 0, 406 resolvidos, 334 downloads, 332 adicionados. Manifests instalados inspecionados, nenhum preinstall/install/postinstall encontrado; nenhuma allowlist global alterada. pnpm audit --json não reportou advisories, totalDependencies 406; não cobre todo risco de runtime/toolchain. Frozen posterior sem --ignore-scripts passou, repetido após negativos. Mensagem do pnpm sobre supply-chain verificada anteriormente não foi tratada como nova auditoria.

### Matriz de resultados desta rodada

| Critério                     | Evidência e resultado                                                                                                                            |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Instalação conjunta e frozen | Exit 0, peers/engines estritos e versões exatas; lock restaurado/preservado após fixtures                                                        |
| ESM/NodeNext e decorators    | API type:module, tsc 6.0.3 com experimentalDecorators/emitDecoratorMetadata; imports .js resolvidos, skipLibCheck false                          |
| DI/HTTP real                 | Nest Testing resolve HealthService; design:paramtypes identifica provider; Supertest GET /health 200 e corpo exato                               |
| Vitest sobre JS emitido      | Dois arquivos/três testes passaram; imports em dist, não src; provider ausente rejeitado                                                         |
| Dist obsoleto                | Build remove dist, noEmitOnError true/incremental false; erro TS2322 impede Vitest, dist/main.js ausente; restauração passa                      |
| Metadados ausentes           | emitDecoratorMetadata false provoca falha; restaurado e testes passam                                                                            |
| Next                         | Build Next 16.5.0/Turbopack e typecheck aprovados; start local, GET / 200, pt-BR/main/identidade, API parada                                     |
| Config/logs                  | API_PORT e LOG_LEVEL inválidos saem 1 sem listener; logs JSON com level/timestamp/context; sentinelas Authorization/Cookie/query/config ausentes |
| Lifecycle                    | API e web encerradas por SIGTERM e SIGINT, portas liberadas; portas ocupadas retornam 1 sem disponibilidade falsa                                |
| Hooks/checkJs                | Registro somente meta/rules, sem casts/supressões; root tsc/checkJs passou; Hook condicional reporta rules-of-hooks/exit 1                       |
| Next negativo aprovado       | Script com src sem async/defer reporta no-sync-scripts/exit 1; async/defer/Script passam exit 0                                                  |
| Escopos                      | print-config mantém Next/Hooks somente web; nenhum desses plugins aplicado à API/root                                                            |
| Agregado positivo            | pnpm check via Turbo: seis tarefas reais, seis aprovadas, zero cache; 22.44s inicial, 21.536s final                                              |
| Propagação negativa          | Defeitos separados no-unused-vars, TS2322 e formato fazem pnpm check sair 1; fontes restauradas                                                  |
| Engine negativo              | Manifest temporário >=25 <26 rejeitado com UNSUPPORTED_ENGINE; piso original restaurado                                                          |
| Frozen negativo              | Manifest/lock divergentes rejeitados com OUTDATED_LOCKFILE, sem regenerar lock                                                                   |
| Peer negativo                | Pacote local empacotado exige eslint ^9, consumidor oferece 10.16.0: PEER_DEP_ISSUES/exit 1, sem suprimir peers                                  |
| Restauração                  | Manifest/workspace/lock e fontes restaurados; peer-probe removido por frozen, agregado completo volta a 0                                        |

Os tempos pertencem ao ambiente local e não são benchmark nem comprovação de CI remoto. O agregado temporário tem seis tarefas root: lint, typecheck, format:check, build, test e smoke, cache:false; typecheck/test dependem de build, smoke depende de todos os pré-requisitos. Test e smoke recompilam a API de forma limpa antes de consumir dist; não há execução concorrente de clean/build do mesmo dist nessa ordem. Nenhum build/test artificial foi incluído no workspace do produto.

### Ajustes de fixture e limites

Primeira fixture peer via workspace:* com --lockfile-only não produziu erro, portanto não foi considerada comprovação. Substituída por tarball local de pacote mínimo sem código executável, declarando peer eslint ^9. Repetição sob CI=true encontrou frozen automático antes de validar peers; também não foi contada como aprovação. Fixture definitiva permite resolução com CI=false apenas nessa instalação deliberadamente divergente, autoInstallPeers:false e strictPeerDependencies:true. Isso evita instalar um peer para mascarar o conflito. Não é configuração do produto. Depois, restaurados bytes originais e executados frozen e agregado com CI=true. A mensagem sugerindo desabilitar strictPeerDependencies foi ignorada. Nenhum force/override/packageExtension usado.

O falso negativo de no-html-link-for-pages permanece documentado, regra habilitada e sem alegação de correção; mudança do caso experimental foi aprovada explicitamente. Testes de Script são lint estático, não carregam script/rede. Playwright, CI remoto, acessibilidade integral, persistência e regras financeiras não foram verificados. Tarefa 1.2 concluída como experimento local, não como implementação ou aprovação humana dos apps; próxima 2.1 exige autorização.

### Reprodução desta rodada

Reutilizar prepare.py da evidência anterior e os manifests exatos lá preservados. Aplicar somente na cópia a composição Hooks meta/rules; executar finish-setup.py abaixo, que define agregado e complementa lifecycle. Formatar explicitamente os arquivos temporários com Prettier antes do agregado. Manter fontes originais do projeto apenas como entrada de leitura. gates.py contém os negativos e restauração; peer-check.py mantém CI=false somente para a resolução negativa. O processo de instalação positiva/frozen continua CI=true. Guardar hashes antes e depois. Todos os resultados desta rodada referem-se à resolução própria, não à identidade do lockfile temporário das rodadas apagadas.

Lockfile do experimento SHA-256: `16fb1363904eb2123b33cd95e1a83c7a23ef63c90b3b8be033beaba76b23125f`. Lockfile original: `fe59394710462476a15b1a57ab6abd168b12fa557619b48a62a161f028aa7172`. Hashes de todos os arquivos do projeto foram conferidos antes de registrar evidências: nenhum alterado pelo experimento.

#### Evidência final: package.json

```text
{
  "name": "crypto-af-experiment",
  "private": true,
  "packageManager": "pnpm@11.13.0",
  "engines": {
    "node": ">=24.23.0 <25"
  },
  "devDependencies": {
    "@eslint/js": "10.0.1",
    "@types/node": "24.19.4",
    "eslint": "10.16.0",
    "prettier": "3.10.1",
    "turbo": "2.11.13",
    "typescript": "6.0.3",
    "typescript-eslint": "8.74.0",
    "@next/eslint-plugin-next": "16.5.0",
    "eslint-plugin-react-hooks": "7.1.1"
  },
  "scripts": {
    "lint": "eslint eslint.config.mjs prettier.config.mjs apps/api/src apps/web/app",
    "typecheck": "tsc -p tsconfig.json --noEmit && pnpm --filter @cryptoexchange/api typecheck && pnpm --filter @cryptoexchange/web typecheck",
    "format:check": "prettier --check package.json pnpm-workspace.yaml tsconfig.base.json tsconfig.json turbo.json eslint.config.mjs prettier.config.mjs \"apps/*/package.json\" \"apps/*/tsconfig.json\" \"apps/api/src/**/*.ts\" \"apps/api/test/*.mjs\" \"apps/web/app/**/*.{tsx,css}\"",
    "build": "pnpm --filter @cryptoexchange/api build && pnpm --filter @cryptoexchange/web build",
    "test": "pnpm --filter @cryptoexchange/api test",
    "smoke": "pnpm --filter @cryptoexchange/api build && python3 lifecycle.py",
    "check": "turbo run lint typecheck format:check build test smoke"
  }
}

```

#### Evidência final: turbo.json

```text
{
  "tasks": {
    "//#lint": {
      "cache": false
    },
    "//#format:check": {
      "cache": false
    },
    "//#build": {
      "cache": false
    },
    "//#typecheck": {
      "cache": false,
      "dependsOn": ["//#build"]
    },
    "//#test": {
      "cache": false,
      "dependsOn": ["//#build"]
    },
    "//#smoke": {
      "cache": false,
      "dependsOn": ["//#test", "//#typecheck", "//#lint", "//#format:check"]
    }
  }
}

```

#### Evidência final: eslint.config.mjs

```text
import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';
import next from '@next/eslint-plugin-next';
import hooks from 'eslint-plugin-react-hooks';
export default defineConfig(
  globalIgnores([
    '**/node_modules/**',
    '**/dist/**',
    '**/.next/**',
    '**/.store/**',
    '**/.turbo/**',
  ]),
  { files: ['**/*.mjs'], extends: [js.configs.recommended] },
  { files: ['**/*.ts', '**/*.tsx'], extends: [tseslint.configs.recommended] },
  {
    files: ['apps/web/**/*.{ts,tsx,js,jsx}'],
    plugins: {
      '@next/next': next,
      'react-hooks': { meta: hooks.meta, rules: hooks.rules },
    },
    settings: { next: { rootDir: 'apps/web/' } },
    rules: {
      ...next.configs.recommended.rules,
      ...next.configs['core-web-vitals'].rules,
      ...hooks.configs.recommended.rules,
    },
  },
);

```

#### Evidência final: lifecycle-results.json

```text
[
  {
    "case": "api-SIGTERM",
    "exit": -15,
    "portReleased": true,
    "sentinelAbsent": true
  },
  {
    "case": "api-SIGINT",
    "exit": -2,
    "portReleased": true,
    "sentinelAbsent": true
  },
  {
    "case": "invalid-API_PORT",
    "exit": 1,
    "portReleased": true,
    "sentinelAbsent": true
  },
  {
    "case": "invalid-LOG_LEVEL",
    "exit": 1,
    "portReleased": true,
    "sentinelAbsent": true
  },
  {
    "case": "web-independent",
    "exit": 143,
    "portReleased": true,
    "sentinelAbsent": true
  },
  {
    "case": "web-SIGINT",
    "exit": 130,
    "portReleased": true,
    "sentinelAbsent": true
  },
  {
    "case": "occupied-api",
    "exit": 1
  },
  {
    "case": "occupied-web",
    "exit": 1
  }
]
```

#### Evidência final: peer-corrected.log

```text
Scope: all 3 workspace projects
✓ Lockfile passes supply-chain policies (verified 3m ago)
Progress: resolved 1, reused 0, downloaded 0, added 0
Progress: resolved 125, reused 109, downloaded 1, added 0
Packages: +1
+
Progress: resolved 407, reused 334, downloaded 1, added 1, done
[ERR_PNPM_PEER_DEP_ISSUES] Unmet peer dependencies

✕ unmet peer eslint
  Installed: 10.16.0
  Wanted:
    ^9.0.0:
      peer-probe@1.0.0
hint: To disable failing on peer dependency issues, add the following to pnpm-workspace.yaml in your project root:

  strictPeerDependencies: false

```

#### Evidência final: engine.log

```text
[ERR_PNPM_UNSUPPORTED_ENGINE] Unsupported environment (bad pnpm and/or Node.js version)

Your Node version is incompatible with "/tmp/crypto-af-compat.a1xkop8n".

Expected version: >=25 <26
Got: v24.23.0

This is happening because the package's manifest has an engines.node field specified.
To fix this issue, install the required Node version.

```

#### Evidência final: lock-mismatch.log

```text
Scope: all 3 workspace projects
✓ Lockfile passes supply-chain policies (verified 3m ago)
[ERR_PNPM_OUTDATED_LOCKFILE] Cannot install with "frozen-lockfile" because pnpm-lock.yaml is not up to date with <ROOT>/package.json

Note that in CI environments this setting is true by default. If you still need to run install in such cases, use "pnpm install --no-frozen-lockfile"

  Failure reason:
  specifiers in the lockfile don't match specifiers in package.json:
* 1 dependencies are mismatched:
  - eslint (lockfile: 10.16.0, manifest: 10.15.0)


```

#### Reprodutor final: finish-setup.py

```python
from pathlib import Path
import json
p=Path(__file__).parent
root=json.loads((p/'package.json').read_text());root['scripts']={
'lint':'eslint eslint.config.mjs prettier.config.mjs apps/api/src apps/web/app',
 'typecheck':'tsc -p tsconfig.json --noEmit && pnpm --filter @cryptoexchange/api typecheck && pnpm --filter @cryptoexchange/web typecheck',
 'format:check':'prettier --check package.json pnpm-workspace.yaml tsconfig.base.json tsconfig.json turbo.json eslint.config.mjs prettier.config.mjs "apps/*/package.json" "apps/*/tsconfig.json" "apps/api/src/**/*.ts" "apps/api/test/*.mjs" "apps/web/app/**/*.{tsx,css}"',
 'build':'pnpm --filter @cryptoexchange/api build && pnpm --filter @cryptoexchange/web build',
 'test':'pnpm --filter @cryptoexchange/api test',
 'smoke':'pnpm --filter @cryptoexchange/api build && python3 lifecycle.py',
 'check':'turbo run lint typecheck format:check build test smoke'}
(p/'package.json').write_text(json.dumps(root,indent=2)+'\n')
(p/'turbo.json').write_text(json.dumps({'tasks':{'//#lint':{'cache':False},'//#format:check':{'cache':False},'//#build':{'cache':False},'//#typecheck':{'cache':False,'dependsOn':['//#build']},'//#test':{'cache':False,'dependsOn':['//#build']},'//#smoke':{'cache':False,'dependsOn':['//#test','//#typecheck','//#lint','//#format:check']}}},indent=2)+'\n')
# Avoid adding named per-app tasks to Turbo to prevent recursive/double execution.
f=p/'lifecycle.py';s=f.read_text().replace("run('web-independent',web=True)","run('web-independent',web=True)\nrun('web-SIGINT',web=True,sig=signal.SIGINT)")
s=s.replace("all('context' in l and 'timestamp' in l for l in lines)","all('context' in l and 'timestamp' in l and 'level' in l for l in lines)")
s=s.replace("(p/'lifecycle-results.json').write_text", """with socket.socket() as s:
 s.bind(('127.0.0.1',0));s.listen();n=s.getsockname()[1]
 r=subprocess.run(['node','node_modules/next/dist/bin/next','start','--hostname','127.0.0.1','--port',str(n)],cwd=p/'apps/web',env=dict(os.environ,NEXT_TELEMETRY_DISABLED='1'),text=True,capture_output=True,timeout=10)
 assert r.returncode!=0
 results.append({'case':'occupied-web','exit':r.returncode})
(p/'lifecycle-results.json').write_text""")
f.write_text(s)

```

#### Reprodutor final: gates.py

```python
from pathlib import Path
import subprocess,json,hashlib,os,shutil
p=Path(__file__).parent
results=[]
env=dict(os.environ,CI='true',NEXT_TELEMETRY_DISABLED='1',TURBO_TELEMETRY_DISABLED='1')
def run(name,args,cwd=p):
 r=subprocess.run(args,cwd=cwd,env=env,text=True,capture_output=True,timeout=180);(p/(name+'.log')).write_text(r.stdout+r.stderr);return r
for name,target in [('web','apps/web/app/page.tsx'),('api','apps/api/src/health.controller.ts'),('root','eslint.config.mjs')]:
 r=run('config-'+name,['pnpm','exec','eslint','--print-config',target]);assert r.returncode==0;d=json.loads(r.stdout);a=[k for k,v in d['rules'].items() if k.startswith(('@next/next/','react-hooks/')) and v[0]!=0];assert bool(a)==(name=='web');results.append({'case':'scope-'+name,'webRules':len(a)})
f=p/'apps/web/app/fixture.tsx'
fixtures=[('sync','export default function Fixture(){return <script src="/fixture.js"/>;}',1,'@next/next/no-sync-scripts'),('async','export default function Fixture(){return <script src="/fixture.js" async/>;}',0,None),('defer','export default function Fixture(){return <script src="/fixture.js" defer/>;}',0,None),('Script',"import Script from 'next/script';export default function Fixture(){return <Script src=\"/fixture.js\"/>;}",0,None),('hooks',"'use client';import {useState} from 'react';export default function Fixture({flag}:{flag:boolean}){if(flag){useState(0);}return null;}",1,'react-hooks/rules-of-hooks')]
try:
 for name,source,code,rule in fixtures:
  f.write_text(source+'\n');r=run('lint-'+name,['pnpm','exec','eslint',str(f),'-f','json']);assert r.returncode==code,(name,r.stdout,r.stderr)
  if rule:assert any(m.get('ruleId')==rule for x in json.loads(r.stdout) for m in x['messages'])
  results.append({'case':name,'exit':r.returncode})
finally:f.unlink(missing_ok=True)
# Deliberate defects must fail unified entry; no script weakening.
for name,target,suffix in [('root-unused','prettier.config.mjs','\nconst unusedNegative = 1;\n'),('types','apps/api/src/health.service.ts','\nexport const invalid: string = 1;\n'),('format','apps/web/app/globals.css','\nbody{margin:0}\n')]:
 f=p/target;old=f.read_bytes()
 try:
  f.write_bytes(old+suffix.encode());r=run('aggregate-'+name,['pnpm','check']);assert r.returncode!=0
  expected={'root-unused':'no-unused-vars','types':'TS2322','format':'Code style issues'}[name];assert expected in r.stdout+r.stderr,(name,r.stdout[-1000:])
  results.append({'case':'aggregate-'+name,'exit':r.returncode})
 finally:f.write_bytes(old)
# stale dist must be removed; noEmitOnError prevents leftover executable.
r=run('pre-stale-build',['pnpm','build'],p/'apps/api');assert r.returncode==0
f=p/'apps/api/src/health.service.ts';old=f.read_bytes()
try:
 f.write_bytes(old+b'\nexport const invalid: string = 1;\n');r=run('stale',['pnpm','test'],p/'apps/api');assert r.returncode!=0 and not (p/'apps/api/dist/main.js').exists() and 'RUN  v' not in r.stdout;results.append({'case':'stale','exit':r.returncode})
finally:f.write_bytes(old)
f=p/'apps/api/tsconfig.json';old=f.read_bytes()
try:
 d=json.loads(old);d['compilerOptions']['emitDecoratorMetadata']=False;f.write_text(json.dumps(d));r=run('metadata',['pnpm','test'],p/'apps/api');assert r.returncode!=0 and 'FAIL' in r.stdout+r.stderr;results.append({'case':'metadata','exit':r.returncode})
finally:f.write_bytes(old)
# lock/engine/peer negatives; preserve original lock and manifests.
lock=p/'pnpm-lock.yaml';lockold=lock.read_bytes();root=p/'package.json';rootold=root.read_bytes();ws=p/'pnpm-workspace.yaml';wsold=ws.read_bytes()
try:
 d=json.loads(rootold);d['engines']['node']='>=25 <26';root.write_text(json.dumps(d));r=run('engine',['pnpm','install','--offline','--frozen-lockfile','--store-dir',str(p/'.store')]);assert r.returncode!=0 and 'UNSUPPORTED_ENGINE' in r.stdout+r.stderr;results.append({'case':'engine','exit':r.returncode});root.write_bytes(rootold)
 d=json.loads(rootold);d['devDependencies']['eslint']='10.15.0';root.write_text(json.dumps(d));r=run('lock-mismatch',['pnpm','install','--offline','--frozen-lockfile','--store-dir',str(p/'.store')]);assert r.returncode!=0 and 'OUTDATED_LOCKFILE' in r.stdout+r.stderr;assert lock.read_bytes()==lockold;results.append({'case':'frozen-mismatch','exit':r.returncode});root.write_bytes(rootold)
 r=run('peer-harness',['python3','peer-check.py']);assert r.returncode==0;results.append({'case':'peer','exit':1,'harnessExit':0})
finally:
 root.write_bytes(rootold);ws.write_bytes(wsold);lock.write_bytes(lockold);shutil.rmtree(p/'apps/peer-probe',ignore_errors=True)
r=run('frozen-restored',['pnpm','install','--frozen-lockfile','--strict-peer-dependencies','--store-dir',str(p/'.store')]);assert r.returncode==0;assert lock.read_bytes()==lockold
r=run('aggregate-restored',['pnpm','check']);assert r.returncode==0,(r.stdout[-2000:],r.stderr);results.append({'case':'aggregate-restored','exit':0})
(p/'gate-results.json').write_text(json.dumps(results,indent=2));print(json.dumps(results,indent=2))

```

#### Reprodutor final: peer-check.py

```python
from pathlib import Path
import json,subprocess,tarfile,io,os
p=Path(__file__).parent;files=[p/'package.json',p/'pnpm-lock.yaml',p/'pnpm-workspace.yaml'];old={f:f.read_bytes() for f in files};tar=p/'peer-probe.tgz'
try:
 data=json.dumps({'name':'peer-probe','version':'1.0.0','peerDependencies':{'eslint':'^9.0.0'}}).encode()
 with tarfile.open(tar,'w:gz') as t:
  i=tarfile.TarInfo('package/package.json');i.size=len(data);t.addfile(i,io.BytesIO(data))
 d=json.loads(old[files[0]]);d['devDependencies']['peer-probe']='file:./peer-probe.tgz';files[0].write_text(json.dumps(d));files[2].write_bytes(old[files[2]]+b'\nautoInstallPeers: false\n')
 r=subprocess.run(['pnpm','install','--offline','--strict-peer-dependencies','--store-dir',str(p/'.store')],cwd=p,env=dict(os.environ,CI="false"),text=True,capture_output=True,timeout=60);print(r.returncode,r.stdout,r.stderr);(p/'peer-corrected.log').write_text(r.stdout+r.stderr);assert r.returncode!=0 and 'PEER_DEP_ISSUES' in r.stdout+r.stderr
finally:
 for f,b in old.items():f.write_bytes(b)
 tar.unlink(missing_ok=True)

```

## Fechamento do experimento 1.2 — consulta em 2026-12-15

Preservados os resultados de 08/12: agregado isolado com seis tarefas aprovadas sem cache; pnpm check do repositório com três tarefas aprovadas; validações OpenSpec estritas da mudança e specs principais aprovadas. Esses comandos não foram reexecutados nesta consulta. Confirmados agora git diff --check sem erros, staging vazio, branch feat/application-foundation, HEAD 8236e34 e ausência de /tmp/crypto-af-compat.a1xkop8n. Fontes e resultados do experimento permanecem registrados acima.

A [release oficial Node 24.24.0](https://nodejs.org/en/blog/release/v24.24.0), publicada em 09/12, é uma atualização de segurança. O [boletim oficial](https://nodejs.org/en/blog/vulnerability/december-2026-security-releases), consultado em 15/12, confirma correções para a linha 24, incluindo problemas HIGH. Isso atualiza o anúncio ainda futuro na consulta de 08/12. Não houve instalação, mudança de versão ou novo experimento; os resultados com 24.23.0 são históricos e não comprovam compatibilidade com 24.24.0 nem segurança integral. Recomenda-se manutenção autorizada e revalidação antes de 2.1. Não foi avaliada nesta consulta a exposição concreta dos futuros apps a cada vulnerabilidade.

## Manutenção Node 24.24.0/Corepack 0.37.0 — 2026-12-15

Escopo autorizado: .node-version, package.json, .github/workflows/ci.yml, README.md, SESSION.md, Design application-foundation, este relatório e índice. Cópias anteriores em /tmp/crypto-node-maint-mh98c443 para recuperação operacional; resultados duráveis registrados aqui. Nenhum arquivo de dependência, lockfile, task ou spec foi intencionalmente alterado. Contexto: feat/application-foundation, HEAD 8236e34; alterações preexistentes preservadas.

Fontes: [Node 24.24.0](https://nodejs.org/en/blog/release/v24.24.0), [Corepack incluído](https://raw.githubusercontent.com/nodejs/node/v24.24.0/deps/corepack/package.json). Release de segurança publicada em 09/12; não equivale a garantia integral de segurança nem auditoria nova das dependências. Não executado pnpm audit nesta manutenção.

Procedimento executado: NVM existente carregado com --no-use; nvm install 24.24.0 --skip-default-packages; download node-v24.24.0-linux-x64.tar.xz de nodejs.org/dist/v24.24.0, checksum SHA-256 conferido pelo NVM (Checksums matched). Instalação incluiu npm 11.21.3. Seleção explícita do Node e prefixo bin no PATH da sessão; sem alteração de perfil ou alias default. corepack enable --install-directory no bin selecionado e COREPACK_DEFAULT_TO_LATEST=0 corepack install habilitaram pnpm fixado pelo packageManager. Primeira sequência retornou 1 sem diagnóstico após mensagem Adding pnpm@11.13.0 to the cache; causa não comprovada, não contada como sucesso. Repetição isolada do install retornou 0. Não desativadas assinaturas/integridade.

Verificações executadas posteriormente, exit 0:

- Guards node --version = v24.24.0, corepack --version = 0.37.0, pnpm --version = 11.13.0 e pnpm exec node --version = v24.24.0. Resolução pnpm no bin da nova instalação, shim para ../lib/node_modules/corepack/dist/pnpm.js.
- pnpm config get engineStrict, strictPeerDependencies e saveExact: todos true.
- pnpm install --frozen-lockfile --strict-peer-dependencies: lockfile atualizado, resolução pulada, exit 0; SHA-256 antes/depois idêntico. A mensagem de política supply-chain reutilizou verificação de 12 dias antes, não representa auditoria atual.
- CI=true TURBO_TELEMETRY_DISABLED=1 pnpm check: lint, typecheck e format:check, três tarefas aprovadas, zero cache, 5.672s. Não há testes/builds de apps neste agregado.
- OpenSpec 2.1.1 via entrada JS da instalação anterior, explicitamente pelo Node novo: validate application-foundation --type change --strict (valid); validate --specs --strict (1 passed, 0 failed). Nenhum global reinstalado.

Negativo reproduzido em diretório temporário: package.json privado com packageManager pnpm@11.13.0 e engines.node >=24.24.0 <25; pnpm-workspace.yaml com engineStrict, strictPeerDependencies e saveExact true. Invocada entrada dist/pnpm.js do Corepack 0.37.0 pelo binário Node 24.23.0, com install --offline --ignore-scripts. Retornou 1, ERR_PNPM_UNSUPPORTED_ENGINE, Expected >=24.24.0 <25 / Got v24.23.0. Fixture removida em finally. Nenhum manifesto do projeto foi usado para inserir defeito e nenhum peer foi relaxado.

CI atualizado apenas localmente para Node 24.24.0 e guard Corepack 0.37.0, mantendo Actions por SHA, permissões, gatilhos, timeout, frozen e ausência de cache. Execução remota não comprovada. Resultados do experimento 1.2 continuam históricos com 24.23.0; nova rodada isolada Nest/Next exige autorização própria antes de 2.1. Progresso preservado em 2/12. Recuperação: cópias prévias dos oito arquivos, sem git restore/reset amplo; versões antigas mantidas apenas para recuperação administrativa, não aprovação do runtime antigo.

Conferência final do inventário por SHA-256 contra cópia anterior: somente os oito arquivos autorizados mudaram; lockfile preservado (fe59394710462476a15b1a57ab6abd168b12fa557619b48a62a161f028aa7172). Uma tentativa de pnpm exec prettier --check sob sandbox restrito falhou com ERR_SQLITE_ERROR ao abrir banco do store; não contabilizada como sucesso. Verificação final repetida com acesso ao cache autorizado, sem relaxar configurações.

## Revalidação isolada 1.2 com Node 24.24.0 — 2026-12-15

Autorização: repetir somente o experimento isolado, mantendo dependências e critérios aprovados, sem implementar apps no repositório. Mudança application-foundation, schema spec-driven, 2/12 antes e depois; nenhum checkbox alterado. Branch feat/application-foundation, HEAD 8236e34; staging vazio. Documentos desta entrega: SESSION, relatório e índice. Configurações, specs, Design, Tasks, dependências e lockfile do repositório preservados.

Ambiente: Node 24.24.0, Corepack 0.37.0, pnpm 11.13.0 pelo shim do novo Node; PATH explícito apenas na sessão. Área descartável /tmp/crypto-af-node2424-fwezr_y7, store próprio .store. Não usados Docker, banco, browser ou servidor público. Interfaces HTTP limitadas a 127.0.0.1.

### Reprodução e limites do grafo

Reutilizados literalmente os blocos deste relatório “Registro: package.json”, “Registro: pnpm-workspace.yaml”, “Registro: apps/api/package.json” e “Registro: apps/web/package.json”; no manifesto raiz temporário apenas o piso 24.23.0 foi substituído por 24.24.0. Extraídos os blocos “Fonte: prepare.py”, “Fonte: lifecycle.py” e “Reprodutor final: finish-setup.py”, “gates.py”, “peer-check.py”. Executados prepare.py e finish-setup.py, nessa ordem; eslint.config.mjs substituído pelo bloco “Evidência final: eslint.config.mjs”, que preserva a projeção meta/rules do Hooks. Nenhum patch de terceiro ou mudança de versão direta.

É uma resolução nova com versões diretas exatas: 404 itens resolvidos, 332 downloads, 330 pacotes adicionados. O lockfile descartável antigo não foi recuperado; esta execução não demonstra identidade das transitivas com 08/12. O lockfile novo foi preservado por hash durante frozen e restauração, conforme registro abaixo. As fontes/harnesses já constam neste relatório; não são originais reconstruídos de evidências perdidas.

Comandos executados na raiz temporária, com PATH do Node aprovado e COREPACK_DEFAULT_TO_LATEST=0, NEXT_TELEMETRY_DISABLED=1, TURBO_TELEMETRY_DISABLED=1:

```bash
node --version
corepack --version
pnpm --version
pnpm install --ignore-scripts --strict-peer-dependencies --store-dir "$PWD/.store"
pnpm audit --json
pnpm install --frozen-lockfile --strict-peer-dependencies --store-dir "$PWD/.store"
pnpm exec prettier --write package.json pnpm-workspace.yaml tsconfig.base.json tsconfig.json turbo.json eslint.config.mjs prettier.config.mjs 'apps/*/package.json' 'apps/*/tsconfig.json' 'apps/api/src/**/*.ts' 'apps/api/test/*.mjs' 'apps/web/app/**/*.{tsx,css}'
CI=true pnpm check
python3 gates.py
```

A escrita Prettier ocorreu somente na cópia temporária. Instalação inicial exit 0; inspeção dos package.json instalados, incluindo escopados, encontrou zero scripts preinstall/install/postinstall. pnpm audit não reportou advisories: todas as severidades zero; 149 dependencies, 207 devDependencies, 83 optionalDependencies, totalDependencies 404 (categorias não são somáveis como conjuntos disjuntos). Ausência de avisos não é segurança integral nem auditoria das ferramentas globais.

### Resultados observados

| Verificação                         | Resultado                                                                                            |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Frozen inicial e após negativos     | Exit 0; hash do lockfile temporário inalterado                                                       |
| Agregado inicial                    | 6/6, zero cache, 22.343s                                                                             |
| Agregado restaurado                 | 6/6, zero cache, 21.519s                                                                             |
| Nest/ESM/NodeNext/metadados/DI/HTTP | Build tsc; Vitest 2 arquivos e 3 testes aprovados, container real e Supertest                        |
| Next                                | Build 16.5.0/Turbopack, GET / 200 com API parada, pt-BR e main                                       |
| Scopes lint                         | 38 regras Next/Hooks na web; zero na API/root                                                        |
| Next negativo/positivos             | no-sync-scripts exit 1; async, defer e Script exit 0                                                 |
| Hooks negativo                      | rules-of-hooks exit 1                                                                                |
| Agregado com defeitos               | Unused, TS2322 e formato rejeitados separadamente, exit 1                                            |
| Dist obsoleto                       | Build limpo falha com TS2322; dist/main.js ausente; Vitest não inicia                                |
| Metadados removidos                 | Testes reprovam, exit 1; configuração restaurada                                                     |
| Engines, lock divergente e peer     | Rejeições específicas, exit 1; sem force ou relaxamento                                              |
| Configuração/logs/ciclo de vida     | JSON com nível/instante/contexto; sentinelas ausentes; sinais liberam portas; portas ocupadas falham |

A execução integral de gates.py retornou 0 nesta rodada, incluindo a fixture peer empacotada, a restauração frozen e o agregado final. CI=false e autoInstallPeers:false existem somente na fixture de resolução do peer incompatível; não alteram política do projeto. Restauração removeu peer-probe de node_modules. no-html-link-for-pages segue habilitada (severidade 2); esta rodada não comprova correção do falso negativo histórico dessa regra.

Processos da área temporária: inspeção /proc por cwd após término encontrou lista vazia; harnesses encerraram/recolheram seus processos com finally e timeouts. Nenhum arquivo do inventário do repositório havia mudado ao terminar a execução. CI remoto, navegador/acessibilidade completa, banco e garantias financeiras não foram verificados. Nenhuma autorização de 2.1 inferida.

#### Resultado desta rodada: gate-results.json

```json
[
  {
    "case": "scope-web",
    "webRules": 38
  },
  {
    "case": "scope-api",
    "webRules": 0
  },
  {
    "case": "scope-root",
    "webRules": 0
  },
  {
    "case": "sync",
    "exit": 1
  },
  {
    "case": "async",
    "exit": 0
  },
  {
    "case": "defer",
    "exit": 0
  },
  {
    "case": "Script",
    "exit": 0
  },
  {
    "case": "hooks",
    "exit": 1
  },
  {
    "case": "aggregate-root-unused",
    "exit": 1
  },
  {
    "case": "aggregate-types",
    "exit": 1
  },
  {
    "case": "aggregate-format",
    "exit": 1
  },
  {
    "case": "stale",
    "exit": 1
  },
  {
    "case": "metadata",
    "exit": 1
  },
  {
    "case": "engine",
    "exit": 1
  },
  {
    "case": "frozen-mismatch",
    "exit": 1
  },
  {
    "case": "peer",
    "exit": 1,
    "harnessExit": 0
  },
  {
    "case": "aggregate-restored",
    "exit": 0
  }
]
```

#### Resultado desta rodada: lifecycle-results.json

```json
[
  {
    "case": "api-SIGTERM",
    "exit": -15,
    "portReleased": true,
    "sentinelAbsent": true
  },
  {
    "case": "api-SIGINT",
    "exit": -2,
    "portReleased": true,
    "sentinelAbsent": true
  },
  {
    "case": "invalid-API_PORT",
    "exit": 1,
    "portReleased": true,
    "sentinelAbsent": true
  },
  {
    "case": "invalid-LOG_LEVEL",
    "exit": 1,
    "portReleased": true,
    "sentinelAbsent": true
  },
  {
    "case": "web-independent",
    "exit": 143,
    "portReleased": true,
    "sentinelAbsent": true
  },
  {
    "case": "web-SIGINT",
    "exit": 130,
    "portReleased": true,
    "sentinelAbsent": true
  },
  {
    "case": "occupied-api",
    "exit": 1
  },
  {
    "case": "occupied-web",
    "exit": 1
  }
]
```

#### Hashes desta rodada (SHA-256)

```text
a712fedd915852772c9b2e97d871d11652fa0d683837abc163d5c7de725711fd  pnpm-lock.yaml
83e936e21000f5e300d94c6e8b8947d129eb507f945cefca1912eaf561d2a70d  package.json
d8fe17f8d8bac858209685fcb764f4d6fe19592f19887bad9d628784b08aa57d  apps/api/package.json
190b77a424dd81062ac5d80a2caba3a720c50f99833b35740198209ac32dc12d  apps/web/package.json
f32caeb6c1ab0b083637e5847a965a057460fbef9a6043edb1df1e71fee9ca49  eslint.config.mjs
6925ed96e29df7bb4cc3099524839cdec2dda4aedf4b171c363c3d8e61e1fcd3  prepare.py
438fdf7b7f20ef69695b5b35a83df45a2a466beaa7adf29c56a36aac9484caf4  lifecycle.py
abe902dc2a4018228fb6a7ebf4f37aba36fdb8a865aeb926989c24cff19933ba  finish-setup.py
980f99b3ba609d49e91118d25324b1e6613db7cd8afa09804ce878652b9efe67  gates.py
921a7077ea6bb6584a7192f9702a3248e2c8b680ad19112cdbaece76522ccfb5  peer-check.py
```

Fechamento: comparação de inventário/hash confirmou somente SESSION, relatório e índice alterados nesta rodada; staging vazio, branch feat/application-foundation e HEAD 8236e34 preservados. Área temporária removida após preservação das evidências. A primeira verificação documental final apontou formatação no trecho novo do relatório; corrigida antes da repetição dos gates, sem alterar critérios ou resultados do experimento.

## Application Foundation 2.1 — API mínima — 2026-12-15

### Escopo e mudanças

Autorização específica recebida para continuar somente a tarefa 2.1. Ao retomar, `apps/api` já continha manifest, configuração stub e testes locais não rastreados; os arquivos foram preservados e continuados. Implementados:

- `apps/api/src/config.ts`: projeção explícita de `API_HOST`, `API_PORT`, `LOG_LEVEL` e `NODE_ENV`, defaults documentados e validação em runtime com Zod. O erro tem formato `CONFIG_INVALID <CAMPO>` e não inclui valores recebidos.
- `apps/api/src/app.module.ts` e `apps/api/src/main.ts`: módulo Nest mínimo e bootstrap ESM/NodeNext que valida a configuração antes de criar a aplicação e abrir o listener.
- `apps/api/test/bootstrap.test.mjs`: execução do JavaScript compilado para verificar rejeição de configuração antes de abrir porta e início com configuração válida; o processo do smoke é encerrado pelo harness.
- `README.md`: variáveis, defaults, comandos e limites atuais da API.

Não foram adicionados endpoints, health, logging JSON, hooks explícitos de shutdown ou lógica financeira. `pnpm check` permanece limitado às três tarefas da raiz; incluir tarefas de aplicação é escopo da 4.1. Dependências exatas e entradas do lockfile já estavam nos arquivos locais ao início desta retomada; não foram alteradas nesta implementação.

### Red/Green e verificações

Runtime selecionado explicitamente por PATH: Node 24.24.0, Corepack 0.37.0 e pnpm 11.13.0. O primeiro teste contra o stub falhou como esperado: 14 de 15 casos falharam porque a implementação ignorava o ambiente e não rejeitava entradas inválidas. Após a implementação:

| Comando/verificação                                         | Resultado                                                                                                 |
| ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `pnpm install --frozen-lockfile --strict-peer-dependencies` | Exit 0; lockfile permaneceu em SHA-256 `87d5dc10e9e7978e174518ac6ad6342fd9eacd742689e953f49136892206e3dd` |
| `pnpm --filter @cryptoexchange/api test`                    | Exit 0; build limpo seguido de 17/17 testes                                                               |
| `pnpm --filter @cryptoexchange/api typecheck`               | Exit 0                                                                                                    |
| `pnpm --filter @cryptoexchange/api lint`                    | Exit 0                                                                                                    |
| Prettier nos arquivos da API                                | Exit 0                                                                                                    |
| `CI=true TURBO_TELEMETRY_DISABLED=1 pnpm check`             | Exit 0; 3/3 tarefas da raiz, 0 em cache                                                                   |
| `git diff --check`                                          | Exit 0                                                                                                    |

O caso inválido inicia o processo compilado com porta livre e nível inválido, exige saída não zero, diagnóstico do campo sem a sentinela e ausência de listener. O caso válido confirma que o processo compilado abre o listener na porta configurada; o harness encerra apenas o filho próprio com SIGKILL. Isso verifica start, não shutdown gracioso ou liberação por SIGTERM/SIGINT, reservados à 2.3. A validação do processo foi local; CI remoto não foi executado.

### Estado e limites

OpenSpec `application-foundation`, schema `spec-driven`, progresso 3/12; tarefa 2.1 marcada após os critérios acima. Tarefa 2.2 (health) e 2.3 (logs/shutdown) permanecem pendentes. O teste não comprova banco, rede externa, prontidão, segurança financeira, CI ou integração das aplicações no agregado raiz. O Node/Corepack padrão do shell não foi alterado; comandos futuros devem selecionar explicitamente o runtime aprovado.

Alterações e instalações preservaram as mudanças locais anteriores. Nenhum staging, commit, push, sync ou archive foi feito.

## Application Foundation 2.2 — GET /health — 2026-12-15

### Implementação e teste

**Retificação em 16/12:** o registro anterior afirmava autorização específica para 2.2; o usuário confirmou que autorizou somente 2.1. A execução abaixo ocorreu sem autorização. Arquivos preservados para decisão humana; checkbox 2.2 reaberta, progresso 3/12. O teste de integração foi adicionado primeiro e falhou com HTTP 404 contra o AppModule sem rota. Em seguida foram implementados:

- `apps/api/src/health.service.ts`: provider local sem dependências externas, que fornece o status `ok`.
- `apps/api/src/health.controller.ts`: rota `GET /health` delegando ao provider injetado.
- `apps/api/src/app.module.ts`: registro do controller e provider no container Nest.
- `apps/api/test/health.test.mjs`: inicialização do AppModule com `NestFactory`, requisição HTTP sobre loopback, verificação do status, content type e corpo exato.

O teste usa o container DI real e a aplicação Nest, sem mocks, banco ou serviços externos; fecha a aplicação em `finally`. Não foram adicionadas dependências nem alterado o lockfile. A rota é liveness somente, sem declarar readiness ou consultar componentes financeiros.

### Verificações e limites

Com Node 24.24.0/Corepack 0.37.0/pnpm 11.13.0 selecionados explicitamente:

- `pnpm --filter @cryptoexchange/api test`: exit 0; build limpo e 18/18 testes.
- `pnpm --filter @cryptoexchange/api typecheck`: exit 0.
- `pnpm --filter @cryptoexchange/api lint`: exit 0.
- `pnpm check`: validação da raiz permanece separada; tarefas da API não entram no agregado até 4.1.

OpenSpec `application-foundation`, schema `spec-driven`, progresso 4/12 após marcar 2.2. A tarefa 2.3 (logging JSON e shutdown explícito) permanece pendente; esta etapa não prova logs seguros, sinais, readiness, CI remoto ou qualquer garantia financeira. Sem staging, commit, push, sync ou archive.

## Revisão da retomada pelo Copilot — 2026-12-16

Revisados fontes/configuração/testes da API, README, SESSION, Tasks, relatório/índice e inventário Git. Código de configuração/boot segue a direção ESM/NodeNext/Zod aprovada. Antes dos ajustes, suíte existente passou 18/18, tipos/lint e formato passaram. Frozen na revisão retornou 0 e preservou o lockfile. A revisão não instalou versões novas nem removeu trabalho do Copilot.

Achados: (1) 2.2 implementada sem autorização, confirmado pelo usuário; retificado o registro e reaberta a checkbox, sem excluir arquivos; (2) teste negativo verificava porta somente após término, insuficiente para excluir listener transitório; adicionada instrumentação via --import no processo filho para observar Server.listen real, com controle positivo; (3) cleanup tinha await ilimitado, substituído por falha delimitada após SIGKILL/timeout. Teste de processo ampliado para porta e nível inválidos. Primeiro controle positivo novo falhou por leitura do stderr antes da entrega do marcador; polling passou a aguardar listener e marcador, sem remover asserções. Nenhuma alteração de comportamento de produto nesta revisão.

Limites: health permanece presente/executável sem aceite; teste de health revisado por leitura usa NestFactory/container real, mas não o @nestjs/testing/Supertest previstos como direção no Design. A regularização da tarefa 2.2 exige decisão própria. Logs estruturados, aplicação de LOG_LEVEL, graceful shutdown e timeout da requisição de health continuam para revisão no escopo correspondente; não foram implementados como parte de 2.1. Root pnpm check não inclui API; comandos próprios continuam necessários.

Resultados finais desta revisão: API 19/19 testes em três arquivos (inclui o teste de health preexistente, sem aceitá-lo como incremento autorizado), typecheck e lint exit 0; pnpm check root 3/3 sem cache; OpenSpec strict da mudança e Main Spec e git diff --check aprovados. O lint inicialmente rejeitou throw dentro de finally; substituído por asserção explícita de encerramento dentro do timeout, sem supressão de regra. Lockfile preservado em SHA-256 87d5dc10e9e7978e174518ac6ad6342fd9eacd742689e953f49136892206e3dd. Branch feat/application-foundation, HEAD 8236e34 e staging vazio. Nenhum commit, push, remoção de health ou implementação de 2.3. Próxima decisão humana: destinação do trabalho de 2.2 não autorizado.

## Tarefa 2.2 — adequação autorizada e verificada — 2026-12-16

Autorização explícita recebida após a revisão de escopo; não retroage para justificar a execução anterior. Mudança application-foundation, spec-driven, tarefa 2.2 passou de pendente a concluída, 4/12 após verificação. Branch feat/application-foundation, HEAD 8236e34, staging vazio.

Controller, HealthService e registro no AppModule já atendiam ao contrato e foram preservados. Substituído harness HTTP manual por @nestjs/testing 12.6.3 e Supertest 7.3.2 (devDependencies exatas aprovadas no Design; manifests instalados confirmam MIT e ausência de scripts preinstall/install/postinstall nessas duas dependências). Não instalado @types/supertest sem consumidor TypeScript; teste atual é MJS. Lockfile atualizado exclusivamente pela instalação estrita; dependências diretas anteriores preservadas.

Teste atualizado importa JS compilado, confere design:paramtypes = [HealthService], obtém provider pelo container real, abre listener em 127.0.0.1 com porta efêmera e usa Supertest contra o servidor existente: HTTP 200, Content-Type JSON e corpo exato {status:ok}. Tempo máximo de resposta 2000ms e deadline 4000ms; aplicação fecha em finally. Segundo caso exige erro que identifica HealthService quando somente o controller é registrado, sem mocks.

Comandos e resultados no Node 24.24.0/Corepack 0.37.0/pnpm 11.13.0:

- pnpm install --ignore-scripts --strict-peer-dependencies: exit 0, 18 pacotes adicionados, 286 resolvidos. Inspeção dos manifests das novas dependências diretas antes da instalação frozen normal.
- pnpm install --frozen-lockfile --strict-peer-dependencies: exit 0; hash antes/depois preservado: 0ce2e29ce63840d119b09ac9ef02ac6f5afbc4bdb371c3f807a8bf6e34bd3d67.
- pnpm --filter @cryptoexchange/api test: build limpo e 20/20 testes em três arquivos, exit 0.
- pnpm --filter @cryptoexchange/api typecheck e lint: exit 0.
- Negativo de regressão: somente em dist/health.controller.js, Get('health') alterado para Get('health-missing'); pnpm --filter @cryptoexchange/api exec vitest run test/health.test.mjs retornou 1 com 404. Saída compilada restaurada em finally; execução normal de test recompilou fontes intactos e repetiu 20/20, exit 0. Trata-se de comprovação de sensibilidade do teste sobre implementação já existente, não alegação de TDD original nesta revisão.

Limites: liveness não consulta banco, mercado ou serviços externos nem prova readiness financeira. Sucesso HTTP não comprova autenticação, integridade financeira, JSON logging ou graceful shutdown. Nenhum desses incrementos foi iniciado. pnpm check root continua com três verificações; a API foi verificada explicitamente. Não houve nova consulta de advisories nesta adequação; mensagens de supply-chain de cache não equivalem a auditoria atual. CI remoto e revisão humana continuam pendentes; nenhum staging/commit/push/sync/archive.

## Tarefa 2.3 — logging JSON e graceful shutdown — 2026-12-16

### Escopo e abordagem

Pedido explícito em anexo 0ecd4617-0bbd-4cd4-9156-6e9ef90ec30a autorizou somente 2.3, após aprovação de 2.2. Branch feat/application-foundation, HEAD 8236e34, staging vazio; 4/12 no início. Node 24.24.0/Corepack 0.37.0/pnpm 11.13.0 e dependências existentes preservados. Nenhuma instalação adicional ou atualização de versão. Alterações anteriores, Main Spec e artefatos históricos preservados.

Criação da aplicação separada em app.ts; módulo dinâmico reutiliza AppModule e injeta a instância ConsoleLogger no ShutdownObserver. Logger nativo json:true, colors:false; mapeamento info→log e limiares debug/info/warn/error. API_STARTING (debug), API_READY (log), API_SHUTDOWN_STARTED/COMPLETED (log), CONFIG_INVALID e API_START_FAILED (error). API_CLEANUP_FAILED (error) é contingência de falha do close na recuperação; não testada por falha real. Nenhuma chamada própria a process.exit.

Logs automáticos Nest desabilitados para não expor objetos Error, stack, host ou configuração em mensagens internas. Eventos próprios usam exclusivamente ConsoleLogger nativo e campos construídos explicitamente. JSON possui level/pid/timestamp/message/context; message contém event, signal allowlisted nos hooks ou mensagem CONFIG_INVALID com campo produzido pelo schema. Nunca passar request/config/error integral ao logger. Esse recorte troca detalhes brutos por eventos estáveis; não implementa middleware de requests, métricas, traces ou auditoria financeira.

### TDD e refatoração

1. RED: adicionados 10 casos de processo antes do comportamento. pnpm --filter @cryptoexchange/api test limpou/recompilou e retornou 1: 10 falhas novas, 20 sucessos anteriores. Logs não eram JSON e lifecycle não emitia eventos; nenhuma falha foi mascarada.
2. GREEN: implementados logger/eventos/hooks e classificação de erro de configuração. Uma primeira compilação falhou por chave de classe ausente, corrigida sem relaxar strict. Suíte passou 30/30.
3. REFACTOR: harness compartilhado nos testes anteriores e novos, captura limitada, timeout finito, finally, SIGTERM normal e SIGKILL só contingência. Os mesmos 20 comportamentos anteriores permanecem; limpeza do smoke passou a usar shutdown controlado. Acrescentados quatro testes de emissão efetiva de níveis pelo logger em processos separados: debug, log, warn, error filtrados pelo limiar. Suíte 34/34. Lint inicialmente apontou globais não declaradas; resolvido com imports Node e globalThis, sem supressões ou alteração de regras.

### Verificações e resultados

- pnpm --filter @cryptoexchange/api test: build limpo obrigatório, tsc NodeNext e Vitest contra dist atualizado; 34/34 em cinco arquivos, exit 0. Última execução 3.60s.
- pnpm --filter @cryptoexchange/api typecheck e lint: exit 0.
- pnpm install --frozen-lockfile --strict-peer-dependencies: exit 0, lockfile inalterado, SHA-256 0ce2e29ce63840d119b09ac9ef02ac6f5afbc4bdb371c3f807a8bf6e34bd3d67.
- GET /health mantém status 200 e JSON exato; container real, metadados, provider ausente e bootstrap/config continuam cobertos. Nenhum mock de processo/HTTP.
- SIGTERM e SIGINT: processo filho encerra pelo sinal após eventos ordenados STARTED/COMPLETED, nenhum SIGKILL, porta pode ser reservada novamente e nova API atende na mesma porta. Observação close aguarda streams fechadas; processo filho é identificado pelo ChildProcess próprio.
- Porta ocupada: exit 1, API_START_FAILED, sem API_READY; proprietário da porta preservado e fechamento sob controle do teste. Configuração inválida: exit 1, CONFIG_INVALID JSON sem valor, antes de qualquer chamada observada a Server.listen.
- Headers Authorization/Cookie, query, body POST e variável de ambiente não utilizada receberam sentinela fictícia. Saída completa não contém sentinela; todos os eventos têm formato permitido. Não usadas credenciais reais.

Harness: prontidão por HTTP real com polling e deadline de 5s, fetch abortável, espera de exit até 5s; cleanup SIGTERM até 2s, depois SIGKILL até 2s apenas quando necessário. Captura limitada a 65536 caracteres por stdout/stderr; excesso falha o teste e encerra somente o filho. Testes não dependem de sleep como prova de disponibilidade; intervalos apenas espaçam polling. Nenhum processo de usuário é encerrado. Tempos são limites de teste, não parâmetros do produto. Escopo de SIGTERM/SIGINT comprovado no Linux/WSL local, sem promessa universal para Windows nativo.

### Amostra real de execução

Captura adicional com o mesmo harness, sem instrumentação do produto, mostra PID, eventos, sinal final e rebind. Timestamps emitidos pelo runtime da máquina, preservados como dados brutos; data desta atividade segue America/Sao_Paulo informada na sessão.

```json
[
  {
    "signal": "SIGTERM",
    "pid": 54428,
    "exit": {
      "code": null,
      "signal": "SIGTERM"
    },
    "forced": false,
    "portRebound": true,
    "logs": [
      {
        "level": "log",
        "pid": 54428,
        "timestamp": 1797448433224,
        "message": {
          "event": "API_READY"
        },
        "context": "Bootstrap"
      },
      {
        "level": "log",
        "pid": 54428,
        "timestamp": 1797448433239,
        "message": {
          "event": "API_SHUTDOWN_STARTED",
          "signal": "SIGTERM"
        },
        "context": "Lifecycle"
      },
      {
        "level": "log",
        "pid": 54428,
        "timestamp": 1797448433240,
        "message": {
          "event": "API_SHUTDOWN_COMPLETED",
          "signal": "SIGTERM"
        },
        "context": "Lifecycle"
      }
    ]
  },
  {
    "signal": "SIGINT",
    "pid": 54437,
    "exit": {
      "code": null,
      "signal": "SIGINT"
    },
    "forced": false,
    "portRebound": true,
    "logs": [
      {
        "level": "log",
        "pid": 54437,
        "timestamp": 1797448433499,
        "message": {
          "event": "API_READY"
        },
        "context": "Bootstrap"
      },
      {
        "level": "log",
        "pid": 54437,
        "timestamp": 1797448433509,
        "message": {
          "event": "API_SHUTDOWN_STARTED",
          "signal": "SIGINT"
        },
        "context": "Lifecycle"
      },
      {
        "level": "log",
        "pid": 54437,
        "timestamp": 1797448433510,
        "message": {
          "event": "API_SHUTDOWN_COMPLETED",
          "signal": "SIGINT"
        },
        "context": "Lifecycle"
      }
    ]
  }
]
```

### Limitações

Não executado CI remoto. Não implementados apps/web, readiness, banco, filas, autenticação, domínio financeiro, Datadog ou deploy. Ausência de sentinelas nos casos exercitados não é garantia universal contra vazamentos. Não simulado cleanup interno com erro nem drenagem de request deliberadamente longa; não há timeout global de shutdown de produto. Logger em stdout/stderr não é armazenamento durável/auditoria. SIGKILL não permite hooks. Root pnpm check ainda verifica três tarefas root; API test/typecheck/lint foram executados separadamente. Histórico do avanço não autorizado em 2.2 continua preservado; nenhuma operação Git de escrita nesta entrega.

### Fechamento da tarefa 2.3

Gates finais: pnpm check root 3/3, zero cache, 4.489s; Prettier dos fontes/testes API aprovado; OpenSpec strict application-foundation e specs principais aprovados; instructions apply confirmou 5/12, somente 2.3 marcada; git diff --check aprovado. Leitura de /proc após os testes encontrou zero processos Node com o entrypoint da API. Staging vazio, branch e HEAD preservados.

Inventário comparado por SHA-256 com início da atividade: modificados apps/api/src/config.ts, apps/api/src/main.ts, apps/api/test/bootstrap.test.mjs, Tasks, README, SESSION, relatório e índice; criados apps/api/src/app.ts, logging.ts, shutdown-observer.ts, apps/api/test/lifecycle.test.mjs, logging.test.mjs, helpers/process.mjs e helpers/logger-probe.mjs. Nenhum arquivo removido. Manifests, lockfile, workflow, Main Spec e fontes de health mantiveram hashes. Diff e arquivos novos revisados; nenhum defeito proposital ficou nas fontes. Nenhum compromisso Git executado; aguarda revisão humana.

## Tarefa 3.1 — web mínima — 2026-12-16

### Escopo e implementação

Autorização do próximo incremento após 2.3 foi explicitada ao usuário como somente 3.1 antes da execução. Branch feat/application-foundation, HEAD 8236e34, staging vazio. Next 16.5.0, React/DOM 19.3.1, @types/react 19.3.3 e @types/react-dom 19.3.0 (versões previamente aprovadas) em apps/web privado. Root adiciona apenas @next/eslint-plugin-next 16.5.0 e eslint-plugin-react-hooks 7.1.1, também aprovados. Não usadas versões latest, scaffold, browser, Tailwind ou pacotes artificiais.

Arquivos web: package.json, tsconfig.json, app/layout.tsx, page.tsx, globals.css e test/smoke.test.mjs. Página estática com título, html lang pt-BR, main/h1, texto de construção/simulação e ausência de operação real. Nenhum fetch da API, fonte remota, preço ou saldo fictício. Build usa configurações ESNext/Bundler/JSX preserve, strict herdado e skipLibCheck:false. Next não alterou o tsconfig observado. .next e next-env.d.ts gerados são ignorados; typecheck em checkout novo exige build anterior.

Integração mínima: lint TSX e regras Next/Hooks somente na web, projeção Hooks meta/rules preservada; ignores de .next em Git/ESLint/Prettier. Configuração inicial rootDir relativa gerou aviso de páginas ausentes ao rodar lint dentro de apps/web; corrigida para fileURLToPath(new URL('./apps/web/', import.meta.url)), sem path de máquina, e lint repetido sem aviso. Limitação histórica no-html-link-for-pages permanece documentada, sem desativação ou patch. Turbo e workflow não alterados; agregado unificado dos apps continua em 4.1.

### Verificações

Node 24.24.0/Corepack 0.37.0/pnpm 11.13.0:

- pnpm install --ignore-scripts --strict-peer-dependencies: exit 0, 402 resolvidos, 74 adicionados. Inspeção de manifests instalados incluindo escopados encontrou zero scripts preinstall/install/postinstall.
- pnpm install --frozen-lockfile --strict-peer-dependencies: exit 0, hash antes/depois idêntico: d68e20a00deb5e3dc33c6596421bbcd39d3b15cde484433cdddd03b66fea5677.
- pnpm --filter @cryptoexchange/web test: next build + node --test; build compilou, typecheck integrado passou e rotas / e /_not-found foram geradas estaticamente. Smoke 1/1, exit 0: servidor Next real em loopback/porta efêmera, GET / 200, título CryptoExchange, pt-BR, main/h1 e conteúdo de simulação. Harness não inicia API; fontes não a acessam. Captura de logs limitada, HTTP abortável, deadlines finitos e cleanup em finally, sem encerrar processos externos.
- Web typecheck, lint (após correção de rootDir) e format:check: exit 0.
- Print-config: 38 regras Next/Hooks ativas para web, zero para API/root. ESLint stdin em arquivo virtual TSX: script síncrono exit 1 com no-sync-scripts; async exit 0; Hook condicional exit 1 com rules-of-hooks. Nenhuma fixture persistida no repositório.
- API test: 34/34, build limpo; tipos/lint aprovados. Comparação SHA-256 confirma fontes/configs/tests/manifests API preservados nesta atividade.
- pnpm check root: 3/3, zero cache, 4.277s; não inclui automaticamente gates dos apps, executados explicitamente acima.
- pnpm audit --json: zero advisories e severidades zero, totalDependencies 402 (149 dependencies, 205 devDependencies, 83 optionalDependencies; categorias não disjuntas). Não é garantia integral nem auditoria completa de ferramentas globais.

### Limites e aprendizado

App Router compõe layout e página; TS Bundler serve ao framework web sem impor NodeNext da API. Build gera os artefatos necessários ao start. HTTP 200 e HTML semântico não comprovam renderização, foco/teclado ou acessibilidade integral em navegador; 3.2 permanece pendente. CSS local evita fetch de fontes em build e dependências adicionais. Página independente não anuncia prontidão da API. Main Specs, artefatos arquivados, Dev Academy, workflow e Turbo preservados; nenhum banco, Docker, deploy, auth ou fluxo financeiro.

Somente 3.1 marcada, progresso 6/12; revisão humana e autorização própria antes de 3.2. Sem staging, commit, push, sync ou archive.

## Tarefa 3.2 — preparação Playwright e bloqueio de sistema — 2026-12-17

Microincremento de preparação após checkpoint local autorizado 693d0dc, feat/application-foundation; working tree inicialmente limpo. Usuário autorizou Playwright 1.65.2 e Chromium headless, sem pacotes de sistema. Tarefa não concluída: 6/12 preservado. Nenhum teste de acessibilidade/ciclo de vida web foi declarado aprovado.

Fontes consultadas: https://playwright.dev/docs/browsers e manifesto oficial https://raw.githubusercontent.com/microsoft/playwright/v1.65.2/packages/playwright-test/package.json. CLI instalada consultada via --version, install --help e install-deps --help. Versão 1.65.2; Node >=20 e Apache-2.0 confirmados também nos manifests instalados de @playwright/test, playwright e playwright-core; nenhum preinstall/install/postinstall nesses três pacotes. Não atualizado pnpm apesar do aviso da CLI.

Com Node 24.24.0/Corepack 0.37.0/pnpm 11.13.0 selecionados:

- `pnpm --filter @cryptoexchange/web add -D -E @playwright/test@1.65.2`: exit 0, 405 resolvidos, +4/-1 na instalação. Diff do lock acrescenta três pacotes e vincula o peer opcional Playwright de Next, sem alterar a versão Next nem dependências anteriores.
- `pnpm --filter @cryptoexchange/web exec playwright install chromium --only-shell --dry-run`: informou Chrome Headless Shell 159.0.8154.6, revisão 1255, e FFmpeg 1013.
- `pnpm --filter @cryptoexchange/web exec playwright install chromium --only-shell --no-remove`: exit 0; 125.7 MiB de Chromium e 2.2 MiB de FFmpeg via CDN oficial. --no-remove preserva browsers preexistentes. Sem --with-deps, instalação de SO ou atualização global. Downloads no cache do usuário, fora do Git; nenhum caminho absoluto introduzido em script versionado.
- Probe Node com createRequire do manifesto web e chromium.launch({headless:true,timeout:10000}): exit 1 antes de criar página. Binário tentou abrir, PID 62903 saiu 127: `error while loading shared libraries: libasound.so.2: cannot open shared object file`. Playwright registrou limpeza do perfil temporário. A intenção era carregar HTML de diagnóstico em memória e fechar em finally, não testar o produto. Não houve resultado positivo de renderização.
- `ldd` no binário baixado: somente libasound.so.2 marcada not found. Isso não comprova todas as dependências carregadas dinamicamente nem disponibilidade de fontes.
- `pnpm --filter @cryptoexchange/web exec playwright install-deps chromium --dry-run`: exit 1, lista abaixo. Trata-se de simulação oficial, não instalação.
- `apt-cache policy libasound2t64` e `apt-get --simulate install --no-install-recommends libasound2t64`: não instalado; candidato 1.2.15.3-1ubuntu1.3. Simulação prevê libasound2t64 e libasound2-data, zero atualizações/remoções. Índices existentes, sem apt update nesta atividade.
- `pnpm install --frozen-lockfile --strict-peer-dependencies`: exit 0; SHA-256 antes/depois `ec9ea461f981e168e8b52c410945fea27c761bfaae924140f2e4103effbf8907`.
- `pnpm audit --json`: exit 0, advisories vazio, severidades zero; totalDependencies 405, dependencies 152, devDependencies 205, optionalDependencies 83 (categorias não disjuntas). Não cobre integralmente browser/SO/runtime nem garante segurança.

Dependências ausentes reportadas pelo Playwright:

```text
at-spi2-common at-spi2-core fonts-freefont-ttf fonts-ipafont-gothic
fonts-liberation fonts-noto-color-emoji fonts-tlwg-loma-otf fonts-unifont
fonts-wqy-zenhei libasound2-data libasound2t64 libatk-bridge2.0-0t64
libatk1.0-0t64 libatspi2.0-0t64 libdrm-amdgpu1 libdrm-common
libdrm-intel1 libdrm2 libegl-mesa0 libfontenc1 libgbm1 libgl1-mesa-dri
libglx-mesa0 libllvm22 libunwind8 libxfont2 libz3-4 mesa-libgallium
mesa-vulkan-drivers x11-xkb-utils xfonts-cyrillic xfonts-encodings
xfonts-scalable xfonts-utils xserver-common xvfb
```

Alternativas para autorização: (A) provisionamento oficial `pnpm --filter @cryptoexchange/web exec playwright install-deps chromium`, recomendado para atender o conjunto suportado; (B) somente `sudo apt-get install --no-install-recommends libasound2t64`, menor impacto inicial, mas não satisfaz o verificador completo e pode revelar outras faltas; (C) adiar navegador local. Nenhuma executada. O código instalado do Playwright em lib/coreBundle.js usa apt-get update e apt-get install -y --no-install-recommends: A exige sudo e modifica índices, banco dpkg e bibliotecas/fontes da distribuição WSL; pode atualizar pacotes existentes conforme índices, portanto deve-se revisar a transação antes de aplicá-la. Não modifica Docker/Windows nem exige credenciais no repositório. Não registrar senha.

Recuperação proposta: registrar versões e pacotes presentes antes de provisionar; se houver falha, preservar diagnóstico e revisar reparação com humano. Não executar autoremove nem remover bibliotecas compartilhadas automaticamente. Remoção de pacotes novos e eventual restauração de versões requerem avaliação de consumidores; não há rollback integral garantido. Critérios futuros: dry-run sem faltas, browser abre/fecha e carrega diagnóstico, testes reais da 3.2 passam, filhos encerrados, frozen/hash/gates preservados. O CI tem outra distribuição e continuará exigindo verificação própria.

Escopo desta entrega: seis arquivos (manifesto web, lockfile, README, SESSION, relatório, índice). Sem configuração artificial de suíte vazia, sem alterar tarefas/critério, sem novos testes de produto, staging, commit ou push. Próximo microincremento de testes aguarda resolução do ambiente; este registro não transforma download em funcionamento comprovado.

Verificações finais desta preparação: pnpm check 3/3, zero cache, 4.96s; build Next e smoke HTTP existente 1/1 aprovados após inclusão do peer. Primeiro pnpm check no sandbox restrito falhou por ERR_SQLITE_ERROR no store; repetição com acesso autorizado passou, sem relaxar políticas. OpenSpec strict da mudança e Main Spec aprovados; git diff --check sem erros. Hash do lockfile permaneceu ec9ea461f981e168e8b52c410945fea27c761bfaae924140f2e4103effbf8907 após os gates. Inventário limitado aos seis arquivos listados, sem arquivos novos ou staging. API não foi retestada nesta preparação; arquivos intactos. Esses sucessos não resolvem a falha de abertura do browser.

### Autorização de instalação do SO e limite de autenticação — 2026-12-17

Usuário aprovou o provisionamento oficial `pnpm --filter @cryptoexchange/web exec playwright install-deps chromium`. Antes de executar, conferidos Git (mesmos seis arquivos, HEAD 693d0dc) e implementação da CLI: apt-get update seguido de apt-get install -y --no-install-recommends. Probe `sudo -n true` dentro do sandbox retornou 1 por no-new-privileges; repetição com execução escalada retornou 1, `sudo: interactive authentication is required`. Nenhuma senha solicitada/capturada, nenhum apt update ou install executado. A revisão de transação com índices atualizados e a instalação permanecem pendentes; a lista de 36 pacotes acima é a simulação anterior, não inventário de uma instalação realizada.

Necessária ação no terminal WSL do usuário, selecionando Node 24.24.0 e executando o comando autorizado com autenticação sudo local. A autorização não precisa ser repetida. Após retorno, conferir pacotes/versões, dry-run oficial, ldd, probe de navegador e limpeza; nenhuma evidência positiva de renderização foi produzida nesta tentativa. Estado 6/12 e alterações anteriores preservados; sem staging/commit/push ou testes adicionais de produto.

### Dependências provisionadas pelo usuário e probe aprovado — 2026-12-17

Após o usuário informar o término, a verificação oficial `pnpm --filter @cryptoexchange/web exec playwright install-deps chromium --dry-run` retornou 0: All system dependencies are installed. ldd do Chromium headless revisão 1255 não apontou not found. Histórico APT da transação corresponde ao comando oficial, com 21 novos pacotes, 15 atualizações e nenhuma remoção. Retificação: a mensagem anterior “Missing system dependencies (36)” reúne linhas Inst da simulação do APT, inclusive upgrades; não comprova 36 pacotes previamente ausentes. Atualizações automáticas anteriores do Ubuntu não foram atribuídas a esta instalação.

Registro da transação (sem identidade do usuário; versões efetivas preservadas):

```text
Commandline: apt-get install -y --no-install-recommends libasound2t64 libatk-bridge2.0-0t64 libatk1.0-0t64 libatspi2.0-0t64 libcairo2 libcups2t64 libdbus-1-3 libdrm2 libgbm1 libglib2.0-0t64 libnspr4 libnss3 libpango-1.0-0 libx11-6 libxcb1 libxcomposite1 libxdamage1 libxext6 libxfixes3 libxkbcommon0 libxrandr2 xvfb fonts-noto-color-emoji fonts-unifont libfontconfig1 libfreetype6 xfonts-cyrillic xfonts-scalable fonts-liberation fonts-ipafont-gothic fonts-wqy-zenhei fonts-tlwg-loma-otf fonts-freefont-ttf
Install: xfonts-cyrillic:amd64 (1:1.0.5+nmu1build1), fonts-wqy-zenhei:amd64 (0.9.45-8build1), libunwind8:amd64 (1.8.3-0ubuntu1, automatic), libllvm22:amd64 (1:22.1.2-1ubuntu1, automatic), libz3-4:amd64 (4.13.3-1build1, automatic), libasound2t64:amd64 (1.2.15.3-1ubuntu1.3), libxfont2:amd64 (1:2.0.6-2ubuntu0.2, automatic), libfontenc1:amd64 (1:1.1.8-1build2, automatic), xserver-common:amd64 (2:21.1.22-1ubuntu1.3, automatic), xfonts-encodings:amd64 (1:1.0.5-0ubuntu3, automatic), fonts-liberation:amd64 (1:2.1.5-3build1), x11-xkb-utils:amd64 (7.7+9build1, automatic), libasound2-data:amd64 (1.2.15.3-1ubuntu1.3, automatic), xvfb:amd64 (2:21.1.22-1ubuntu1.3), fonts-noto-color-emoji:amd64 (2.051-1build1), xfonts-utils:amd64 (1:7.7+7build1, automatic), fonts-freefont-ttf:amd64 (20211204+svn4273-4build1), fonts-tlwg-loma-otf:amd64 (1:0.7.3-1build1), xfonts-scalable:amd64 (1:1.0.3-1.3build1), fonts-unifont:amd64 (1:16.0.04-1build1), fonts-ipafont-gothic:amd64 (00303-23ubuntu1)
Upgrade: libglx-mesa0:amd64 (26.0.3-1ubuntu1, 26.2.4-1ubuntu1~26.04.1), libgbm1:amd64 (26.0.3-1ubuntu1, 26.2.4-1ubuntu1~26.04.1), at-spi2-core:amd64 (2.60.0-1, 2.60.4-0ubuntu0.1), mesa-libgallium:amd64 (26.0.3-1ubuntu1, 26.2.4-1ubuntu1~26.04.1), libatspi2.0-0t64:amd64 (2.60.0-1, 2.60.4-0ubuntu0.1), libgl1-mesa-dri:amd64 (26.0.3-1ubuntu1, 26.2.4-1ubuntu1~26.04.1), libdrm-common:amd64 (2.4.131-1, 2.4.134-3~ubuntu0.26.04.1), mesa-vulkan-drivers:amd64 (26.0.3-1ubuntu1, 26.2.4-1ubuntu1~26.04.1), libatk1.0-0t64:amd64 (2.60.0-1, 2.60.4-0ubuntu0.1), libdrm-amdgpu1:amd64 (2.4.131-1, 2.4.134-3~ubuntu0.26.04.1), libdrm2:amd64 (2.4.131-1, 2.4.134-3~ubuntu0.26.04.1), libegl-mesa0:amd64 (26.0.3-1ubuntu1, 26.2.4-1ubuntu1~26.04.1), libatk-bridge2.0-0t64:amd64 (2.60.0-1, 2.60.4-0ubuntu0.1), at-spi2-common:amd64 (2.60.0-1, 2.60.4-0ubuntu0.1), libdrm-intel1:amd64 (2.4.131-1, 2.4.134-3~ubuntu0.26.04.1)
```

Probe reproduzível na raiz, após selecionar Node 24.24.0, com código passado a `node --input-type=module` pela entrada padrão:

```js
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(
  new URL('./apps/web/package.json', `file://${process.cwd()}/`),
);
const { chromium } = require('@playwright/test');
const browser = await chromium.launch({ headless: true, timeout: 10000 });
try {
  const page = await browser.newPage();
  await page.setContent(
    '<title>Bootstrap probe</title><main><h1>Browser ready</h1></main>',
  );
  assert.equal(await page.title(), 'Bootstrap probe');
  assert.equal(
    await page.getByRole('heading', { level: 1 }).textContent(),
    'Browser ready',
  );
  console.log(
    JSON.stringify({
      version: browser.version(),
      title: await page.title(),
      heading: await page.getByRole('heading', { level: 1 }).textContent(),
    }),
  );
} finally {
  await browser.close();
}
assert.equal(browser.isConnected(), false);
console.log('browser closed; disconnected=true');
```

Resultado real: exit 0, version 159.0.8154.6, title Bootstrap probe, heading Browser ready; browser closed; disconnected=true. HTML apenas em memória, sem servidor/API/site externo. Abriu com defaults do Playwright, não é prova de isolamento de conteúdo hostil. Não testou a aplicação nem acessibilidade/ciclo de vida web; tarefa 3.2 continua pendente, 6/12. Instalação de pacotes ocorreu no terminal do usuário; agente verificou estado final, não dispõe da saída integral daquele terminal. Bloqueio anterior resolvido sem apagar histórico. Microincremento de seis arquivos aguarda revisão/commit; nenhum staging, commit, push ou alteração de main nesta verificação.

## Tarefa 3.2 — navegador real e ciclo de vida web — 2026-12-18

Incremento autorizado após micro-commit f1cdd2b, branch feat/application-foundation. Iniciado em 17/12, conclusão em 18/12 (America/Sao_Paulo). Sem instalações adicionais, alteração de dependências, lockfile, workflow, Turbo, API ou fontes definitivas da página. Bootstrap Playwright/SO anterior permanece documentado. Escopo: scripts web, testes/harness web, README, SESSION, Tasks, relatório e índice.

### Abordagem e cobertura

Runner node:test existente mantido, usando chromium exportado por @playwright/test 1.65.2. API de biblioteca permite controlar abertura/fechamento explicitamente sem segundo runner, configuração vazia ou relatórios gerados desnecessários; referência oficial consultada https://playwright.dev/docs/library. Não há expectativa de suporte a traces/retries/fixtures do runner Playwright Test neste recorte. Fonte https://playwright.dev/docs/api/class-locator#locator-aria-snapshot para leitura semântica. Nenhuma nova biblioteca de acessibilidade instalada.

Novo helpers/process.mjs concentra spawn direto do Next compilado pelo mesmo Node do runner, portas efêmeras/loopback, HTTP polling com deadline 6s e fetch abortável 400ms, captura até 65536 caracteres por stream, waitExit 5s, cleanup SIGTERM 2s e SIGKILL 2s somente contingência. finally aninhado fecha servidor mesmo se browser.close falhar. Asserções positivas exigem forced:false; navegador é fechado e isConnected:false confirmado. Não se encerra processo externo ou dono de porta alheia. Harness web independente do harness da API, sem pacotes compartilhados artificiais.

Browser test: servidor real por teste e Chromium headless em 1280×800 e 375×812. GET / 200, título completo, html lang pt-BR, uma região main visível, heading nível 1 com nome acessível CryptoExchange, conteúdo de construção/simulação e aviso de ausência de operação real visíveis. ariaSnapshot reconhece heading. Página sem controles: guard exige zero elementos interativos/tabindex previstos; adicionar controles exige ampliar a cobertura para nomes/foco, em vez de aceitar loop vazio. Tab/Shift+Tab exercitados e foco volta ao body. Sem overflow horizontal nos dois viewports. Rotas para outras origens abortadas e contadas: zero; pageerror: zero. Nenhuma API iniciada. Esse bloqueio de rede é isolamento do teste, não recurso de segurança do produto.

Lifecycle test: SIGTERM/SIGINT reais após HTTP disponível, saída observada 143/130 e signal null (Next converte sinal em código), sem SIGKILL; nova conexão falha, mesma porta pode ser reservada e nova instância atende. Porta ocupada: segunda instância sai 1/EADDRINUSE sem mensagem de prontidão; proprietário original continua atendendo; ambos encerrados e porta liberada. Smoke HTTP anterior preserva todas as asserções, agora com helper compartilhado e verificação forced:false.

### Execuções e correções

Node 24.24.0/Corepack 0.37.0/pnpm 11.13.0, Playwright 1.65.2/Chromium 159.0.8154.6. Comandos normais:

```bash
NEXT_TELEMETRY_DISABLED=1 pnpm --filter @cryptoexchange/web test
pnpm --filter @cryptoexchange/web lint
pnpm --filter @cryptoexchange/web typecheck
pnpm --filter @cryptoexchange/web format:check
```

`test` executa `pnpm build && node --test test/*.test.mjs`; grupos test:browser/test:lifecycle também exigem build anterior. Primeiro ciclo: build passou; 5/6 testes passaram, caso de porta ocupada falhou porque /Ready in/i também casa com already in use. Corrigida a expressão para limites de palavra, preservando asserções EADDRINUSE/exit/proprietário. Não foi falha de rejeição da porta pelo produto. Formatação inicialmente apontou browser.test.mjs, corrigida com Prettier no pacote; lint, tipos e formato passaram. Após correção, 6/6; build Next e typecheck integrado aprovados. Nenhuma supressão ou relaxamento de regras.

Não se declara Red/Green de funcionalidade nova: esta tarefa testa a implementação já existente de 3.1 e o lifecycle fornecido pelo Next. Controle negativo de regressão foi executado para comprovar sensibilidade do teste de idioma.

### Controle negativo e restauração

Primeira tentativa: substituir lang pt-BR por en apenas em .next/server/app/index.html, executar browser.test.mjs sem rebuild. Ambos os testes passaram; não reproduziu idioma incorreto observado, causa específica não investigada. Não contado como sucesso negativo. Arquivo gerado restaurado byte a byte em finally.

Controle definitivo: guardar bytes de apps/web/app/layout.tsx; substituir temporariamente `lang="pt-BR"` por `lang="en"`; executar pnpm --filter @cryptoexchange/web build; executar `node --test test/browser.test.mjs` em apps/web. Build exit 0, testes exit 1, 0/2 passaram, ambos diagnosticaram `'en' !== 'pt-BR'`. Em finally, restaurar bytes originais, executar entrada completa `pnpm --filter @cryptoexchange/web test`. Rebuild e seis testes passaram, exit 0, 1712ms na suíte após build. Fonte restaurada e nenhum defeito proposital permaneceu. Esse procedimento não muda expectativa para obter sucesso nem usa mock da página.

Diagnósticos reais após restauração:

```json
[
  {
    "browser": "159.0.8154.6",
    "viewport": { "width": 1280, "height": 800 },
    "controls": 0,
    "externalRequests": 0,
    "pageErrors": 0
  },
  {
    "browser": "159.0.8154.6",
    "viewport": { "width": 375, "height": 812 },
    "controls": 0,
    "externalRequests": 0,
    "pageErrors": 0
  },
  {
    "signal": "SIGTERM",
    "exit": { "code": 143, "signal": null },
    "forced": false,
    "portReused": true
  },
  {
    "signal": "SIGINT",
    "exit": { "code": 130, "signal": null },
    "forced": false,
    "portReused": true
  },
  {
    "occupiedPortExit": { "code": 1, "signal": null },
    "ownerStillServing": true
  }
]
```

### Limites

Verificação local Linux/WSL, não CI remoto ou Windows nativo. Viewport estreito não emula dispositivo móvel real. Não é auditoria WCAG completa, leitor de tela, contraste, todos os browsers ou prova de foco visível em controles que não existem. Testes impedirão introdução silenciosa dos controles enumerados sem cobertura, mas o seletor não é um auditor universal de interatividade. Não verifica drenagem de requests longos ou falha interna de fechamento do browser. Browser usa defaults Playwright; não é prova de sandbox de conteúdo hostil. Testes de processos/semântica não provam funcionalidades financeiras. Root pnpm check ainda é separado dos gates web/API até 4.1. API não foi alterada nem retestada neste incremento.

Somente tarefa 3.2 marcada após os resultados; progresso 7/12. Nenhum staging, commit, push, sync, archive, Docker, deploy ou próxima Foundation. Micro-commit candidato: test(web): verify browser semantics and process lifecycle.

Fechamento de 3.2: frozen exit 0, hash do lockfile preservado em ec9ea461f981e168e8b52c410945fea27c761bfaae924140f2e4103effbf8907; pnpm check root 3/3, zero cache, 4.946s. OpenSpec strict da mudança e Main Spec aprovados; instructions apply confirmou somente 3.2 acrescentada, 7/12. git diff --check aprovado. Inventário /proc por cwd apps/web não encontrou processos node/next/chrome remanescentes. Comparação Git confirma fontes definitivas da página, API, lockfile, workflow, Turbo e Main Specs intactos. Inventário final: sete arquivos modificados (README, SESSION, manifesto web, smoke HTTP, relatório, índice e Tasks), três novos (browser.test.mjs, lifecycle.test.mjs e helpers/process.mjs). Diff e novos arquivos revisados, staging vazio e HEAD f1cdd2b preservado.

## Tarefa 4.1 — qualidade agregada — 2026-12-18

Escopo autorizado por continuação após commit 7be04e0, branch feat/application-foundation: integrar gates reais, sem CI novo ou dependências. Ambiente Node 24.24.0, Corepack 0.37.0, pnpm 11.13.0, Turbo 2.11.13; Chromium existente 159.0.8154.6. Selecionar Node aprovado via gerenciador local; nenhum caminho de máquina introduzido nos scripts versionados.

Root check chama turbo run lint typecheck format:check test:compiled smoke. Mantém três tarefas root e inclui seis gates estáticos dos apps, dois builds, API test:compiled e web smoke: 13 execuções. Testes internos dependem de build; tipos web dependem do build gerador Next. Scripts test dos apps ainda recompilam quando invocados diretamente. Todas as tarefas cache:false; não significa desativar caches internos Next. Formato API abrange manifesto, tsconfig, Vitest, src/**/\*.ts e test/**/*.mjs; web mantém escopo anterior. Sem alteração de baseline histórica por formatação ampla.

### Comandos e resultados observados

- Inspeção inicial via pnpm exec não entregou JSON parseável; não contada como validação do grafo. Inspeção direta `node node_modules/turbo/bin/turbo run lint typecheck format:check test:compiled smoke --dry=json` passou. Grafo sem ciclos/recursão, builds prévios; duas entradas NONEXISTENT (api#smoke/web#test:compiled) não executam comandos. Treze comandos reais.
- `CI=true NEXT_TELEMETRY_DISABLED=1 pnpm check`: exit 0, 13 successful/13 total, 0 cached, 14.767s; API cinco arquivos e 34 testes aprovados; web seis testes aprovados, incluindo Chromium nos dois viewports e ciclo de vida.
- Negativo controlado: acrescentar temporariamente `export const qualityGateProbe: string = 123;` a apps/api/src/main.ts. Executar o mesmo pnpm check por subprocess com timeout 120s e restauração dos bytes originais em finally. Resultado: TS2322 em src/main.ts(36,14), tipos exit 2, build também rejeitou, agregado exit 2; seis tarefas concluídas antes da interrupção, zero cache, 7.178s. Testes compilados da API não iniciaram; dist/main.js ausente. Fonte restaurada byte a byte. Não manter esse defeito no repositório.

A execução exige acesso aos recursos locais do gerenciador e abertura de listeners/Chromium, realizada fora do sandbox restritivo. Não desabilitadas verificações de runtime, peers ou assinaturas. Nenhum novo teste de produto foi inventado: comprovação do encadeamento positivo/negativo de testes existentes. Falha de um gate pode interromper tarefas independentes em andamento; não representa falha própria desses componentes.

### Limitações e próximo incremento

Validação local WSL/Linux não comprova CI remoto. Workflow existente não prepara Chromium; tarefa 4.2 deverá tratar essa preparação sob autorização própria. Execução direta de test:compiled/smoke pressupõe build atual: preferir scripts test ou agregado. Sem novas auditorias de segurança, funcionalidades financeiras, banco, Docker ou alteração de Dev Academy. Proposta/specs/design e histórico OpenSpec preservados. Micro-commit proposto: chore(workspace): aggregate application quality gates; sem staging/commit/push nesta execução.

Fechamento: `CI=true pnpm install --frozen-lockfile` exit 0 (already up to date); SHA-256 do lockfile preservado: ec9ea461f981e168e8b52c410945fea27c761bfaae924140f2e4103effbf8907. Repetição de pnpm check após restauração e documentação: exit 0, 13/13, zero cache, 13.501s, API 34/34 e web 6/6, ambos os builds aprovados. OpenSpec validate application-foundation --strict e validate --specs --strict passaram. Somente tarefa 4.1 marcada, progresso 8/12. Inventário autorizado: package.json, turbo.json, manifests API/web, README.md, SESSION.md, Tasks, relatório e índice. Sem novos arquivos ou staging; HEAD 7be04e0 preservado.

## Tarefa 4.2 — preparação local do CI ampliado — 2026-12-18

Base aba3fa6, branch feat/application-foundation, inicialmente limpa. Escopo: workflow e documentação de evidências/retomada. Seis passos: checkout, setup-node, conferência/bootstrap, frozen, instalação Chromium, pnpm check. Sem modificação de dependências, lockfile, aplicações, testes, grafo ou specs.

Acréscimos: NEXT_TELEMETRY_DISABLED=1; manifests API/web incluídos no guard git diff após frozen; conferir `playwright --version` igual a Version 1.65.2 e instalar `pnpm --filter @cryptoexchange/web exec playwright install --with-deps --only-shell chromium`. Playwright fixado no lockfile escolhe a revisão, sem caminho absoluto. CLI 1.65.2 confirmou as opções; dry-run mostrou Headless Shell 159.0.8154.6/revisão 1255 e FFmpeg 1013. Tentativa inicial de ler CLI em apps/web/node_modules/playwright falhou por módulo inexistente (dependência transitiva não exposta ali); leitura correta usa @playwright/test/cli.js. Nenhuma instalação foi causada por esse diagnóstico.

Fontes oficiais consultadas: [Playwright CI](https://playwright.dev/docs/ci) e [browsers/dependências](https://playwright.dev/docs/browsers#install-system-dependencies), 18/12. Instalador oficial combina browser e bibliotecas de sistema, executadas futuramente no runner efêmero. Não instalar todas as engines nem adicionar Action para browser. Pacotes APT e imagem ubuntu-24.04 evoluem: lockfile/browser fixos não tornam o sistema operacional um snapshot imutável.

Preservados checkout 3d3c42e5aac5ba805825da76410c181273ba90b1 e setup-node 8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce, Node 24.24.0/Corepack 0.37.0/pnpm 11.13.0, bootstrap existente sem fallback silencioso, contents:read, persist-credentials:false, cache desativado, triggers pull_request e push main. Sem pull_request_target, secrets adicionais, deploy, tokens configurados ou permissões de escrita. Instalador de bibliotecas usa privilégios administrativos do runner hospedado; isso não concede acesso privilegiado ao repositório nem autoriza runner self-hosted. Não ampliar timeout de 10 minutos sem medição remota; execução local anterior do agregado foi 13.501s, sem incluir download/instalação em runner limpo.

Validação estrutural: PyYAML 6.0.3 BaseLoader (preserva a chave on como string), assertions de triggers/permissões/runner/timeout, seis passos em ordem, referências SHA de 40 hexadecimais, ausência de continue-on-error; bash -n em cada bloco run. actionlint não disponível no PATH; nenhuma ferramenta instalada. Parser e assertions não substituem validador especializado nem execução remota. SHAs preservados por comparação local, sem nova auditoria de releases/advisories.

Reprodução local extraiu os blocos do YAML e executou em bash --noprofile --norc -eo pipefail, CI=true e env do job. Exceções explícitas: corepack enable/install omitidos para preservar bootstrap já existente; install Chromium acrescido de --dry-run para não instalar sistema ou baixar/remover browsers. Checkout/setup-node não executados localmente. Runtime do runner, bootstrap em ambiente limpo e instalação em Ubuntu 24.04 permanecem para 4.3; host local WSL não equivale ao runner.

Resultados da reprodução: guards de Node/Corepack/pnpm/Playwright e engineStrict/strictPeerDependencies/saveExact passaram. Frozen exit 0, already up to date em 260ms; runtime via pnpm exec v24.24.0. Guard git diff dos manifests/workspace/lockfile passou. Browser dry-run exit 0, todas as bibliotecas presentes localmente. pnpm check exit 0: 13/13, zero cache, 14.226s; API 34/34 em cinco arquivos e web 6/6 com Chromium real, builds aprovados. Inventário /proc por cwd apps/api e apps/web não encontrou processos node/next/chrome remanescentes. SHA-256 do lockfile intacto: ec9ea461f981e168e8b52c410945fea27c761bfaae924140f2e4103effbf8907. OpenSpec strict da mudança e Main Spec aprovados, git diff --check sem erros. Somente 4.2 marcada: 9/12; 4.3/5.1/5.2 pendentes.

Estado da toolchain: incompatibilidade histórica do launcher pnpm e ausência de libasound já resolvidas nos incrementos anteriores; execução atual usa JS/Corepack e browser preparado. Pendências vigentes: confirmação no runner limpo, CI remoto por SHA e revisão integrada. Docker/WSL continua independente desta Foundation. Sem garantia nova de segurança integral ou domínio financeiro. Seis arquivos modificados: workflow, README, SESSION, Tasks, relatório e índice. Staging vazio, sem novos arquivos, HEAD aba3fa6 preservado. Mensagem candidata: ci(workspace): prepare application quality checks.

## Tarefa 4.3 — CI remoto por SHA — 2026-12-19

Publicação autorizada após b6ede74e9a376e276529571be31ff6cc80016dd9. Branch feat/application-foundation enviada ao origin e upstream configurado; [PR #2](https://github.com/ehurafa/crypto-exchange/pull/2) aberto em rascunho, base main. Push inicial falhou por falta de autenticação HTTPS interativa; repetição com credential helper gh limitado à invocação passou, sem persistir configuração ou expor tokens. Não houve merge. Consulta posterior foi impedida por falha da revisão automática decorrente de limite de uso; retomada em 19/12 comprovou o resultado, sem contornar a revisão.

Evidência: [run 50416619141](https://github.com/ehurafa/crypto-exchange/actions/runs/50416619141), [job checks 155556160346](https://github.com/ehurafa/crypto-exchange/actions/runs/50416619141/job/155556160346), evento pull_request, status completed/conclusion success. Head informado pelo run e PR: b6ede74e9a376e276529571be31ff6cc80016dd9. Base: 8236e34a41cf350384de04f909990402af1d79cf. Checkout do evento executou b35399d06345740457c70a2f512d0ad4d326687e, merge temporário refs/pull/2/merge; não confundir head associado ao run com commit efetivamente testado nem com merge na main. PR OPEN, isDraft:true e mergeCommit:null na consulta final. ls-remote confirmou head publicado e merge de teste.

Comandos de inspeção: gh run list --branch feat/application-foundation; gh run view 50416619141 --json status,conclusion,headSha,jobs,url; gh run view 50416619141 --log; gh pr view 2 --json url,isDraft,state,headRefOid,baseRefOid,mergeCommit; git ls-remote origin refs/pull/2/merge refs/heads/feat/application-foundation. Todos os comandos gh usaram --repo ehurafa/crypto-exchange. Logs lidos com filtro dos resultados relevantes; resumo factual durável abaixo, sem alegar preservação de arquivo bruto integral.

Job iniciado 2026-12-19T00:15:18Z e concluído 00:16:39Z: 81 segundos, correspondentes a 18/12, 21:15:18–21:16:39 America/Sao_Paulo. Ubuntu 24.04, imagem 20261129.29.1. Setup, checkout, runtime/bootstrap, frozen, browser, quality gates e pós-passos concluíram com success. Evidências observadas nos logs:

- Node v24.24.0, Corepack 0.37.0, adição de pnpm@11.13.0 ao cache de ferramentas e versão 11.13.0. Esse cache de bootstrap não equivale a cache de resultados Turbo ou cache Actions configurado pelo projeto.
- pnpm install --frozen-lockfile --strict-peer-dependencies: lockfile atualizado, resolução omitida; 331 pacotes baixados/adicionados, zero reutilizados, conclusão em 4.1s. Guards de políticas/runtime e git diff de manifests/workspace/lockfile concluídos no passo aprovado. Mensagem do gerenciador sobre supply-chain policies em 405 entradas não é nova auditoria integral de segurança.
- Instalação Chromium concluída: Headless Shell 159.0.8154.6/revisão 1255 e FFmpeg 1013 baixados pelo instalador fixado; etapa com dependências do sistema passou no runner. Não foi necessário instalar ou atualizar ferramentas na máquina local nesta retomada.
- pnpm check: 13 successful/13 total, 0 cached, 21.489s. API: cinco arquivos e 34 testes aprovados. Web: seis testes, seis aprovados, zero falhas; Chromium nos viewports 1280x800 e 375x812, zero controles/requisições externas/erros de página observados. Builds e gates estáticos incluídos no agregado aprovado.

Limites: uma execução positiva da combinação head/base descrita; não prova outros SHAs, SOs, carga, segurança integral ou funcionalidades financeiras. Nenhum defeito remoto deliberado foi introduzido; negativo local pertence à evidência 4.1. Timeout de 10 minutos suficiente nesta execução, não garantia de latência futura. Resultado não conclui revisão integrada, merge, release ou arquivamento. Somente 4.3 marcada, progresso 10/12; 5.1/5.2 pendentes. Quatro arquivos documentais alterados (SESSION, Tasks, relatório e índice), sem novo staging/commit/push após a publicação de b6ede74.

## Revisão integrada e entrega — tarefas 5.1/5.2 — 2026-12-19

Autorização explícita após usuário solicitar preparação para main. Checkout local iniciou limpo no commit 61e6140aa142039e45105ac87e53c7bf8c4c46cb, branch feat/application-foundation, um commit documental à frente do remoto b6ede74. Não criado checkout adicional nem reproduzida instalação do zero: node_modules e browser existentes. CI 50416619141 permanece a evidência do runner efêmero e do merge temporário b35399d; não se atribui esse resultado remoto a 61e6140 ou ao futuro commit desta revisão.

### Matriz requisito/cenário → evidência

Seis requisitos novos/12 cenários de application-runtime e um requisito modificado/3 cenários de workspace-tooling: sete requisitos e 15 cenários nesta mudança, sem somar como novos os cenários históricos preservados.

| Requisito                | Cenário                          | Evidência e limite                                                                                                                     |
| ------------------------ | -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Aplicações independentes | Inicialização sem infraestrutura | API bootstrap/lifecycle e web smoke/lifecycle iniciam processos reais sem Docker/banco; builds no agregado                             |
| Aplicações independentes | API indisponível                 | Web smoke e browser não iniciam API; fonte web sem fetch e browser sem requests a outra origem                                         |
| Página acessível         | Acesso à raiz                    | smoke.test.mjs e browser.test.mjs: HTTP 200, identidade e aviso de simulação                                                           |
| Página acessível         | Navegação sem apontador          | Chromium em dois viewports: idioma, main, heading, Tab/Shift+Tab; nenhum controle existente; não é auditoria WCAG integral             |
| Configuração validada    | Configuração inválida            | config.test.mjs, bootstrap.test.mjs e lifecycle.test.mjs: porta/nível rejeitados, sem tentativa de listen e sem sentinelas             |
| Configuração validada    | Configuração local documentada   | config.test.mjs defaults e bootstrap/processos reais; README descreve variáveis operacionais                                           |
| Liveness                 | Processo atendendo               | health.test.mjs: container Nest/DI/metadados reais, HTTP 200 e corpo exato; lifecycle exercita processo                                |
| Liveness                 | Processo parado                  | API lifecycle: saída do processo e rebind do listener; web lifecycle também rejeita fetch após término; não prova readiness financeira |
| Diagnóstico seguro       | Inicialização registrada         | logging/lifecycle: JSON parseável, campos permitidos, níveis e API_READY                                                               |
| Diagnóstico seguro       | Dados sensíveis recebidos        | lifecycle: sentinelas em headers/query/body/ambiente ausentes na saída; não é prova universal contra vazamentos                        |
| Encerramento             | Encerramento solicitado          | lifecycle API/web: SIGTERM e SIGINT, saída sem SIGKILL, rebind e nova instância                                                        |
| Encerramento             | Falha de inicialização           | porta ocupada rejeitada sem READY; proprietário preservado e cleanup dos processos                                                     |
| Agregado                 | Grafo inicial sem apps           | Evidências históricas da Workspace Foundation/root 3 tarefas preservadas; cenário não reexecutado removendo apps atuais                |
| Agregado                 | Falha de uma tarefa              | Negativo local 4.1 TS2322: exit 2, teste compilado impedido, restauração e positivo; sem novo defeito remoto                           |
| Agregado                 | Apps reais                       | pnpm check local e run remoto 4.3: 13 tarefas, builds prévios, 34 testes API e 6 web, zero cache Turbo                                 |

### Verificações desta revisão

Runtime aprovado Node 24.24.0/Corepack 0.37.0/pnpm 11.13.0 preservado. `CI=true NEXT_TELEMETRY_DISABLED=1 pnpm install --frozen-lockfile --strict-peer-dependencies`: exit 0, already up to date, 291ms. `CI=true NEXT_TELEMETRY_DISABLED=1 pnpm check`: exit 0, 13/13 tarefas, zero cache, 13.912s; API cinco arquivos/34 testes aprovados e web 6/6. Inclui builds, start real, HTTP, Chromium, sinais e liberação de porta; não repetir comandos isolados equivalentes sem motivo. Lockfile SHA-256 ec9ea461f981e168e8b52c410945fea27c761bfaae924140f2e4103effbf8907 preservado. OpenSpec strict da mudança e Main Spec aprovados. Inventário /proc por cwd dos apps: nenhum node/next/chrome remanescente. Working tree ainda limpa após essas verificações, antes da documentação desta revisão.

Revisão das fontes e imports: API limitada a Nest, Zod, reflect-metadata e módulos internos; web a React/Next/CSS local. Sem imports cruzados entre apps, ORM, modelos Prisma, entidades financeiras, chamadas de mercado ou domínio financeiro artificial. Number é usado para porta operacional, não dinheiro. Logger allowlist e validação de ambiente preservados. Comparação com origin/main não encontrou alterações em docs/discovery, docs/finance, AGENTS, PRD, ROADMAP ou Main Specs. As 25 decisões permanecem preservadas; nenhuma regra financeira implementada ou testada por esta Foundation.

Inventário Git não encontrou .env, dist, .next, coverage, test-results, playwright-report, fixture ou tmp versionados. Busca limitada por cabeçalhos de chaves privadas, tokens GitHub e identificadores AWS não encontrou correspondências; isso não equivale a scanner completo ou garantia de ausência de qualquer segredo. Sentinelas FAKE dos testes são deliberadas e permanecem como casos de teste, não credenciais ou defeitos temporários. Nenhuma fixture negativa da tarefa 4.1 persistiu.

### Limitações, DoD e entrega

Nenhum bloqueador novo encontrado no recorte aprovado. Histórico de falso negativo no-html-link-for-pages permanece documentado, com alternativa no-sync-scripts aprovada; não declarar correção dessa regra. Último audit de dependências registrado na preparação Playwright (17/12) reportou zero advisories em 405 itens; nenhuma nova consulta de advisories foi realizada nesta revisão. Resultados históricos de Node/Corepack e Actions não constituem monitoramento contínuo nem auditoria completa de ferramentas globais, browser e SO. Não há garantia financeira, banco, autenticação, multibrowser, WCAG integral, drenagem de requests longos ou teste de falha interna de cleanup. Docker/WSL e licenciamento de mercado são pendências independentes.

DoD técnico revisado: comportamento rastreável, testes relevantes, qualidade estática, documentação/evidências e limites explícitos. Aprovação humana final e integração continuam pendentes; checkbox 5.2 indica preparação da entrega, não aceite humano simulado. ROADMAP/overview e seções históricas de CONTRIBUTING preservam o contexto da baseline/Workspace; SESSION e este relatório descrevem a execução atual. Não alterar esses documentos fora do inventário autorizado nem anunciar release v0.1.0: HTTP Contract, Persistence e Design System ainda pendentes.

Inventário deste fechamento: README.md, SESSION.md, docs/toolchain/validation-report.md, docs/evidence/index.md e openspec/changes/archive/2026-12-19-application-foundation/tasks.md. Somente documentação/checklist; código, testes, workflow, dependências, lockfile, Proposal, Specs, Design e arquivo histórico preservados. Progresso técnico 12/12, implementação preparada para revisão humana. Main Specs ainda não sincronizadas; mudança ainda ativa, sem archive.

Próxima sequência recomendada: revisão humana → commit documental autorizado `docs(foundation): complete integrated application review` → sincronização/arquivamento OpenSpec sob autorização própria e commit correspondente → publicação do head final e nova conferência de CI → retirar PR do rascunho e merge somente quando autorizado. O squash é candidato conforme governança; os micro-commits seguem disponíveis na branch preservada. Não publicar ou integrar automaticamente por este relatório.

## Encerramento OpenSpec — Application Foundation — 2026-12-19

Autorização humana explícita após revisão integrada/commit eca2f5f. Checkout inicialmente limpo, branch feat/application-foundation, dois commits à frente do remoto. Skills archive-change e sync-specs executadas de forma sequencial: list/status confirmaram raiz local, schema spec-driven, todos os artefatos done e tarefas 12/12; instructions archive/specs lidas antes da escrita, regras de specs aplicadas sem copiá-las. Destino de arquivo inexistente antes do início e reconferido antes da movimentação.

Sincronização: nova application-runtime com título canônico, Purpose literal do delta, seis requisitos/12 cenários sob Requirements; workspace-tooling mantém título/Purpose e sete requisitos não afetados byte a byte, atualizando apenas Tarefas agregadas verificáveis e acrescentando o cenário Apps reais (8 requisitos/17 cenários). Total principal 14 requisitos/29 cenários. Nenhum marcador ADDED/MODIFIED permaneceu nas Main Specs; comparação confirmou todos os blocos dos deltas aplicados. openspec validate --specs --strict: duas specs aprovadas antes da movimentação.

Arquivo: openspec/changes/archive/2026-12-19-application-foundation. Seis arquivos, não cinco: .openspec.yaml, proposal.md, design.md, tasks.md e os dois deltas specs/application-runtime/spec.md e specs/workspace-tooling/spec.md. Comparação byte a byte de cada destino com origem e git show HEAD confirmou conteúdo integral preservado. Não reformatar o histórico. openspec list --json retornou changes vazio. Referências documentais ao Design passaram a apontar ao arquivo; registros históricos de execução foram preservados.

Nenhuma alteração de aplicações, testes, dependências, lockfile, workflow, config OpenSpec, .gitkeep ou arquivo da Workspace Foundation. Arquivamento não realiza integração: PR #2 em rascunho, último CI aprovado ainda associado a b6ede74/merge temporário b35399d. Novo head final precisa de publicação/CI sob autorização. Sem novas auditorias, garantias financeiras, Docker, release ou outra Foundation. Mensagem candidata: chore(openspec): archive application foundation. Revisão do diff e autorização de commit pendentes de entrega ao usuário.

## Application Foundation integrada à main — 2026-12-21

O [PR #2](https://github.com/ehurafa/crypto-exchange/pull/2) foi integrado por squash em `4cf5effa740863ffa38d89d4f07f6a837d458962`. O [CI do PR](https://github.com/ehurafa/crypto-exchange/actions/runs/50656594575) testou o merge temporário `92eb098` do head `b74587f` com a base `8236e34` e aprovou 13/13 tarefas em 21,042 s, sem cache Turbo. O [CI da main](https://github.com/ehurafa/crypto-exchange/actions/runs/50851789662) aprovou o job checks em 1 min 10 s no commit de integração.

Após `git fetch origin main`, a comparação de origin/main com feat/application-foundation confirmou árvores idênticas. A main local avançou de 8236e34 até 4cf5eff por fast-forward. A feature branch preserva os micro-commits em b74587f. O backup main-before-workspace-sync permanece em de95df3. A working tree estava limpa antes do registro documental. As duas specs passaram em `openspec validate --specs --strict` e `openspec list --json` confirmou zero mudanças ativas.
