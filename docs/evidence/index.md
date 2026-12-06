# Índice e política de evidências

Relatos, artefatos e aprovação têm papéis distintos. Este índice registra disponibilidade real; não concede licença para retenção/publicação nem autorização de execução. Fonte: [#019](../discovery/decisions.md#decision-019).

| ID   | Evidência                                     | Localização                                                    | Estado/limitação                                                                                                                                                                                 |
| ---- | --------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| E-01 | Aprovações de discovery e refinamentos        | [Registro](../discovery/decisions.md)                          | Fontes por identificador de anexo/mensagem; não são teste de software                                                                                                                            |
| E-02 | Encerramento final e autorização documental   | [Checkpoint](../discovery/final-checkpoint.md)                 | Aprovação humana registrada; escopo restrito                                                                                                                                                     |
| E-03 | Relato do spike #014                          | [Relatório](../spikes/014-market-data.md)                      | Parcial; originais indisponíveis; licença de dados pendente                                                                                                                                      |
| E-04 | Inspeção e verificações da baseline           | [SESSION](../../SESSION.md) e relatório de entrega na conversa | Revisão documental; resultados de ferramentas no histórico da interação                                                                                                                          |
| E-05 | Validação incremental da Workspace Foundation | [Relatório](../toolchain/validation-report.md)                 | Incremento 1: runtime, instalação frozen e rejeições de lockfile/engines/peers verificados; bootstrap Corepack local validado sem caminhos internos da máquina. Sem comprovação de produto ou CI |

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
