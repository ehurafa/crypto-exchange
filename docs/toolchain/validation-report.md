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
