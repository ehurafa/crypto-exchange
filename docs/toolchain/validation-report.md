# Validação da Workspace Foundation — incremento 1

Data: 2026-12-02 (America/Sao_Paulo). Executor: agente Codex; revisão humana pendente. Branch feat/workspace-foundation, origem de95df39a4d3d238138da3aee85b3678c3fbb58f, com planejamento e SESSION previamente não commitados. Escopo autorizado: tarefas 1.1–1.3; sem qualidade, orquestração ou CI. Relatório público sanitizado; mantido no repositório, sem prazo de retenção numérico inventado.

## Runtime e tarefa 1.1

| Comando / contexto | Resultado observado |
|---|---|
| node --version | v24.15.0; exit 0 |
| node -p process.execPath | Node do NVM, caminho termina em .nvm/versions/node/v24.15.0/bin/node; exit 0 |
| pnpm --version | 11.13.0; exit 0 |
| pnpm exec node --version e pnpm exec node -p process.execPath na raiz sem manifest | ERR_PNPM_RECURSIVE_EXEC_NO_PACKAGE; exit 1 |
| Mesmos exec e script probe em diretório temporário com engines >=24.15.0 <25 | Launcher @pnpm/exe rejeita com ERR_PNPM_UNSUPPORTED_ENGINE; Expected >=24.15.0 <25, Got v26.0.0; exit 1 |
| pnpm config get engineStrict / strictPeerDependencies / saveExact no diretório temporário | true para cada opção; exit 0 |
| node <distribuição instalada>/dist/pnpm.mjs --version | 11.13.0; exit 0 |
| node <distribuição instalada>/dist/pnpm.mjs exec node --version | v24.15.0; exit 0, usando store temporário isolado |
| Mesma invocação com exec node -p process.execPath | Mesmo executável Node 24 do terminal; exit 0 |
| Mesma invocação com run probe | version v24.15.0 e mesmo execPath; exit 0 |

Procedimento reproduzível: TemporaryDirectory fora do repositório contendo manifest privado com engines.node `>=24.15.0 <25`, packageManager `pnpm@11.13.0` e script `probe: node -p "JSON.stringify({version:process.version,execPath:process.execPath})"`; workspace com engineStrict/strictPeerDependencies/saveExact:true. Executar as variantes acima; diretório removido ao encerrar. Nenhum pacote de demonstração foi adicionado ao workspace.

O runtime interno do launcher standalone é 26; o mesmo código JavaScript do pnpm executado explicitamente por Node 24 aceita a política e executa scripts com 24.15.0. Nenhum global foi alterado ou reinstalado. Esta invocação explícita será usada no incremento; o launcher padrão continua incompatível e não foi declarado corrigido. Não foi alargada a faixa de engines.

Limites do diagnóstico: a primeira invocação JavaScript encontrou ERR_SQLITE_ERROR ao acessar store externo ao sandbox; repetição com store temporário gravável passou. Uma consulta automática de atualização falhou por rede restrita, sem impedir o probe. Isso não comprova instalação de dependências. O pnpm pode iniciar verificação/instalação automática antes de exec/run; no diagnóstico o manifest não tinha dependências.

## Dependências antes da instalação

Metadados oficiais consultados em https://registry.npmjs.org/<pacote>/<versão>, sem usar latest ou instalar para inspecionar:

| Pacote | Versão | Engine Node | Peers relevantes | Licença |
|---|---|---|---|---|
| pnpm | 11.13.0 | >=22.13 | nenhum | MIT |
| turbo | 2.11.13 | não declarada | nenhum | MIT |
| typescript | 6.0.3 | >=14.17 | nenhum | Apache-2.0 |
| eslint | 10.16.0 | ^20.19.0 ou ^22.13.0 ou >=24 | jiti opcional | MIT |
| @eslint/js | 10.0.1 | mesma de ESLint | eslint ^10.0.0 opcional | MIT |
| typescript-eslint | 8.74.0 | ^18.18.0 ou ^20.9.0 ou >=21.1 | eslint ^8.57/^9/^10; TS >=4.8.4 <6.1.0 | MIT |
| prettier | 3.10.1 | >=14 | nenhum | MIT |
| @types/node | 24.19.4 | não declarada | nenhum | MIT |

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

Estratégia aprovada pelo usuário. Corepack0.34.6 existente; Node24.15.0; pnpm11.13.0 obtido no cache via corepack install. Criados shims pnpm/pnpx no diretório do Node selecionado; PATH priorizado somente nos processos desta atividade. Nenhum perfil de shell, pacote global, versão de dependência ou política financeira foi alterado. O standalone antigo permanece disponível, mas não é selecionado quando o procedimento documentado é aplicado.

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
