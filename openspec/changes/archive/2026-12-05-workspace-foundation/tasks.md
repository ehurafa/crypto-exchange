# Tasks

Tarefas 1.1–5.2 concluídas sob autorização explícita; 12/12 inclui preparação da entrega, não integração, arquivamento ou autorização de merge. Gates de encerramento e CI do último SHA permanecem conforme relatório. Novos incrementos dependem de revisão humana e autorização explícita; estes checkboxes não autorizam instalação, escrita de implementação ou operações Git. Referências: [spec](specs/workspace-tooling/spec.md), [design](design.md) e CONTRIBUTING.md na raiz.

Em cada incremento, registrar comandos, códigos de saída, versões, resultados e limitações em `docs/toolchain/validation-report.md` (criar somente após primeira execução autorizada). Evidências abaixo integram esse relatório, sem secrets. Experimentos negativos usam cópias temporárias dos arquivos reais e restauração conferida; não adicionar pacotes fictícios ao repositório. Não instalar frameworks de teste para conferir configurações.

## 1. Runtime e contrato de instalação

- [x] 1.1 Confirmar autorização/DoR e runtime efetivo: dependência = aprovação humana deste plano; arquivos = relatório futuro e índice de evidências; resultado = Node/pnpm escolhidos e bloqueadores conhecidos; verificar `node --version`, `pnpm --version`, `pnpm exec node --version` e leitura das políticas propostas na versão 11.13.0, distinguindo Node embutido do projeto; evidência = saídas, metadados de engines/peers/licenças e decisão de prosseguir ou pausar, sem alterar ferramentas globais.
- [x] 1.2 Criar contrato mínimo do workspace: depende 1.1; arquivos = package.json, pnpm-workspace.yaml, .node-version, .gitignore, .gitattributes, .editorconfig e README; resultado = raiz privada, ferramentas exatas, padrões apps/* e packages/* sem pacotes filhos, políticas estritas; verificar manifests/políticas efetivamente lidos, inventário de arquivos e regras de exclusão Git sem staging; evidência = configuração resolvida, diff e instruções de setup no README.
- [x] 1.3 Gerar e validar lockfile: depende 1.2; arquivos = pnpm-lock.yaml e relatório; resultado = grafo conjunto instalado sem peers ignorados; verificar instalação inicial, depois instalação limpa frozen estrita e ausência de mudanças em manifest/lock, além de falha para mismatch controlado e engine/peer incompatível em cópia isolada; evidência = versões, resoluções/licenças/scripts revisados, códigos de saída positivos e negativos, hashes/diff. Se runtime embutido impedir a política, pausar e apresentar incompatibilidade, sem alargar engines silenciosamente.

## 2. Verificações estáticas e formatação

- [x] 2.1 Configurar TypeScript para consumidores reais: depende 1.3; arquivos = tsconfig.base.json, tsconfig.json, eslint.config.mjs, prettier.config.mjs, script typecheck em package.json e README; resultado = strict/checkJs/noEmit sobre as configurações executáveis com JSDoc; verificar lista de arquivos pelo tsc e sucesso/falha por tipo incorreto temporário; evidência = conjunto analisado, erro esperado e sucesso após restauração no relatório.
- [x] 2.2 Configurar lint: depende 2.1; arquivos = eslint.config.mjs, script lint e README; resultado = flat config com regras JS reais e regras TS delimitadas, sem supressões injustificadas; verificar lint e print-config dos consumidores, introduzir defeito controlado e observar falha/restauração; evidência = regra acionada, códigos de saída e configuração efetiva, sem anunciar lint de aplicações inexistentes.
- [x] 2.3 Configurar formatação delimitada: depende 2.2; arquivos = prettier.config.mjs, .prettierignore, scripts format/format:check e README; resultado = conjunto explícito de arquivos desta Foundation, preservando histórico; verificar check sem escrita por hashes, falha de estilo e correção explícita em cópia isolada; evidência = lista de alvos, diff/hashes e códigos de saída. Acrescentar workflow ao conjunto quando criado em 4.1, sem glob indiscriminado.

## 3. Orquestração do workspace

- [x] 3.1 Registrar tarefas root reais: depende 2.3; arquivos = turbo.json, script check e README; resultado = três verificações root sem recursão, cache:false e nenhum script fictício build/test/dev; verificar dry-run JSON e execução `pnpm check`, identificando três tarefas; evidência = grafo e saída real no relatório. Se não houver execução real, não marcar concluído nem criar pacote de demonstração.
- [x] 3.2 Verificar propagação e ausência de cache: depende 3.1; arquivos = relatório; resultado = falhas componentes tornam check malsucedido e execuções seguintes reexecutam tarefas; verificar falha controlada em consumidor real, código agregado diferente de zero, restauração e duas execuções válidas; evidência = resultados e comportamento de cache, sem instalar ferramentas adicionais.

## 4. CI e orientação operacional

- [x] 4.1 Preparar workflow de verificação: depende 3.2; arquivos = .github/workflows/ci.yml, script de formatação, README e CONTRIBUTING; resultado = versions/SHAs fixos, permissões mínimas, instalação frozen e pnpm check, sem caches/deploy/secrets de produto; verificar inputs contra action.yml das versões, estrutura YAML, eventos e paridade dos comandos locais; evidência = revisão e execução local equivalente, registrando CI remoto como pendente. Não fazer push nesta tarefa.
- [x] 4.2 Comprovar CI remoto após autorização Git separada: depende 4.1 e autorização de publicação/execução no provedor; arquivos = relatório e índice de evidências; resultado = comprovação dos cenários CI válido e falha; verificar execução remota do checkout e falha controlada em contexto de revisão autorizado; evidência = URL/ID, SHA testado, ambiente, logs relevantes e resultado. Sem autorização/acesso, manter tarefa pendente e não alegar DoD integral; não criar commit/push ou ampliar permissões automaticamente.

## 5. Revisão integrada

- [x] 5.1 Conferir paridade e escopo final: depende 1.3,2.1–2.3,3.1–3.2,4.1; arquivos = relatório, índice e SESSION; resultado = matriz requisito/cenário → evidência e pendências reais; verificar instalação frozen, pnpm check, validação OpenSpec estrita, diff completo incluindo não rastreados, ausência de aplicações/pacotes artificiais e atualização das instruções conforme comandos efetivamente executados; evidência = resumo final, status Git e resultado de 4.2 ou sua pendência explícita.
- [x] 5.2 Preparar entrega para revisão humana: depende 5.1 e 4.2 para propor conclusão integral; arquivos = SESSION e relatório; resultado = limitações/gates claros e lista exata para eventual commit; verificar cobertura dos oito requisitos e 16 cenários, integridade da baseline e DoD; evidência = diff revisado, checklist real de verificação e pedido de aprovação humana, sem se declarar revisor humano nem executar Git por conta própria.

## Workflow follow-up

- Revisão humana dos artefatos agora; implementação somente após autorização explícita. Um eventual commit de planejamento tem escopo distinto e exige autorização Git.
- Após grupos 1,2,3 e 4, apresentar resultados e arquivos do incremento; commits pequenos/coerentes somente quando explicitamente autorizados, sem interromper rotinas já autorizadas para pedir permissão repetida.
- Revisão do resultado precede integração. Aprovação para implementar não autoriza staging, commit, push ou merge; a comprovação remota em 4.2 depende dessas permissões específicas.
- Sincronização/arquivamento somente após verificação, revisão e autorização próprias; nenhuma tarefa executa archive ou altera specs principais automaticamente.
