# Contribuição e revisão

Fonte: [governança #019](docs/discovery/decisions.md#decision-019); instruções do agente em [AGENTS](AGENTS.md). Português para conteúdo técnico e educacional; inglês para código, identificadores, caminhos, branches e commits. Preservar marcadores obrigatórios de OpenSpec.

## Fluxo

Definir escopo → autorizar planejamento → Proposal → Specs/Design conforme schema → Tasks verificáveis → validação estrutural → revisão humana → autorização de implementação → incrementos TDD → verificação → revisão do resultado → integração Git autorizada → sincronização/arquivamento autorizados. Posição de sync/archive em relação ao merge deve manter código e specs coerentes. Nenhuma dessas ações de escrita está autorizada por este guia.

## Definition of Ready

Escopo definido, specs revisadas, design suficiente, critérios verificáveis, dependências conhecidas, bloqueadores daquela mudança resolvidos e autorização explícita. Parâmetros que não afetam a mudança não bloqueiam automaticamente sua execução.

## Definition of Done

Comportamento atendido, testes relevantes executados/aprovados, invariantes preservadas, qualidade, segurança conforme impacto, documentação coerente, evidências duráveis, diff revisado (incluindo arquivos não rastreados), nenhum defeito bloqueador e aprovação humana. Distinguir implementação concluída de mudança integrada e release publicada.

## Testes e revisão

Red/Green/Refactor para comportamentos relevantes; PostgreSQL real para garantias do banco. Não exigir TDD para docs/cosmética nem cobertura arbitrária. Revisar primeiro comportamento, integridade e autorização; depois clareza, arquitetura e manutenção. Não corrigir teste correto para acomodar implementação incorreta. Registrar testes não executados e seu motivo. Revisão de IA complementa, não simula revisão humana.

## Git

main, branches curtas por mudança, sem develop permanente. Conventional Commits, pequenos e coesos. Squash merge é candidato inicial. PR descreve problema, resultado, mudança OpenSpec, validações e riscos. Proteção de main dependerá do serviço/plano e autorização; configuração ainda não realizada.

Antes de sugerir commit, apresentar objetivo, arquivos, verificações, resultados, limitações e mensagem em inglês. Branch, staging/commit, push, merge, tags e releases somente no escopo explicitamente autorizado. Evitar git add amplo e conferir o inventário real antes de staging. A referência original a OpenSpec não rastreado era do primeiro lote documental; seu setup já foi versionado. Sem reviewer fictício, force push ou sobrescrita humana.

SemVer e notas de release; v0.1.0 depende dos critérios do [roadmap](ROADMAP.md), não do término da documentação. A afirmação original de ausência de scripts referia-se à baseline documental. A Workspace Foundation agora oferece verificações das configurações reais, sem funcionalidades do produto.

## Dependências, dívida e evidências

Justificar nova dependência, licença, manutenção e compatibilidade; fixar versões na etapa própria. Dívida deve registrar impacto, motivo e condição de resolução em [riscos](docs/governance/risks.md). Não aceitar quebra financeira ou segurança crítica para liberar funcionalidades afetadas. Resultados reais e artefatos conforme [índice de evidências](docs/evidence/index.md).

## Verificação da Workspace Foundation

Prepare Node/Corepack/pnpm conforme o README; execute `pnpm install --frozen-lockfile --strict-peer-dependencies` e `pnpm check`. O agregado executa lint, typecheck e format:check, sem escrita de formatação. Para correção deliberada, use pnpm format sobre os 13 caminhos explícitos; revise o diff. Não usar esse comando para mascarar falhas nem ampliar o conjunto para a baseline histórica.

O workflow ci.yml usa os mesmos comandos e versões; validação local não substitui execução remota. Registre comando, versão, código de saída e limitações no relatório. A tarefa 4.1 prepara CI; a 4.2 exige autorização Git/provedor separada e evidências remotas de sucesso e falha. CI preparado não significa DoD integral, integração ou release; revisão humana e autorizações continuam obrigatórias.
