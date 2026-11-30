# Registro das decisões de Product Discovery

Baseline de 2026-11-29 (America/Sao_Paulo). Product Discovery formalmente encerrado. Este é o registro canônico das **25 decisões**, com as condições preservadas. Não comprova implementação.

## Leitura e fontes de verdade

As sínteses por decisão orientam a leitura. Os trechos de origem preservados abaixo mantêm os detalhes normativos no mesmo documento, sem copiá-los para os documentos derivados. As seções de origem são históricas: listas de pendências devem ser lidas com os refinamentos posteriores e com o [registro vigente de parâmetros](../finance/parameters.md) e [pendências](../governance/pending-items.md). Autorizações históricas de experimentos não estão vigentes.

Estado aprovado é uma decisão aceita; candidato depende de validação; planejado não foi implementado; implementado exige código; comprovado exige evidência verificável dentro de seu escopo. Uma aprovação condicional não equivale a uma garantia técnica.

Referências de origem usam o identificador do anexo `Pasted text.txt` fornecido na conversa. Não dependem de links absolutos da máquina. Os anexos não são distribuídos por este repositório; os trechos preservados asseguram continuidade. #002 e #004 foram fornecidas diretamente em mensagens e são consolidadas abaixo. O Master Prompt é a fonte de visão; as decisões posteriores refinam suas candidatas, sem reabrir requisitos silenciosamente.

## Índice

- [#001 — Escopo do MVP](#decision-001)
- [#002 — Moeda de cotação](#decision-002)
- [#003 — Catálogo inicial](#decision-003)
- [#004 — Crédito virtual inicial](#decision-004)
- [#005 — Modelo de execução a mercado](#decision-005)
- [#006A — Referência de preço](#decision-006a)
- [#006B — Validade temporal dos dados](#decision-006b)
- [#006C — Estimativa, confirmação e variações](#decision-006c)
- [#007 — Liquidez simulada e slippage](#decision-007)
- [#008 — Taxas de negociação](#decision-008)
- [#009A — Entrada de ordens e limites](#decision-009a)
- [#009B — Representação, precisão e incrementos](#decision-009b)
- [#009C — Arredondamento e resíduos](#decision-009c)
- [#010A — Idempotência e intenções](#decision-010a)
- [#010B — Concorrência e transações](#decision-010b)
- [#011 — Ledger e contrapartidas](#decision-011)
- [#012A — Custo de aquisição e resultado realizado](#decision-012a)
- [#012B — Valorização e resultado não realizado](#decision-012b)
- [#013 — Rentabilidade e indicadores](#decision-013)
- [#014 — Provedores e viabilidade](#decision-014)
- [#015 — Identidade, autenticação e segurança](#decision-015)
- [#016 — Modo demonstrativo](#decision-016)
- [#017 — Infraestrutura e orçamento](#decision-017)
- [#018 — Consolidação da stack](#decision-018)
- [#019 — Governança e organização](#decision-019)

## Proveniência complementar

- Master Prompt: anexo `4f8c8cf6-0c26-41fa-9dcf-4ff0213620ad`; visão estratégica, ensino de back-end e requisitos transversais.
- #009A: anexo `2c7e5ea3-2030-4de8-9360-df1a881a8607` truncado; `7eb31fee-9976-457c-b147-f3d9c3b1f028` contém a versão completa. Não são decisões distintas.
- #015: anexos `fed81705-1cc2-4634-9de7-3a1dae72d7d5` e `50915825-dcbc-48f4-a690-78ab32f4ccd0` têm conteúdo idêntico.
- Checkpoint financeiro: `4a57009c-797a-4422-9d98-4391ab189ca5`, aprova as 19 decisões até #013 e muda para discovery complementar.
- Encerramento parcial do spike #014: `1646979b-533c-47fb-ad0a-b92cf2f59090`, detalhado no [relatório](../spikes/014-market-data.md).
- Checkpoint final: resposta em conversa aprovada pelo anexo `f1db14ae-b7d8-4cbd-85bc-df2346e9a92c`; encerra discovery e autoriza somente os 16 arquivos desta baseline. Ver [checkpoint](final-checkpoint.md).
- Pedidos de próxima ação presentes nos anexos não são novas decisões nem autorizações atuais. O registro preserva as cláusulas da decisão até o encaminhamento à etapa seguinte.

<a id="decision-001"></a>

## #001 — Escopo do MVP

**Decisão aprovada:** Evolução incremental até um produto funcional de paper trading, com qualidade transversal desde a Foundation.

**Justificativa:** Equilibrar entrega, aprendizado e demonstração de engenharia.

**Invariantes:** Somente simulação; qualidade e segurança não ficam reservadas à v1.0.

**Condições:** Aprovada; fases posteriores não estão autorizadas para implementação.

**Pendências vigentes:** Sequenciamento detalhado por mudança.

**Dependências:** Master Prompt; #002–#019.

**Refinamentos posteriores:** #017–#019 refinam operação, stack e governança.

**Origem:** Anexo `ad20dc28-8cc3-48c6-a04b-ab53f2fda963/Pasted text.txt`.

### Cláusulas de origem preservadas

Aprovo a estratégia de desenvolvimento incremental, começando por um MVP funcional de negociação simulada.

Entretanto, precisamos estabelecer algumas condições para garantir que o MVP não descaracterize os objetivos estratégicos do CryptoExchange.

O objetivo final continua sendo desenvolver uma aplicação fullstack robusta, escalável, funcional e adequada para um portfólio de engenharia de software sênior.

O MVP representa apenas a primeira versão funcional do produto, não a redução definitiva do escopo apresentado no Master Prompt.

##### 1. Estratégia de evolução aprovada

Considere inicialmente as seguintes versões conceituais:

- v0.1 — Engineering Foundation.
- v0.2 — Functional MVP.
- v0.3 — Advanced Trading.
- v0.4 — Advanced User Experience.
- v1.0 — Portfolio Release.

A nomenclatura e a organização definitiva poderão ser refinadas durante o discovery.

##### 2. Funcionalidades aprovadas para o MVP

- Cadastro de usuários.
- Login e logout.
- Recuperação de senha.
- Modo demonstrativo para recrutadores.
- Crédito virtual inicial concedido uma única vez por conta.
- Dashboard financeiro.
- Catálogo inicial de criptomoedas.
- Pesquisa e visualização de ativos.
- Cotações reais de mercado.
- Atualização de preços em tempo real.
- Gráficos financeiros Candlestick.
- Compra a mercado.
- Venda a mercado.
- Ledger de partidas dobradas.
- Carteira digital simulada.
- Histórico de operações e movimentações.
- Posição consolidada.
- Rentabilidade básica.
- Navegação intuitiva.
- Responsividade.
- Design System e Storybook.
- Tema claro e escuro.
- Central de ajuda inicial.
- Documentação para usuários.
- Documentação para desenvolvedores.

##### 3. Comunicação em tempo real

A comunicação em tempo real deverá fazer parte do MVP.

Não considero necessário implementar inicialmente uma infraestrutura complexa de streaming distribuído.

Entretanto, desejo explorar comunicação em tempo real entre o provedor de mercado, o back-end e o front-end.

Avalie posteriormente:

- WebSocket.
- Server-Sent Events (SSE).
- Polling como fallback, quando apropriado.
- Reconexão automática.
- Controle de frequência de atualizações.
- Validação da idade das cotações.
- Performance de renderização.
- Resiliência.
- Observabilidade.

A escolha definitiva do protocolo deverá ser documentada em uma decisão arquitetural e aprovada antes da implementação.

##### 4. Requisitos transversais obrigatórios

Os seguintes requisitos não deverão ser adiados até versões avançadas:

- Clean Architecture.
- Arquitetura modular.
- TypeScript strict.
- Clean Code.
- Segurança.
- Acessibilidade.
- SEO nas páginas públicas.
- Performance.
- Testes automatizados.
- TDD nos módulos financeiros críticos.
- Observabilidade com Datadog.
- Google Analytics 4.
- Documentação.
- CI/CD.
- Governança de agentes de IA.
- OpenSpec e SDD.
- Revisão humana.
- Decisões arquiteturais documentadas.
- Versionamento rastreável.

Esses requisitos deverão evoluir incrementalmente desde a fundação do projeto, conforme a aplicabilidade de cada mudança.

##### 5. Funcionalidades aprovadas para versões posteriores

- Ordens limitadas.
- Cancelamento de ordens pendentes.
- Reservas financeiras duradouras.
- Processamento assíncrono avançado.
- Alertas de preços.
- Notificações avançadas.
- MFA.
- Gerenciamento avançado de sessões.
- Painel administrativo completo.
- Relatórios avançados.
- Internacionalização.
- Indicadores avançados de rentabilidade.
- Expansão do catálogo de ativos.
- Escalabilidade avançada.

Essas funcionalidades deverão permanecer no roadmap do produto.

Não devem ser descartadas definitivamente nem implementadas antecipadamente sem necessidade.

##### 6. Considerações arquiteturais

Aprovo preliminarmente:

- Next.js para o front-end.
- Node.js e NestJS para o back-end.
- Monólito modular.
- PostgreSQL como fonte de verdade financeira.
- Ledger e Wallet dentro de um mesmo contexto financeiro, com fronteiras internas bem definidas.
- Transações atômicas.
- Precisão monetária.
- Idempotência.
- Controle de concorrência.
- Reconciliação financeira.
- Adapters para integrações externas.
- Introdução incremental de filas, workers, Redis e eventos de domínio conforme necessidades concretas.

As decisões detalhadas deverão ser avaliadas posteriormente e registradas nos ADRs correspondentes.

##### 7. Objetivo educacional e de portfólio

O projeto não deverá ser otimizado exclusivamente para reduzir o tempo de implementação.

Também deverá proporcionar aprendizado e demonstrar competências relevantes de engenharia de software.

Quando houver alternativas arquiteturais, considere:

- Necessidade real do produto.
- Complexidade operacional.
- Manutenibilidade.
- Segurança.
- Escalabilidade.
- Testabilidade.
- Valor educacional.
- Valor demonstrável no portfólio.
- Custos financeiros.

Evite tanto o overengineering quanto a simplificação excessiva que comprometa os objetivos estratégicos do projeto.

<a id="decision-002"></a>

## #002 — Moeda de cotação

**Decisão aprovada:** BRL como única moeda de cotação, liquidação e apresentação patrimonial; locale pt-BR.

**Justificativa:** Coerência financeira do MVP sem impedir expansão futura.

**Invariantes:** Identificar ativo/moeda; cálculo decimal; nenhuma conversão sintética sem aprovação.

**Condições:** Aprovada; extensibilidade não autoriza multimoedas.

**Pendências vigentes:** Escalas e parâmetros em FIN-02 a FIN-05.

**Dependências:** #003, #009B, #009C.

**Refinamentos posteriores:** #004 define o crédito; #014 condiciona o provedor.

**Origem:** Mensagem direta do usuário nesta conversa, com o título desta decisão.

### Cláusulas de origem preservadas

BRL é a única moeda de cotação, liquidação simulada e apresentação patrimonial do MVP: crédito virtual, compras, vendas, preços, taxas, lucro/prejuízo monetário e catálogo. A apresentação segue pt-BR. O crédito foi definido posteriormente em #004.

A arquitetura deve permitir futuras moedas fiduciárias e criptoativos de cotação (USD, EUR, USDT, USDC e outros), sem implementar multimoedas no MVP. Asset, Currency, TradingPair, BaseAsset, QuoteAsset, Money, Quantity, Price, ExchangeRate, Precision e RoundingPolicy são candidatos conceituais, não classes obrigatórias.

Cada valor financeiro deve identificar moeda/ativo. Exigir aritmética decimal, precisão adequada, arredondamento explícito, API segura, equilíbrio contábil por ativo e separação entre apresentação e precisão interna. Não presumir duas casas nem usar ponto flutuante comum nos cálculos.

Priorizar pares BRL reais. Seleção deve avaliar histórico, candles, tempo real, latência, liquidez, rate limits, resiliência, custos, licença e redistribuição pública. Preços de pares reais, agregados e derivados são distintos. Conversão sintética USD/USDT para BRL exige aprovação explícita com justificativa, fonte cambial, método, precisão, impacto na execução, riscos, alternativas e trade-offs.

Não estão no MVP: múltiplas cotações, conversão entre saldos, Forex, depósitos/saques reais, blockchain ou movimentação financeira real.

<a id="decision-003"></a>

## #003 — Catálogo inicial

**Decisão aprovada:** Catálogo-alvo BTC/BRL, ETH/BRL, SOL/BRL, XRP/BRL e USDT/BRL orientado a dados.

**Justificativa:** Diversidade de preços, quantidades e cenários educacionais.

**Invariantes:** USDT é ativo negociável; não substituir pares nem apagar histórico por suspensão.

**Condições:** Aprovada com habilitação condicionada por par.

**Pendências vigentes:** Viabilidade, licença e metadados internos definitivos.

**Dependências:** #002, #009A–#009C, #014.

**Refinamentos posteriores:** #014 registra apenas validação básica parcial.

**Origem:** Anexo `10e7c6bf-762f-4bbb-833b-0817ffccd93d/Pasted text.txt`.

### Cláusulas de origem preservadas

Aprovo a alternativa ampliada, com cinco criptoativos como catálogo-alvo do MVP.

##### 1. Catálogo inicial aprovado

- Bitcoin — BTC/BRL.
- Ethereum — ETH/BRL.
- Solana — SOL/BRL.
- XRP — XRP/BRL.
- Tether — USDT/BRL.

A inclusão definitiva de cada par está condicionada à validação técnica, operacional, financeira e de licenciamento do provedor selecionado.

BRL permanece como única moeda de cotação, liquidação simulada e apresentação patrimonial do MVP.

USDT será tratado exclusivamente como um ativo negociável no MVP, e não como moeda de cotação ou equivalente garantido ao dólar americano.

##### 2. Justificativa

O catálogo ampliado deverá proporcionar:

- Maior variedade na experiência do usuário.
- Melhor demonstração de pesquisa e filtros.
- Diversificação patrimonial.
- Diferentes escalas de preços e quantidades.
- Diferentes regras de precisão financeira.
- Atualizações simultâneas de múltiplos instrumentos.
- Cenários mais abrangentes de testes.
- Exploração do conceito de stablecoin.
- Maior valor demonstrável no portfólio.

A arquitetura não deverá sofrer aumento desproporcional de complexidade em função da quantidade de ativos.

##### 3. Catálogo orientado a dados

O catálogo deverá ser extensível e orientado a dados.

Evite:

- Criptomoedas definidas rigidamente nas regras de negócio.
- Condicionais específicas para cada criptomoeda sem necessidade de domínio.
- Limites financeiros fixos no código-fonte.
- Dependência direta entre entidades de domínio e formatos de provedores externos.
- Duplicação de regras entre front-end e back-end.

A inclusão futura de ativos compatíveis com o modelo existente deverá exigir preferencialmente configuração ou cadastro de dados, sem alterações nas regras centrais do domínio.

Não implemente antecipadamente um painel administrativo completo para gerenciamento do catálogo.

Uma estratégia inicial de seed ou configuração persistida poderá ser avaliada durante o design técnico.

##### 4. Modelagem conceitual

Avalie posteriormente os seguintes conceitos:

- Asset.
- TradingPair.
- TradingRules.
- MarketQuote.
- MarketCandle.
- MarketDataProvider.
- AssetStatus.
- TradingPairStatus.

Esses conceitos são candidatos à modelagem, não uma obrigação de criar entidades, classes ou tabelas independentes para cada item.

Durante o design técnico, justifique as abstrações adotadas e suas responsabilidades.

##### 5. Metadados dos ativos e pares

Considere a necessidade de representar:

- Identificador interno.
- Símbolo.
- Nome.
- Tipo de ativo.
- Ativo-base.
- Moeda de cotação.
- Precisão decimal.
- Incremento de quantidade.
- Incremento de preço.
- Quantidade mínima de negociação.
- Valor financeiro mínimo da ordem.
- Estado operacional.
- Disponibilidade para negociação.
- Identificadores utilizados pelos provedores externos.

Separe os metadados permanentes das informações dinâmicas de mercado.

##### 6. Ciclo de vida e disponibilidade

Avalie uma estratégia para representar ativos e pares:

- Ativos.
- Suspensos.
- Inativos.

Considere que a indisponibilidade temporária de uma cotação não necessariamente altera o estado cadastral de um ativo.

O sistema deverá distinguir:

- Estado cadastral do ativo.
- Estado operacional do par.
- Disponibilidade dos dados de mercado.
- Validade e idade da cotação.
- Permissão para executar operações.

A suspensão ou desativação de um ativo não deverá remover seu histórico financeiro nem comprometer posições existentes.

Defina posteriormente como apresentar e valorizar posições quando não houver uma cotação válida.

##### 7. Dados de mercado

Mantenha os critérios de validação apresentados anteriormente:

- Pares BRL reais.
- Identificação da origem dos preços.
- Histórico de candles.
- Atualizações em tempo real.
- Timestamps.
- Reconexão.
- Detecção de dados desatualizados.
- Validação de dados recebidos.
- Rate limits.
- Custos.
- Licenciamento.
- Permissões de redistribuição pública.
- Disponibilidade na região de hospedagem.

Considere a possibilidade de indisponibilidade parcial, em que determinados pares continuam funcionando enquanto outros apresentam falhas.

Uma falha em um ativo não deverá necessariamente interromper todo o catálogo.

Não substitua ativos, altere moedas de cotação ou introduza conversões sintéticas sem aprovação humana.

##### 8. Regras financeiras

Mantenha separadas:

- Precisão do ativo.
- Precisão de preço.
- Incremento permitido.
- Quantidade mínima.
- Valor mínimo da ordem.
- Política de arredondamento.

O back-end deverá ser a fonte de verdade dessas regras.

O front-end poderá utilizar os metadados fornecidos pela API para melhorar a experiência e realizar validações preliminares, mas nunca substituir as validações obrigatórias do servidor.

As regras específicas de negociação serão definidas em uma etapa posterior.

<a id="decision-004"></a>

## #004 — Crédito virtual inicial

**Decisão aprovada:** R$ 10.000,00 por conta elegível, uma única vez; configurável sem retroatividade.

**Justificativa:** Capital inicial uniforme e rastreável para a simulação.

**Invariantes:** Lucro e rentabilidade iniciais zero; atomicidade, idempotência, constraints e Ledger.

**Condições:** Aprovada; não há recargas, créditos recorrentes ou alteração arbitrária de saldo.

**Pendências vigentes:** Mecanismo físico de concessão e elegibilidade transacional.

**Dependências:** #010A, #010B, #011.

**Refinamentos posteriores:** #015 define verificação de e-mail e inicialização autenticada; #016 define demo.

**Origem:** Mensagem direta do usuário nesta conversa, com o título desta decisão.

### Cláusulas de origem preservadas

Crédito inicial de R$ 10.000,00 em BRL, virtual, concedido uma única vez por conta. Classificado como capital inicial, nunca lucro, receita de negociação ou rentabilidade. Lucro e rentabilidade iniciais zero. Valor configurável: mudanças não alteram créditos anteriores nem geram novo crédito para contas existentes; novas contas elegíveis recebem o valor vigente.

Exigir atomicidade, idempotência, consistência transacional, controle de concorrência, rastreabilidade, Ledger, auditoria, prevenção de duplicidade e reconciliação. Retries, múltiplas solicitações, falhas de rede ou concorrência não podem duplicar crédito. Não depender apenas da aplicação: avaliar constraints e proteções no banco.

Cenários de aceitação: crédito exato na nova conta elegível; segunda solicitação sem crédito adicional; concorrência sem duplicidade; falha com rollback consistente; configuração sem retroatividade; novos elegíveis com configuração vigente; PnL inicial zero; crédito rastreável/reconciliável. Refinar em specs e TDD.

Contrapartidas são definidas em #011. Momento da concessão é refinado em #015 para conta convencional e #016 para demo. Não permitir depósitos/saques reais, recargas virtuais, transferências entre usuários, concessões recorrentes ou alterações arbitrárias. Reinício e contas demonstrativas não autorizam reset destrutivo.

<a id="decision-005"></a>

## #005 — Modelo de execução a mercado

**Decisão aprovada:** Referência externa, processamento síncrono e efeitos financeiros atômicos.

**Justificativa:** Demonstrar engenharia financeira sem operar uma corretora real.

**Invariantes:** Sem matching engine, cruzamento entre usuários ou chamada de execução real; resultado após commit.

**Condições:** Aprovada; falha de comunicação não prova rejeição.

**Pendências vigentes:** Design transacional e contratos de recuperação.

**Dependências:** #006A–#013.

**Refinamentos posteriores:** #010A/#010B detalham idempotência e concorrência; #011 fontes contábeis.

**Origem:** Anexo `97681a11-d877-4e16-b8e4-4bdf6ddc8788/Pasted text.txt`.

### Cláusulas de origem preservadas

Aprovo a recomendação de execução simulada por preço de referência externo, sem cruzamento de ordens entre usuários, com processamento inicial no ciclo da requisição e efeitos financeiros atômicos no monólito modular.

##### 1. Modelo de negociação aprovado

O CryptoExchange adotará inicialmente:

- Paper Trading.
- Execução simulada baseada em referência externa de mercado.
- Ordens de compra a mercado.
- Ordens de venda a mercado.
- Contrapartida financeira virtual do simulador.
- Processamento síncrono no ciclo da requisição.
- Consistência transacional.
- Ausência de comunicação com APIs de execução de ordens reais.

Nenhuma operação simulada deverá consumir liquidez real de uma corretora externa.

Não haverá cruzamento de ordens entre usuários no MVP.

Não haverá matching engine interno no MVP.

A simulação utilizando livro de ofertas externo poderá ser avaliada como evolução futura, mediante nova especificação.

##### 2. Responsabilidades do back-end

O back-end será responsável por:

- Autenticar e autorizar o usuário.
- Validar a intenção de negociação.
- Identificar solicitações duplicadas.
- Obter dados válidos de mercado.
- Aplicar a política de execução aprovada.
- Calcular os efeitos financeiros.
- Validar saldo e quantidade disponíveis.
- Aplicar as regras financeiras vigentes.
- Garantir consistência transacional.
- Registrar a ordem e sua execução.
- Registrar as movimentações financeiras.
- Registrar os lançamentos contábeis.
- Retornar o resultado confirmado.
- Permitir recuperação do resultado em caso de falhas de comunicação.

O front-end não deverá determinar o resultado financeiro definitivo da operação.

##### 3. Separação conceitual de responsabilidades

Durante o design técnico, avalie os seguintes conceitos:

- Order: intenção de negociação.
- Execution: resultado da execução simulada.
- Trading: orquestração das regras de negociação.
- Wallet: disponibilidade financeira.
- Ledger: registro contábil.
- Portfolio: posições e resultados.
- Market Data: dados e referências de mercado.

Esses conceitos não representam uma determinação antecipada de classes, entidades, tabelas ou serviços independentes.

Avalie as fronteiras, responsabilidades e dependências durante a modelagem de domínio.

Considere a evolução futura para ordens limitadas, cancelamentos e execuções parciais, sem implementar antecipadamente essas funcionalidades.

##### 4. Consistência transacional

Os efeitos financeiros de uma execução deverão ser confirmados atomicamente.

Considere:

- Criação ou atualização do registro da ordem.
- Registro da execução.
- Atualização dos recursos financeiros disponíveis.
- Registro das movimentações.
- Registro dos lançamentos no Ledger.

Uma falha em qualquer etapa financeira obrigatória não poderá deixar efeitos parciais.

A operação somente deverá ser apresentada como executada após a confirmação da transação.

Defina posteriormente quais registros serão fontes de verdade e quais serão projeções ou informações derivadas.

Chamadas de rede a provedores externos não deverão manter transações financeiras de banco de dados desnecessariamente abertas.

A validade do preço deverá considerar o intervalo entre sua obtenção e a execução.

##### 5. Idempotência e recuperação de falhas

O modelo deverá suportar:

- Solicitações duplicadas.
- Retries.
- Duplo clique.
- Reenvio de requisições.
- Falhas de conexão.
- Timeouts.
- Operações concorrentes.
- Perda de resposta após commit.

Um timeout no cliente não deverá ser interpretado automaticamente como uma operação rejeitada ou não executada.

O usuário deverá conseguir recuperar o resultado de uma intenção previamente processada.

Avalie posteriormente:

- Idempotency Keys.
- Identificadores de intenção.
- Constraints no banco de dados.
- Consulta de estado da operação.
- Recuperação de respostas.
- Reutilização segura da mesma intenção.
- Detecção de conflitos quando uma chave idempotente for reutilizada com dados diferentes.

Os detalhes serão definidos na decisão específica sobre idempotência e concorrência.

##### 6. Estados das ordens

Durante o design técnico, avalie a necessidade de uma máquina de estados para representar o ciclo de vida das ordens.

Considere:

- Transições permitidas.
- Execução confirmada.
- Rejeição.
- Falhas técnicas.
- Resultado desconhecido pelo cliente.
- Evolução futura para ordens pendentes e canceladas.

Não confunda estados de interface com estados persistidos do domínio.

Um estado de comunicação desconhecido no navegador não significa necessariamente que o estado financeiro da ordem seja desconhecido no servidor.

Não defina antecipadamente estados que não sejam necessários ao MVP.

##### 7. Experiência do usuário

O front-end deverá considerar:

- Validação preliminar da intenção.
- Feedback visual durante o processamento.
- Prevenção de envios acidentais repetidos.
- Confirmação do resultado financeiro.
- Mensagens claras de rejeição.
- Tratamento de indisponibilidade.
- Recuperação após falhas de comunicação.
- Atualização consistente da carteira.
- Atualização do histórico de operações.
- Acessibilidade durante todo o fluxo.

Desabilitar o botão de compra durante uma requisição poderá melhorar a experiência, mas não deverá ser tratado como garantia de idempotência.

##### 8. Resiliência e observabilidade

Considere:

- Correlation IDs.
- Rastreamento da intenção de negociação.
- Logs estruturados.
- Métricas de ordens executadas e rejeitadas.
- Latência de execução.
- Erros de integração.
- Falhas transacionais.
- Solicitações duplicadas.
- Falhas de comunicação.
- Monitoramento de concorrência.

A indisponibilidade do Google Analytics ou Datadog não deverá provocar falhas nas operações financeiras.

A publicação de notificações e eventos não críticos não deverá comprometer a atomicidade financeira.

Avalie posteriormente Transactional Outbox e processamento assíncrono quando existirem consumidores e requisitos de entrega que justifiquem sua utilização.

Não introduza filas obrigatórias no caminho financeiro inicial.

##### 9. Cenários candidatos para especificações e testes

Considere futuramente:

- Compra válida.
- Venda válida.
- Compra com saldo insuficiente.
- Venda com quantidade insuficiente.
- Solicitação duplicada.
- Compras concorrentes.
- Vendas concorrentes.
- Cotação indisponível.
- Cotação inválida.
- Cotação desatualizada.
- Falha antes da confirmação da transação.
- Rollback.
- Perda de resposta após commit.
- Recuperação de resultado previamente confirmado.
- Tentativa de acesso à ordem de outro usuário.
- Indisponibilidade das ferramentas de telemetria.
- Falha em notificações não críticas.

Refine esses cenários posteriormente nas especificações do OpenSpec.

Utilize TDD para as invariantes financeiras e testes de integração com PostgreSQL real para validar consistência, concorrência e rollback.

##### 10. Decisões ainda pendentes

Esta aprovação não determina:

- Fonte definitiva do preço.
- Tipo de referência de mercado.
- Validade máxima da cotação.
- Tolerância à variação de preço.
- Política de confirmação de preços.
- Slippage.
- Liquidez simulada.
- Execuções parciais.
- Taxas.
- Limites operacionais.
- Precisão e arredondamento.
- Contrapartidas contábeis.
- Metodologia de rentabilidade.

Esses assuntos deverão continuar sendo discutidos separadamente.

<a id="decision-006a"></a>

## #006A — Referência de preço

**Decisão aprovada:** Best ask para compra; best bid para venda, do mesmo instrumento e mercado.

**Justificativa:** Usar referência coerente com o lado da negociação.

**Invariantes:** Origem identificável, servidor responsável; sem substituir por último negócio ou preço agregado.

**Condições:** Aprovada; depende do feed habilitado.

**Pendências vigentes:** Provedor definitivo.

**Dependências:** #002, #003, #014.

**Refinamentos posteriores:** #006B/#006C definem validade e confirmação; #007 liquidez; #012B valorização.

**Origem:** Anexo `3fea65d3-57fa-48bc-b61f-9f3922320c11/Pasted text.txt`.

### Cláusulas de origem preservadas

Aprovo integralmente a recomendação de utilizar best ask como referência para compras e best bid como referência para vendas, provenientes de um par BRL real e do mesmo mercado de referência para cada par.

##### 1. Política de referência aprovada

- Ordens de compra utilizarão best ask como referência.
- Ordens de venda utilizarão best bid como referência.
- Os preços deverão ser provenientes de pares BRL reais.
- Bid e ask deverão representar o mesmo instrumento e mercado de referência.
- A origem dos dados deverá ser identificável.
- O back-end será responsável pela seleção e validação da referência.
- O front-end não determinará o preço definitivo de execução.
- A escolha definitiva do provedor permanece condicionada à validação técnica, operacional e de licenciamento.

Esta decisão estabelece a referência utilizada na formação do preço de execução, não necessariamente o preço final após aplicação de futuras políticas financeiras.

##### 2. Separação semântica dos preços

O sistema deverá distinguir claramente:

- Last traded price.
- Best bid.
- Best ask.
- Mid-price.
- Spread.
- Preço indicativo.
- Preço de referência.
- Preço efetivo de execução simulada.

Não utilize esses conceitos como sinônimos.

Avalie posteriormente a utilização do last traded price para gráficos, listagens de mercado e valorização patrimonial.

A referência definitiva utilizada para valorização do portfólio será discutida separadamente.

##### 3. Spread

O spread observado deverá representar a diferença entre best bid e best ask.

Não classifique automaticamente o spread como:

- Taxa de negociação do CryptoExchange.
- Receita do simulador.
- Slippage artificial.
- Comissão adicional.

Esses conceitos deverão permanecer separados no domínio financeiro e na documentação do usuário.

Considere a apresentação do spread absoluto e percentual quando relevante para a experiência do usuário.

A metodologia definitiva de cálculo percentual deverá ser documentada.

##### 4. Normalização dos dados de mercado

Durante o design técnico, avalie a necessidade de um modelo interno normalizado de dados de mercado.

Considere os seguintes atributos candidatos:

- Trading pair.
- Provider.
- Reference market.
- Last price.
- Best bid price.
- Best ask price.
- Best bid quantity.
- Best ask quantity.
- Event timestamp, quando disponível.
- Received timestamp.
- Update identifier, quando disponível.

Não presuma que todos os provedores disponibilizam os mesmos campos ou garantias.

Não invente timestamps de origem quando o provedor não disponibilizar essa informação.

Diferencie horário do evento, horário de recebimento e horário de avaliação para execução.

Esses atributos são candidatos à modelagem e não representam aprovação antecipada de contratos, entidades ou tabelas.

##### 5. Arquitetura de integração

Durante o design técnico, considere:

- Adapter Pattern.
- Ports and Adapters.
- Dependency Inversion.
- Validação de dados externos.
- Normalização de contratos.
- Separação entre dados brutos e modelos internos.
- Testabilidade.
- Resiliência.
- Observabilidade.
- Provedores simulados para testes.

O domínio financeiro não deverá depender diretamente de:

- SDKs de corretoras.
- Contratos específicos da Binance.
- Contratos específicos do Mercado Bitcoin.
- Formatos de mensagens WebSocket externas.
- Detalhes de transporte.

Evite abstrações desnecessárias e não implemente múltiplos provedores antecipadamente sem justificativa.

##### 6. Integridade dos dados

Durante as futuras especificações, considere a validação de:

- Identidade do par.
- Identidade do mercado.
- Origem da cotação.
- Presença dos dados obrigatórios.
- Valores positivos e finitos.
- Precisão decimal.
- Consistência entre bid e ask.
- Mensagens duplicadas.
- Mensagens fora de ordem.
- Atualizações incompletas.
- Indisponibilidade parcial.
- Dados desatualizados.

Uma inconsistência nos dados deverá impedir sua utilização em operações financeiras quando não for possível garantir uma referência válida.

As políticas temporais serão definidas na decisão #006B.

##### 7. Rastreabilidade financeira

O resultado de uma execução simulada deverá permitir identificar, posteriormente:

- Par negociado.
- Lado da operação.
- Provedor utilizado.
- Mercado de referência.
- Tipo de referência utilizada.
- Valor da referência.
- Identificador ou evidência da cotação, quando disponível.
- Informações temporais disponíveis.
- Preço efetivamente aplicado.
- Política de execução vigente.

Avalie como preservar essas informações mesmo quando o provedor deixar de disponibilizar os dados históricos originais.

O objetivo é permitir auditoria, explicação e reprodução conceitual do cálculo financeiro.

Não determine antecipadamente a estrutura de persistência dessas informações.

##### 8. Fallback e indisponibilidade

Não realize fallback silencioso para:

- Last traded price.
- Mid-price.
- Preço agregado.
- Outro provedor.
- Outro mercado.
- Outro par.
- Conversão sintética.
- Cotação inválida ou desatualizada.

Qualquer estratégia alternativa de obtenção de preços deverá ser explicitamente especificada e aprovada.

A indisponibilidade dos dados necessários deverá resultar em comportamento seguro, evitando execuções financeiras incorretas.

##### 9. Experiência e documentação

A interface e a documentação deverão explicar didaticamente:

- O significado de bid e ask.
- A diferença entre compra e venda.
- O significado do spread.
- A diferença entre preço indicativo e preço executado.
- As limitações da simulação.
- A ausência de participação no mercado real.

Não apresente uma referência externa como garantia de liquidez ou execução real.

##### 10. Decisões ainda pendentes

Esta aprovação não determina:

- Provedor definitivo.
- Validade máxima da cotação.
- Política de freshness.
- Política de reconexão.
- Garantia de preço.
- Tolerância de variação.
- Confirmação adicional de preço.
- Slippage.
- Liquidez simulada.
- Execuções parciais.
- Taxas.
- Valorização patrimonial.

Esses temas deverão continuar sendo discutidos separadamente.

<a id="decision-006b"></a>

## #006B — Validade temporal dos dados

**Decisão aprovada:** Combinar idade, integridade e saúde do feed; bloqueio por par e revalidação próxima à execução.

**Justificativa:** Evitar operações com referência não confiável.

**Invariantes:** Conexão aberta não comprova freshness; ausência de evidência bloqueia o par.

**Condições:** Aprovada com validação das capacidades do provedor.

**Pendências vigentes:** TTL, clock skew, timeouts, continuidade e ressincronização.

**Dependências:** #014, #010B.

**Refinamentos posteriores:** #006C resolve confirmação; #012B separa validade patrimonial.

**Origem:** Anexo `c46b5e8c-eb0e-4c86-adbf-bcf896916d15/Pasted text.txt`.

### Cláusulas de origem preservadas

Aprovo integralmente a política combinada de validade temporal, integridade das atualizações e saúde do feed, com bloqueio por par quando faltar evidência suficiente, revalidação próxima da execução e limites numéricos sujeitos à validação posterior das capacidades do provedor.

##### 1. Política de validade aprovada

A elegibilidade de uma referência para execução financeira deverá considerar:

- Idade da referência.
- Integridade dos dados.
- Origem da informação.
- Saúde da conexão.
- Saúde da assinatura do instrumento.
- Ordenação das mensagens.
- Continuidade das atualizações, conforme o contrato do provedor.
- Capacidade de recuperação e ressincronização.
- Evidências suficientes de atualidade.

Nenhum desses critérios deverá ser considerado isoladamente como garantia absoluta de validade.

Adote comportamento fail-safe: quando não houver evidência suficiente para executar uma operação com segurança, a negociação deverá ser bloqueada para o instrumento afetado.

##### 2. Configuração da política temporal

Aprovo uma política explícita, configurável e versionada.

Considere:

- Configuração padrão compartilhada.
- Possibilidade de configuração por instrumento, quando justificada.
- Configuração compatível com as características do provedor.
- Limites de idade.
- Limites de atraso interno.
- Tolerância a diferenças de relógio.
- Critérios de recuperação.
- Orçamento temporal da execução financeira.

Não estabeleça valores arbitrários nesta etapa.

Os limites deverão ser definidos após avaliação técnica do provedor e aprovação humana.

Não implemente ajuste automático de tolerâncias no MVP.

Não amplie limites simplesmente para evitar bloqueios causados por integrações de baixa qualidade.

##### 3. Integridade temporal

Diferencie explicitamente:

- Event time.
- Received time.
- Processing time.
- Execution evaluation time.
- Transaction confirmation time.

Avalie a utilização de:

- UTC para persistência e auditoria.
- Relógio monotônico para medição de intervalos dentro do processo.
- Clock abstraction para testabilidade.
- Tratamento de clock skew.
- Identificação de timestamps futuros.
- Precisão temporal.
- Sincronização dos relógios da infraestrutura.

Não invente timestamps de origem.

Quando a idade real da informação não puder ser determinada, represente essa condição explicitamente como desconhecida.

Não substitua um timestamp de origem inexistente pelo horário de recebimento sem distinguir suas respectivas semânticas.

##### 4. Saúde da conexão e saúde dos dados

Mantenha conceitualmente separados:

- Estado da conexão.
- Estado da assinatura do instrumento.
- Estado cadastral do ativo.
- Estado operacional do par.
- Estado da cotação.
- Elegibilidade para execução financeira.

Avalie os seguintes estados candidatos de conexão:

- CONNECTING.
- CONNECTED.
- RECONNECTING.
- DISCONNECTED.

Avalie os seguintes estados candidatos dos dados:

- FRESH.
- STALE.
- UNAVAILABLE.
- INVALID.
- SYNCHRONIZING.

Esses nomes são sugestões conceituais, não uma determinação antecipada de enums, entidades ou máquinas de estados.

Durante o design técnico, justifique os estados necessários e suas transições.

Uma conexão ativa não implica automaticamente que os dados de todos os instrumentos estejam válidos.

##### 5. Heartbeat e continuidade

Garanta conceitualmente que:

- Heartbeats não renovem automaticamente a validade das cotações.
- Mensagens duplicadas não façam referências antigas parecerem novas.
- Atualizações de um instrumento não renovem a validade de outro.
- Uma reconexão não torne automaticamente elegíveis dados anteriores.
- Preços iguais em atualizações válidas não sejam considerados desatualizados somente por permanecerem iguais.
- Silêncio de um feed não seja interpretado sem considerar sua semântica de publicação.

Considere as garantias específicas de cada provedor.

##### 6. Ordenação e integridade das mensagens

Avalie:

- Mensagens duplicadas.
- Mensagens fora de ordem.
- Identificadores de atualização.
- Sequências.
- Regressões de estado.
- Mensagens incompletas.
- Perda de atualizações.
- Snapshots.
- Atualizações incrementais.
- Ressincronização.

Não presuma que um identificador crescente seja necessariamente uma sequência consecutiva.

Não presuma que um salto numérico represente automaticamente perda de mensagens.

A estratégia deverá respeitar o contrato documentado e validado do provedor.

Uma atualização antiga não deverá substituir indevidamente uma referência mais recente.

##### 7. Resiliência e reconexão

Durante o design técnico, avalie:

- Reconexão automática.
- Exponential backoff.
- Jitter.
- Timeouts.
- Limites de tentativas.
- Ressincronização.
- Recuperação de assinaturas.
- Prevenção de assinaturas duplicadas.
- Controle de consumo de recursos.
- Graceful shutdown.
- Backpressure.
- Controle de volume de mensagens.

Esses mecanismos deverão ser introduzidos conforme necessidades concretas.

Não implemente estratégias complexas de infraestrutura sem justificativa.

O retorno da conexão não deverá, isoladamente, reabilitar a negociação.

A recuperação deverá exigir evidências suficientes de que o estado utilizado voltou a ser válido.

##### 8. Isolamento de falhas

A indisponibilidade deverá ser tratada preferencialmente por instrumento.

Uma falha em SOL/BRL não deverá impedir negociações em BTC/BRL, ETH/BRL, XRP/BRL ou USDT/BRL, desde que suas referências permaneçam elegíveis.

Considere também falhas compartilhadas que possam afetar todos os pares de um mesmo feed.

Preserve:

- Histórico financeiro.
- Histórico de operações.
- Posições existentes.
- Saldos.
- Integridade contábil.
- Acesso às funcionalidades não afetadas.

Não utilize fallback silencioso para outra referência, outro provedor, outro mercado ou outro par.

##### 9. Validação próxima da execução

A referência deverá ser avaliada durante sua seleção e reavaliada após esperas relevantes, próxima da aplicação dos efeitos financeiros.

Considere:

- Espera por locks.
- Concorrência.
- Latência interna.
- Tempo de processamento.
- Duração da transação.
- Timeouts.
- Intervalo entre avaliação e confirmação.

Chamadas externas não deverão manter transações financeiras de banco de dados desnecessariamente abertas.

A especificação futura deverá definir o ponto exato em que a referência precisa estar válida.

Não prometa simultaneidade com o mercado externo nem garantias temporais que a infraestrutura não consiga assegurar.

Caso uma referência deixe de atender aos critérios antes do ponto de validação financeira exigido, a operação não deverá produzir efeitos financeiros.

##### 10. Experiência do usuário

A interface deverá distinguir:

- Cotação atualizada.
- Última cotação conhecida.
- Cotação desatualizada.
- Cotação indisponível.
- Conexão interrompida.
- Reconexão em andamento.
- Instrumento disponível para negociação.
- Instrumento temporariamente indisponível para negociação.

Uma última cotação conhecida poderá permanecer visível quando apropriado, desde que claramente identificada como desatualizada e não utilizada indevidamente para execução.

Considere:

- Indicadores visuais.
- Mensagens acessíveis.
- Timestamp da última atualização.
- Feedback sobre indisponibilidade.
- Desabilitação de operações temporariamente inválidas.
- Recuperação automática da interface quando os dados voltarem a ser elegíveis.
- Graceful degradation.

Não dependa exclusivamente de cores para comunicar estados.

O back-end continuará sendo responsável pela decisão definitiva de elegibilidade financeira.

##### 11. Observabilidade com Datadog

Considere futuramente métricas e indicadores relacionados a:

- Idade observável da referência.
- Latência de recebimento, quando mensurável.
- Latência de processamento interno.
- Frequência de atualizações.
- Reconexões.
- Falhas de conexão.
- Falhas de assinatura.
- Mensagens inválidas.
- Mensagens duplicadas.
- Mensagens fora de ordem.
- Ressincronizações.
- Cotações desatualizadas.
- Instrumentos indisponíveis.
- Ordens bloqueadas por referência inválida.
- Tempo de recuperação.
- Duração das transações financeiras.

Diferencie métricas de conexão, mercado e negociação.

Quando uma informação temporal for desconhecida, não a represente como zero.

Considere cardinalidade, sampling, custos e privacidade.

A indisponibilidade do Datadog não deverá comprometer as operações financeiras.

Os nomes e contratos definitivos das métricas deverão ser definidos posteriormente.

##### 12. Estratégia de testes automatizados

Considere cenários candidatos para futuras especificações:

- Cotação válida.
- Cotação expirada.
- Cotação no limite temporal.
- Mensagem duplicada.
- Mensagem fora de ordem.
- Timestamp futuro.
- Clock skew.
- Timestamp de origem ausente.
- Conexão ativa com cotação desatualizada.
- Heartbeat sem atualização de mercado.
- Preço inalterado em atualização válida.
- Reconexão com dados anteriores.
- Recuperação por atualização válida.
- Perda de continuidade em feed incremental.
- Falha isolada por instrumento.
- Indisponibilidade compartilhada do provedor.
- Cotação que perde validade durante espera por lock.
- Falha anterior à confirmação da transação.
- Recuperação de resultado após commit confirmado.

Avalie relógios controláveis, fake timers, fixtures e feeds simulados para produzir testes determinísticos.

Não dependa exclusivamente de chamadas reais ao provedor para validar comportamentos temporais.

Utilize TDD nas regras críticas de elegibilidade financeira.

##### 13. Documentação

A documentação técnica deverá explicar posteriormente:

- Política de freshness.
- Semântica dos timestamps.
- Limitações do provedor.
- Estratégia de recuperação.
- Critérios de elegibilidade.
- Estados operacionais.
- Estratégia de testes.
- Métricas.
- Limites das garantias temporais.

A documentação do usuário deverá explicar por que um ativo pode continuar visível, mas estar temporariamente indisponível para negociação.

##### 14. Decisões ainda pendentes

Esta aprovação não determina:

- Provedor definitivo.
- TTL numérico.
- Tolerância numérica de clock skew.
- Timeout definitivo.
- Protocolo definitivo.
- Frequência de atualização.
- Política de confirmação de preço.
- Tolerância à variação de preço.
- Garantia temporária de cotação.
- Slippage.
- Liquidez.
- Taxas.
- Valorização patrimonial.

Esses assuntos deverão ser definidos nas respectivas decisões de produto e design técnico.

<a id="decision-006c"></a>

## #006C — Estimativa, confirmação e variações

**Decisão aprovada:** Estimativa confirmada, tolerância máxima de piora, melhorias válidas e nova confirmação quando necessário.

**Justificativa:** Preservar autorização do usuário diante de variações.

**Invariantes:** Sem garantia temporária de preço; estimativa não reserva recursos; autorização não se amplia silenciosamente.

**Condições:** Aprovada com parâmetros pendentes.

**Pendências vigentes:** Tolerância, validade da estimativa/autorização e eventual configuração pelo usuário.

**Dependências:** #006B, #009A, #010A.

**Refinamentos posteriores:** #009A fixa quantidade e proteções financeiras; #010A define requotes idempotentes.

**Origem:** Anexo `464db717-00ea-4462-b822-cfde4d2b4324/Pasted text.txt`.

### Cláusulas de origem preservadas

Aprovo integralmente o modelo de estimativa confirmada com tolerância máxima de variação desfavorável, aceitação de melhorias válidas e nova confirmação obrigatória quando o limite autorizado for ultrapassado.

Não haverá garantia temporária de preço no MVP.

O percentual definitivo de tolerância e o prazo de validade da autorização permanecem pendentes de aprovação.

##### 1. Política de execução aprovada

O modelo deverá considerar:

- Estimativa financeira produzida pelo back-end.
- Identificação verificável da estimativa.
- Apresentação das condições ao usuário.
- Confirmação explícita.
- Tolerância máxima de variação desfavorável.
- Aceitação de variações favoráveis válidas.
- Revalidação dos dados de mercado.
- Revalidação dos recursos financeiros.
- Execução atômica quando todas as condições forem atendidas.
- Requote obrigatório quando a variação ultrapassar o limite autorizado.
- Ausência de execução automática após requote.

A confirmação da estimativa representa autorização condicionada de negociação, e não garantia de preço fixo.

##### 2. Separação conceitual

Mantenha claramente separados:

- Preço indicativo.
- Preço de referência.
- Estimativa financeira.
- Estimativa confirmada.
- Preço candidato à execução.
- Preço efetivo de execução.
- Tolerância.
- Spread.
- Slippage.
- Taxas.

A tolerância representa uma condição de autorização.

Não trate a tolerância como custo financeiro, comissão, ajuste artificial ou taxa.

A verificação deverá considerar o preço candidato efetivamente calculado pelo servidor, incluindo eventuais ajustes posteriormente aprovados.

##### 3. Modelagem conceitual de Trade Quote

Durante o design técnico, avalie o conceito de TradeQuote como representação de uma estimativa financeira produzida pelo back-end.

Considere atributos candidatos:

- Identificador da estimativa.
- Identificador do usuário.
- Par de negociação.
- Lado da operação.
- Parâmetros da intenção.
- Quantidade, quando aplicável.
- Preço unitário estimado.
- Valor bruto estimado.
- Taxas estimadas, quando definidas.
- Valor financeiro total estimado.
- Tolerância autorizada.
- Origem da referência.
- Identificação da referência.
- Data de criação.
- Data de expiração.
- Versão da política de execução.

Esses atributos são candidatos à modelagem, não uma determinação antecipada de entidade, tabela, contrato ou mecanismo de persistência.

Avalie a necessidade de armazenar ou verificar estimativas por meio de alternativas seguras durante o design técnico.

Justifique os trade-offs.

##### 4. Integridade e autorização

A estimativa deverá ser verificável pelo servidor.

O back-end não deverá confiar em preços, taxas, tolerâncias ou valores financeiros arbitrariamente fornecidos pelo navegador.

A autorização deverá estar vinculada:

- Ao usuário.
- Ao instrumento.
- Ao lado da operação.
- Aos parâmetros da intenção.
- À estimativa revisada.
- À política autorizada.

Considere:

- Adulteração de dados.
- Acesso a estimativas de outros usuários.
- Alteração de parâmetros após confirmação.
- Reutilização indevida.
- Confirmações duplicadas.
- Replay.
- Expiração.
- Mudanças de política.

Uma alteração relevante nas condições autorizadas deverá exigir nova avaliação e, quando aplicável, nova confirmação.

Uma estimativa isolada não deverá movimentar saldo nem produzir efeitos contábeis.

##### 5. Proteção de preço

A tolerância deverá considerar a direção da operação.

Para compras:

- Preço inferior à estimativa representa variação favorável.
- Preço superior representa variação desfavorável.

Para vendas:

- Preço superior à estimativa representa variação favorável.
- Preço inferior representa variação desfavorável.

A comparação deverá utilizar aritmética decimal adequada.

O limite autorizado deverá ser respeitado inclusive nos casos de igualdade exata e arredondamento.

Uma melhora de preço somente poderá ser aceita quando a referência permanecer válida e todas as demais condições financeiras forem atendidas.

Não aceite preços anômalos somente porque beneficiam o usuário.

##### 6. Proteção dos limites financeiros

Além do preço unitário, a futura especificação deverá considerar os efeitos financeiros totais autorizados pelo usuário.

Avalie posteriormente:

- Valor bruto máximo de uma compra.
- Valor bruto mínimo de uma venda.
- Taxas estimadas.
- Valor total debitado.
- Valor líquido recebido.
- Disponibilidade de saldo.
- Disponibilidade de quantidade.
- Intenção expressa por quantidade.
- Intenção expressa por orçamento.

Uma operação dentro da tolerância de preço não deverá ignorar um eventual limite financeiro explícito autorizado pelo usuário.

Não defina antecipadamente o modelo de entrada das ordens ou a política de taxas.

Esses aspectos deverão ser detalhados nas decisões correspondentes.

##### 7. Requote

Quando as condições autorizadas não forem atendidas devido à variação desfavorável de preço:

- A operação não deverá produzir efeitos financeiros.
- Nenhum saldo deverá ser debitado.
- Nenhuma quantidade deverá ser adquirida ou vendida.
- Nenhum lançamento financeiro de execução deverá ser registrado no Ledger.
- Uma nova estimativa poderá ser apresentada quando existirem dados válidos.
- O usuário deverá conseguir revisar a nova estimativa.
- O usuário deverá confirmar explicitamente as novas condições.
- O usuário deverá conseguir abandonar a negociação.

Não implemente aceitação automática de requotes.

Não aumente automaticamente a tolerância.

Não substitua silenciosamente a estimativa anteriormente confirmada.

Considere que requotes sucessivos podem ocorrer em mercados voláteis.

##### 8. Validade da autorização

Diferencie:

- Validade temporal da referência de mercado.
- Validade temporal da estimativa.
- Validade da autorização do usuário.

Uma referência de mercado atualizada não deverá tornar automaticamente válida uma autorização expirada.

Uma autorização ainda válida não deverá permitir execução utilizando referência de mercado inválida.

Não estabeleça prazos numéricos arbitrários nesta etapa.

O prazo definitivo deverá ser discutido e aprovado posteriormente.

##### 9. Idempotência e concorrência

O fluxo deverá considerar:

- Confirmações duplicadas.
- Duplo clique.
- Retries.
- Reenvio de requisições.
- Confirmações concorrentes.
- Perda de resposta após commit.
- Expiração durante processamento.
- Mudanças durante espera por locks.
- Requotes sucessivos.

Uma intenção já executada deverá retornar seu resultado existente.

Não deverá gerar requote ou nova execução em consequência de um retry.

A relação entre estimativas, autorizações, tentativas e chaves idempotentes deverá ser especificada posteriormente.

Uma nova confirmação não deverá criar uma segunda execução de uma intenção anteriormente concluída.

##### 10. Consistência transacional

A validação definitiva das condições financeiras deverá ocorrer próxima da aplicação dos efeitos financeiros.

Considere:

- Elegibilidade da referência.
- Validade da autorização.
- Tolerância autorizada.
- Limites financeiros.
- Saldo disponível.
- Quantidade disponível.
- Regras vigentes.
- Concorrência.
- Atomicidade.

A proteção de preço não substitui as demais invariantes financeiras.

Nenhuma operação deverá ser considerada executada antes da confirmação da transação.

##### 11. Experiência do usuário

A interface deverá proporcionar uma experiência clara, intuitiva e acessível.

Considere:

- Formulário de negociação.
- Resumo da estimativa.
- Revisão das condições.
- Quantidade negociada.
- Preço unitário.
- Valor bruto.
- Taxas, quando aplicáveis.
- Valor financeiro total.
- Tolerância autorizada.
- Limites financeiros aplicáveis.
- Aviso sobre variações de mercado.
- Confirmação explícita.
- Feedback durante processamento.
- Mensagens de requote.
- Comparação entre estimativas.
- Confirmação de sucesso.
- Mensagens de erro.
- Possibilidade de abandono.

Uma atualização em tempo real da interface não deverá modificar silenciosamente as condições de uma estimativa em revisão.

Diferencie visualmente a cotação dinâmica do mercado da estimativa apresentada para autorização.

Após a execução, apresente os valores financeiros efetivamente aplicados.

Não utilize exclusivamente cores para comunicar sucesso, erro ou variações financeiras.

Considere navegação por teclado, gerenciamento de foco e leitores de tela.

##### 12. Observabilidade e analytics

Avalie futuramente métricas relacionadas a:

- Estimativas geradas.
- Estimativas confirmadas.
- Estimativas expiradas.
- Requotes necessários.
- Requotes aceitos.
- Requotes abandonados.
- Operações rejeitadas por tolerância.
- Operações rejeitadas por saldo.
- Tempo entre estimativa e confirmação.
- Latência de execução.
- Frequência de requotes.
- Falhas de comunicação.

Separe métricas operacionais do Datadog de métricas comportamentais do GA4.

Não envie informações financeiras individualizadas, credenciais ou dados pessoais identificáveis ao Analytics.

A indisponibilidade das ferramentas de telemetria não deverá comprometer o fluxo financeiro.

##### 13. Cenários candidatos de testes

Considere futuramente:

- Compra com variação favorável.
- Compra com variação desfavorável dentro da tolerância.
- Compra acima da tolerância.
- Venda com variação favorável.
- Venda com variação desfavorável dentro da tolerância.
- Venda acima da tolerância.
- Variação exatamente no limite autorizado.
- Estimativa expirada.
- Autorização expirada.
- Referência desatualizada.
- Estimativa adulterada.
- Estimativa pertencente a outro usuário.
- Alteração de parâmetros após confirmação.
- Saldo insuficiente apesar de preço elegível.
- Violação de limite financeiro autorizado.
- Confirmação duplicada.
- Confirmações concorrentes.
- Requote aceito.
- Requote abandonado.
- Requotes sucessivos.
- Perda de resposta após commit.
- Recuperação de resultado já confirmado.
- Ausência de efeitos financeiros quando houver requote.

Utilize TDD nas políticas financeiras críticas.

Considere testes unitários, integração, concorrência, contratos e testes E2E do fluxo de negociação.

##### 14. Decisões ainda pendentes

Esta aprovação não determina:

- Percentual definitivo de tolerância.
- Possibilidade de configuração da tolerância pelo usuário.
- Limites permitidos para configurações.
- Prazo de validade da estimativa.
- Prazo de validade da autorização.
- Modelo de entrada por quantidade ou orçamento.
- Liquidez simulada.
- Slippage.
- Execuções parciais.
- Taxas.
- Precisão e arredondamento.
- Mecanismo definitivo de persistência das estimativas.

Esses assuntos deverão continuar sendo discutidos nas respectivas etapas.

Mantenha um registro conceitual das decisões numéricas pendentes para garantir que sejam resolvidas antes da implementação das funcionalidades relacionadas.

<a id="decision-007"></a>

## #007 — Liquidez simulada e slippage

**Decisão aprovada:** Execução integral ou rejeição, limitada à quantidade do best ask/bid, sem slippage artificial.

**Justificativa:** Simulação compreensível baseada em informação observável.

**Invariantes:** Sem execução parcial, consumo real ou estoque compartilhado de liquidez.

**Condições:** Aprovada; revalidar liquidez e limites por operação.

**Pendências vigentes:** Limites operacionais e evidência de topo confiável.

**Dependências:** #006A/#006B, #009A, #014.

**Refinamentos posteriores:** #009A/#009C preservam quantidade confirmada e limites.

**Origem:** Anexo `042bb59e-9ce1-4abc-90bb-1817139c88fc/Pasted text.txt`.

### Cláusulas de origem preservadas

Aprovo integralmente o modelo de execução integral ou rejeição, limitado à quantidade observada no best ask para compras e no best bid para vendas, complementado por limites operacionais configuráveis, sem ajuste artificial de slippage e sem consumo compartilhado da liquidez externa.

##### 1. Modelo de liquidez aprovado

O MVP deverá considerar:

- Execução integral ou rejeição.
- Best ask como referência de compra.
- Best bid como referência de venda.
- Quantidade observada na melhor oferta como limite por operação.
- Limites operacionais configuráveis.
- Revalidação da liquidez próxima da execução.
- Ausência de execuções parciais.
- Ausência de consumo real de liquidez externa.
- Ausência de estoque virtual compartilhado.
- Ausência de simulação de múltiplos níveis do livro de ofertas.

A viabilidade dessa política permanece condicionada à validação das capacidades do provedor.

##### 2. Política de slippage

Não haverá ajuste artificial de slippage no MVP.

Não introduza:

- Percentuais arbitrários de slippage.
- Penalizações artificiais de preço.
- Ajustes aleatórios.
- Simulação artificial de market impact.
- Modelos de execução baseados em volatilidade sem fundamentação.
- Consumo hipotético de múltiplos níveis de preço.

A ausência de ajuste artificial não significa ausência de variação entre estimativa e execução.

As variações naturais do mercado deverão continuar respeitando a política de tolerância e requote aprovada na decisão #006C.

Mantenha separados os conceitos de spread, variação de preço, slippage, tolerância e taxas de negociação.

##### 3. Validação de liquidez

Para compras, considere a quantidade observada no best ask.

Para vendas, considere a quantidade observada no best bid.

O back-end deverá garantir que:

- O preço e a quantidade pertençam a uma observação coerente do instrumento e lado utilizados.
- A quantidade observada seja válida.
- A referência permaneça temporalmente elegível.
- A quantidade solicitada não ultrapasse a quantidade observada.
- Os limites operacionais sejam respeitados.
- As demais regras financeiras sejam atendidas.

Não combine indevidamente preços e quantidades provenientes de observações incompatíveis.

Não presuma que uma quantidade ausente, desconhecida ou inválida representa liquidez ilimitada.

A ausência de evidências suficientes deverá impedir a execução.

##### 4. Execução integral ou rejeição

Uma operação deverá executar integralmente a quantidade autorizada ou não produzir efeitos financeiros.

Caso a quantidade solicitada ultrapasse a quantidade elegível:

- Rejeite a tentativa.
- Não realize execução parcial.
- Não reduza automaticamente a quantidade.
- Não altere silenciosamente a intenção.
- Não debite saldo.
- Não credite ativos.
- Não registre lançamentos financeiros de execução no Ledger.

Registros operacionais e de auditoria poderão ser produzidos conforme as futuras políticas aprovadas.

Diferencie rejeição por liquidez insuficiente de requote por variação de preço.

Uma alteração da quantidade pretendida deverá exigir nova estimativa e nova confirmação.

##### 5. Limites operacionais

Avalie posteriormente limites configuráveis relacionados a:

- Quantidade mínima.
- Quantidade máxima.
- Valor financeiro mínimo.
- Valor financeiro máximo.
- Incrementos permitidos.
- Limites específicos por instrumento.
- Limites globais do produto, quando justificados.

Esses limites deverão complementar, e não substituir, a validação da quantidade observada.

Diferencie limites operacionais do simulador de evidências de liquidez externa.

Não estabeleça valores numéricos arbitrários nesta etapa.

Os valores e suas políticas deverão ser aprovados posteriormente.

##### 6. Liquidez não compartilhada

A quantidade observada na melhor oferta será considerada um limite por operação.

Não será tratada como estoque global do CryptoExchange.

Operações independentes poderão utilizar a mesma observação de mercado, desde que cada operação atenda individualmente aos critérios de elegibilidade.

O simulador não deverá:

- Consumir ofertas reais.
- Reservar liquidez externa.
- Alterar o livro de ofertas externo.
- Enviar ordens para corretoras.
- Manter um estoque artificial compartilhado de liquidez no MVP.

Essa limitação deverá ser explicitamente documentada.

O controle de concorrência sobre saldo e quantidade disponíveis de cada conta permanece obrigatório.

##### 7. Rastreabilidade

Durante o design técnico, avalie a necessidade de preservar:

- Identificação do instrumento.
- Lado da operação.
- Identificação do provedor.
- Identificação do mercado de referência.
- Preço observado.
- Quantidade observada.
- Quantidade solicitada.
- Identificador da atualização, quando disponível.
- Informações temporais disponíveis.
- Política de liquidez vigente.
- Resultado da validação.
- Motivo da rejeição, quando aplicável.

O objetivo é permitir auditoria, explicação e reprodução conceitual da decisão financeira.

Não determine antecipadamente tabelas, entidades ou contratos de persistência.

##### 8. Consistência e concorrência

A elegibilidade da quantidade deverá ser reavaliada após esperas relevantes, próxima da aplicação dos efeitos financeiros.

Considere:

- Redução da quantidade disponível.
- Alteração do preço.
- Expiração da referência.
- Espera por locks.
- Operações concorrentes.
- Retries.
- Confirmações duplicadas.
- Mudanças nas regras operacionais.
- Expiração da autorização.

A aprovação da liquidez não substitui:

- Validação de saldo.
- Validação da quantidade disponível na carteira.
- Validação de preço.
- Validação da tolerância.
- Validação da autorização.
- Idempotência.
- Atomicidade.
- Regras financeiras.

Em caso de múltiplas condições inválidas, defina posteriormente uma política consistente de tratamento e comunicação dos motivos.

##### 9. Experiência do usuário

O front-end deverá considerar:

- Apresentação indicativa da quantidade disponível na melhor oferta.
- Validações preliminares.
- Mensagens claras de liquidez insuficiente.
- Distinção entre indisponibilidade de dados e quantidade insuficiente.
- Possibilidade de revisar a quantidade pretendida.
- Sugestão de ajuste de quantidade mediante ação explícita do usuário.
- Nova estimativa após alteração da intenção.
- Nova confirmação.
- Feedback durante processamento.
- Acessibilidade.
- Responsividade.

O limite apresentado no front-end deverá ser identificado como indicativo e sujeito a mudanças.

O limite observado não deverá ser apresentado como garantia de execução.

Não ajuste automaticamente uma intenção confirmada.

O back-end continuará sendo a fonte de verdade das validações financeiras.

##### 10. Observabilidade

Considere futuramente indicadores relacionados a:

- Operações rejeitadas por liquidez insuficiente.
- Operações rejeitadas por ausência de dados de quantidade.
- Dados inconsistentes de preço e quantidade.
- Violações de limites operacionais.
- Falhas de revalidação.
- Indisponibilidade por instrumento.
- Latência de avaliação.
- Frequência de rejeições por par.
- Alterações de elegibilidade durante processamento.

Avalie a utilização dessas informações em métricas, logs estruturados, traces e dashboards do Datadog.

Não utilize dados financeiros individualizados ou identificadores de ordens como dimensões de métricas de alta cardinalidade sem justificativa.

Mantenha a separação entre observabilidade operacional e analytics de produto.

##### 11. Estratégia de testes

Considere os seguintes cenários candidatos:

- Compra abaixo da quantidade observada no ask.
- Compra exatamente na quantidade observada.
- Compra acima da quantidade observada.
- Venda abaixo da quantidade observada no bid.
- Venda exatamente na quantidade observada.
- Venda acima da quantidade observada.
- Quantidade observada igual a zero.
- Quantidade negativa ou inválida.
- Quantidade ausente.
- Referência desatualizada.
- Preço e quantidade inconsistentes.
- Redução da quantidade durante processamento.
- Violação de limite operacional.
- Liquidez suficiente com saldo insuficiente.
- Liquidez suficiente com quantidade insuficiente na carteira.
- Liquidez suficiente com preço fora da tolerância.
- Rejeição sem efeitos financeiros.
- Reenvio de uma intenção já executada.
- Operações concorrentes na mesma conta.
- Operações independentes utilizando a mesma observação de liquidez.
- Alteração explícita da quantidade e geração de nova estimativa.
- Indisponibilidade parcial por instrumento.

Utilize TDD nas políticas financeiras críticas.

Priorize testes determinísticos com fixtures, relógios controláveis e provedores simulados.

##### 12. Documentação

A documentação técnica deverá explicar:

- Política de liquidez.
- Critérios de elegibilidade.
- Limites operacionais.
- Ausência de execuções parciais.
- Ausência de consumo compartilhado.
- Ausência de ajuste artificial de slippage.
- Limitações da simulação.
- Estratégia de testes.
- Rastreabilidade.
- Observabilidade.

A documentação do usuário deverá explicar por que uma operação pode ser rejeitada mesmo quando existe saldo suficiente.

Não apresente o modelo como reprodução integral do funcionamento de uma corretora real.

##### 13. Evoluções futuras

Mantenha como possibilidades no roadmap:

- Simulação baseada em profundidade de mercado.
- Execução em múltiplos níveis de preço.
- Execuções parciais.
- Modelos calibrados de slippage.
- Simulação de market impact.
- Estratégias avançadas de liquidez.

Essas funcionalidades deverão exigir novas especificações, análise de viabilidade e aprovação humana.

Não implemente antecipadamente suas abstrações sem necessidade concreta.

<a id="decision-008"></a>

## #008 — Taxas de negociação

**Decisão aprovada:** Percentual único por compra/venda e par, em BRL, somado à compra e deduzido da venda.

**Justificativa:** Política simples, explicável e versionada.

**Invariantes:** Sem taxa fixa, mínima ou maker/taker; mudanças não alteram histórico.

**Condições:** Aprovada com percentual pendente.

**Pendências vigentes:** FIN-01 e escalas relacionadas.

**Dependências:** #009B/#009C.

**Refinamentos posteriores:** #009C define base contabilizada, HALF_EVEN e taxa quantizada zero permitida.

**Origem:** Anexo `b90eeff9-a684-43e7-bc9d-564c4aa6a6df/Pasted text.txt`.

### Cláusulas de origem preservadas

Aprovo integralmente a recomendação de utilizar uma taxa percentual única para compras e vendas dos cinco pares, calculada sobre o valor bruto executado e cobrada em BRL.

A taxa será adicionada ao débito das compras e descontada do crédito das vendas, utilizando política configurável e versionada.

Não haverá taxa fixa, taxa mínima ou modelo maker/taker no MVP.

O percentual definitivo e as regras de arredondamento permanecem pendentes de aprovação.

##### 1. Política tarifária aprovada

O MVP deverá considerar:

- Taxa percentual.
- Mesmo percentual para compras e vendas.
- Mesmo percentual para todos os pares habilitados.
- Cobrança exclusivamente em BRL.
- Cálculo sobre o valor bruto efetivamente executado.
- Política configurável.
- Política versionada.
- Cálculo definitivo no back-end.
- Rastreabilidade.
- Consistência transacional.

Não implemente inicialmente:

- Taxa fixa.
- Taxa mínima.
- Taxas progressivas.
- Descontos por volume.
- Níveis de usuários.
- Taxas promocionais.
- Cupons.
- Maker fee.
- Taker fee.
- Cobrança em criptoativos.
- Configuração de taxas pelo usuário.

Essas funcionalidades poderão ser avaliadas futuramente mediante novas especificações.

##### 2. Cobrança nas compras

Para operações de compra, considere:

Valor bruto = quantidade executada × preço efetivo.

Taxa = valor bruto × percentual da política tarifária.

Total debitado = valor bruto + taxa.

A quantidade integralmente executada deverá ser creditada na carteira do usuário.

A taxa não deverá ser descontada da quantidade de criptoativo adquirida.

A validação financeira deverá considerar o débito total, incluindo a taxa.

Possuir saldo suficiente para o valor bruto não significa necessariamente possuir saldo suficiente para concluir a operação.

As políticas definitivas de precisão e arredondamento serão aprovadas posteriormente.

##### 3. Cobrança nas vendas

Para operações de venda, considere:

Valor bruto = quantidade executada × preço efetivo.

Taxa = valor bruto × percentual da política tarifária.

Líquido recebido = valor bruto − taxa.

A quantidade integralmente executada deverá ser debitada da posição do usuário.

A taxa deverá ser descontada diretamente do produto da venda.

Não exija saldo BRL previamente disponível exclusivamente para pagamento da taxa de venda.

O resultado financeiro deverá respeitar as futuras regras de precisão, arredondamento e limites operacionais.

Não permita que a cobrança produza resultados financeiros inválidos.

##### 4. Separação dos conceitos financeiros

Mantenha claramente separados:

- Preço de referência.
- Preço efetivo de execução.
- Valor bruto.
- Taxa de negociação.
- Total debitado.
- Líquido recebido.
- Spread.
- Slippage.
- Tolerância de preço.
- Custo de aquisição.
- Resultado financeiro.

Não contabilize o mesmo custo financeiro mais de uma vez.

Não trate spread ou tolerância como uma taxa adicional do simulador.

Não introduza ajustes financeiros que não estejam previstos nas políticas aprovadas.

##### 5. Modelagem conceitual

Durante o design técnico, avalie os seguintes conceitos candidatos:

- FeePolicy.
- FeeCalculator.
- FeeRate.
- FeeAmount.
- FeeBreakdown.
- PolicyVersion.

Esses conceitos não representam uma determinação antecipada de classes, entidades, tabelas, serviços ou Value Objects.

Justifique as abstrações adotadas.

A lógica de cálculo deverá ser:

- Determinística.
- Testável.
- Independente de detalhes de infraestrutura.
- Compatível com aritmética decimal.
- Rastreável.
- Reutilizável pelos casos de uso que necessitem da mesma regra.

Evite duplicação de regras entre estimativa e execução definitiva.

O front-end não será a fonte de verdade dos cálculos financeiros.

##### 6. Versionamento das políticas tarifárias

O sistema deverá preservar a política tarifária aplicada a cada execução.

Uma alteração de configuração não deverá:

- Recalcular operações históricas.
- Modificar taxas anteriormente cobradas.
- Alterar lançamentos históricos do Ledger.
- Modificar retroativamente resultados financeiros.
- Aplicar silenciosamente novas condições a estimativas já autorizadas.

Considere a identificação de:

- Versão da política.
- Percentual aplicado.
- Base de cálculo.
- Moeda da cobrança.
- Valor efetivamente cobrado.
- Período de vigência.
- Política de arredondamento associada.

Durante o design técnico, avalie como preservar informações suficientes para auditoria sem depender exclusivamente da configuração vigente.

Não implemente antecipadamente um motor genérico de políticas financeiras.

##### 7. Integração com Trade Quote e autorização

A estimativa financeira deverá apresentar:

- Quantidade pretendida.
- Preço estimado.
- Valor bruto estimado.
- Percentual da taxa.
- Valor estimado da taxa.
- Total estimado a debitar, para compras.
- Valor líquido estimado a receber, para vendas.
- Condições financeiras autorizadas.

O servidor deverá vincular a estimativa à política tarifária correspondente.

O cálculo definitivo deverá utilizar o valor efetivamente executado.

A tolerância de preço não autoriza alteração arbitrária da política tarifária.

Se a política autorizada não puder mais ser aplicada, a operação deverá exigir nova estimativa e confirmação, sem efeitos financeiros indevidos.

Uma estimativa antiga não deverá permitir a utilização indefinida de uma política tarifária anterior.

As condições de validade serão detalhadas posteriormente.

##### 8. Atomicidade e integridade financeira

A cobrança deverá integrar a mesma transação financeira da execução.

Considere conjuntamente:

- Ordem.
- Execução.
- Valor bruto.
- Taxa.
- Movimentações da carteira.
- Lançamentos do Ledger.
- Atualização das informações financeiras necessárias.

Uma falha em qualquer etapa obrigatória não deverá resultar em cobrança isolada ou execução parcialmente contabilizada.

A operação somente deverá ser considerada concluída após a confirmação da transação.

Não realize cobrança em:

- Geração de estimativas.
- Requotes.
- Estimativas expiradas.
- Operações rejeitadas.
- Operações não executadas.
- Transações revertidas.
- Retries de operações anteriormente concluídas.

Uma execução deverá produzir somente a cobrança correspondente à sua política aprovada.

##### 9. Ledger e rastreabilidade

A taxa deverá ser identificável como componente financeiro da execução.

Considere preservar:

- Identificador da execução.
- Identificador da ordem.
- Instrumento.
- Lado da operação.
- Valor bruto.
- Percentual aplicado.
- Valor da taxa.
- Moeda.
- Política tarifária.
- Total debitado ou líquido creditado.
- Informações de arredondamento, quando relevantes.

A taxa representará uma movimentação virtual interna do simulador.

Não deverá representar pagamento real ao provedor de dados de mercado.

As contas contábeis, contrapartidas e lançamentos definitivos serão aprovados na decisão específica sobre Ledger.

##### 10. Preço médio e rentabilidade

Preserve os dados necessários para calcular posteriormente:

- Preço médio de execução sem taxas.
- Custo médio de aquisição incluindo taxas.
- Receita bruta de venda.
- Receita líquida de venda.
- Lucros realizados.
- Lucros não realizados.
- Total acumulado de taxas.
- Rentabilidade líquida.

Evite dupla contabilização das taxas.

Não determine antecipadamente:

- Método definitivo de custo médio.
- Alocação de custos em vendas parciais de posições.
- Método de valorização patrimonial.
- Inclusão de taxas estimadas de saída em resultados não realizados.
- Metodologia definitiva de rentabilidade.

Esses assuntos serão tratados nas decisões correspondentes.

##### 11. Precisão monetária

Os cálculos deverão utilizar representação decimal apropriada para operações financeiras.

Não utilize ponto flutuante comum para determinar valores financeiros definitivos.

Avalie posteriormente:

- Precisão do percentual.
- Precisão intermediária.
- Precisão monetária.
- Momento do arredondamento.
- Regra de arredondamento.
- Tratamento de resíduos.
- Taxas inferiores à menor unidade monetária contabilizável.
- Representação de valores nos contratos de API.
- Consistência entre valores exibidos e contabilizados.

A ausência de taxa mínima não deverá resultar na introdução indireta de uma cobrança mínima por arredondamento arbitrário.

O percentual e as regras numéricas definitivas deverão ser aprovados antes da implementação.

##### 12. Experiência do usuário

A interface deverá apresentar de forma clara:

Para compras:

- Quantidade.
- Preço unitário.
- Valor bruto.
- Percentual da taxa.
- Valor da taxa.
- Total a debitar.
- Saldo disponível.

Para vendas:

- Quantidade.
- Preço unitário.
- Valor bruto.
- Percentual da taxa.
- Valor da taxa.
- Líquido a receber.

Diferencie valores estimados de valores efetivamente executados.

A confirmação da operação deverá apresentar seus efeitos financeiros de maneira compreensível.

O histórico deverá permitir consultar a composição financeira de uma execução.

Considere futuramente a apresentação do total de taxas pagas no dashboard ou nos relatórios.

Não inclua taxas ocultas.

Considere acessibilidade, responsividade, formatação pt-BR e mensagens claras de saldo insuficiente.

##### 13. Observabilidade

Considere indicadores relacionados a:

- Falhas no cálculo de taxas.
- Divergências entre estimativa e execução.
- Políticas tarifárias incompatíveis.
- Operações rejeitadas por saldo insuficiente considerando taxas.
- Inconsistências contábeis.
- Falhas de persistência.
- Tentativas de cobrança duplicada.
- Erros de precisão ou arredondamento.

Avalie métricas, logs estruturados e traces no Datadog.

Não exponha informações financeiras individualizadas desnecessariamente.

Não utilize identificadores de usuários ou ordens como dimensões de métricas de alta cardinalidade sem justificativa.

A indisponibilidade da telemetria não deverá comprometer a execução financeira.

##### 14. Estratégia de testes automatizados

Considere os seguintes cenários candidatos:

- Cálculo correto da taxa de compra.
- Cálculo correto da taxa de venda.
- Aplicação do mesmo percentual aos diferentes instrumentos.
- Compra com saldo suficiente para o valor bruto e insuficiente para a taxa.
- Compra com saldo exatamente suficiente para o débito total.
- Venda sem saldo BRL previamente disponível.
- Cálculo correto do líquido recebido.
- Taxa de valor muito pequeno.
- Percentual com precisão decimal.
- Aplicação das políticas de arredondamento aprovadas.
- Alteração de configuração sem impacto retroativo.
- Recuperação da política histórica.
- Mudança de política durante o fluxo de confirmação.
- Requote sem cobrança.
- Operação rejeitada sem cobrança.
- Rollback sem cobrança isolada.
- Confirmações duplicadas.
- Retries após execução confirmada.
- Operações concorrentes.
- Reconciliação entre execução, carteira e Ledger.
- Ausência de dupla contabilização de custos.

Utilize TDD nas regras financeiras críticas.

Priorize testes determinísticos e testes de propriedades para as invariantes relevantes.

Valide a atomicidade e a concorrência com testes de integração utilizando PostgreSQL real.

##### 15. Decisões numéricas pendentes

Registre conceitualmente como pendências:

- Percentual definitivo da taxa.
- Precisão do percentual.
- Escala monetária.
- Regra de arredondamento.
- Momento do arredondamento.
- Tratamento de resíduos.
- Tratamento de taxas inferiores à menor unidade monetária contabilizável.

Essas pendências deverão ser resolvidas antes da implementação das funcionalidades financeiras correspondentes.

Não escolha valores arbitrariamente.

<a id="decision-009a"></a>

## #009A — Entrada de ordens e limites

**Decisão aprovada:** Compra por quantidade ou orçamento incluindo taxa; venda por quantidade; teto de débito e líquido mínimo.

**Justificativa:** Conciliar experiência de uso e autorização financeira explícita.

**Invariantes:** Quantidade fixada na estimativa; limites cumulativos; sem reserva; integral ou rejeição.

**Condições:** Aprovada com parâmetros operacionais pendentes.

**Pendências vigentes:** Incrementos, mínimos e máximos por instrumento.

**Dependências:** #006C, #007, #008, #009B/#009C.

**Refinamentos posteriores:** #009C resolve ajustes antes da confirmação; #010B trata revalidação concorrente.

**Origem:** Anexo `7eb31fee-9976-457c-b147-f3d9c3b1f028/Pasted text.txt`.

### Cláusulas de origem preservadas

Aprovo integralmente a recomendação de permitir compras por quantidade de criptoativo ou orçamento total em BRL, com quantidade fixada na estimativa e confirmada junto do teto de débito, e vendas por quantidade com proteção do valor líquido mínimo.

Mantemos execução integral ou rejeição, limites operacionais configuráveis e valores numéricos sujeitos à aprovação posterior.

##### 1. Modalidades de negociação aprovadas

O MVP deverá permitir:

Compras:

- Compra por quantidade de criptoativo.
- Compra por orçamento máximo em BRL, incluindo taxas.

Vendas:

- Venda por quantidade de criptoativo.

A venda por valor financeiro pretendido deverá permanecer como evolução futura.

Não implemente inicialmente:

- Venda por valor líquido pretendido.
- Venda por valor bruto pretendido.
- Quantidade variável durante a execução.
- Execuções parciais.
- Alteração automática da intenção confirmada.

##### 2. Compra por quantidade

O usuário deverá conseguir informar a quantidade de criptoativo que deseja adquirir.

O back-end deverá gerar uma estimativa contendo:

- Quantidade pretendida.
- Preço unitário estimado.
- Valor bruto estimado.
- Taxa estimada.
- Total estimado a debitar.
- Tolerância de variação desfavorável.
- Teto financeiro máximo autorizado.
- Condições de validade.
- Políticas financeiras aplicáveis.

A quantidade confirmada deverá permanecer fixa durante a execução.

Uma melhora de preço poderá reduzir o débito total.

Uma piora de preço somente poderá ser aceita quando respeitar:

- Tolerância autorizada.
- Teto financeiro autorizado.
- Saldo disponível.
- Liquidez observada.
- Limites operacionais.
- Demais regras financeiras.

Não considere saldo disponível como autorização implícita para gastar qualquer valor.

O teto financeiro deverá ser explicitamente apresentado ao usuário antes da confirmação.

##### 3. Compra por orçamento

O usuário deverá conseguir informar quanto deseja gastar, em BRL, incluindo taxas.

O orçamento deverá representar um limite máximo de débito, e não uma obrigação de utilizar integralmente o valor informado.

O back-end deverá:

- Receber o orçamento pretendido.
- Obter uma referência válida de mercado.
- Identificar a política tarifária aplicável.
- Calcular uma quantidade compatível com o orçamento.
- Aplicar os incrementos e limites do instrumento.
- Validar os efeitos financeiros estimados.
- Gerar uma estimativa verificável.
- Apresentar a quantidade calculada.
- Apresentar o orçamento máximo autorizado.
- Solicitar confirmação explícita.

A quantidade calculada deverá ser fixada na estimativa confirmada.

A execução deverá respeitar obrigatoriamente:

Valor bruto efetivo + taxa efetiva ≤ orçamento autorizado.

Essa condição deverá ser garantida utilizando as políticas financeiras definitivas, incluindo precisão e arredondamento.

A divisão matemática inicial não deverá ser considerada garantia suficiente de que a quantidade resultante respeita o orçamento.

##### 4. Comportamento da compra por orçamento

Quando o preço melhorar:

- Mantenha a quantidade confirmada.
- Permita redução do débito total.
- Preserve o orçamento não utilizado no saldo do usuário.
- Não aumente automaticamente a quantidade adquirida.

Quando o preço piorar:

- Reavalie a tolerância.
- Reavalie o teto financeiro.
- Reavalie o saldo disponível.
- Reavalie a liquidez.
- Reavalie as demais condições.

Caso o débito total ultrapasse o orçamento autorizado:

- Não execute.
- Não reduza automaticamente a quantidade.
- Não ultrapasse o orçamento.
- Não produza efeitos financeiros.
- Informe o motivo da rejeição.
- Permita gerar uma nova estimativa.
- Exija nova confirmação.

Uma operação poderá estar dentro da tolerância de preço e, simultaneamente, violar o orçamento máximo.

Essas condições deverão ser validadas de maneira independente.

##### 5. Venda por quantidade

O usuário deverá conseguir informar a quantidade de criptoativo que deseja vender.

O back-end deverá gerar uma estimativa contendo:

- Quantidade pretendida.
- Preço unitário estimado.
- Valor bruto estimado.
- Taxa estimada.
- Valor líquido estimado.
- Valor líquido mínimo autorizado.
- Tolerância de preço.
- Condições de validade.

A quantidade autorizada deverá permanecer fixa durante a execução.

Uma melhora de preço poderá aumentar o valor líquido recebido.

Uma piora de preço somente poderá ser aceita quando respeitar todas as condições autorizadas.

A operação deverá validar a quantidade disponível na carteira do usuário.

A taxa deverá continuar sendo descontada do produto da venda, conforme aprovado na decisão #008.

Não exija saldo BRL previamente disponível exclusivamente para pagamento da taxa de venda.

##### 6. Atalhos percentuais de negociação

A interface deverá disponibilizar atalhos de:

- 25%.
- 50%.
- 75%.
- 100%.

Para compras, os percentuais deverão considerar o saldo BRL disponível, incluindo a necessidade de pagamento das taxas.

Para vendas, os percentuais deverão considerar a quantidade disponível do criptoativo selecionado.

Os atalhos deverão:

- Preencher ou ajustar o formulário.
- Respeitar os incrementos aplicáveis.
- Considerar as regras financeiras disponíveis.
- Permitir revisão pelo usuário.
- Possuir comportamento acessível.
- Exigir geração de estimativa e confirmação explícita.

Não permita que esses atalhos executem ordens diretamente.

O atalho de 100% deverá evitar calcular uma intenção que necessariamente exceda o saldo disponível por desconsiderar taxas.

A quantidade ou orçamento sugerido poderá estar sujeito a restrições de liquidez e limites operacionais.

Não reduza silenciosamente o percentual selecionado para contornar essas restrições. Apresente as limitações ao usuário.

As regras definitivas de cálculo dos atalhos deverão ser refinadas após aprovação da precisão e do arredondamento.

##### 7. Normalização da intenção

Durante o design técnico, avalie uma estratégia para normalizar as diferentes modalidades de entrada.

Considere conceitualmente:

- Compra por quantidade.
- Compra por orçamento.
- Venda por quantidade.
- Normalização dos parâmetros.
- Geração de estimativa.
- Quantidade autorizada.
- Limites financeiros autorizados.
- Execução financeira compartilhada.

Evite implementar motores financeiros independentes para cada modalidade.

Reutilize as regras de:

- Validação.
- Liquidez.
- Freshness.
- Taxas.
- Tolerância.
- Autorização.
- Precisão.
- Arredondamento.
- Idempotência.
- Consistência transacional.

Avalie o Strategy Pattern somente quando houver benefício concreto.

Não introduza abstrações desnecessárias.

##### 8. Modelagem conceitual

Avalie posteriormente os seguintes conceitos candidatos:

- OrderIntent.
- OrderSide.
- OrderInputMode.
- TradingRules.
- TradeQuote.
- MaxDebit.
- MinNetCredit.
- Budget.
- Quantity.
- OrderLimits.

Esses conceitos não representam determinação antecipada de classes, tabelas, entidades, serviços ou Value Objects.

Justifique as abstrações e responsabilidades durante o design técnico.

Preserve a intenção original do usuário quando necessário para rastreabilidade e explicação financeira.

##### 9. Limites operacionais

Aprovo limites operacionais configuráveis e versionados por instrumento.

Considere:

- Quantidade mínima.
- Quantidade máxima.
- Valor financeiro bruto mínimo.
- Valor financeiro bruto máximo.
- Incremento de quantidade.
- Incremento de preço, quando aplicável.
- Limites globais somente quando justificados.

Utilize inicialmente o valor bruto da operação como referência dos limites financeiros operacionais, mantendo-o distinto do débito total e do crédito líquido.

Não copie automaticamente as regras do provedor externo.

As políticas deverão considerar:

- Características do instrumento.
- Regras de precisão.
- Taxas.
- Liquidez.
- Experiência do usuário.
- Capital virtual inicial.
- Segurança financeira.
- Testabilidade.

Os valores numéricos deverão ser aprovados posteriormente.

##### 10. Separação das restrições financeiras

Mantenha claramente separados:

- Saldo disponível.
- Quantidade disponível na carteira.
- Quantidade mínima permitida.
- Quantidade máxima permitida.
- Valor bruto mínimo.
- Valor bruto máximo.
- Teto financeiro autorizado.
- Valor líquido mínimo autorizado.
- Liquidez observada.
- Tolerância de preço.
- Taxas.
- Incrementos.
- Precisão.
- Arredondamento.

Todas as condições aplicáveis deverão ser atendidas conjuntamente.

A aprovação de uma condição não deverá dispensar as demais.

Defina posteriormente uma política consistente para comunicar situações com múltiplas condições inválidas.

##### 11. Estimativa e autorização

Uma estimativa não deverá:

- Reservar saldo.
- Reservar criptoativos.
- Produzir lançamentos financeiros.
- Garantir liquidez.
- Garantir preço fixo.
- Garantir execução.

A estimativa deverá ser vinculada ao usuário, à intenção, às condições financeiras e às políticas aplicáveis.

Alterações relevantes nos parâmetros deverão exigir nova estimativa e nova confirmação.

Uma atualização da cotação não deverá alterar silenciosamente a quantidade confirmada.

Valores apresentados de forma arredondada não poderão ampliar indevidamente as condições autorizadas.

##### 12. Concorrência e integridade financeira

O sistema deverá considerar que múltiplas estimativas podem ser geradas utilizando os mesmos recursos disponíveis.

A existência de estimativas válidas não representa reserva financeira.

Durante a execução, o back-end deverá validar novamente:

- Saldo disponível.
- Quantidade disponível.
- Liquidez.
- Tolerância.
- Teto financeiro.
- Valor líquido mínimo.
- Validade da autorização.
- Políticas operacionais.

A validação definitiva deverá respeitar os mecanismos de concorrência e atomicidade previamente aprovados.

Nenhuma combinação de operações concorrentes deverá permitir:

- Saldo negativo.
- Quantidade negativa.
- Gasto superior aos recursos disponíveis.
- Débito superior ao autorizado.
- Execução duplicada.

##### 13. Experiência do usuário

O formulário de negociação deverá considerar:

- Seleção de compra ou venda.
- Seleção do instrumento.
- Alternância entre quantidade e orçamento nas compras.
- Saldo disponível.
- Quantidade disponível do ativo.
- Atalhos percentuais.
- Preço indicativo.
- Valor bruto.
- Taxas estimadas.
- Total estimado a debitar.
- Valor líquido estimado.
- Teto de débito autorizado.
- Valor líquido mínimo autorizado.
- Liquidez indicativa.
- Mensagens de validação.
- Revisão da estimativa.
- Confirmação explícita.
- Feedback de processamento.
- Resultado efetivamente executado.
- Possibilidade de revisão ou abandono.

O front-end poderá realizar validações preliminares para melhorar a experiência.

O back-end continuará sendo a fonte de verdade das regras financeiras.

Considere:

- HTML semântico.
- Acessibilidade.
- Responsividade.
- Navegação por teclado.
- Gerenciamento de foco.
- Formatação pt-BR.
- Tratamento adequado de separadores decimais.
- Mensagens que não dependam exclusivamente de cores.
- Preservação da intenção durante falhas recuperáveis de comunicação.

##### 14. Observabilidade e analytics

Considere futuramente indicadores relacionados a:

- Modalidade de entrada utilizada.
- Estimativas por quantidade.
- Estimativas por orçamento.
- Utilização de atalhos percentuais.
- Violações de teto financeiro.
- Violações de valor líquido mínimo.
- Rejeições por saldo.
- Rejeições por quantidade disponível.
- Rejeições por liquidez.
- Rejeições por limites operacionais.
- Falhas de normalização.
- Divergências entre estimativa e execução.
- Abandono do formulário.

Mantenha a separação entre observabilidade operacional com Datadog e analytics de produto com GA4.

Não envie valores financeiros individualizados ou dados pessoais identificáveis ao Analytics.

##### 15. Estratégia de testes automatizados

Considere futuramente os seguintes cenários:

- Compra por quantidade válida.
- Compra por orçamento válido.
- Venda por quantidade válida.
- Conversão de orçamento considerando taxas.
- Orçamento exatamente suficiente.
- Orçamento insuficiente.
- Quantidade inferior ao mínimo permitido.
- Quantidade superior ao máximo permitido.
- Valor bruto inferior ao mínimo.
- Valor bruto superior ao máximo.
- Compra com melhora de preço sem aumento de quantidade.
- Compra com piora de preço dentro das condições autorizadas.
- Compra dentro da tolerância, mas acima do teto financeiro.
- Venda abaixo do valor líquido mínimo autorizado.
- Alteração da quantidade após confirmação.
- Alteração do orçamento após confirmação.
- Atalho de 25%.
- Atalho de 50%.
- Atalho de 75%.
- Atalho de 100% considerando taxas.
- Atalhos sujeitos a restrições de liquidez.
- Quantidade incompatível com incrementos.
- Orçamento não utilizado preservado no saldo.
- Estimativas concorrentes.
- Confirmações concorrentes.
- Solicitações duplicadas.
- Estimativa pertencente a outro usuário.
- Rejeição sem efeitos financeiros.

Utilize TDD para as invariantes financeiras.

Considere property-based testing para verificar propriedades como:

- Nenhuma compra excede o teto autorizado.
- Nenhuma compra por orçamento excede o orçamento.
- Nenhuma venda confirmada produz crédito líquido inferior ao mínimo autorizado.
- Nenhuma operação altera silenciosamente a quantidade confirmada.
- Nenhuma operação confirmada viola os limites operacionais aplicáveis.

As propriedades deverão utilizar as políticas numéricas aprovadas posteriormente.

##### 16. Documentação

A documentação do usuário deverá explicar:

- Compra por quantidade.
- Compra por orçamento.
- Venda por quantidade.
- Funcionamento dos atalhos percentuais.
- Inclusão das taxas no orçamento.
- Diferença entre estimativa e execução.
- Teto financeiro.
- Valor líquido mínimo.
- Limites operacionais.
- Liquidez.
- Motivos de rejeição.
- Necessidade de nova confirmação.

A documentação técnica deverá explicar:

- Normalização das intenções.
- Regras financeiras.
- Contratos.
- Invariantes.
- Políticas configuráveis.
- Versionamento.
- Estratégia de validação.
- Concorrência.
- Testabilidade.
- Limitações da solução.

##### 17. Decisões ainda pendentes

Permanecem pendentes:

- Percentual definitivo da taxa.
- Percentual de tolerância.
- Validade da estimativa.
- Validade da autorização.
- Quantidade mínima por instrumento.
- Quantidade máxima por instrumento.
- Valor bruto mínimo.
- Valor bruto máximo.
- Precisão monetária.
- Precisão de quantidade.
- Precisão de preço.
- Precisão da taxa.
- Incrementos.
- Arredondamento.
- Tratamento de resíduos.

Não defina esses valores arbitrariamente nesta etapa.

<a id="decision-009b"></a>

## #009B — Representação, precisão e incrementos

**Decisão aprovada:** Texto nos formulários, strings decimais nos contratos, decimal no domínio e NUMERIC no PostgreSQL.

**Justificativa:** Eliminar perda silenciosa de precisão nas fronteiras.

**Invariantes:** Sem Number para cálculo financeiro; moeda/ativo explícitos; formatação visual separada.

**Condições:** Aprovada com biblioteca e capacidades numéricas condicionadas.

**Pendências vigentes:** Escalas, magnitude, precisão intermediária, canonicalização e incrementos.

**Dependências:** #009C, #018.

**Refinamentos posteriores:** #009C resolve arredondamento; #018 apresenta Decimal.js e Prisma como candidatos.

**Origem:** Anexo `ace2f938-02c0-45cd-b6ba-8ca6ac8e3850/Pasted text.txt`.

### Cláusulas de origem preservadas

Aprovo integralmente a estratégia de aritmética decimal no domínio, strings decimais validadas nos contratos e PostgreSQL NUMERIC na persistência, com conversões explícitas nas fronteiras da aplicação.

A biblioteca definitiva, versões, precisões, escalas e incrementos permanecerão sujeitos à avaliação técnica e aprovação humana.

##### 1. Estratégia de representação aprovada

Considere a seguinte direção arquitetural:

- Formulários front-end utilizando representação textual.
- Normalização explícita de valores.
- Contratos REST utilizando strings decimais.
- DTOs com validação em runtime.
- Aritmética decimal no domínio financeiro.
- Conversões explícitas na camada de infraestrutura.
- PostgreSQL NUMERIC para persistência financeira.
- Formatação visual independente da representação interna.

O back-end continuará sendo a fonte de verdade das regras financeiras.

##### 2. Restrições ao ponto flutuante

Não utilize Number como representação definitiva para:

- Saldos.
- Quantidades negociadas.
- Valores monetários.
- Preços de execução.
- Taxas.
- Limites financeiros.
- Comparações de orçamento.
- Lançamentos contábeis.
- Custo de aquisição.
- Resultados financeiros.
- Rentabilidade calculada pelo domínio.

Evite conversões indevidas por meio de:

- Number().
- parseFloat().
- Operador unário de conversão numérica.
- Coerção automática de DTOs.
- Conversões implícitas.
- Serialização numérica incompatível.

Não tente recuperar precisão convertendo para decimal um valor que já sofreu perda de precisão.

A utilização de Number continuará permitida para responsabilidades não financeiras e visualizações aproximadas que não retroalimentem cálculos financeiros.

##### 3. Seleção da biblioteca decimal

Considere Decimal.js como candidata preferencial, sem estabelecer uma escolha definitiva nesta etapa.

Compare, durante o design técnico:

- Decimal.js.
- big.js.
- BigNumber.js.
- BigInt com escala explícita.
- Alternativas justificadas.

Avalie:

- Compatibilidade com Node.js.
- TypeScript.
- NestJS.
- Next.js, quando aplicável.
- Prisma ORM.
- Semântica das operações.
- Precisão de cálculo.
- Configuração de arredondamento.
- Comportamento de divisões.
- Comparações exatas.
- Valores extremos.
- Performance.
- Segurança.
- Manutenção.
- Licenciamento.
- Testabilidade.
- Impacto no bundle.

Não selecione uma biblioteca exclusivamente por popularidade.

Não desenvolva um motor genérico de aritmética financeira sem necessidade concreta.

##### 4. Precisão intermediária

Considere que aritmética decimal não representa precisão infinita.

Diferencie:

- Precisão das entradas.
- Precisão de armazenamento.
- Precisão das operações intermediárias.
- Precisão de cálculo.
- Escala de contabilização.
- Escala de apresentação.

Avalie especialmente:

- Multiplicações.
- Divisões não exatas.
- Comparações de percentuais.
- Conversão de orçamento em quantidade.
- Cálculo de taxas.
- Cálculo de tolerância.
- Cálculo de custo médio.
- Cálculo de rentabilidade.

Não permita que configurações padrão de bibliotecas determinem silenciosamente políticas financeiras.

As regras definitivas de arredondamento serão aprovadas na decisão #009C.

##### 5. Tipos de valores financeiros

Mantenha conceitualmente separados:

- Valores monetários.
- Quantidades de ativos.
- Preços unitários.
- Percentuais.
- Taxas.
- Limites financeiros.
- Resultados intermediários.
- Valores destinados à apresentação.

Cada tipo deverá possuir semântica, unidade e restrições apropriadas.

Não utilize uma única escala indiscriminadamente para todos os tipos de valores.

##### 6. Modelagem com Value Objects

Durante o design técnico, avalie os seguintes conceitos candidatos:

- Money.
- Quantity.
- Price.
- Percentage.
- FeeRate.
- QuantityStep.
- TickSize.
- Precision.
- Scale.
- RoundingPolicy.

Considere Value Objects para representar valores financeiros com identidade semântica e invariantes próprias.

Avalie a possibilidade de impedir combinações inválidas entre:

- Moedas diferentes.
- Ativos diferentes.
- Quantidades e valores monetários.
- Preços e percentuais.
- Valores incompatíveis com as regras do instrumento.

Esses conceitos não representam uma obrigação de criar classes, entidades ou tabelas independentes.

Justifique as abstrações adotadas e evite overengineering.

##### 7. Contratos de API

Valores financeiros deverão ser transportados como strings decimais canônicas.

Considere:

- Ponto como separador decimal.
- Ausência de separadores de milhar.
- Ausência de símbolos monetários.
- Ausência de notação científica nos contratos financeiros.
- Limites explícitos de tamanho.
- Limites de dígitos.
- Sinais permitidos conforme a semântica.
- Identificação de moeda ou ativo.
- Validação em runtime.

Defina posteriormente a política de canonicalização, incluindo zeros à esquerda, zeros finais e zero negativo.

Não aceite NaN, Infinity, expoentes arbitrários ou valores incompatíveis com o contrato financeiro.

Diferencie entradas de operações, que normalmente exigem valores positivos, de resultados financeiros que podem ser negativos.

A tipagem TypeScript não deverá substituir validações em runtime.

##### 8. Representação de percentuais

Defina uma convenção inequívoca para percentuais.

Por exemplo:

- 0,1% corresponde à razão decimal 0.001.
- 1% corresponde à razão decimal 0.01.
- 10% corresponde à razão decimal 0.1.

Evite contratos ambíguos que permitam interpretar um mesmo valor como percentual ou razão.

Documente a convenção utilizada em:

- Taxas.
- Tolerância de preço.
- Rentabilidade.
- Variação percentual.
- Atalhos percentuais.
- Configurações financeiras.

Esses exemplos não aprovam percentuais específicos do produto.

##### 9. PostgreSQL e persistência

Aprovo PostgreSQL NUMERIC como direção inicial para persistência de valores financeiros.

Durante o design técnico, avalie:

- Precision.
- Scale.
- Limites de armazenamento.
- Constraints.
- Valores mínimos.
- Valores máximos.
- Compatibilidade entre tipos.
- Comportamento em valores excedentes.
- Índices.
- Migrations.
- Consistência transacional.

Não dependa de arredondamentos implícitos do banco para aplicar regras financeiras.

As políticas deverão ser aplicadas explicitamente antes da persistência.

O banco deverá complementar as garantias da aplicação por meio de constraints adequadas.

Não determine arbitrariamente os valores definitivos de NUMERIC(p, s).

Dimensione-os considerando entradas válidas, valores intermediários, limites operacionais e possível evolução do produto.

##### 10. Integração com Prisma

Avalie o comportamento da versão selecionada do Prisma em relação a:

- Tipos decimais.
- Mapeamento para PostgreSQL NUMERIC.
- Leitura de valores.
- Escrita de valores.
- Serialização.
- Conversões.
- Migrations.
- Transações.
- Compatibilidade com a biblioteca decimal adotada.

Não permita dependência direta do domínio financeiro em tipos específicos do ORM.

As conversões deverão ocorrer explicitamente nos adapters de infraestrutura.

Não utilize conversões intermediárias para Number que comprometam a precisão.

Valide o comportamento real por meio de testes de integração.

##### 11. Precisão dos instrumentos

Os instrumentos iniciais permanecem:

- BTC/BRL.
- ETH/BRL.
- SOL/BRL.
- XRP/BRL.
- USDT/BRL.

Cada instrumento poderá possuir regras específicas relacionadas a:

- Escala de quantidade.
- Escala de preço.
- Incremento de quantidade.
- Incremento de preço, quando aplicável.
- Quantidade mínima.
- Quantidade máxima.
- Valor bruto mínimo.
- Valor bruto máximo.

As regras deverão ser configuráveis e versionadas conforme as decisões anteriores.

Não presuma que a precisão nativa de uma blockchain determina automaticamente as regras de negociação do simulador.

Não copie indiscriminadamente as regras de negociação do provedor externo.

Os parâmetros definitivos deverão ser aprovados posteriormente.

##### 12. Incrementos financeiros

Diferencie:

- Precision.
- Scale.
- Quantity step.
- Tick size.
- Quantidade mínima.
- Quantidade máxima.
- Valor financeiro mínimo.
- Valor financeiro máximo.

Uma quantidade pode ser representável na escala definida e ainda assim ser incompatível com seu incremento.

Valide múltiplos de forma exata.

Não utilize margens arbitrárias de ponto flutuante para permitir valores inválidos.

Não ajuste silenciosamente preços externos para fazê-los respeitar um incremento interno.

Avalie a compatibilidade entre as referências externas e as regras do simulador.

O tratamento de quantidades calculadas por orçamento será refinado na decisão #009C.

##### 13. Integrações externas

Durante a avaliação dos provedores de mercado, verifique:

- Formato original dos preços.
- Formato original das quantidades.
- Utilização de strings ou números JSON.
- Precisão declarada.
- Escala.
- Identificadores dos instrumentos.
- Incrementos.
- Limites.
- Possibilidade de perda de precisão durante parsing.
- Comportamento em valores extremos.

Quando o formato externo utilizar números JSON, avalie a necessidade de parsing que preserve a representação decimal original.

Não converta valores já aproximados e os apresente como se fossem comprovadamente exatos.

Os adapters deverão preservar os valores necessários para o domínio financeiro.

Caso um provedor não ofereça garantias suficientes, apresente a limitação para avaliação humana.

##### 14. Front-end e experiência do usuário

O Next.js deverá considerar:

- Entrada textual de valores financeiros.
- Formatação pt-BR.
- Separadores decimais.
- Separadores de milhar.
- Validação de formato.
- Validação de quantidade.
- Validação de incrementos.
- Mensagens acessíveis.
- Prevenção de ambiguidades.
- Preservação da precisão digitada.
- Normalização explícita antes do envio à API.

Avalie entradas que utilizem teclado numérico em dispositivos móveis sem comprometer a representação textual.

Não transforme indiscriminadamente campos financeiros em Number.

A representação visual deverá permanecer separada da representação utilizada nos contratos.

Valores apresentados na confirmação deverão refletir corretamente as condições financeiras autorizadas.

Não permita que arredondamentos visuais ampliem silenciosamente os limites autorizados.

##### 15. Gráficos e visualizações

Bibliotecas de gráficos poderão exigir valores do tipo Number.

A conversão aproximada será permitida exclusivamente em responsabilidades visuais, desde que:

- Seja explicitamente delimitada.
- Não altere o valor original.
- Não seja utilizada na execução financeira.
- Não determine saldo.
- Não determine autorização.
- Não determine contabilização.
- Não retroalimente o domínio financeiro.

Tooltips, tabelas e informações financeiras relevantes deverão preservar a precisão necessária para sua finalidade.

##### 16. Segurança

Considere riscos relacionados a:

- Entradas excessivamente longas.
- Quantidades excessivas de dígitos.
- Expoentes extremos.
- Consumo excessivo de memória.
- Consumo excessivo de CPU.
- Formatos inesperados.
- Conversões implícitas.
- Overflow.
- Valores fora dos limites.
- Manipulação de contratos financeiros.

Defina limites de entrada antes de executar operações decimais potencialmente custosas.

A validação deverá ocorrer tanto nas fronteiras públicas quanto nas integrações externas.

##### 17. Observabilidade

Considere indicadores relacionados a:

- Valores financeiros rejeitados.
- Formatos inválidos.
- Violações de escala.
- Violações de incremento.
- Conversões incompatíveis.
- Erros de persistência.
- Valores fora dos limites.
- Inconsistências de representação.
- Divergências entre valores autorizados e contabilizados.

Não registre informações financeiras individualizadas desnecessariamente.

Avalie métricas, logs estruturados e traces com Datadog.

Não comprometa o fluxo financeiro em caso de indisponibilidade da telemetria.

##### 18. Estratégia de testes

Utilize TDD para as regras de representação e cálculo financeiro.

Considere cenários candidatos:

- Soma exata de valores decimais.
- Multiplicação de preço por quantidade.
- Divisões não exatas.
- Conversão de orçamento em quantidade.
- Comparação de valores financeiros.
- Comparação de percentuais.
- Valores exatamente no limite.
- Valores superiores ao limite.
- Incrementos válidos.
- Incrementos inválidos.
- Escalas incompatíveis.
- Valores muito pequenos.
- Valores muito grandes.
- Entradas malformadas.
- Notação científica não permitida.
- NaN e Infinity.
- Valores com sinais incompatíveis.
- Conversões indevidas.
- Combinações de unidades incompatíveis.
- Serialização JSON.
- Persistência e recuperação pelo Prisma.
- Persistência e recuperação pelo PostgreSQL.
- Formatação pt-BR.
- Preservação de valores através das camadas.

Considere property-based testing para as invariantes financeiras.

Valide especialmente o percurso:

API → domínio → Prisma → PostgreSQL → Prisma → domínio → API.

O valor recuperado deverá preservar sua equivalência decimal e semântica conforme o contrato aprovado.

##### 19. Documentação

A documentação técnica deverá explicar:

- Representação monetária.
- Problemas de ponto flutuante.
- Estratégia decimal.
- Precision e Scale.
- Incrementos.
- Contratos financeiros.
- Conversões entre camadas.
- Value Objects adotados.
- Integração com Prisma.
- Persistência PostgreSQL.
- Limitações.
- Segurança.
- Estratégia de testes.

Registre as decisões arquiteturais relevantes por meio de ADRs.

A documentação do usuário deverá explicar, quando aplicável, os limites de quantidade, precisão e valores admitidos nas negociações.

##### 20. Decisões pendentes

Permanecem pendentes:

- Biblioteca decimal definitiva.
- Versão da biblioteca.
- Precisão de cálculo intermediário.
- Escala contábil de BRL.
- Escalas por criptoativo.
- Escalas de preços.
- Escala dos percentuais.
- Incrementos por instrumento.
- Limites operacionais.
- Política de canonicalização.
- Política de arredondamento.
- Momento do arredondamento.
- Tratamento de resíduos.

Não defina valores arbitrários nesta etapa.

<a id="decision-009c"></a>

## #009C — Arredondamento e resíduos

**Decisão aprovada:** HALF_EVEN no bruto e taxa; totais derivados; ajustes conservadores antes da confirmação e sobras preservadas.

**Justificativa:** Determinismo, reconciliação e proteção do usuário.

**Invariantes:** Bruto positivo; venda com líquido positivo; taxa não negativa; não apagar dust nem cobrar resíduos ocultos.

**Condições:** Aprovada; taxa quantizada zero pode ser válida.

**Pendências vigentes:** Escalas, precisão, mínimos e magnitudes integrados.

**Dependências:** #008, #009A/#009B, #011.

**Refinamentos posteriores:** #012A resolve custo proporcional e baixa integral do custo residual.

**Origem:** Anexo `afec7632-8eb3-43cc-8f91-097cfc981774/Pasted text.txt`.

### Cláusulas de origem preservadas

Aprovo integralmente a política de arredondamento por finalidade, utilizando ROUND_HALF_EVEN para bruto e taxa contabilizados, totais derivados desses componentes, ajuste conservador de quantidades somente antes da confirmação e preservação explícita de sobras.

Não haverá cobranças mínimas nem acumulação oculta de resíduos.

As escalas e os parâmetros numéricos definitivos permanecem sujeitos à avaliação técnica e aprovação humana.

##### 1. Princípios aprovados

A política financeira deverá priorizar:

- Determinismo.
- Precisão decimal.
- Integridade financeira.
- Consistência contábil.
- Rastreabilidade.
- Reprodutibilidade.
- Transparência.
- Testabilidade.
- Versionamento.
- Proteção das condições autorizadas.

Não utilize uma única regra de arredondamento indiscriminadamente para todas as responsabilidades financeiras.

A política deverá considerar a finalidade de cada cálculo.

##### 2. Valor bruto contabilizado

O valor bruto deverá ser calculado a partir de:

Quantidade executada × preço efetivo de execução.

O resultado matemático deverá utilizar precisão suficiente para os limites financeiros aprovados.

O valor bruto contabilizado deverá ser quantizado utilizando ROUND_HALF_EVEN, conforme a escala monetária aprovada posteriormente.

Diferencie:

- Produto matemático.
- Valor bruto contabilizado.
- Valor apresentado visualmente.

Não permita que o arredondamento de apresentação determine a contabilização.

##### 3. Taxa de negociação

A taxa deverá ser calculada sobre o valor bruto contabilizado.

Taxa matemática = bruto contabilizado × percentual tarifário.

A taxa contabilizada deverá ser quantizada utilizando ROUND_HALF_EVEN.

Mantenha a política aprovada na decisão #008:

- Percentual único.
- Cobrança em BRL.
- Ausência de taxa fixa.
- Ausência de taxa mínima.
- Versionamento da política.

O percentual e a escala monetária definitivos continuam pendentes.

Não aplique arredondamentos adicionais sem finalidade financeira definida.

##### 4. Débitos e créditos

Os totais financeiros deverão ser derivados dos componentes contabilizados.

Para compras:

Débito total = bruto contabilizado + taxa contabilizada.

Para vendas:

Crédito líquido = bruto contabilizado − taxa contabilizada.

Não calcule e arredonde os totais por caminhos independentes que possam gerar divergências entre os componentes.

A carteira, o Ledger, a execução e o histórico deverão utilizar os mesmos valores contabilizados.

Não duplique regras de cálculo em diferentes módulos.

##### 5. Invariantes financeiras adicionais

O sistema deverá impedir operações que, em consequência das regras de precisão ou arredondamento, produzam efeitos financeiros inválidos.

Garanta que:

- Nenhuma compra executada tenha valor bruto contabilizado igual a zero.
- Nenhuma compra credite criptoativos sem débito financeiro positivo.
- Nenhuma venda executada tenha valor bruto contabilizado igual a zero.
- Nenhuma venda debite criptoativos sem crédito líquido positivo.
- Nenhuma taxa seja negativa.
- Nenhuma taxa de venda resulte em crédito líquido igual ou inferior a zero.
- Nenhum arredondamento permita ultrapassar os recursos disponíveis.
- Nenhum arredondamento permita ultrapassar condições financeiras autorizadas.

Uma taxa contabilizada igual a zero poderá ser válida.

Os limites mínimos de negociação deverão ser compatíveis com essas invariantes.

##### 6. Quantidades informadas pelo usuário

Quando o usuário informar diretamente uma quantidade:

- Valide sua representação.
- Valide sua escala.
- Valide seu incremento.
- Valide os limites operacionais.
- Rejeite valores incompatíveis.
- Explique a restrição.

Não arredonde ou altere silenciosamente quantidades digitadas pelo usuário.

A interface poderá sugerir uma quantidade válida, mas sua aceitação deverá ser explícita.

##### 7. Quantidades calculadas pelo sistema

Para quantidades derivadas de orçamento ou atalhos percentuais, utilize ajuste conservador ao incremento permitido.

A quantidade sugerida não deverá ultrapassar:

- Orçamento pretendido.
- Saldo disponível, conforme aplicabilidade.
- Quantidade disponível na carteira.
- Demais limites financeiros aplicáveis.

O ajuste deverá ocorrer antes da geração e confirmação da estimativa.

A quantidade ajustada deverá ser apresentada ao usuário.

Uma vez confirmada, não poderá ser alterada automaticamente durante a execução.

Considere a semântica de FLOOR e ROUND_DOWN para quantidades positivas, sem confundir seus comportamentos gerais para números negativos.

##### 8. Compra por orçamento

A divisão matemática inicial deverá ser utilizada somente para encontrar uma quantidade candidata.

Considere:

- Preço de referência.
- Política tarifária.
- Precisão intermediária.
- Incremento de quantidade.
- Quantização monetária.
- Limites operacionais.
- Liquidez.

Após determinar a quantidade candidata, calcule novamente os componentes financeiros utilizando a mesma política aplicável à execução.

A condição definitiva deverá ser:

Bruto contabilizado + taxa contabilizada ≤ orçamento autorizado.

Não considere a divisão aproximada uma garantia suficiente de compatibilidade com o orçamento.

Avalie uma estratégia determinística para verificar quantidades candidatas próximas aos limites dos incrementos.

Não utilize margens arbitrárias de ponto flutuante.

O orçamento não utilizado deverá permanecer no saldo do usuário.

##### 9. Proteção dos limites autorizados

Antes da confirmação, limites financeiros derivados poderão exigir quantização conservadora.

Considere:

- Teto de débito: ajuste para baixo ao valor representável, quando necessário.
- Crédito líquido mínimo: ajuste para cima ao valor representável, quando necessário.

Esses limites deverão ser explicitamente apresentados ao usuário.

Depois da confirmação:

- Não altere os limites silenciosamente.
- Não arredonde comparações para permitir operações inválidas.
- Não amplie a autorização.
- Não reduza proteções financeiras.

A tolerância de preço não substitui o teto financeiro ou o crédito líquido mínimo.

Caso qualquer limite autorizado seja violado, a operação não deverá produzir efeitos financeiros.

##### 10. Preços externos

Preserve a representação original das referências externas dentro das capacidades aprovadas do sistema.

Não arredonde preços externos para:

- Fabricar compatibilidade com regras internas.
- Permitir uma operação inválida.
- Aumentar artificialmente a liquidez.
- Reduzir artificialmente uma variação desfavorável.
- Contornar limites financeiros.

Caso a precisão externa seja incompatível com as regras internas, apresente a limitação para avaliação humana.

##### 11. Taxas inferiores à unidade contabilizável

Utilize a mesma política de quantização para taxas pequenas.

Não introduza:

- Cobrança mínima indireta.
- Arredondamento obrigatório para cima.
- Acumulação oculta.
- Cobranças compensatórias futuras.
- Transferências de resíduos não autorizadas.

Uma taxa poderá resultar em zero após quantização.

Considere que operações divididas em valores menores podem produzir taxas acumuladas diferentes de uma operação única.

Avalie esse comportamento durante a definição dos limites mínimos operacionais.

Não introduza mecanismos adicionais de cobrança sem aprovação.

Documente as limitações.

##### 12. Tratamento de resíduos

Mantenha separados:

- Diferença matemática de quantização.
- Orçamento não utilizado.
- Resíduo de quantidade.
- Dust.
- Resíduo de custo de aquisição.

Os resíduos não deverão ser automaticamente:

- Eliminados.
- Transferidos.
- Convertidos.
- Cobrados.
- Classificados como receita.
- Classificados como taxa.

O orçamento não utilizado permanecerá no saldo.

Quantidades residuais permanecerão pertencendo ao usuário.

O tratamento de resíduos de custo de aquisição deverá ser definido na decisão específica sobre preço médio e resultados financeiros.

Não permita que uma posição totalmente encerrada mantenha custo de aquisição residual sem tratamento contábil explícito.

##### 13. Venda de 100% da posição

O atalho de 100% deverá considerar:

- Quantidade disponível.
- Incremento vigente.
- Limites mínimos.
- Limites máximos.
- Liquidez.
- Regras operacionais.

Caso toda a posição possa ser negociada, permita sua utilização integral na estimativa.

Caso existam quantidades incompatíveis com o incremento:

- Apresente a quantidade compatível.
- Apresente a quantidade residual.
- Explique por que o restante não pode ser negociado.
- Exija confirmação explícita.

Não apresente uma venda parcial da posição como liquidação de 100%.

Caso nenhuma quantidade seja elegível, informe a restrição.

Não implemente conversão automática de dust no MVP.

##### 14. Evolução das regras de negociação

Considere que alterações futuras nas regras de um instrumento podem tornar posições anteriormente válidas incompatíveis com novos incrementos ou limites.

Uma alteração de política não deverá:

- Apagar posições existentes.
- Arredondar saldos históricos.
- Alterar lançamentos anteriores.
- Transferir resíduos automaticamente.
- Modificar quantidades pertencentes ao usuário.

Avalie mecanismos para preservar a rastreabilidade entre as regras históricas e vigentes.

A política específica para liquidação excepcional de resíduos poderá ser discutida futuramente.

##### 15. Precisão intermediária

Evite arredondamentos sucessivos e quantizações sem finalidade definida.

Considere especialmente:

- Multiplicações.
- Divisões não exatas.
- Conversões de orçamento.
- Cálculo de taxas.
- Comparações de tolerância.
- Custo médio.
- Rentabilidade.

Avalie precisão intermediária suficiente para os limites aprovados.

Não dependa exclusivamente das configurações padrão da biblioteca decimal.

Utilize configurações explícitas e testáveis.

Não confunda precisão de cálculo com escala de armazenamento.

##### 16. Ledger e reconciliação

Carteira, execução e Ledger deverão utilizar os mesmos valores financeiros contabilizados.

Os lançamentos deverão fechar exatamente por moeda ou ativo.

Não permita que diferentes módulos recalculem componentes financeiros utilizando políticas distintas.

A diferença matemática de quantização poderá ser preservada para rastreabilidade quando justificada.

Essa diferença não deverá gerar automaticamente:

- Novos lançamentos.
- Cobranças.
- Comissões.
- Ajustes de saldo.
- Créditos adicionais.

Uma eventual contabilização específica de resíduos dependerá de política própria e aprovação humana.

Evite dupla contabilização.

As contrapartidas contábeis definitivas serão discutidas na decisão #011.

##### 17. Versionamento e auditoria

Avalie a preservação de:

- Política de arredondamento utilizada.
- Versão da política.
- Escala aplicável.
- Incremento utilizado.
- Componentes financeiros contabilizados.
- Evidências necessárias para reproduzir o cálculo.
- Motivos de rejeição.

Alterações futuras não deverão modificar valores históricos.

Não introduza um motor genérico de políticas sem necessidade concreta.

##### 18. Experiência do usuário

A interface deverá explicar claramente:

- Incrementos permitidos.
- Ajustes de quantidade.
- Orçamento não utilizado.
- Taxas contabilizadas.
- Valores efetivamente debitados.
- Valores líquidos recebidos.
- Resíduos de quantidade.
- Limitações de negociação.
- Diferenças entre estimativas e resultados.

Considere mensagens acessíveis para situações em que uma quantidade não possa ser negociada.

Não esconda posições residuais.

Não utilize arredondamento visual para apresentar como inexistente um saldo financeiro que ainda pertence ao usuário.

Mantenha a apresentação pt-BR e a separação entre precisão visual e contábil.

##### 19. Observabilidade

Considere futuramente indicadores relacionados a:

- Violações de incremento.
- Valores brutos contabilizados iguais a zero.
- Taxas contabilizadas iguais a zero.
- Violações de limites por quantização.
- Inconsistências de arredondamento.
- Divergências contábeis.
- Falhas de reconciliação.
- Quantidades residuais não negociáveis.
- Incompatibilidades entre políticas históricas e vigentes.

Avalie métricas, logs estruturados e traces utilizando Datadog.

Evite exposição desnecessária de informações financeiras individualizadas.

A indisponibilidade da telemetria não deverá comprometer as operações financeiras.

##### 20. Estratégia de testes

Utilize TDD para as políticas financeiras críticas.

Considere cenários candidatos:

- Empates positivos em ROUND_HALF_EVEN.
- Empates negativos em ROUND_HALF_EVEN.
- Arredondamento para cima.
- Arredondamento para baixo.
- Valores exatamente representáveis.
- Valores próximos da menor unidade contabilizável.
- Duplo arredondamento.
- Valor bruto contabilizado igual a zero.
- Taxa contabilizada igual a zero.
- Taxa inferior à unidade monetária.
- Quantização do bruto.
- Quantização da taxa.
- Derivação correta do débito total.
- Derivação correta do crédito líquido.
- Compra com orçamento exatamente suficiente.
- Compra que ultrapassa o orçamento após quantização.
- Venda abaixo do crédito líquido mínimo.
- Incrementos incompatíveis.
- Quantidades calculadas por orçamento.
- Atalhos percentuais.
- Venda de 100% da posição.
- Posição com quantidade residual.
- Mudança de incremento.
- Alteração de política sem efeito retroativo.
- Consistência entre carteira e Ledger.
- Reconciliação por moeda e ativo.
- Rejeição sem efeitos financeiros.

Considere property-based testing para verificar:

- Mesmas entradas e mesma política produzem os mesmos resultados.
- O débito nunca ultrapassa o teto autorizado.
- O crédito líquido nunca fica abaixo do mínimo autorizado.
- Quantidades confirmadas permanecem inalteradas.
- Débitos e créditos são reconciliáveis.
- Nenhuma operação cria valores indevidos.
- Nenhum resíduo pertencente ao usuário é eliminado silenciosamente.

Valide posteriormente as propriedades com testes de integração e PostgreSQL real.

##### 21. Documentação

A documentação técnica deverá explicar:

- Modos de arredondamento.
- Justificativa para ROUND_HALF_EVEN.
- Quantização.
- Precisão intermediária.
- Ordem de cálculo.
- Incrementos.
- Proteção de orçamento.
- Tratamento de resíduos.
- Dust.
- Reconciliação.
- Limitações.
- Estratégia de testes.
- Versionamento.

A documentação do usuário deverá explicar as consequências práticas das políticas financeiras, incluindo situações em que uma pequena quantidade permanece indisponível para negociação.

##### 22. Decisões ainda pendentes

Permanecem pendentes:

- Biblioteca decimal definitiva.
- Escala contábil de BRL.
- Escala de cada criptoativo.
- Escala dos preços.
- Precisão intermediária.
- Incrementos por instrumento.
- Percentual definitivo da taxa.
- Limites mínimos e máximos.
- Tolerância de preço.
- Prazos de validade.
- Política de custo médio.
- Alocação de resíduos de custo de aquisição.

Essas pendências deverão ser consolidadas em um registro de parâmetros e decisões antes da implementação das funcionalidades relacionadas.

Não escolha valores arbitrários.

<a id="decision-010a"></a>

## #010A — Idempotência e intenções

**Decisão aprovada:** Intenção do servidor, chave por confirmação explícita, fingerprint e proteção durável no PostgreSQL.

**Justificativa:** Recuperar falhas de comunicação sem duplicar efeitos.

**Invariantes:** No máximo uma execução confirmada por intenção, inclusive com chaves diferentes; cache expirado não reabre intenção.

**Condições:** Aprovada; não promete exactly-once distribuído.

**Pendências vigentes:** Formato/escopo de chave, estados, retenção, contratos e recuperação.

**Dependências:** #006C, #009A, #010B.

**Refinamentos posteriores:** #010B define coordenação e isolamento; #015 exige autorização por titular.

**Origem:** Anexo `c4785e1d-ed87-4f1c-a26b-e324032b7268/Pasted text.txt`.

### Cláusulas de origem preservadas

Aprovo integralmente o modelo de intenção identificada pelo servidor, chave idempotente por confirmação explícita, detecção de payload conflitante e proteção durável no PostgreSQL contra execução duplicada.

Aprovo também a recuperação do resultado financeiro e a utilização de novas confirmações distintas para requotes.

##### 1. Garantia financeira aprovada

O CryptoExchange deverá garantir no máximo uma execução financeira confirmada por intenção de negociação.

Essa garantia deverá resistir a:

- Retries.
- Replays.
- Duplo clique.
- Reenvio de requisições.
- Solicitações simultâneas.
- Chaves idempotentes diferentes para a mesma intenção.
- Falhas de comunicação.
- Reinicialização da aplicação.
- Múltiplas instâncias do back-end.
- Perda de resposta após commit.

Não prometa entrega exactly-once de mensagens ou requisições distribuídas.

Diferencie garantias de transporte das garantias de efeitos financeiros.

Uma intenção poderá terminar sem execução.

##### 2. Identificadores e responsabilidades

Mantenha conceitualmente separados:

- Intent ID.
- Quote ID.
- Idempotency Key.
- Order ID.
- Execution ID.

Considere:

- Intent ID como identificador da negociação.
- Quote ID como identificador de uma estimativa específica.
- Idempotency Key como identificador de uma confirmação explícita e seus retries.
- Order ID como identificador da ordem registrada.
- Execution ID como identificador da execução financeira confirmada.

Esses conceitos não representam determinação antecipada de tabelas, entidades ou identificadores fisicamente independentes.

Justifique a modelagem definitiva durante o design técnico.

##### 3. Geração da chave idempotente

A chave idempotente deverá ser criada pelo cliente antes do envio da confirmação.

A mesma chave deverá ser reutilizada durante retries da mesma confirmação.

Não gere uma nova chave automaticamente a cada tentativa HTTP.

Uma nova confirmação explícita de outra estimativa deverá possuir uma nova identificação idempotente.

Durante o design técnico, avalie:

- UUID.
- crypto.randomUUID().
- Entropia.
- Unicidade.
- Escopo da chave.
- Formato.
- Comprimento máximo.
- Persistência.
- Recuperação.
- Compatibilidade entre ambientes.

A chave idempotente não deverá funcionar como credencial de autenticação ou autorização.

##### 4. Escopo e Request Fingerprint

A chave deverá ser vinculada aos parâmetros relevantes da confirmação.

Considere:

- Usuário autenticado.
- Tipo de operação.
- Intent ID.
- Quote ID.
- Instrumento.
- Lado da operação.
- Quantidade autorizada.
- Limites financeiros.
- Demais condições relevantes.

Avalie a utilização de Request Fingerprint e representação canônica dos dados.

Considere SHA-256 como uma alternativa candidata, sem determinar antecipadamente sua implementação.

A comparação não deverá depender da ordem das propriedades JSON ou de diferenças textuais irrelevantes quando os valores forem semanticamente equivalentes segundo o contrato aprovado.

Não confie em um fingerprint fornecido pelo cliente como garantia de integridade.

A reutilização da mesma chave com parâmetros conflitantes deverá ser rejeitada.

##### 5. Comportamentos idempotentes

Considere os seguintes comportamentos obrigatórios:

Mesma chave e mesmos parâmetros, com resultado concluído:

- Recuperar o resultado existente.
- Não recalcular efeitos financeiros.
- Não executar novamente.

Mesma chave e mesmos parâmetros, com processamento ativo:

- Não iniciar outra execução financeira.
- Informar processamento em andamento ou aguardar de maneira limitada.

Mesma chave com parâmetros diferentes:

- Rejeitar como conflito.
- Não produzir efeitos financeiros.

Nova chave para uma intenção já executada:

- Impedir nova execução.
- Permitir recuperação do resultado existente ao usuário autorizado.

Nova intenção com parâmetros financeiros iguais:

- Permitir avaliação independente.
- Não deduplicar exclusivamente pelo conteúdo.

Chave ou intenção pertencente a outro usuário:

- Negar acesso.
- Não expor informações financeiras.
- Não permitir execução.

##### 6. Persistência durável

O PostgreSQL deverá sustentar a proteção definitiva contra execução duplicada.

Avalie:

- Unique constraints.
- Índices únicos.
- Escopo de unicidade.
- Integridade referencial.
- Relacionamento entre intenção e execução.
- Persistência de confirmações.
- Persistência de resultados.
- Recuperação após falhas.
- Concorrência entre instâncias.

Não dependa exclusivamente de:

- Estado em memória.
- Redux.
- Desabilitação de botões.
- Cache local.
- Redis.
- TTL de cache.
- Verificação prévia sem proteção transacional.

Redis poderá ser avaliado futuramente para otimização, mas não deverá constituir a garantia definitiva de idempotência financeira.

##### 7. Atomicidade

A evidência durável de que uma intenção foi executada deverá ser confirmada na mesma transação dos respectivos efeitos financeiros.

Considere conjuntamente:

- Ordem.
- Execução.
- Intenção.
- Resultado idempotente necessário.
- Movimentações financeiras.
- Taxas.
- Wallet.
- Ledger.

Uma falha anterior ao commit não deverá deixar efeitos financeiros parciais.

Uma falha posterior ao commit não deverá permitir nova execução.

Não grave a proteção definitiva contra duplicidade apenas depois da confirmação financeira.

Os mecanismos concretos serão refinados na decisão #010B e no design técnico.

##### 8. Classificação dos resultados

Diferencie:

- Resultado financeiro confirmado.
- Rejeição de negócio concluída.
- Requote necessário.
- Falha técnica com rollback comprovado.
- Processamento ativo.
- Resultado de commit incerto.
- Falha de comunicação com resultado desconhecido pelo cliente.

Uma rejeição de negócio concluída deverá possuir resultado estável para aquela confirmação.

Um retry não deverá transformar silenciosamente uma rejeição concluída em uma execução posterior.

Uma falha técnica com rollback comprovado poderá permitir retry controlado da mesma confirmação, desde que a autorização e as demais condições continuem válidas.

Um resultado de commit incerto deverá exigir recuperação do estado durável antes de uma nova tentativa financeira.

Não presuma rollback exclusivamente pela ocorrência de timeout.

##### 9. Ciclo de vida dos requotes

Considere o fluxo:

- I1 recebe Q1.
- O usuário confirma Q1 utilizando K1.
- K1 termina com requote, sem execução financeira.
- O servidor oferece Q2 para I1.
- O usuário confirma Q2 utilizando K2.
- Caso a operação execute, I1 torna-se definitivamente concluída.

Repetir K1 deverá recuperar seu resultado anterior.

K1 não deverá confirmar Q2.

Q2 deverá exigir confirmação explícita.

A substituição de uma estimativa deverá ser coordenada com confirmações concorrentes.

Uma estimativa substituída não deverá permanecer elegível para iniciar outra execução.

Caso uma execução já tenha sido confirmada antes da substituição, o fluxo deverá recuperar seu resultado.

Não permita que uma revisão da negociação produza uma segunda execução da mesma intenção.

##### 10. Alteração de parâmetros

Alterações em:

- Quantidade.
- Orçamento.
- Instrumento.
- Lado da operação.
- Teto financeiro.
- Líquido mínimo.
- Política financeira aplicável.

Deverão exigir nova avaliação e, quando aplicável, nova estimativa e confirmação explícita.

Não altere os parâmetros históricos de uma autorização já registrada.

Avalie como distinguir revisões da mesma intenção de novas intenções independentes.

A modelagem deverá preservar a rastreabilidade sem criar estados ou abstrações desnecessários.

##### 11. Estados conceituais

Durante o design técnico, avalie os seguintes estados candidatos:

- AWAITING_CONFIRMATION.
- PROCESSING.
- REQUOTE_REQUIRED.
- EXECUTED.
- REJECTED.
- EXPIRED.
- SUPERSEDED.
- RESULT_UNKNOWN.

Não presuma que todos pertencem à mesma entidade ou máquina de estados.

Diferencie:

- Estado da intenção.
- Estado da estimativa.
- Estado da confirmação.
- Estado financeiro da ordem.
- Estado de comunicação do cliente.

RESULT_UNKNOWN poderá representar uma condição da interface sem corresponder a um estado financeiro persistido.

Avalie as transições permitidas, estados terminais e condições de recuperação.

Caso exista um estado PROCESSING persistido, defina posteriormente mecanismos seguros para recuperação após queda do processo.

Um timeout isolado não deverá autorizar automaticamente outro executor a assumir a operação.

##### 12. Retenção e expiração

Diferencie:

- Validade da estimativa.
- Validade da autorização.
- Retenção da chave idempotente.
- Retenção da resposta.
- Retenção do resultado de negócio.
- Evidência durável de execução.
- Histórico financeiro.

A remoção de uma resposta em cache não deverá tornar uma intenção executada novamente elegível.

Uma estimativa expirada não deverá apagar ou invalidar uma execução histórica.

Chaves expiradas ou desconhecidas não deverão reabrir autorizações antigas.

Os prazos de retenção permanecerão sujeitos à aprovação posterior.

Avalie persistir as informações necessárias para reconstruir o resultado de negócio sem armazenar indiscriminadamente respostas HTTP, headers ou informações sensíveis.

##### 13. Contratos de API

Durante o design técnico, avalie contratos para:

- Criação de intenção.
- Geração de estimativa.
- Confirmação.
- Requote.
- Consulta de resultado.
- Recuperação de operação.
- Consulta de histórico.

Avalie a utilização do header Idempotency-Key como alternativa candidata.

Defina posteriormente a semântica de:

- Operação concluída.
- Rejeição de negócio.
- Conflito de chave.
- Processamento ativo.
- Estimativa expirada.
- Resultado recuperado.
- Falha técnica.

Não determine antecipadamente endpoints, status HTTP ou formatos definitivos.

Documente os contratos aprovados por meio das especificações correspondentes.

##### 14. Recuperação no front-end

O Next.js deverá conseguir tratar falhas de comunicação sem presumir que a operação financeira falhou.

Considere:

- Estado de processamento.
- Resultado desconhecido.
- Consulta de intenção.
- Retry com a mesma chave.
- Recuperação após atualização da página.
- Recuperação após fechamento da aba.
- Recuperação após perda de conexão.
- Recuperação em outra sessão autenticada.
- Atualização da carteira.
- Atualização do histórico.

Não dependa exclusivamente do estado em memória do Redux.

Avalie estratégias para preservar os identificadores necessários à recuperação.

Não armazene credenciais ou informações financeiras sensíveis desnecessariamente no armazenamento do navegador.

O back-end deverá continuar sendo a fonte de verdade.

Não permita que o fluxo de recuperação gere automaticamente uma nova intenção financeira.

##### 15. Experiência do usuário

A interface deverá distinguir claramente:

- Operação em processamento.
- Operação confirmada.
- Operação rejeitada.
- Requote necessário.
- Falha de comunicação.
- Resultado em verificação.

Em caso de perda de resposta:

- Não informe automaticamente que a compra ou venda falhou.
- Não apresente uma nova confirmação como simples retry da anterior.
- Permita verificar o resultado existente.
- Preserve os identificadores necessários.
- Evite ações acidentais duplicadas.

Considere acessibilidade, gerenciamento de foco, mensagens claras e feedback visual.

A desabilitação temporária do botão deverá melhorar a experiência, mas não substituir as garantias de idempotência do back-end.

##### 16. Segurança

Considere:

- Replays.
- Manipulação de identificadores.
- Acesso a intenções de outros usuários.
- Reutilização indevida de chaves.
- Alteração de payload.
- Enumeração de identificadores.
- Consumo excessivo de armazenamento.
- Geração abusiva de intenções.
- Geração abusiva de estimativas.
- Rate limiting.
- Autenticação.
- Autorização.
- Validação de entrada.

Idempotency Keys não deverão ser tratadas como segredos de autenticação.

A recuperação de resultados deverá verificar a identidade e as permissões do usuário.

Não introduza mecanismos de segurança que substituam a proteção transacional necessária.

##### 17. Observabilidade

Considere métricas, logs estruturados e traces utilizando Datadog para:

- Confirmações recebidas.
- Retries.
- Solicitações duplicadas.
- Resultados recuperados.
- Conflitos de chave.
- Intenções já concluídas.
- Confirmações concorrentes.
- Resultados de commit incertos.
- Requotes.
- Rejeições.
- Falhas de recuperação.
- Tempo de processamento.
- Violações de constraints.

Avalie correlation IDs e trace IDs, diferenciando-os dos identificadores financeiros.

Não utilize identificadores de intenção, execução ou usuário como dimensões de métricas de alta cardinalidade sem justificativa.

Não exponha dados sensíveis desnecessariamente.

A indisponibilidade da telemetria não deverá comprometer as operações financeiras.

##### 18. Estratégia de testes

Utilize TDD nas regras críticas de idempotência.

Considere cenários candidatos:

- Primeira confirmação válida.
- Retry com mesma chave e mesmos parâmetros.
- Mesma chave com parâmetros diferentes.
- Nova chave para intenção concluída.
- Nova intenção com parâmetros iguais.
- Duplo clique.
- Confirmações simultâneas.
- Confirmações em diferentes instâncias.
- Reutilização de estimativa substituída.
- Requote seguido de retry da confirmação antiga.
- Requote seguido de nova confirmação.
- Requotes sucessivos.
- Rejeição de negócio seguida de retry.
- Falha técnica com rollback.
- Perda de resposta após commit.
- Queda do processo antes do commit.
- Queda do processo após commit.
- Recuperação após reinicialização.
- Expiração da autorização.
- Expiração de cache.
- Acesso a intenção de outro usuário.
- Recuperação após atualização da página.
- Recuperação após perda de conexão.
- Ausência de débito duplicado.
- Ausência de taxa duplicada.
- Ausência de lançamentos duplicados no Ledger.

Considere testes unitários, integração, concorrência, contratos e E2E.

Valide as garantias duráveis com PostgreSQL real.

Não utilize exclusivamente mocks para demonstrar proteção contra duplicidade.

##### 19. Documentação

A documentação técnica deverá explicar:

- Idempotência.
- Deduplicação.
- Retry.
- Replay.
- Request Fingerprint.
- Ciclo de vida das intenções.
- Proteção contra duplicidade.
- Persistência.
- Atomicidade.
- Recuperação após falhas.
- Limitações de exactly-once.
- Estratégia de testes.
- Observabilidade.

Considere diagramas de sequência para demonstrar:

- Confirmação bem-sucedida.
- Perda de resposta após commit.
- Confirmações simultâneas.
- Requote.
- Reutilização de chave com payload conflitante.

Esses cenários deverão servir também como evidências técnicas para apresentação do projeto em entrevistas.

##### 20. Decisões pendentes

Permanecem pendentes:

- Formato definitivo da chave.
- Escopo exato de unicidade.
- Estrutura de persistência.
- Retenção de resultados.
- Validade das autorizações.
- Mecanismos de recuperação de processamento.
- Estados definitivos.
- Contratos HTTP.
- Estratégia de locking.
- Nível de isolamento.
- Timeouts.
- Política de retries técnicos.

Esses assuntos deverão ser resolvidos antes da implementação correspondente.

<a id="decision-010b"></a>

## #010B — Concorrência e transações

**Decisão aprovada:** READ COMMITTED, transações curtas, locks pessimistas por conta/intenção em ordem consistente, constraints e retries limitados.

**Justificativa:** Proteger recursos concorrentes com estratégia verificável no banco.

**Invariantes:** Contexto transacional comum; revalidar após locks; sem saldo negativo ou efeitos parciais; sem rede mantendo locks.

**Condições:** Aprovada com validação física e tecnológica.

**Pendências vigentes:** Timeouts, pool, ordem exata de locks, retries e tratamento de commit incerto.

**Dependências:** #010A, #011, #018.

**Refinamentos posteriores:** #018 condiciona Prisma às garantias exigidas.

**Origem:** Anexo `dd93398f-f634-48d4-aff0-00526676ea09/Pasted text.txt`.

### Cláusulas de origem preservadas

Aprovo integralmente a estratégia inicial de transações curtas em PostgreSQL, utilizando READ COMMITTED, coordenação pessimista por conta financeira e intenção em ordem consistente, complementada por atualizações condicionais, constraints e retries técnicos limitados.

A estratégia permanece sujeita à validação da modelagem física, compatibilidade tecnológica e testes reais de concorrência.

##### 1. Estratégia transacional aprovada

Considere como direção inicial:

- PostgreSQL como fonte de verdade financeira.
- Transações curtas.
- READ COMMITTED.
- Pessimistic Locking.
- Coordenação financeira por conta.
- Coordenação das intenções de negociação.
- SELECT FOR UPDATE, quando aplicável.
- Atualizações condicionais.
- Unique Constraints.
- Integridade referencial.
- Restrições de não negatividade.
- Ordem consistente de aquisição de locks.
- Retries técnicos limitados.
- Atomicidade dos efeitos financeiros.

Não introduza inicialmente:

- Locks distribuídos.
- Redis como garantia de concorrência financeira.
- Microserviços.
- Filas obrigatórias no caminho financeiro.
- Transações distribuídas.
- Lock global do produto.

Esses mecanismos poderão ser avaliados futuramente caso existam requisitos concretos que os justifiquem.

##### 2. Invariantes financeiras

O sistema deverá garantir:

- Nenhuma conta possui saldo BRL negativo.
- Nenhuma posição possui quantidade negativa.
- Nenhuma compra excede os recursos disponíveis.
- Nenhuma venda excede a quantidade disponível.
- Nenhuma intenção produz mais de uma execução financeira confirmada.
- Nenhuma conta recebe mais de um crédito virtual inicial.
- Nenhuma taxa é cobrada indevidamente.
- Nenhuma execução produz efeitos financeiros parciais.
- Nenhum lançamento obrigatório fica ausente de uma operação confirmada.
- Nenhuma operação viola as condições financeiras autorizadas.
- Carteira e Ledger permanecem reconciliáveis.

Essas garantias deverão resistir a operações concorrentes e múltiplas instâncias da aplicação.

##### 3. Coordenação por conta financeira

Avalie a utilização de uma linha durável de coordenação financeira por conta.

Essa linha deverá permitir:

- Coordenação entre compras.
- Coordenação entre vendas.
- Coordenação entre compras e vendas.
- Coordenação da concessão inicial.
- Proteção dos recursos financeiros.
- Coordenação de futuras alterações financeiras autorizadas.

A linha de coordenação não representa necessariamente uma reserva financeira.

Não determine antecipadamente sua estrutura física.

Todas as operações capazes de modificar recursos financeiros deverão respeitar o protocolo aprovado.

Um lock não deverá ser considerado proteção suficiente contra caminhos de código que ignorem esse protocolo.

Contas independentes deverão poder realizar operações em paralelo, respeitando as demais invariantes globais.

##### 4. Inicialização segura

Considere situações em que os registros financeiros ainda não existem.

SELECT FOR UPDATE sobre uma consulta que não encontra registros não garante exclusividade sobre uma futura inserção.

Avalie:

- Inicialização da conta financeira.
- Criação concorrente.
- Unique Constraints.
- Inserções condicionais.
- Integridade referencial.
- Concessão única de crédito inicial.
- Recuperação após falhas.

A concessão inicial deverá ser confirmada atomicamente com os registros financeiros e lançamentos obrigatórios correspondentes.

##### 5. Coordenação das intenções

Confirmações, substituições de estimativas e revisões deverão compartilhar um protocolo consistente de proteção da intenção.

Garanta que:

- Uma intenção concluída não execute novamente.
- Uma estimativa substituída não inicie indevidamente outra execução.
- Uma confirmação concorrente não duplique efeitos financeiros.
- Uma revisão concorrente não invalide silenciosamente uma execução já confirmada.
- Uma nova estimativa não constitua autorização automática.
- Retries preservem a identidade da confirmação original.

Considere todas as regras aprovadas na decisão #010A.

##### 6. Ordem de aquisição de locks

Defina posteriormente uma ordem global e consistente de aquisição de locks.

Considere recursos relacionados a:

- Intenção.
- Conta financeira.
- Confirmação.
- Carteira.
- Posições.
- Registros contábeis.
- Índices e constraints.
- Outros recursos compartilhados.

Avalie a interação entre operações que precisam de diferentes subconjuntos desses recursos.

Não determine a ordem física definitiva antes da modelagem.

A estratégia deverá reduzir a ocorrência de deadlocks sem presumir que eles possam ser completamente eliminados.

Não prometa justiça FIFO na aquisição de locks.

##### 7. Contexto transacional compartilhado

Os módulos envolvidos nos efeitos financeiros de uma execução deverão participar do mesmo contexto transacional.

Considere:

- Trading.
- Execution.
- Wallet.
- Ledger.
- Fees.
- Idempotency.

Não permita commits financeiros independentes entre esses módulos quando fizerem parte da mesma execução.

Durante o design técnico, avalie:

- Transaction Context.
- Transaction Manager.
- Unit of Work.
- Repositórios transacionais.
- Dependency Inversion.
- Adapters de persistência.

Esses conceitos são candidatos arquiteturais, não uma determinação antecipada de classes ou interfaces.

Evite abstrações genéricas sem necessidade concreta.

O domínio financeiro não deverá depender diretamente dos detalhes transacionais do Prisma.

##### 8. Fluxo transacional

Considere conceitualmente:

1. Receber a confirmação autenticada.
2. Identificar a intenção e sua autorização.
3. Obter as referências externas necessárias fora da transação.
4. Iniciar uma transação curta.
5. Adquirir os locks necessários.
6. Recuperar eventual resultado financeiro já existente.
7. Validar a intenção e a estimativa vigente.
8. Ler os recursos financeiros protegidos.
9. Revalidar cotação, autorização, liquidez e limites.
10. Calcular ou validar os componentes financeiros definitivos.
11. Aplicar atualizações condicionais.
12. Registrar a execução.
13. Registrar movimentações e lançamentos contábeis.
14. Registrar a evidência idempotente necessária.
15. Confirmar atomicamente a transação.
16. Retornar o resultado financeiro.

Refine a ordem definitiva durante o design técnico.

Uma recuperação de resultado existente não deverá recalcular uma execução histórica.

Avalie caminhos de recuperação que não dependam da disponibilidade atual do provedor de mercado.

##### 9. Chamadas externas e duração das transações

Não mantenha locks financeiros enquanto aguarda:

- APIs de mercado.
- Serviços externos.
- Datadog.
- Google Analytics.
- Serviços de notificações.
- Outras operações de rede não essenciais à transação.

Minimize a duração das transações.

Avalie:

- Tempo de aquisição de locks.
- Duração da transação.
- Timeout de comando.
- Lock timeout.
- Orçamento temporal total.
- Pool de conexões.
- Contenção.
- Recursos computacionais.

Os limites numéricos serão definidos posteriormente.

##### 10. Revalidação após espera por locks

Uma condição válida antes do início da transação pode deixar de ser válida durante a espera.

Após adquirir os locks necessários, reavalie:

- Saldo BRL.
- Quantidade disponível.
- Freshness.
- Liquidez.
- Tolerância.
- Teto financeiro.
- Líquido mínimo.
- Autorização.
- Estimativa vigente.
- Limites operacionais.
- Política tarifária.
- Estado da intenção.

Não utilize automaticamente uma cotação antiga apenas porque ela era válida quando a requisição começou.

Caso a obtenção de uma nova referência exija acesso externo, não mantenha desnecessariamente a transação aberta durante essa comunicação.

Defina posteriormente uma estratégia segura de encerramento, nova avaliação ou retry, respeitando as condições autorizadas.

##### 11. Atualizações condicionais

Avalie atualizações que garantam diretamente condições financeiras relevantes.

Considere exemplos conceituais:

- Debitar BRL somente quando o saldo for suficiente.
- Debitar criptoativos somente quando a quantidade for suficiente.
- Atualizar estados somente quando a transição for válida.
- Registrar uma execução somente quando a intenção ainda for elegível.

Verifique o resultado efetivo das atualizações.

Uma atualização que não afete os registros esperados deverá receber tratamento explícito.

Não dependa exclusivamente de uma leitura anterior para garantir que a condição permanece válida.

##### 12. Constraints e integridade do banco

Avalie:

- Primary Keys.
- Foreign Keys.
- Unique Constraints.
- Check Constraints.
- Restrições de não negatividade.
- Unicidade de execução por intenção.
- Unicidade da concessão inicial.
- Escopo de unicidade das chaves idempotentes.

Não utilize apenas validações na camada de aplicação quando uma invariante puder receber proteção complementar no banco.

Diferencie invariantes por linha de invariantes entre múltiplos registros.

A reconciliação contábil por moeda ou ativo não deverá ser considerada garantida exclusivamente por CHECK Constraints individuais.

A estratégia correspondente será refinada na decisão #011 sobre Ledger.

##### 13. Deadlocks e falhas transitórias

Considere:

- Deadlocks.
- Lock timeout.
- Statement timeout.
- Conflitos de concorrência.
- Falhas transitórias.
- Falhas de conexão.
- Rollback comprovado.
- Resultado de commit incerto.

Classifique os erros explicitamente.

Não trate todas as exceções como passíveis de retry.

Avalie os códigos de erro relevantes do PostgreSQL e os respectivos comportamentos da versão adotada do Prisma.

A política deverá diferenciar falhas técnicas transitórias de rejeições de negócio.

##### 14. Política de retries técnicos

Retries financeiros automáticos deverão ser:

- Limitados.
- Controlados.
- Rastreáveis.
- Aplicáveis somente a falhas transitórias elegíveis.
- Compatíveis com o orçamento temporal.
- Condicionados à certeza de rollback ou à recuperação segura do estado durável.

Cada retry deverá reexecutar a transação inteira quando necessário.

Preserve:

- Intent ID.
- Quote ID.
- Idempotency Key.
- Parâmetros autorizados.
- Identidade da confirmação.

Reavalie todas as condições financeiras e temporais relevantes.

Não utilize retries automáticos para transformar rejeições de negócio concluídas em novas execuções.

Não presuma rollback pela simples ocorrência de timeout.

Avalie backoff e jitter quando justificados.

Os números máximos de retries e tempos de espera continuam pendentes.

##### 15. Resultado de commit incerto

Caso não seja possível determinar se a transação foi confirmada:

- Não presuma sucesso.
- Não presuma rollback.
- Não inicie automaticamente outra execução.
- Consulte o estado durável.
- Utilize a proteção idempotente aprovada.
- Recupere eventual resultado financeiro existente.

O front-end deverá continuar distinguindo falha de comunicação de falha financeira.

##### 16. Integração com NestJS e Prisma

Durante o design técnico, avalie:

- Transações interativas.
- Configuração de isolamento.
- Suporte a locks explícitos.
- Consultas parametrizadas.
- Atualizações condicionais.
- Tratamento de erros.
- Timeouts.
- Pool de conexões.
- Propagação do contexto transacional.
- Compatibilidade com a arquitetura modular.

Caso consultas SQL específicas sejam necessárias, utilize mecanismos seguros e parametrizados.

Não construa comandos SQL a partir de concatenação insegura de entradas externas.

Valide o comportamento da versão efetivamente selecionada do Prisma.

Não presuma compatibilidade apenas com base na documentação geral.

##### 17. Escalabilidade e contenção

A coordenação pessimista por conta é aprovada como estratégia inicial.

Considere suas limitações:

- Serialização de alterações financeiras dentro da mesma conta.
- Possibilidade de espera entre operações de ativos diferentes.
- Contenção sob alta frequência de operações.
- Dependência de transações curtas.

Não implemente locking mais granular antes de identificar necessidade concreta.

Avalie métricas de contenção para justificar futuras evoluções.

Considere especialmente, na modelagem do Ledger, o risco de introduzir contas internas compartilhadas que se tornem gargalos globais de escrita.

Não permita que uma otimização comprometa a reconciliação ou as invariantes contábeis.

##### 18. Observabilidade

Considere métricas, logs estruturados e traces utilizando Datadog para:

- Tempo de espera por locks.
- Duração de transações.
- Contenção.
- Deadlocks.
- Lock timeouts.
- Transaction timeouts.
- Retries técnicos.
- Rollbacks.
- Violações de constraints.
- Atualizações condicionais rejeitadas.
- Falhas de concorrência.
- Resultados de commit incertos.
- Operações bloqueadas por expiração da referência.
- Saturação do pool de conexões.

Não utilize identificadores financeiros individuais como dimensões de alta cardinalidade sem justificativa.

A indisponibilidade da telemetria não deverá comprometer a integridade financeira.

##### 19. Estratégia de testes

Utilize TDD para as invariantes financeiras e testes de integração com PostgreSQL real para validar as garantias transacionais.

Considere cenários candidatos:

- Duas compras concorrentes disputando saldo.
- Duas vendas concorrentes disputando quantidade.
- Compra e venda concorrentes.
- Confirmações simultâneas da mesma intenção.
- Confirmações com chaves diferentes para a mesma intenção.
- Confirmação concorrente com substituição de estimativa.
- Concessão inicial concorrente.
- Inicialização concorrente de registros inexistentes.
- Atualização condicional rejeitada.
- Violação de constraint.
- Rollback após falha parcial.
- Deadlock.
- Retry após rollback comprovado.
- Lock timeout.
- Expiração de cotação durante espera por lock.
- Expiração de autorização durante processamento.
- Perda de resposta após commit.
- Resultado de commit incerto.
- Operações em contas independentes.
- Ausência de saldo negativo.
- Ausência de quantidade negativa.
- Ausência de execução duplicada.
- Reconciliação após operações concorrentes.

Utilize conexões independentes e mecanismos controlados de sincronização para reproduzir disputas.

Evite depender exclusivamente de delays arbitrários para provocar race conditions.

Não utilize somente mocks para comprovar garantias de locking, isolamento, constraints ou atomicidade.

Considere testes com múltiplas instâncias do back-end.

##### 20. Documentação

A documentação técnica deverá explicar:

- ACID.
- MVCC.
- Níveis de isolamento.
- Justificativa de READ COMMITTED.
- Pessimistic Locking.
- Coordenação por conta.
- Ordem de aquisição de locks.
- Atualizações condicionais.
- Constraints.
- Deadlocks.
- Retries.
- Contexto transacional.
- Recuperação de falhas.
- Limitações de escalabilidade.
- Estratégia de testes.
- Observabilidade.

Considere ADRs e diagramas de sequência para registrar as decisões arquiteturais.

As evidências de testes de concorrência deverão integrar o material técnico de apresentação do projeto.

##### 21. Decisões pendentes

Permanecem pendentes:

- Modelagem física da conta financeira.
- Ordem definitiva de aquisição de locks.
- Estrutura de persistência.
- Versão do Prisma.
- Estratégia concreta de contexto transacional.
- Lock timeout.
- Statement timeout.
- Transaction timeout.
- Orçamento temporal.
- Política numérica de retries.
- Configuração do pool de conexões.
- Mecanismos definitivos de reconciliação.

Esses parâmetros deverão ser aprovados antes da implementação das funcionalidades correspondentes.

<a id="decision-011"></a>

## #011 — Ledger e contrapartidas

**Decisão aprovada:** Ledger de partidas dobradas, Wallet materializada atomicamente e contas técnicas de emissão, negociação e comissões.

**Justificativa:** Rastreabilidade e reconstrução independente dos movimentos.

**Invariantes:** Equilíbrio exato por ativo/moeda; lançamentos confirmados imutáveis; correção por novos lançamentos autorizados.

**Condições:** Aprovada; não compensar unidades de ativos diferentes entre si.

**Pendências vigentes:** Plano físico, postagem, constraints multirregistro, reconciliação, retenção e correções.

**Dependências:** #004, #009C, #010A/#010B.

**Refinamentos posteriores:** #012A separa custo de aquisição; #012B/#013 não lançam reavaliação no Ledger.

**Origem:** Anexo `61cdf1c6-3be6-455c-8055-67989254d179/Pasted text.txt`.

### Cláusulas de origem preservadas

Aprovo integralmente a direção de Ledger de partidas dobradas como fonte de verdade dos movimentos contabilizados, Wallet com saldos materializados atomicamente e contrapartidas técnicas explícitas de emissão, negociação e comissões virtuais.

Aprovo o equilíbrio independente por moeda ou ativo, a imutabilidade dos lançamentos confirmados e as correções exclusivamente por novos lançamentos autorizados.

##### 1. Arquitetura financeira aprovada

Considere:

- Double-entry bookkeeping.
- Ledger como fonte de verdade dos movimentos contabilizados.
- Wallet com saldos materializados.
- Atualização síncrona e atômica.
- Histórico append-only.
- Lançamentos confirmados imutáveis.
- Contrapartidas contábeis explícitas.
- Reconciliação por moeda ou ativo.
- Rastreabilidade.
- Auditoria.
- PostgreSQL.

Wallet e Ledger deverão permanecer no mesmo contexto financeiro, com responsabilidades internas claramente separadas.

Não introduza inicialmente:

- Microserviço independente de Ledger.
- Transações distribuídas.
- Eventual consistency para saldos financeiros essenciais.
- Event Sourcing completo para toda a aplicação.
- Mensageria obrigatória no caminho contábil.
- Infraestrutura contábil genérica sem necessidade concreta.

##### 2. Vocabulário do domínio

Mantenha conceitualmente separados:

- Ledger.
- Journal.
- Journal Entry.
- Ledger Entry.
- Chart of Accounts.
- Account.
- Wallet.
- Balance.
- Available Balance.
- Financial Movement.
- Order.
- Execution.
- Accounting Transaction.
- Reconciliation.
- Reversal.
- Audit Trail.

Esses conceitos não representam uma determinação antecipada de classes, entidades, tabelas ou módulos independentes.

Defina posteriormente o vocabulário oficial do domínio e justifique as abstrações utilizadas.

##### 3. Plano de contas conceitual

Aprovo como direção inicial as seguintes categorias:

Direitos virtuais dos usuários:

- Natureza credora.
- Representação dos recursos pertencentes aos usuários dentro da simulação.
- Separação por moeda ou ativo.

Concessão de capital virtual:

- Natureza devedora.
- Identificação da origem do crédito inicial.
- Denominação em BRL.

Contrapartidas de negociação:

- Contas técnicas de compensação.
- Separação por moeda ou ativo.
- Possibilidade de apresentar saldos devedores ou credores conforme sua finalidade.

Comissões simuladas:

- Natureza credora.
- Denominação em BRL.
- Identificação das taxas virtualmente cobradas.

Essas categorias não representam custódia, liquidez real, depósitos bancários, obrigações reais de resgate ou receitas monetárias efetivamente recebidas.

##### 4. Equilíbrio contábil

Cada evento contabilizado deverá possuir equilíbrio entre débitos e créditos.

O equilíbrio deverá ser garantido independentemente por unidade:

- BRL.
- BTC.
- ETH.
- SOL.
- XRP.
- USDT.

Nunca some unidades diferentes para demonstrar equilíbrio contábil.

Não utilize conversões de mercado para compensar diferenças entre lançamentos de unidades distintas.

Considere que uma execução poderá produzir múltiplos lançamentos em diferentes unidades, pertencentes ao mesmo evento financeiro atômico.

##### 5. Natureza das contas

Diferencie:

- Contas de natureza devedora.
- Contas de natureza credora.
- Contas técnicas de compensação.
- Contas de direitos virtuais dos usuários.

Para as contas de direitos virtuais dos usuários, considere:

Saldo = créditos − débitos.

Não confunda débito contábil com redução universal de saldo.

As restrições de não negatividade deverão proteger os recursos utilizáveis dos usuários.

Não aplique indiscriminadamente essas mesmas restrições às contas técnicas internas.

##### 6. Concessão de crédito inicial

O crédito inicial aprovado permanece em R$ 10.000,00 por conta.

Sua contabilização deverá identificar:

- Conta financeira beneficiada.
- Valor concedido.
- Moeda.
- Contrapartida de emissão.
- Política aplicável.
- Identificação do evento.
- Informações de auditoria.

A concessão deverá:

- Ser única por conta.
- Ser idempotente.
- Ser atômica.
- Possuir proteção no PostgreSQL.
- Ser reconciliável.

O crédito inicial representa capital virtual concedido, não lucro de negociação.

##### 7. Contabilização das compras

Uma compra deverá representar contabilmente:

- Redução dos direitos virtuais em BRL.
- Contrapartida do valor bruto da negociação em BRL.
- Aumento dos direitos virtuais no criptoativo adquirido.
- Contrapartida da quantidade adquirida.
- Cobrança da taxa em BRL.
- Contrapartida de comissão simulada.

Principal e taxa deverão integrar o mesmo evento financeiro atômico.

A Wallet deverá refletir exatamente:

- Débito total em BRL.
- Quantidade adquirida.

Utilize os componentes financeiros previamente calculados pelo domínio.

Não recalcule independentemente o bruto ou a taxa no Ledger.

##### 8. Contabilização das vendas

Uma venda deverá representar contabilmente:

- Redução dos direitos virtuais no criptoativo vendido.
- Contrapartida da quantidade vendida.
- Aumento dos direitos virtuais em BRL correspondente ao bruto.
- Contrapartida da negociação em BRL.
- Cobrança da taxa em BRL.
- Contrapartida de comissão simulada.

Principal e taxa deverão integrar a mesma confirmação atômica.

A Wallet deverá refletir:

- Redução integral da quantidade vendida.
- Crédito líquido em BRL.

Não exija saldo BRL anterior exclusivamente para pagamento da taxa de venda.

##### 9. Journal Entry e lançamentos

Avalie um modelo conceitual no qual um evento financeiro possui um agrupamento de lançamentos relacionados.

Considere preservar:

- Identificação do evento contábil.
- Tipo do evento.
- Identificação da execução, quando aplicável.
- Identificação da conta financeira.
- Identificação das contas contábeis.
- Moeda ou ativo.
- Valor.
- Lado contábil.
- Política financeira utilizada.
- Data de contabilização.
- Referências de auditoria.
- Vínculo com eventos originais em eventuais correções.

Cada lançamento deverá possuir unidade e significado inequívocos.

Evite representar a mesma movimentação financeira por registros redundantes sem finalidade definida.

##### 10. Postagem contábil controlada

Avalie uma operação de postagem contábil que valide o conjunto completo de lançamentos.

Antes da confirmação, verifique:

- Existência e elegibilidade das contas.
- Compatibilidade das unidades.
- Valores positivos dos lançamentos.
- Lados contábeis válidos.
- Equilíbrio por moeda ou ativo.
- Identidade do evento.
- Unicidade da contabilização.
- Componentes financeiros autorizados.
- Integridade referencial.
- Consistência com a Wallet.

Quando uma taxa contabilizada for zero, não exija um lançamento artificial de valor zero apenas para representar sua existência.

A execução deverá preservar a informação de que a taxa aplicada resultou em zero.

Avalie mecanismos de proteção no PostgreSQL para garantir invariantes entre múltiplas linhas, incluindo alternativas como operações controladas de postagem e verificações transacionais.

Não determine antecipadamente a utilização de triggers, stored procedures ou outras implementações específicas.

##### 11. Saldos materializados

A Wallet deverá manter saldos materializados para consultas e validações operacionais eficientes.

Os saldos deverão ser atualizados na mesma transação dos lançamentos correspondentes.

Não introduza uma projeção assíncrona para os saldos financeiros utilizados na autorização das operações do MVP.

Diferencie:

- Saldo contábil.
- Saldo materializado.
- Saldo disponível.
- Quantidade disponível.
- Restrições operacionais.

Estimativas continuam sem reservar recursos.

No MVP, saldo disponível e contábil poderão coincidir quando não existirem restrições adicionais.

Essa coincidência não deverá eliminar a distinção conceitual.

##### 12. Reconstrução de saldos

O sistema deverá preservar informações suficientes para permitir reconstrução determinística dos saldos contabilizados a partir do Ledger.

Avalie posteriormente mecanismos para:

- Recalcular saldos.
- Comparar saldos reconstruídos e materializados.
- Verificar integridade histórica.
- Reconstruir projeções em ambiente controlado.
- Identificar eventos ausentes ou duplicados.
- Produzir evidências de auditoria.

Não implemente reconstrução automática destrutiva em produção.

Uma reconstrução operacional deverá considerar autorização, consistência de leitura, concorrência e preservação de evidências.

##### 13. Contas internas e contenção

Avalie alternativas de organização das contas técnicas:

- Contas internas compartilhadas.
- Subcontas técnicas por conta financeira.
- Consolidação por categoria.
- Contas internas sem acumuladores globais materializados a cada execução.

Priorize uma estratégia que preserve a correção contábil e evite contenção global desnecessária.

Considere a política de coordenação por conta aprovada na decisão #010B.

Não permita que todas as operações do produto dependam desnecessariamente do lock de uma única linha de saldo interno.

A modelagem física definitiva deverá ser justificada e validada por testes.

##### 14. Imutabilidade

Lançamentos financeiros confirmados deverão ser tratados como append-only.

Não permita sua edição ou exclusão pelos fluxos normais da aplicação.

Avalie mecanismos complementares:

- Permissões de banco.
- Restrições.
- Separação de responsabilidades.
- Operações controladas.
- Auditoria.
- Testes de integridade.

Não afirme que privilégios administrativos irrestritos tornam alterações tecnicamente impossíveis.

Documente os limites das garantias de imutabilidade.

##### 15. Correções e estornos

Correções financeiras deverão utilizar novos eventos autorizados e rastreáveis.

Considere:

- Lançamentos compensatórios.
- Referência ao evento original.
- Motivo da correção.
- Identidade do responsável autorizado.
- Informações temporais.
- Impactos na Wallet.
- Impactos contábeis.
- Impactos sobre operações posteriores.

Uma correção não deverá apagar ou reescrever o histórico original.

Não implemente inicialmente uma funcionalidade de desfazer negociação para usuários.

Não execute estornos cegamente quando eles puderem produzir saldo negativo, quantidade negativa ou outras inconsistências.

O fluxo operacional de correções e suas autorizações deverá ser especificado separadamente antes de disponibilização.

##### 16. Reconciliação financeira

A reconciliação deverá considerar:

- Ledger.
- Wallet.
- Execuções.
- Valores brutos.
- Taxas.
- Débitos totais.
- Créditos líquidos.
- Contrapartidas.
- Equilíbrio por unidade.

Considere os seguintes níveis de verificação:

- Equilíbrio de cada evento contábil.
- Consistência entre execução e lançamentos.
- Consistência entre Ledger e Wallet.
- Consistência dos saldos por conta e unidade.
- Consistência da concessão de capital virtual.
- Ausência de contabilização duplicada.

As comparações deverão utilizar um ponto consistente de leitura.

Não compare indiscriminadamente consultas executadas em momentos diferentes durante operações concorrentes.

Avalie posteriormente a periodicidade e os mecanismos de reconciliação operacional.

##### 17. Tratamento de divergências

Quando uma inconsistência financeira for detectada:

- Preserve as evidências.
- Identifique os recursos afetados.
- Registre a ocorrência.
- Permita investigação.
- Avalie bloqueio das operações financeiras afetadas.
- Preserve funcionalidades não comprometidas quando possível.

Não crie automaticamente lançamentos de ajuste apenas para eliminar diferenças.

Não altere saldos para mascarar inconsistências.

Qualquer correção deverá seguir uma política explícita e autorizada.

##### 18. Atomicidade e idempotência

Os seguintes efeitos deverão compartilhar o contexto transacional necessário:

- Ordem.
- Execução.
- Taxa.
- Movimentações.
- Journal Entry.
- Ledger Entries.
- Atualização dos saldos.
- Evidência idempotente.

Uma falha anterior ao commit deverá impedir efeitos financeiros parciais.

Uma falha posterior ao commit não deverá produzir nova contabilização.

Utilize constraints e coordenação transacional para impedir:

- Concessão inicial duplicada.
- Contabilização duplicada.
- Execução duplicada.
- Cobrança duplicada.

Preserve as decisões #010A e #010B.

##### 19. Histórico financeiro e rastreabilidade

O sistema deverá permitir relacionar:

- Intenção original.
- Estimativa confirmada.
- Autorização.
- Ordem.
- Execução.
- Referência de mercado.
- Políticas financeiras.
- Movimentação.
- Evento contábil.
- Lançamentos.
- Efeitos no saldo.

O Ledger deverá ser a fonte de verdade dos movimentos contabilizados.

Não transforme o Ledger na única fonte de verdade de todas as informações do produto.

Os registros dos respectivos contextos deverão preservar suas responsabilidades.

##### 20. Segurança

Considere:

- Autenticação.
- Autorização.
- Isolamento dos dados dos usuários.
- Controle de acesso aos registros contábeis.
- Manipulação de identificadores.
- Integridade referencial.
- Operações financeiras não autorizadas.
- Alterações indevidas.
- Exclusões indevidas.
- Contabilização duplicada.
- Acesso administrativo.

O histórico financeiro interno não deverá ser indiscriminadamente exposto nas APIs públicas.

A interface do usuário deverá apresentar informações adequadas à sua finalidade, sem revelar dados de outras contas ou detalhes internos desnecessários.

##### 21. Observabilidade

Considere futuramente métricas, logs estruturados e traces utilizando Datadog para:

- Eventos contabilizados.
- Falhas de postagem.
- Tentativas de contabilização duplicada.
- Eventos desequilibrados.
- Falhas de integridade.
- Divergências entre Wallet e Ledger.
- Falhas de reconciliação.
- Duração da reconciliação.
- Contenção em contas internas.
- Rollbacks.
- Violações de constraints.
- Tentativas de alteração indevida.

Diferencie observabilidade de auditoria financeira.

O Datadog não deverá ser a fonte definitiva do histórico contábil.

A indisponibilidade da telemetria não deverá comprometer a execução financeira.

##### 22. Estratégia de testes

Utilize TDD para as invariantes financeiras e contábeis.

Considere cenários candidatos:

- Crédito inicial balanceado.
- Crédito inicial duplicado.
- Compra balanceada em BRL.
- Compra balanceada no criptoativo.
- Venda balanceada em BRL.
- Venda balanceada no criptoativo.
- Taxa de compra.
- Taxa de venda.
- Taxa contabilizada igual a zero.
- Evento com lançamento ausente.
- Evento desequilibrado.
- Unidade incompatível.
- Lançamento inválido.
- Contabilização duplicada.
- Tentativa de alteração de lançamento confirmado.
- Tentativa de exclusão indevida.
- Rollback durante postagem.
- Operações concorrentes.
- Reconstrução de saldos.
- Reconciliação bem-sucedida.
- Divergência entre Ledger e Wallet.
- Inconsistência entre execução e lançamentos.
- Estorno conceitualmente válido.
- Estorno incompatível com os recursos disponíveis.

Considere property-based testing para verificar:

- Equilíbrio independente por unidade.
- Ausência de criação indevida de recursos do usuário.
- Consistência entre os componentes financeiros.
- Correspondência entre saldos derivados e materializados.
- Ausência de contabilização duplicada.
- Preservação do histórico confirmado.

Valide as garantias transacionais utilizando PostgreSQL real.

##### 23. Documentação

A documentação técnica deverá explicar:

- Plano de contas.
- Natureza das contas.
- Partidas dobradas.
- Contrapartidas.
- Emissão de capital virtual.
- Contabilização de compras.
- Contabilização de vendas.
- Contabilização de taxas.
- Wallet e Ledger.
- Saldos materializados.
- Reconciliação.
- Imutabilidade.
- Correções.
- Atomicidade.
- Idempotência.
- Concorrência.
- Estratégia de testes.
- Limitações do modelo.

Considere diagramas de sequência, diagramas de domínio e ADRs.

Prepare futuramente exemplos demonstráveis de lançamentos e reconciliação para a apresentação técnica do projeto.

##### 24. Decisões pendentes

Permanecem pendentes:

- Modelagem física das contas.
- Estrutura definitiva de Journal e Ledger.
- Mecanismo de postagem.
- Constraints entre múltiplos registros.
- Estratégia física de saldos materializados.
- Organização das contrapartidas internas.
- Periodicidade da reconciliação.
- Política operacional de correções.
- Escalas contábeis definitivas.
- Estratégia de retenção.
- Mecanismos de reconstrução.

Essas decisões deverão ser detalhadas e aprovadas antes da implementação correspondente.

<a id="decision-012a"></a>

## #012A — Custo de aquisição e resultado realizado

**Decisão aprovada:** Média ponderada móvel, taxa de compra no custo, líquido de venda menos custo proporcional; HALF_EVEN parcial e baixa integral final.

**Justificativa:** Conservar custo e explicar resultados de posições parciais.

**Invariantes:** Custo alocado + remanescente conserva custo; encerramento zera custo; sem dupla dedução de taxas.

**Condições:** Aprovada; materialização atômica e reconstrução determinística.

**Pendências vigentes:** Escalas, ordenação financeira, projeções, reconstrução e correções.

**Dependências:** #009C, #010B, #011.

**Refinamentos posteriores:** #012B define não realizado; #013 retorno patrimonial.

**Origem:** Anexo `671a53e8-7c7b-4b12-9429-f7ef86294120/Pasted text.txt`.

### Cláusulas de origem preservadas

Aprovo integralmente a recomendação de média ponderada móvel, com taxas de compra incorporadas ao custo de aquisição, resultado realizado calculado pelo crédito líquido da venda menos o custo proporcional alocado, ROUND_HALF_EVEN nas vendas parciais da posição e baixa integral do custo remanescente no encerramento.

Aprovo a materialização atômica dos dados necessários e sua reconstrução determinística a partir das operações históricas.

##### 1. Metodologia aprovada

O MVP deverá utilizar:

- Média ponderada móvel.
- Custo de aquisição incluindo taxas de compra.
- Receita líquida de venda considerando taxas.
- Alocação proporcional do custo.
- Resultado realizado por venda.
- Resultado realizado acumulado.
- Preservação do custo remanescente.
- Baixa integral do custo no encerramento da posição.
- Aritmética decimal.
- Políticas versionadas.
- Rastreabilidade.
- Reconciliação.

Não implemente inicialmente:

- FIFO.
- LIFO.
- Identificação específica de lotes.
- Seleção de lotes pelo usuário.
- Metodologias fiscais.
- Tributação real.

O CryptoExchange permanece um simulador educacional.

##### 2. Separação conceitual

Mantenha claramente separados:

- Preço de referência.
- Preço efetivo de execução.
- Preço médio de execução.
- Custo de aquisição.
- Custo médio de aquisição.
- Custo remanescente.
- Custo alocado.
- Receita bruta.
- Receita líquida.
- Resultado realizado.
- Resultado não realizado.
- Valorização patrimonial.
- Rentabilidade.

Não utilize preço médio de execução e custo médio de aquisição como sinônimos.

Documente a metodologia de cada informação apresentada.

##### 3. Modelagem conceitual

Durante o design técnico, avalie os seguintes conceitos candidatos:

- Position.
- CostBasis.
- AverageAcquisitionCost.
- RemainingCost.
- AllocatedCost.
- RealizedPnL.
- CostAllocationPolicy.
- PositionLifecycle.
- PortfolioProjection.

Esses conceitos não representam determinação antecipada de entidades, tabelas, classes ou Value Objects.

Justifique as abstrações adotadas.

Evite duplicar informações deriváveis sem necessidade concreta.

##### 4. Custo de aquisição nas compras

Para cada compra confirmada:

Novo custo = custo remanescente anterior + débito total contabilizado.

Nova quantidade = quantidade anterior + quantidade adquirida.

O débito total contabilizado deverá incluir:

- Valor bruto.
- Taxa de compra.

O custo médio poderá ser derivado por:

Custo médio = custo remanescente ÷ quantidade remanescente.

Não utilize um preço médio arredondado para apresentação como fonte definitiva para cálculos posteriores.

Utilize os componentes financeiros efetivamente contabilizados.

Não recalcule independentemente taxas ou valores brutos.

##### 5. Alocação de custo nas vendas

Para vendas de parte da posição:

Custo proporcional teórico = custo remanescente anterior × quantidade vendida ÷ quantidade anterior.

O custo alocado deverá ser quantizado utilizando ROUND_HALF_EVEN, conforme a escala de custo posteriormente aprovada.

Custo remanescente = custo anterior − custo alocado.

Resultado realizado = crédito líquido contabilizado − custo alocado.

A quantidade da posição deverá ser reduzida pela quantidade efetivamente vendida.

Não utilize o preço da venda para redefinir diretamente o custo de aquisição.

Diferencie venda de parte de uma posição de execução parcial de uma ordem.

A execução parcial de ordens continua fora do MVP.

##### 6. Conservação do custo de aquisição

Garanta a seguinte invariante em todas as vendas:

Custo anterior = custo alocado + custo remanescente.

Considere:

- Vendas sucessivas.
- Divisões não exatas.
- Resíduos monetários.
- Quantização.
- Valores muito pequenos.
- Encerramento de posições.

Não permita que aproximações sucessivas criem ou eliminem indevidamente custos contabilizados.

O custo remanescente deverá permanecer não negativo.

O custo alocado não deverá ultrapassar o custo anteriormente disponível na posição.

##### 7. Encerramento integral

Quando a quantidade vendida corresponder integralmente à quantidade remanescente:

- Aloque todo o custo remanescente.
- Zere a quantidade.
- Zere o custo remanescente.
- Represente o custo médio atual como não aplicável.
- Preserve o resultado realizado.
- Preserve o histórico.
- Preserve as evidências financeiras.

Não realize uma nova aproximação proporcional quando for possível baixar diretamente todo o custo remanescente.

Não permita divisão por zero.

Uma posição encerrada não deverá manter custo de aquisição órfão.

##### 8. Nova aquisição após encerramento

Uma compra posterior ao encerramento integral deverá iniciar uma nova base de custo.

O resultado realizado de operações anteriores deverá permanecer preservado.

Não utilize lucros ou prejuízos históricos para modificar o custo de aquisição de uma nova posição.

Avalie posteriormente a necessidade de identificar ciclos de abertura e encerramento de posições.

Não introduza uma entidade adicional exclusivamente para representar ciclos sem benefício demonstrável.

##### 9. Taxas e prevenção de dupla contabilização

As taxas de compra deverão ser incorporadas ao custo de aquisição uma única vez.

As taxas de venda deverão permanecer descontadas da receita líquida.

Não subtraia novamente essas taxas ao calcular o resultado realizado.

Não considere spread ou slippage como custos adicionais quando seus efeitos já estiverem incorporados ao preço efetivo.

O resultado realizado deverá utilizar os valores financeiros contabilizados.

##### 10. Resultado realizado

O resultado realizado deverá ser calculado por venda confirmada.

Resultado realizado = crédito líquido da venda − custo alocado.

O resultado poderá ser:

- Positivo.
- Negativo.
- Igual a zero.

O resultado realizado acumulado deverá preservar resultados de posições anteriormente encerradas.

O crédito inicial não representa resultado realizado.

Não adicione novamente lucros ou prejuízos ao saldo BRL.

Esses valores explicam os efeitos financeiros já registrados nas operações.

Não confunda resultado realizado acumulado com rentabilidade da carteira.

A metodologia de rentabilidade permanece reservada à decisão #013.

##### 11. Tratamento de resíduos e dust

Resíduos de custo deverão permanecer associados à posição enquanto houver quantidade remanescente.

Caso exista dust:

- Preserve a quantidade pertencente ao usuário.
- Preserve o custo correspondente.
- Não classifique automaticamente a posição como encerrada.
- Não elimine valores residuais.
- Não realize conversão automática.
- Não produza lançamentos financeiros compensatórios sem autorização.

Avalie cenários nos quais a quantização produza custo remanescente zero enquanto ainda existir quantidade positiva.

A política de escala de custo deverá considerar esse comportamento e seus impactos na qualidade dos resultados.

Não invente custos para corrigir uma limitação de representação.

##### 12. Precisão e arredondamento

Preserve as decisões #009B e #009C.

Utilize:

- Aritmética decimal.
- Strings decimais nos contratos.
- PostgreSQL NUMERIC.
- Precisão intermediária suficiente.
- ROUND_HALF_EVEN na alocação proporcional.
- Subtração para determinar o custo remanescente.

A escala definitiva do custo de aquisição e a precisão do custo médio permanecem pendentes.

Avalie se a escala de custo deverá ser igual à escala de liquidação monetária ou possuir precisão adicional.

Justifique a decisão considerando conservação do custo, rastreabilidade e qualidade dos resultados.

Não escolha parâmetros arbitrariamente nesta etapa.

##### 13. Materialização dos dados

Avalie a materialização dos dados necessários para consultas e validações eficientes.

Considere:

- Quantidade de referência da posição.
- Custo remanescente.
- Resultado realizado por execução.
- Resultado realizado acumulado.
- Política de alocação utilizada.
- Informações necessárias à reconstrução histórica.

Não determine antecipadamente quais valores derivados deverão possuir persistência própria.

Evite manter múltiplas fontes de verdade independentes para a mesma informação.

A quantidade de referência da posição deverá permanecer consistente com a Wallet e o Ledger.

##### 14. Atomicidade e concorrência

As informações de custo e resultado necessárias deverão ser atualizadas na mesma transação financeira das operações correspondentes.

Considere conjuntamente:

- Execução.
- Wallet.
- Ledger.
- Taxas.
- Custo de aquisição.
- Custo alocado.
- Resultado realizado.
- Evidência idempotente.

Preserve as garantias aprovadas nas decisões #010A e #010B.

Compras e vendas concorrentes na mesma conta deverão produzir uma sequência financeira consistente.

Não permita que duas operações aloquem simultaneamente o mesmo custo remanescente de maneira incompatível.

Não introduza consistência eventual para informações de custo necessárias à contabilização de vendas posteriores.

##### 15. Ordenação das operações

A reconstrução histórica deverá respeitar a sequência financeira efetiva das operações confirmadas.

Não dependa exclusivamente de timestamps para ordenar eventos que possam compartilhar o mesmo horário.

Avalie mecanismos candidatos para identificar a ordem determinística de aplicação das operações.

Considere:

- Identificadores sequenciais.
- Versões da posição.
- Sequência financeira por conta.
- Sequência de eventos contabilizados.

Não determine antecipadamente a implementação física.

A estratégia deverá permitir reconstruzir os mesmos resultados produzidos originalmente.

##### 16. Fontes de verdade

Mantenha as responsabilidades dos contextos.

Ledger:

- Movimentos contabilizados.
- Recursos pertencentes ao usuário.
- Contrapartidas.
- Reconciliação financeira.

Trading Execution:

- Quantidade executada.
- Preço efetivo.
- Valor bruto.
- Taxas.
- Débito total ou crédito líquido.
- Políticas aplicáveis.

Portfolio:

- Custo remanescente.
- Custo alocado.
- Custo médio.
- Resultados realizados.
- Informações derivadas da posição.

Market Data:

- Referências externas de mercado.
- Informações necessárias à futura valorização.

O Portfolio não deverá movimentar novamente os recursos contabilizados no Ledger.

##### 17. Reconstrução e reconciliação

Preserve informações suficientes para reconstrução determinística das posições e resultados realizados.

Avalie verificações de:

- Quantidade da posição versus Wallet.
- Custo adquirido versus compras confirmadas.
- Custo alocado versus vendas confirmadas.
- Conservação do custo.
- Resultados realizados versus receitas líquidas.
- Políticas históricas utilizadas.
- Encerramento sem custo residual.

Considere a seguinte propriedade para uma sequência de compras e vendas sem correções:

Total dos custos adquiridos = total dos custos alocados + custo remanescente.

A reconciliação deverá utilizar um ponto consistente de leitura.

Não altere valores históricos automaticamente para mascarar divergências.

##### 18. Versionamento

Preserve a metodologia de custo aplicada às operações.

Alterações futuras não deverão recalcular silenciosamente resultados históricos.

Considere:

- Versão da política de custo.
- Escala.
- Precisão.
- Arredondamento.
- Componentes financeiros utilizados.
- Sequência de aplicação.

Uma eventual mudança de metodologia deverá possuir estratégia explícita de migração e aprovação humana.

Não introduza um motor genérico de metodologias de custo no MVP.

##### 19. Experiência do usuário

A interface deverá distinguir claramente:

- Quantidade disponível.
- Custo total da posição.
- Custo médio de aquisição.
- Resultado realizado.
- Taxas contabilizadas.
- Posição aberta.
- Posição encerrada.
- Histórico de operações.

Não apresente custo médio igual a zero quando a informação não for aplicável.

Não apresente resultados realizados como recursos adicionais ainda não creditados.

Considere formatação pt-BR, responsividade e acessibilidade.

A apresentação dos resultados deverá informar que as operações são simuladas.

##### 20. Observabilidade

Considere futuramente métricas, logs estruturados e traces utilizando Datadog para:

- Falhas de cálculo do custo.
- Inconsistências de quantidade.
- Divergências entre Wallet e Portfolio.
- Violações de conservação do custo.
- Custos remanescentes inválidos.
- Posições encerradas com custo residual.
- Falhas de reconstrução.
- Falhas de reconciliação.
- Rollbacks.
- Conflitos de concorrência.

Diferencie observabilidade operacional de auditoria financeira.

Não exponha desnecessariamente informações financeiras individualizadas.

##### 21. Estratégia de testes

Utilize TDD para as regras críticas de custo de aquisição e resultados realizados.

Considere cenários candidatos:

- Primeira compra.
- Compras sucessivas com preços diferentes.
- Compra com taxa.
- Compra com taxa contabilizada igual a zero.
- Atualização da média ponderada móvel.
- Venda de parte da posição.
- Venda com lucro.
- Venda com prejuízo.
- Venda sem lucro nem prejuízo.
- Venda com taxa.
- Vendas sucessivas.
- Alocação proporcional não exata.
- Resíduos de custo.
- Venda integral.
- Encerramento sem custo residual.
- Nova compra após encerramento.
- Preservação dos resultados históricos.
- Posição com dust.
- Compras concorrentes.
- Vendas concorrentes.
- Compra e venda concorrentes.
- Retry de execução confirmada.
- Rollback.
- Reconstrução histórica.
- Reconciliação entre Portfolio, Wallet e Ledger.

Considere property-based testing para verificar:

- Conservação do custo.
- Custo remanescente não negativo.
- Custo alocado não superior ao disponível.
- Encerramento sem custo órfão.
- Ausência de dupla contabilização de taxas.
- Determinismo.
- Consistência entre quantidade contabilizada e posição.
- Preservação dos resultados históricos.

Valide as garantias transacionais com PostgreSQL real.

##### 22. Documentação

A documentação técnica deverá explicar:

- Cost Basis.
- Média ponderada móvel.
- Alocação proporcional.
- Custo remanescente.
- Resultado realizado.
- Tratamento das taxas.
- Resíduos.
- Encerramento de posições.
- Reconstrução histórica.
- Materialização.
- Ordenação.
- Concorrência.
- Reconciliação.
- Estratégia de testes.

A documentação do usuário deverá explicar a metodologia de custo médio e lucro realizado em linguagem acessível.

Não apresente a metodologia como orientação fiscal ou tributária.

##### 23. Decisões pendentes

Permanecem pendentes:

- Escala de custo de aquisição.
- Precisão intermediária.
- Precisão de apresentação do custo médio.
- Estrutura física das projeções.
- Mecanismo de ordenação financeira.
- Estratégia operacional de reconstrução.
- Tratamento de correções que afetem custos históricos.
- Referência de valorização patrimonial.
- Resultado não realizado.
- Rentabilidade.

Não introduza lançamentos contábeis de reavaliação de mercado sem aprovação explícita.

<a id="decision-012b"></a>

## #012B — Valorização e resultado não realizado

**Decisão aprovada:** Valorar pelo best bid do mercado original, sem taxa hipotética de saída; avaliação parcial explícita.

**Justificativa:** Separar valor estimado de possibilidade concreta de liquidação.

**Invariantes:** Sem fallback sintético; ausência de preço não vale zero; sem reavaliação contábil no Ledger.

**Condições:** Aprovada com validade própria e parâmetros pendentes.

**Pendências vigentes:** Escalas, agregação, limite temporal entre referências, atualização e cache.

**Dependências:** #006B, #012A, #014.

**Refinamentos posteriores:** #013 define retorno, totais incompletos e histórico.

**Origem:** Anexo `cd4e5077-1fb9-4460-955c-0f73ca3e7067/Pasted text.txt`.

### Cláusulas de origem preservadas

Aprovo integralmente a recomendação de valorar posições pelo Best Bid do mercado de referência, calcular o resultado não realizado sem descontar taxa hipotética de saída e separar qualquer estimativa líquida de venda.

Aprovo também uma política própria de validade das referências de valorização e a identificação explícita de avaliações parciais quando faltar cobertura confiável.

##### 1. Metodologia de valorização aprovada

Considere:

- Best Bid como referência de valorização patrimonial.
- Utilização do mercado de referência original do instrumento.
- Denominação patrimonial em BRL.
- Aritmética decimal.
- Identificação da referência utilizada.
- Política de validade explícita.
- Versionamento.
- Rastreabilidade.
- Separação entre valorização e execução financeira.

Valor estimado da posição = quantidade da posição × Best Bid elegível.

Resultado não realizado = valor estimado da posição − custo remanescente.

O custo remanescente deverá respeitar a metodologia aprovada na decisão #012A.

##### 2. Separação conceitual

Mantenha claramente separados:

- Last traded price.
- Best Bid.
- Best Ask.
- Mid-price.
- Preço de execução.
- Custo médio de aquisição.
- Valor estimado da posição.
- Resultado não realizado.
- Resultado realizado.
- Patrimônio estimado.
- Valor líquido estimado de venda.
- Saldo disponível.

Não utilize esses conceitos como sinônimos.

Não apresente uma avaliação patrimonial como garantia de liquidação.

##### 3. Referência de valorização

Utilize o Best Bid elegível do mercado de referência aprovado para cada instrumento.

Considere:

- BTC/BRL.
- ETH/BRL.
- SOL/BRL.
- XRP/BRL.
- USDT/BRL.

Não substitua silenciosamente o Best Bid por:

- Last Price.
- Mid-price.
- Best Ask.
- Custo de aquisição.
- Preço agregado.
- Preço convertido de outro mercado.
- Referência de outro provedor não autorizada.
- Valor zero.

Caso a referência aprovada esteja indisponível, represente explicitamente essa condição.

##### 4. Resultado não realizado

Calcule o resultado não realizado utilizando:

Valor estimado da posição − custo remanescente.

O resultado poderá ser:

- Positivo.
- Negativo.
- Igual a zero.
- Indisponível quando não houver referência elegível.

As taxas de compra já estarão incorporadas ao custo de aquisição.

Não desconte novamente essas taxas.

Não desconte taxas hipotéticas de saída do indicador principal de resultado não realizado.

A interface deverá explicar essa metodologia.

##### 5. Estimativa líquida de venda

Mantenha a estimativa de venda separada da valorização patrimonial.

Considere:

- Quantidade pretendida.
- Best Bid elegível para execução.
- Valor bruto estimado.
- Política tarifária aplicável.
- Taxa estimada.
- Valor líquido estimado.
- Limites operacionais.
- Liquidez.
- Validade.
- Quantidade disponível.

Uma estimativa de venda não representa execução nem garantia de preço.

Não cobre taxas durante sua geração.

Não produza movimentações no Ledger.

A confirmação de venda deverá continuar respeitando todas as decisões anteriores.

##### 6. Liquidez e valorização

Uma posição poderá ser valorizada mesmo quando sua quantidade total exceder a liquidez observada na melhor oferta.

Nessa situação:

- Preserve a avaliação patrimonial indicativa.
- Preserve o resultado não realizado.
- Identifique a limitação de liquidez.
- Não apresente a venda integral como operação atualmente elegível.
- Permita solicitar uma estimativa para outra quantidade.

Não reduza automaticamente uma intenção confirmada.

Não simule execução em múltiplos níveis do livro de ofertas.

Mantenha a execução integral ou rejeição aprovada na decisão #007.

##### 7. Política de validade para valorização

Diferencie:

- Validade de referências destinadas à execução financeira.
- Validade de referências destinadas à valorização patrimonial.
- Validade de estimativas de negociação.
- Validade de autorizações.

A política de valorização deverá considerar:

- Origem.
- Integridade.
- Identificação do instrumento.
- Identificação do mercado.
- Informações temporais.
- Idade da referência.
- Saúde dos dados.
- Representatividade.
- Qualidade.
- Consistência.

Os limites temporais poderão ser diferentes dos utilizados na execução, desde que tecnicamente justificados e aprovados.

Não determine valores arbitrários nesta etapa.

Não considere heartbeats, atualizações visuais ou reconexões como renovação automática da validade da referência.

##### 8. Referências desatualizadas

Caso a referência deixe de atender à política de valorização:

- Identifique a avaliação como desatualizada.
- Preserve a última avaliação conhecida quando disponível.
- Apresente as informações temporais relevantes.
- Diferencie avaliação histórica de avaliação atual.
- Preserve quantidade e custo da posição.

Não apresente uma avaliação desatualizada como valor atual confiável.

Não inclua silenciosamente avaliações desatualizadas nos totais atuais.

Não utilize a atualização do dashboard como evidência de atualização do mercado.

##### 9. Referências indisponíveis

Caso não exista referência elegível:

- Preserve a posição.
- Preserve a quantidade.
- Preserve o custo remanescente.
- Represente o valor atual como indisponível.
- Represente o resultado não realizado atual como indisponível.

Não atribua automaticamente valor zero ao ativo.

Não utilize o custo de aquisição como substituto silencioso do valor de mercado.

Diferencie ausência de informação de ausência de valor econômico.

##### 10. Carteira parcialmente valorizada

Considere situações em que somente parte dos ativos possua referências elegíveis.

Nessas situações:

- Apresente o subtotal avaliado.
- Identifique os ativos cobertos.
- Identifique os ativos não cobertos.
- Informe que o patrimônio total atual está indisponível.
- Preserve as posições não avaliadas.
- Preserve o saldo BRL.
- Diferencie subtotal de patrimônio total.

O resultado não realizado parcial deverá considerar exclusivamente os valores e custos das posições cobertas.

Não inclua custos de posições indisponíveis em uma comparação que não inclua seus valores de mercado.

Não apresente um subtotal parcial como patrimônio total.

Não utilize avaliações antigas para completar silenciosamente uma avaliação atual.

##### 11. Ativos suspensos, inativos e dust

Uma posição poderá continuar existindo mesmo quando sua negociação estiver indisponível.

Considere:

- Suspensão operacional.
- Inatividade do instrumento.
- Indisponibilidade temporária.
- Liquidez insuficiente.
- Quantidade inferior ao mínimo.
- Quantidade incompatível com incremento.
- Dust.

Preserve:

- Quantidade.
- Custo remanescente.
- Histórico.
- Resultado realizado.
- Avaliação patrimonial, quando houver referência representativa e elegível.

Não considere indisponibilidade de negociação como evidência automática de valor zero.

Não elimine posições ou custos.

##### 12. Consistência temporal

O sistema deverá reconhecer que diferentes instrumentos podem receber atualizações em momentos distintos.

Avalie:

- Idade individual das referências.
- Diferença temporal entre referências.
- Horário de cálculo.
- Versão dos dados da conta.
- Cobertura.
- Qualidade.
- Frequência de atualização.

Não prometa que todos os instrumentos foram observados no mesmo instante.

Defina posteriormente critérios para determinar quando uma avaliação conjunta pode ser considerada suficientemente consistente.

Uma avaliação poderá ser inadequada como total atual mesmo quando cada referência, isoladamente, ainda atender a determinados limites.

##### 13. Consistência das posições

A valorização deverá utilizar uma visão consistente da posição financeira.

Considere conjuntamente:

- Quantidade.
- Custo remanescente.
- Saldo BRL.
- Resultados realizados.
- Versão financeira da conta.

Não combine quantidade posterior a uma negociação com custo remanescente anterior.

Após uma operação confirmada, os dados necessários deverão avançar de maneira coerente.

Avalie mecanismos de versionamento e leitura consistente.

Não introduza uma fonte de verdade concorrente para os recursos financeiros.

##### 14. Modelagem conceitual

Durante o design técnico, avalie os seguintes conceitos candidatos:

- PortfolioValuation.
- PositionValuation.
- ValuationSnapshot.
- ValuationPolicy.
- ValuationStatus.
- ValuationCoverage.
- MarketValue.
- UnrealizedPnL.
- LiquidationEstimate.

Considere informações como:

- Identificação da conta.
- Versão financeira.
- Instrumentos avaliados.
- Quantidades.
- Custos remanescentes.
- Referências de mercado.
- Valores estimados.
- Resultados não realizados.
- Horário de cálculo.
- Cobertura.
- Estado de disponibilidade.
- Política aplicada.

Esses conceitos não representam determinação antecipada de classes, entidades, tabelas ou Value Objects.

Justifique as abstrações adotadas.

##### 15. Atualizações em tempo real

A experiência de valorização deverá aproveitar os dados de mercado em tempo real, respeitando as políticas de qualidade e validade.

Avalie:

- Atualização incremental.
- Frequência de publicação.
- Frequência de renderização.
- Throttling.
- Coalescência de atualizações.
- Backpressure.
- Reconexão.
- Recuperação de estado.
- Consistência de versões.

Não presuma que cada atualização recebida do provedor precisa gerar uma renderização completa da interface.

Não determine antecipadamente WebSocket ou SSE como tecnologia definitiva de comunicação entre back-end e front-end.

Essa escolha deverá considerar os requisitos e capacidades reais da arquitetura.

##### 16. Cache e persistência

Avalie o cálculo de valorização a partir de posições consistentes e referências de mercado validadas.

Caches poderão ser utilizados quando justificados.

Considere identificação por:

- Versão financeira.
- Referências utilizadas.
- Política de valorização.
- Horário de cálculo.
- Estado de cobertura.

A existência de um cache não deverá transformar uma referência desatualizada em elegível.

Não grave automaticamente uma nova avaliação no PostgreSQL a cada tick.

A persistência de avaliações históricas para gráficos e indicadores deverá ser discutida na decisão #013.

##### 17. Ledger e reavaliação patrimonial

Atualizações de mercado não deverão:

- Alterar saldo BRL.
- Alterar quantidade de ativos.
- Alterar custo de aquisição.
- Creditar lucros não realizados.
- Debitar prejuízos não realizados.
- Produzir lançamentos contábeis de reavaliação.
- Modificar resultados realizados históricos.

O Ledger continuará representando os movimentos efetivamente contabilizados.

A valorização será uma informação derivada.

Não implemente contabilização de mark-to-market no MVP.

##### 18. Precisão e agregação

Preserve as decisões #009B e #009C.

Utilize aritmética decimal e políticas explícitas.

Avalie posteriormente:

- Precisão intermediária.
- Escala da valorização.
- Escala dos resultados não realizados.
- Quantização dos valores derivados.
- Agregação das posições.
- Formatação visual.
- Consistência entre componentes e totais.

Não utilize valores arredondados exclusivamente para apresentação como fonte dos cálculos financeiros derivados.

Não introduza divergências inexplicáveis entre avaliações individuais e totais agregados.

A política definitiva de agregação e quantização deverá ser aprovada antes da implementação.

##### 19. Experiência do usuário

O dashboard deverá distinguir:

- Saldo disponível em BRL.
- Patrimônio estimado.
- Subtotal avaliado.
- Valor estimado das posições.
- Resultado realizado.
- Resultado não realizado.
- Custo de aquisição.
- Estimativa líquida de venda.
- Estado dos dados de mercado.
- Cobertura da avaliação.
- Restrições de negociação.

Considere:

- Skeletons.
- Estados vazios.
- Estados de erro.
- Indisponibilidade parcial.
- Última atualização.
- Dados desatualizados.
- Recuperação de conexão.
- Responsividade.
- Acessibilidade.
- Formatação pt-BR.

Não utilize exclusivamente cores para indicar lucro, prejuízo ou indisponibilidade.

Evite anunciar cada alteração de preço de forma excessiva para tecnologias assistivas.

Não apresente valores estimados como dinheiro imediatamente disponível.

##### 20. Observabilidade

Considere métricas, logs estruturados e traces utilizando Datadog para:

- Cobertura de valorização.
- Idade das referências.
- Referências desatualizadas.
- Referências indisponíveis.
- Avaliações parciais.
- Avaliações bloqueadas.
- Latência de cálculo.
- Inconsistências de versão.
- Falhas de agregação.
- Atualizações descartadas.
- Indisponibilidade por instrumento.
- Erros de precisão.
- Frequência de atualização.

Não exponha informações financeiras individualizadas desnecessariamente.

A indisponibilidade da telemetria não deverá comprometer os cálculos financeiros.

##### 21. Estratégia de testes

Utilize TDD para as regras de valorização e resultados financeiros derivados.

Considere:

- Valorização utilizando Best Bid.
- Resultado não realizado positivo.
- Resultado não realizado negativo.
- Resultado não realizado igual a zero.
- Taxas de compra incorporadas ao custo.
- Ausência de taxa hipotética de saída no indicador principal.
- Estimativa líquida de venda separada.
- Spread amplo.
- Best Bid inválido.
- Referência expirada.
- Referência indisponível.
- Posição superior à liquidez observada.
- Dust.
- Ativo suspenso.
- Ativo inativo.
- Carteira parcialmente valorizada.
- Carteira completamente indisponível para valorização de criptoativos.
- Carteira composta exclusivamente por BRL.
- Diferença temporal entre referências.
- Atualizações concorrentes da posição.
- Alterações de mercado durante uma negociação.
- Reconexão do feed.
- Inconsistência de versão.
- Preservação dos valores contabilizados.
- Ausência de lançamentos causados por variação de mercado.

Considere property-based testing para verificar:

- Alterações de mercado não modificam recursos contabilizados.
- Ausência de cotação não elimina posições.
- Resultados parciais consideram somente posições cobertas.
- Mesmas entradas e políticas produzem avaliações equivalentes.
- Uma estimativa patrimonial não autoriza uma execução financeira.

##### 22. Documentação

A documentação técnica deverá explicar:

- Mark-to-market.
- Best Bid como referência.
- Resultado não realizado.
- Separação entre valorização e liquidação.
- Políticas de validade.
- Cobertura.
- Avaliações parciais.
- Consistência temporal.
- Versionamento.
- Atualizações em tempo real.
- Precisão.
- Cache.
- Observabilidade.
- Limitações do modelo.

A documentação do usuário deverá explicar a metodologia de valorização e por que o patrimônio estimado pode ser diferente do valor obtido em uma venda.

##### 23. Decisões pendentes

Permanecem pendentes:

- Limites temporais de valorização.
- Diferença temporal máxima entre referências.
- Frequência de atualização.
- Tecnologia de publicação.
- Estratégia definitiva de cache.
- Precisão da valorização.
- Quantização dos resultados derivados.
- Política de agregação.
- Histórico de avaliações.
- Retenção.
- Metodologia de rentabilidade.

Não escolha parâmetros arbitrariamente.

<a id="decision-013"></a>

## #013 — Rentabilidade e indicadores

**Decisão aprovada:** Retorno simples sobre capital efetivamente concedido, reconciliação patrimônio/PnL e histórico por período/eventos.

**Justificativa:** Indicadores interpretáveis sem complexidade prematura.

**Invariantes:** Crédito não é lucro; cobertura incompleta impede total completo; sem inventar histórico ou anualizar automaticamente.

**Condições:** Aprovada com parâmetros de amostragem e precisão pendentes.

**Pendências vigentes:** Retenção, frequência, resolução, inatividade, agregação e captura de eventos.

**Dependências:** #004, #011, #012A/#012B.

**Refinamentos posteriores:** Checkpoint financeiro encerra conceitualmente #001–#013; não autoriza implementação.

**Origem:** Anexo `6aa8f13f-b603-45e8-9428-2d41cac486f6/Pasted text.txt`.

### Cláusulas de origem preservadas

Aprovo integralmente o conjunto de indicadores baseado no retorno simples sobre o capital virtual efetivamente concedido, com reconciliação entre patrimônio e PnL, histórico amostrado por periodicidade e eventos financeiros relevantes e indisponibilidade explícita dos totais quando a cobertura for incompleta.

TWR, MWR, drawdown, benchmarks e anualização permanecerão como possibilidades de evolução futura.

##### 1. Metodologia aprovada

O MVP deverá utilizar:

- Simple Return.
- Rentabilidade acumulada desde o crédito inicial.
- Patrimônio estimado em BRL.
- Resultado financeiro total.
- Resultado realizado acumulado.
- Resultado não realizado.
- Composição patrimonial.
- Histórico patrimonial amostrado.
- Reconciliação dos indicadores.
- Aritmética decimal.
- Políticas explícitas e versionadas.

Não implemente inicialmente:

- Time-Weighted Return.
- Money-Weighted Return.
- Taxa interna de retorno.
- Rentabilidade anualizada.
- Benchmark.
- Drawdown.
- Indicadores avançados de risco.
- Metodologias tributárias.

Essas funcionalidades poderão ser avaliadas mediante requisitos concretos e novas especificações.

##### 2. Capital de referência

Utilize o capital virtual efetivamente concedido à conta.

A configuração inicial aprovada permanece em R$ 10.000,00.

Entretanto, a base de cálculo deverá ser recuperada da concessão efetivamente contabilizada, e não da configuração vigente.

Alterações futuras no valor configurado não deverão modificar retroativamente os indicadores de contas existentes.

Diferencie:

- Capital concedido.
- Patrimônio inicial.
- Saldo disponível.
- Custo de aquisição.
- Patrimônio estimado.
- Resultado financeiro.

Compras e vendas não representam aportes ou retiradas externas.

##### 3. Patrimônio estimado

Considere:

Patrimônio estimado = saldo BRL + soma dos valores estimados das posições.

A valorização das posições deverá respeitar a decisão #012B.

Utilize:

- Best Bid elegível.
- Mercado de referência aprovado.
- Quantidades consistentes.
- Cobertura completa.
- Política de valorização vigente.
- Consistência temporal.

Não apresente valores parciais como patrimônio total.

Não desconte taxas hipotéticas de saída do patrimônio principal.

Não confunda patrimônio estimado com saldo imediatamente disponível.

##### 4. Resultado financeiro total

Considere:

Resultado financeiro total = patrimônio estimado − capital efetivamente concedido.

O resultado poderá ser:

- Positivo.
- Negativo.
- Igual a zero.
- Indisponível quando a avaliação necessária estiver incompleta.

O crédito inicial não representa lucro.

As taxas efetivamente cobradas já deverão estar refletidas nos componentes financeiros.

Não realize dupla contabilização de taxas, spread ou outros efeitos incorporados aos preços de execução.

Não adicione novamente o resultado financeiro ao saldo BRL.

##### 5. Rentabilidade acumulada

Considere:

Rentabilidade acumulada = resultado financeiro total ÷ capital efetivamente concedido.

A interface deverá apresentar essa razão como percentual.

Utilize um rótulo inequívoco, como:

Rentabilidade acumulada desde o crédito inicial.

Antes da concessão:

- Represente o indicador como não aplicável.
- Não realize divisão por zero.
- Não apresente resultados financeiros fictícios.

Após a concessão, sem operações:

- Patrimônio igual ao capital concedido.
- Resultado financeiro igual a zero.
- Rentabilidade igual a zero.

O encerramento de uma posição não deverá reiniciar a rentabilidade da conta.

##### 6. Reconciliação entre patrimônio e PnL

No escopo financeiro aprovado, considere a seguinte invariante:

Patrimônio estimado − capital concedido = resultado realizado acumulado + resultado não realizado.

A reconciliação deverá considerar:

- Cobertura completa.
- Mesma versão financeira da conta.
- Conservação do custo.
- Taxas corretamente contabilizadas.
- Ausência de fluxos externos adicionais.
- Ausência de ajustes não contemplados.
- Políticas numéricas compatíveis.

Realize as comparações utilizando valores internos coerentes.

Não utilize valores arredondados exclusivamente para apresentação.

Não introduza tolerâncias arbitrárias para mascarar divergências.

Caso políticas de quantização produzam diferenças, elas deverão ser matematicamente justificáveis, limitadas e rastreáveis.

Não crie lançamentos contábeis artificiais ou ajustes de PnL apenas para fazer os indicadores coincidirem.

##### 7. Resultados por ativo

O MVP deverá permitir consultar, quando aplicável:

- Quantidade da posição.
- Custo remanescente.
- Custo médio de aquisição.
- Valor estimado.
- Resultado realizado.
- Resultado não realizado.
- Participação patrimonial.

Para posições abertas, poderá ser apresentado:

Variação sobre o custo = resultado não realizado ÷ custo remanescente.

Esse indicador somente deverá ser calculado quando houver custo positivo e avaliação válida.

Não apresente essa variação como rentabilidade histórica completa do ativo.

Não some nem calcule médias simples dos percentuais individuais para determinar a rentabilidade da carteira.

##### 8. Rentabilidade por período

Considere como evolução ou funcionalidade complementar condicionada à disponibilidade de histórico confiável:

Retorno do período = patrimônio final ÷ patrimônio inicial do período − 1.

Essa metodologia deverá exigir:

- Ausência de fluxos externos no período.
- Avaliações completas nos extremos.
- Denominador positivo.
- Identificação das datas efetivamente utilizadas.
- Políticas compatíveis de valorização.

Não utilize amostras antigas como se correspondessem exatamente ao início ou término solicitado.

Não introduza filtros históricos ou indicadores avançados obrigatórios sem justificar sua inclusão no escopo do MVP.

##### 9. Composição patrimonial

Considere:

Participação do componente = valor do componente ÷ patrimônio total estimado.

A composição deverá incluir o saldo BRL e as posições valorizadas.

Utilize exclusivamente avaliações completas para apresentar a composição integral da carteira.

Diferencie:

- Composição patrimonial.
- Composição pelo custo de aquisição.
- Saldo disponível.
- Quantidade de ativos.

Os percentuais internos deverão ser calculados com precisão apropriada.

Diferenças de apresentação causadas por arredondamento não deverão alterar os valores financeiros originais.

##### 10. Avaliações parciais

Quando algum ativo não possuir referência elegível:

- Preserve a posição.
- Preserve o custo.
- Preserve o histórico.
- Preserve o saldo BRL.
- Preserve os resultados realizados.
- Apresente avaliações individuais válidas.
- Apresente subtotal avaliado claramente identificado.
- Informe a indisponibilidade do patrimônio total.
- Informe a indisponibilidade da rentabilidade atual total.

O resultado não realizado parcial deverá considerar somente as posições cobertas.

Não apresente percentuais do subtotal como composição completa da carteira.

Não interprete a ausência de cotação como perda financeira.

Não atribua automaticamente valor zero às posições indisponíveis.

Uma carteira composta exclusivamente por BRL deverá poder ser avaliada integralmente sem depender de referências externas de criptoativos.

##### 11. Histórico patrimonial

Aprovo a direção de avaliações históricas amostradas mediante:

- Periodicidade configurável.
- Eventos financeiros relevantes.

Considere eventos como:

- Concessão inicial.
- Compra confirmada.
- Venda confirmada.
- Encerramento de posição.
- Outros eventos financeiros autorizados futuramente.

Uma amostra provocada por evento financeiro somente deverá ser considerada avaliação completa quando suas referências atenderem às políticas aprovadas.

Não fabrique uma avaliação completa apenas porque uma negociação foi confirmada.

Não persista uma nova avaliação por tick de mercado.

Não estabeleça inicialmente frequência numérica definitiva.

##### 12. Modelagem conceitual das avaliações

Durante o design técnico, avalie conceitos candidatos como:

- PortfolioPerformance.
- PortfolioReturn.
- PortfolioAllocation.
- ValuationSnapshot.
- ValuationHistory.
- ValuationCoverage.
- PerformancePolicy.
- SamplingPolicy.

Considere preservar:

- Identificação da conta.
- Horário da avaliação.
- Versão financeira.
- Capital de referência.
- Saldo BRL.
- Patrimônio estimado.
- Subtotal avaliado, quando aplicável.
- Resultados financeiros.
- Referências necessárias para rastreabilidade.
- Estado de cobertura.
- Política utilizada.
- Origem ou motivo da amostragem.

Esses conceitos não representam determinação antecipada de tabelas, entidades ou classes.

Dimensione as informações persistidas conforme as necessidades reais de consulta, auditoria e histórico.

##### 13. Estratégia de amostragem

Avalie posteriormente:

- Intervalo de amostragem.
- Eventos financeiros relevantes.
- Contas ativas.
- Contas inativas.
- Deduplicação.
- Volume de registros.
- Retenção.
- Redução de resolução histórica.
- Custos de armazenamento.
- Índices.
- Consultas.
- Processamento.
- Limitações da infraestrutura.

Apresente estimativas de volume antes de definir a frequência definitiva.

Não introduza uma plataforma genérica de séries temporais sem necessidade demonstrável.

Avalie inicialmente os recursos do PostgreSQL.

##### 14. Separação entre execução e histórico patrimonial

A persistência das avaliações históricas não deverá comprometer a atomicidade ou a disponibilidade do fluxo financeiro.

Uma falha na produção de uma avaliação histórica não deverá:

- Reverter uma negociação confirmada.
- Duplicar uma execução.
- Modificar o saldo.
- Modificar o Ledger.
- Alterar resultados contabilizados.

Avalie mecanismos confiáveis para identificar eventos financeiros que necessitem de amostragem.

Não introduza mensageria, filas ou transactional outbox obrigatoriamente sem avaliar sua necessidade.

Caso uma avaliação posterior utilize referências diferentes das disponíveis no momento da execução, registre o momento real da avaliação.

Não apresente uma avaliação tardia como se tivesse sido calculada exatamente no instante do evento financeiro.

##### 15. Lacunas no histórico

Quando não houver avaliação confiável:

- Represente explicitamente a lacuna.
- Preserve informações de cobertura.
- Não preencha automaticamente com zero.
- Não repita valores antigos como avaliações atuais.
- Não interpole valores fictícios como evidência financeira.
- Não fabrique pontos históricos ausentes.

Os gráficos deverão comunicar adequadamente descontinuidades.

Não conecte pontos de maneira que induza o usuário a acreditar que a trajetória intermediária foi efetivamente observada.

Comparações entre extremos válidos poderão ser consideradas quando metodologicamente adequadas, com indicação das limitações.

##### 16. Reconstrução histórica

Não presuma que candles sejam suficientes para reconstruir avaliações históricas realizadas pelo Best Bid.

Preserve evidências adequadas à metodologia de valorização aprovada.

Diferencie:

- Histórico de preços negociados.
- Histórico de referências de valorização.
- Histórico patrimonial.
- Histórico de execuções.
- Histórico contábil.

Avalie quais dados deverão ser persistidos para permitir rastreabilidade sem armazenamento excessivo.

Não recalcule silenciosamente avaliações históricas utilizando referências ou políticas atuais.

##### 17. Consistência e versionamento

As avaliações deverão utilizar uma versão consistente das informações financeiras.

Considere conjuntamente:

- Saldo BRL.
- Quantidades.
- Custos remanescentes.
- Resultados realizados.
- Referências de mercado.
- Políticas de valorização.

Não combine componentes pertencentes a diferentes versões financeiras incompatíveis.

Avalie o impacto de alterações futuras nas metodologias.

Mudanças de política deverão possuir estratégia explícita para preservar o significado dos indicadores históricos.

##### 18. Ledger e resultados patrimoniais

Avaliações de mercado e indicadores de desempenho não deverão:

- Produzir lançamentos contábeis de reavaliação.
- Alterar o saldo disponível.
- Alterar quantidades pertencentes ao usuário.
- Alterar custos de aquisição.
- Creditar lucros não realizados.
- Debitar prejuízos não realizados.

Preserve as responsabilidades do Ledger, Wallet, Trading, Portfolio e Market Data.

O Ledger continuará sendo a fonte de verdade dos movimentos contabilizados.

##### 19. Experiência do usuário

O dashboard deverá contemplar conceitualmente:

- Patrimônio estimado.
- Capital concedido.
- Saldo disponível.
- Resultado financeiro total.
- Rentabilidade acumulada.
- Resultado realizado.
- Resultado não realizado.
- Composição patrimonial.
- Histórico de evolução patrimonial.
- Estado dos dados de mercado.
- Cobertura da avaliação.

Considere:

- Gráfico de evolução patrimonial.
- Linha de referência do capital inicial.
- Gráfico de composição.
- Valores positivos e negativos.
- Estados vazios.
- Estados de carregamento.
- Dados indisponíveis.
- Dados desatualizados.
- Lacunas históricas.
- Responsividade.
- Acessibilidade.
- Temas claro e escuro.
- Formatação pt-BR.

Não utilize exclusivamente cores para representar lucro, prejuízo ou disponibilidade.

Não apresente resultados de negociação simulada como ganhos financeiros reais.

##### 20. Observabilidade e analytics

Considere métricas, logs estruturados e traces utilizando Datadog para:

- Falhas de cálculo patrimonial.
- Inconsistências de rentabilidade.
- Falhas de reconciliação.
- Avaliações incompletas.
- Atraso de amostragem.
- Amostras ausentes.
- Falhas de persistência.
- Amostras duplicadas.
- Volume de armazenamento.
- Latência de consulta.
- Inconsistências de versões.
- Referências desatualizadas.
- Cobertura de valorização.

Avalie analytics de utilização do dashboard separadamente.

Não envie valores financeiros individualizados ou informações pessoais identificáveis ao GA4.

Não utilize Datadog como fonte definitiva do histórico patrimonial.

##### 21. Estratégia de testes

Utilize TDD para as invariantes financeiras e indicadores derivados.

Considere cenários candidatos:

- Conta antes da concessão.
- Conta recém-creditada.
- Primeira compra.
- Resultado inicial afetado por taxa e spread.
- Valorização de posição.
- Desvalorização de posição.
- Venda com lucro.
- Venda com prejuízo.
- Encerramento de posição.
- Nova posição após encerramento.
- Múltiplos ativos.
- Carteira exclusivamente em BRL.
- Custo remanescente igual a zero.
- Referência indisponível.
- Referência desatualizada.
- Cobertura parcial.
- Composição patrimonial.
- Reconciliação entre patrimônio e PnL.
- Taxas sem dupla contabilização.
- Lacunas históricas.
- Amostras duplicadas.
- Falha de amostragem após execução confirmada.
- Avaliações com versões incompatíveis.
- Alterações concorrentes da carteira.
- Mudança de configuração do crédito inicial.
- Preservação das avaliações históricas.

Considere property-based testing para verificar:

- Rentabilidade inicial igual a zero após concessão.
- Conservação do custo.
- Reconciliação de patrimônio e resultados.
- Independência entre atualização de mercado e saldo contabilizado.
- Ausência de resultados financeiros fictícios causados por falta de cobertura.
- Preservação do capital de referência histórico.
- Determinismo dos indicadores.

##### 22. Documentação futura

A documentação técnica deverá explicar:

- Metodologia de rentabilidade.
- Simple Return.
- Patrimônio estimado.
- Resultado realizado e não realizado.
- Reconciliação.
- Composição patrimonial.
- Amostragem.
- Histórico.
- Cobertura.
- Lacunas.
- Precisão.
- Versionamento.
- Limitações.
- Estratégia de testes.

A documentação do usuário deverá explicar os indicadores financeiros em linguagem acessível e diferenciar patrimônio, saldo e rentabilidade.

##### 23. Decisões pendentes

Permanecem pendentes:

- Frequência de amostragem.
- Retenção histórica.
- Política para contas inativas.
- Estratégia física de persistência.
- Redução de resolução.
- Precisão dos indicadores derivados.
- Escala de valorização.
- Quantização e agregação.
- Mecanismos de captura de eventos.
- Estratégia de processamento.
- Escopo definitivo dos filtros históricos.
- Dimensionamento de infraestrutura.

Não escolha esses parâmetros arbitrariamente.

<a id="decision-014"></a>

## #014 — Provedores e viabilidade

**Decisão aprovada:** Binance primeira candidata; Mercado Bitcoin alternativa principal; Brasil Bitcoin secundária.

**Justificativa:** Avaliar um provedor para cinco mercados BRL sem integrar alternativas desnecessariamente.

**Invariantes:** Sem agregação, conversão sintética, failover automático ou execução real.

**Condições:** Aprovada apenas como candidatura; spike básico parcial encerrado.

**Pendências vigentes:** Técnica remanescente, região, direitos de uso, redistribuição e retenção.

**Dependências:** #003, #006A/#006B, #007.

**Refinamentos posteriores:** Encerramento de #014 aceita resultados parciais; #015 registra originais indisponíveis. Autorização histórica de spike está encerrada.

**Origem:** Anexo `07a8fe04-887a-4e21-8745-eb116e17c660/Pasted text.txt`.

### Cláusulas de origem preservadas

Aprovo a Binance como primeira candidata para validação técnica, mantendo o Mercado Bitcoin como alternativa principal e a Brasil Bitcoin como alternativa secundária.

Esta aprovação não representa adoção definitiva do provedor.

A adoção permanece condicionada à viabilidade operacional, compatibilidade técnica, custos, restrições regionais e direitos de utilização pública e retenção de dados.

Preserve integralmente as decisões financeiras #001 a #013.

##### 1. Estratégia aprovada

Priorize inicialmente um único provedor para os cinco instrumentos.

Não implemente:

- Agregação de mercados.
- Conversões sintéticas.
- Failover automático de preços.
- Integrações simultâneas desnecessárias.
- Execução real de ordens.
- Custódia.
- Matching engine.

Não reduza o catálogo sem evidência de inviabilidade e aprovação humana.

##### 2. Autorização específica para Technical Spike

Autorizo um spike técnico delimitado para avaliar exclusivamente os dados públicos da Binance, condicionado à verificação prévia dos termos aplicáveis ao experimento.

Esta autorização não permite implementar funcionalidades do CryptoExchange.

Não modifique o repositório principal.

Caso sejam necessários scripts temporários, utilize um diretório isolado fora do repositório, explique sua finalidade e não instale dependências globalmente.

Utilize ferramentas já disponíveis no ambiente sempre que possível.

Não crie contas, utilize credenciais privadas, envie ordens, contrate serviços ou provisione infraestrutura.

##### 3. Objetivos do experimento

Valide individualmente:

- BTCBRL.
- ETHBRL.
- SOLBRL.
- XRPBRL.
- USDTBRL.

Verifique:

- Existência operacional do instrumento.
- Status de negociação.
- Disponibilidade de Best Bid.
- Disponibilidade de Best Ask.
- Quantidade na melhor oferta de compra.
- Quantidade na melhor oferta de venda.
- Last traded price.
- Metadados do instrumento.
- Formato dos preços.
- Formato das quantidades.
- Precisão decimal.
- Incrementos.
- Timestamps.
- Identificadores de atualização.
- Snapshots.
- Candlesticks.
- Histórico.

Não confunda a presença de um símbolo com a disponibilidade operacional de seu mercado.

##### 4. Endpoints REST

Considere os endpoints documentados:

- exchangeInfo.
- depth.
- ticker/bookTicker.
- trades.
- klines.
- time.

Verifique a documentação oficial vigente antes da utilização.

Explique didaticamente a responsabilidade de cada endpoint e sua possível utilização no CryptoExchange.

Respeite os rate limits e não execute testes de carga.

##### 5. Streams WebSocket

Avalie os streams relevantes para:

- Book ticker.
- Atualizações incrementais de profundidade.
- Negócios.
- Candlesticks.

Verifique:

- Estrutura dos eventos.
- Identificação do instrumento.
- Preços.
- Quantidades.
- Identificadores de atualização.
- Timestamps disponíveis.
- Intervalo observado entre eventos.
- Continuidade.
- Reconexão.
- Recuperação após desconexão.

Diferencie ausência de novos eventos de uma falha de comunicação ou sincronização.

Não atribua timestamp de origem a um evento que não possui essa informação.

##### 6. Order Book local

Avalie a viabilidade de manter um livro local seguindo o procedimento oficial de sincronização do provedor.

Explique:

- Snapshot.
- Delta.
- Update ID.
- Buffer.
- Sequência de atualizações.
- Sincronização.
- Ressincronização.
- Detecção de lacunas.
- Reconexão.

Demonstre conceitualmente a obtenção de Best Bid e Best Ask a partir do livro sincronizado.

Caso seja necessário manter mais níveis do livro para garantir a correção do topo, isso não representa aprovação de execução financeira em múltiplos níveis.

A execução continua limitada à melhor oferta, conforme a decisão #007.

##### 7. Experimento de recuperação

Realize, se as condições do ambiente e do provedor permitirem, uma desconexão controlada.

Verifique:

- Detecção da desconexão.
- Identificação de referências não elegíveis.
- Restabelecimento da conexão.
- Obtenção de snapshot.
- Recuperação da sincronização.
- Restabelecimento da disponibilidade dos dados.

Não apresente um teste simulado como evidência de comportamento real do provedor.

Caso determinada falha precise ser reproduzida artificialmente, identifique explicitamente essa condição.

##### 8. Precisão numérica

Preserve os formatos originais de preços e quantidades durante o experimento.

Verifique se os valores são entregues como strings decimais ou números JSON.

Não converta os dados financeiros indiscriminadamente para Number.

Explique possíveis riscos de perda de precisão durante:

- Parsing.
- Normalização.
- Conversão.
- Serialização.

Não selecione definitivamente uma biblioteca decimal nesta etapa.

##### 9. Validade temporal

Avalie as informações necessárias para as políticas aprovadas nas decisões #006B e #012B.

Considere:

- Horário do evento, quando fornecido.
- Horário de recebimento.
- Horário de processamento.
- Identificadores de atualização.
- Continuidade.
- Saúde da conexão.
- Diferenças entre relógios.
- Idade observada dos eventos.

Não defina automaticamente TTLs definitivos a partir de uma amostra curta.

Diferencie evidência observada de garantia oferecida pelo provedor.

##### 10. Duração e limites

Comece com uma sessão curta e suficiente para verificar os requisitos básicos.

Amplie a duração somente quando necessário para obter evidências adicionais, respeitando os limites operacionais do ambiente.

Não execute testes prolongados sem benefício demonstrável.

Uma amostra curta não comprova SLA, liquidez permanente, comportamento ao longo de 24 horas ou acessibilidade na futura região de hospedagem.

##### 11. Restrições contratuais

Mantenha separadas:

- Viabilidade técnica.
- Permissão para experimentação.
- Permissão para publicação.
- Redistribuição pelo back-end.
- Exibição para usuários externos.
- Retenção de referências.
- Armazenamento histórico.
- Atribuição.
- Utilização comercial.

Não considere a disponibilidade de uma API pública como autorização automática para todos esses usos.

Caso os direitos necessários não possam ser confirmados, registre essa condição como bloqueadora da adoção pública definitiva.

Não armazene ou redistribua volumes de dados além do necessário e permitido para o experimento.

##### 12. Critérios de sucesso

Considere o spike tecnicamente bem-sucedido somente quando houver evidências suficientes dos requisitos avaliados.

Diferencie por instrumento:

- Atendido.
- Parcialmente atendido.
- Não atendido.
- Inconclusivo.
- Não testado.

Não generalize o sucesso de BTCBRL para os demais instrumentos.

Caso o ambiente impeça acesso à API, não interprete automaticamente essa falha como indisponibilidade global do provedor.

Não invente resultados de testes.

##### 13. Relatório de evidências

Ao final, apresente:

- Ambiente utilizado.
- Data e duração real do experimento.
- Ferramentas utilizadas.
- Endpoints consultados.
- Streams utilizados.
- Matriz de resultados por instrumento.
- Exemplos mínimos de payloads, quando permitido.
- Metadados observados.
- Informações temporais.
- Comportamento da conexão.
- Resultado da recuperação.
- Erros encontrados.
- Limitações.
- Requisitos comprovados.
- Requisitos ainda pendentes.
- Impactos nas decisões anteriores.
- Recomendação de continuidade.

Identifique claramente informações provenientes da documentação e informações efetivamente observadas durante o experimento.

##### 14. Conteúdo educacional para a Dev Academy

Estamos desenvolvendo em paralelo uma aplicação educacional independente chamada CryptoExchange — Dev Academy & Project Hub.

Ao final do relatório, inclua uma seção complementar para alimentar essa central de conhecimento.

Apresente:

- Novos conceitos de back-end estudados.
- Glossário técnico.
- Explicação dos endpoints.
- Exemplos de contratos JSON.
- Diagramas de sequência em Mermaid.
- Fluxo de conexão WebSocket.
- Fluxo de sincronização do Order Book.
- Fluxo de reconexão.
- Aplicação do Adapter Pattern.
- Principais erros e aprendizados.
- Perguntas e respostas para entrevistas técnicas.
- Relação entre os conceitos e as decisões financeiras aprovadas.

Não modifique a aplicação Dev Academy. O conteúdo será utilizado posteriormente para atualizá-la separadamente.

<a id="decision-015"></a>

## #015 — Identidade, autenticação e segurança

**Decisão aprovada:** NestJS, e-mail/senha, Argon2id candidato, sessões opacas PostgreSQL, cookies protegidos e origem comum.

**Justificativa:** Revogação e autorização centralizadas com complexidade adequada ao monólito.

**Invariantes:** Verificação de e-mail antes da inicialização financeira autenticada; autorização por titular; não confiar em IDs do cliente.

**Condições:** Aprovada com validação das bibliotecas e parâmetros.

**Pendências vigentes:** Hashing, sessões, tokens, rate limits, e-mail, CSRF, concorrência e retenção.

**Dependências:** #004, #010A/#010B, #017/#018.

**Refinamentos posteriores:** #016 especifica identidade demonstrativa sem e-mail; não é exceção à integridade financeira.

**Origem:** Anexo `50915825-dcbc-48f4-a690-78ab32f4ccd0/Pasted text.txt`.

### Cláusulas de origem preservadas

Aprovo a estratégia de identidade administrada pelo NestJS, com e-mail e senha, Argon2id como direção para hashing, sessões opacas persistidas no PostgreSQL, cookies protegidos e origem pública comum para Next.js e NestJS.

Aprovo a verificação de e-mail antes da inicialização financeira autenticada, preservando a concessão única, atômica e idempotente do crédito virtual.

##### 1. Estratégia de identidade aprovada

Considere:

- Identidade administrada pelo NestJS.
- E-mail e senha.
- Argon2id como direção inicial.
- Bibliotecas mantidas para componentes críticos de segurança.
- Sessões opacas persistidas no PostgreSQL.
- Revogação no servidor.
- Expiração absoluta e por inatividade.
- Novo identificador de sessão após login e mudanças relevantes de segurança.
- Autorização financeira obrigatória no backend.

Não implemente inicialmente JWT, refresh tokens, Redis, MFA ou identidade distribuída sem necessidade demonstrável.

Não implemente algoritmos criptográficos ou protocolos próprios.

A biblioteca definitiva e seus parâmetros permanecem pendentes de validação técnica.

##### 2. Cookies e comunicação

Aprovo a estratégia de origem pública comum, com Next.js responsável pela interface e NestJS responsável pela API.

Considere:

- Reverse Proxy.
- HTTPS.
- TLS.
- Cookie HttpOnly.
- Secure em produção.
- Restrição ao host.
- SameSite Lax como candidata.
- Proteção CSRF.
- Validação de origem.
- Requisições GET sem efeitos financeiros.
- SSR autenticado.
- Comunicação servidor-servidor.
- Propagação adequada de cookies.
- Políticas de cache privado.

Não exponha credenciais de sessão ao JavaScript.

Avalie armazenar somente o digest do segredo da sessão.

A proteção de rotas no Next.js não substitui a autenticação e autorização no NestJS.

Não introduza um BFF com lógica de autenticação duplicada sem justificativa.

##### 3. Jornadas de identidade

Aprovo:

- Cadastro.
- Login.
- Logout.
- Verificação de e-mail.
- Reenvio de verificação.
- Recuperação de senha.
- Redefinição de senha.
- Alteração de senha.
- Expiração de sessão.
- Revogação de sessão.

Diferencie identidade cadastrada, sessão autenticada, e-mail verificado, conta ativa e elegibilidade financeira.

Defina posteriormente políticas para unicidade e canonicalização do e-mail sem presumir equivalências específicas entre provedores de e-mail.

Não determine parâmetros numéricos arbitrários.

##### 4. Concessão inicial

Para contas convencionais, a inicialização financeira deverá ocorrer após autenticação válida e verificação de e-mail.

Preserve:

- Crédito virtual de R$ 10.000,00.
- Concessão única por conta.
- Atomicidade.
- Idempotência.
- Proteção concorrente.
- Lançamentos obrigatórios no Ledger.
- Capital concedido historicamente.
- Recuperação após falhas.

Não realize novo crédito por login, recuperação de senha, renovação de sessão ou retry.

Não mantenha transações financeiras abertas enquanto aguarda serviços de e-mail.

O modo demonstrativo poderá possuir uma política de elegibilidade específica, a ser aprovada na decisão #016, sem eliminar as invariantes financeiras.

##### 5. Autorização

Obtenha a identidade confiável a partir da sessão validada pelo servidor.

Verifique autorização por titular e relações entre recursos.

Considere:

- Carteiras.
- Saldos.
- Posições.
- Intenções.
- Estimativas.
- Ordens.
- Execuções.
- Movimentações.
- Histórico.
- Indicadores patrimoniais.
- Exportações.
- Caches.
- Assinaturas em tempo real.

Não utilize UUIDs ou identificadores enviados pelo cliente como prova de autorização.

Adote negação por padrão.

##### 6. Recuperação de senha

Considere:

- Tokens aleatórios de alta entropia.
- Finalidade específica.
- Expiração.
- Consumo único e atômico.
- Armazenamento seguro de representação do token.
- Respostas resistentes à enumeração.
- URLs originadas de configuração confiável.
- Redefinição mediante confirmação explícita.
- Revogação das sessões existentes após redefinição.

Avalie o tratamento de múltiplos tokens de recuperação ativos, reenvios e tentativas concorrentes.

Abrir um link não deverá redefinir a senha.

Não registre senhas, cookies, tokens ou links completos de recuperação em logs ou analytics.

##### 7. Segurança complementar

Durante a especificação correspondente, avalie um Threat Model objetivo, considerando STRIDE como referência candidata.

Identifique:

- Recursos protegidos.
- Fronteiras de confiança.
- Superfícies de ataque.
- Ameaças relevantes.
- Controles preventivos.
- Controles detectivos.
- Testes de segurança.
- Riscos residuais.

Considere XSS, CSRF, BOLA, IDOR, session fixation, session hijacking, brute force, credential stuffing, account enumeration, replay, SQL injection e exposição de dados sensíveis.

Não transforme Threat Modeling em uma etapa burocrática ou excessivamente abrangente.

##### 8. Sessões e operações concorrentes

Avalie posteriormente:

- Revogação concorrente com requisições autenticadas.
- Revogação durante confirmação financeira.
- Desativação de conta.
- Alterações de senha.
- Renovação simultânea de sessões.
- Expiração durante operações.

Defina o ponto em que a autorização será considerada válida e quando deverá ser reavaliada.

Não prometa cancelar transações financeiras já confirmadas.

Considere as garantias transacionais e idempotentes aprovadas anteriormente.

##### 9. Conexões persistentes

Quando forem especificados WebSocket ou SSE para recursos individualizados, avalie:

- Autenticação da conexão.
- Autorização de assinaturas.
- Isolamento por titular.
- Expiração da sessão.
- Revogação.
- Desconexão.
- Reconexão.
- Revalidação de autorização.

Uma conexão previamente autenticada não deverá possuir acesso indefinido a recursos privados após perder elegibilidade.

Diferencie dados públicos de mercado e informações financeiras individualizadas.

##### 10. Privacidade

Preserve a direção de:

- Minimização de dados pessoais.
- Ausência de coleta desnecessária de CPF ou documentos.
- Consentimento de analytics quando aplicável.
- Separação entre cookies necessários e opcionais.
- Gestão de secrets.
- Retenção definida por finalidade.
- Exclusão ou anonimização conforme política aplicável.
- Revogação de acesso.
- Observabilidade sem exposição de credenciais.

Não presuma que o Ledger de um simulador cria obrigação legal de retenção financeira indefinida.

##### 11. Testes

Preserve a estratégia proposta de testes unitários, integração, contratos HTTP e E2E.

Destaque:

- Isolamento entre dois usuários.
- Acesso horizontal indevido.
- Sessão expirada.
- Sessão revogada.
- Session fixation.
- CSRF.
- Cadastro concorrente.
- Token de recuperação reutilizado.
- Token com finalidade incompatível.
- Consumo concorrente de tokens.
- Concessão inicial duplicada.
- Revogação concorrente.
- Proteção de cache.
- Ausência de credenciais em logs.

Utilize PostgreSQL real para comprovar garantias de unicidade, atomicidade e concorrência.

##### 12. Evidências do spike anterior

Considere registrado que os arquivos temporários do spike #014 não estão mais disponíveis.

Não reconstrua arquivos ausentes apresentando-os como evidências originais.

Não repita o experimento exclusivamente para recuperar esses artefatos.

Preserve a distinção entre o relatório apresentado na conversa e as evidências brutas que não estão mais acessíveis.

<a id="decision-016"></a>

## #016 — Modo demonstrativo

**Decisão aprovada:** Demo individual temporária, sem e-mail/senha, identidade persistida, sessão opaca e carteira isolada.

**Justificativa:** Acesso simples para recrutadores usando o mesmo núcleo financeiro.

**Invariantes:** Crédito único por identidade; nova demo sem reset destrutivo; prova de posse para recuperação; sem operações artificiais de preenchimento.

**Condições:** Aprovada com controle de admissão e descarte consistente.

**Pendências vigentes:** Expiração, retenção, capacidade, proteção contra abuso e encerramento concorrente.

**Dependências:** #004, #010B, #011, #015.

**Refinamentos posteriores:** #017 condiciona capacidade e operação; identidade de tentativa pública não autoriza recuperação.

**Origem:** Anexo `0b0d86e3-da33-487a-a274-eaa59f87b84f/Pasted text.txt`.

### Cláusulas de origem preservadas

Aprovo a experiência demonstrativa individual e temporária, sem cadastro convencional, e-mail ou senha, utilizando sessões opacas, identidade persistida e carteira isolada com crédito virtual inicial de R$ 10.000,00.

Aprovo a criação de uma nova identidade e carteira para novas experiências, sem reset destrutivo da carteira anterior.

##### 1. Estratégia demonstrativa aprovada

Considere:

- Acesso pelo botão Experimentar demonstração.
- Identidade demonstrativa individual.
- Ausência de cadastro convencional.
- Sessão opaca protegida.
- Persistência no PostgreSQL.
- Isolamento lógico por titular.
- Crédito virtual único por conta.
- Utilização do mesmo núcleo financeiro das contas convencionais.
- Expiração controlada pelo servidor.
- Histórico financeiro individual.
- Retenção limitada por política.

Não implemente inicialmente:

- Conta global compartilhada.
- Credenciais públicas compartilhadas.
- Reset destrutivo.
- Recargas virtuais arbitrárias.
- Migração da demonstração para conta convencional.
- Recuperação de acesso demonstrativo.
- Carteiras operacionais preenchidas artificialmente.
- Fingerprinting invasivo.
- Infraestrutura independente por visitante.

##### 2. Segurança e elegibilidade

A exceção de verificação de e-mail aplica-se exclusivamente ao ingresso e à elegibilidade da identidade demonstrativa.

Preserve integralmente:

- Autorização por titular.
- Precisão decimal.
- Idempotência.
- Atomicidade.
- Concorrência.
- Ledger.
- Wallet.
- Regras de negociação.
- Integridade financeira.
- Reconciliação.
- Políticas de valorização.

Uma conta demonstrativa não deverá possuir acesso privilegiado ou capacidade de ignorar validações financeiras.

##### 3. Inicialização e idempotência

Proteja a criação da demonstração antes mesmo da existência de uma sessão financeira pronta.

Avalie:

- Deduplicação da tentativa inicial.
- Cliques concorrentes.
- Perda de resposta.
- Recuperação segura.
- Inicialização incompleta.
- Criação de sessão.
- Concessão única.
- Constraints.
- Transações.

A recuperação de uma tentativa deverá exigir prova de posse adequada.

Não permita recuperar uma credencial ou carteira de outro visitante utilizando exclusivamente um identificador público de tentativa.

Não considere desabilitar um botão no front-end como garantia de idempotência.

##### 4. Jornada do recrutador

A experiência deverá apresentar:

- Página pública de entrada.
- Botão Experimentar demonstração.
- Informação clara de que os recursos são virtuais.
- Informação sobre a natureza temporária da experiência.
- Inicialização da carteira.
- Dashboard.
- Orientação para a primeira negociação.
- Consulta de ativos.
- Compra e venda.
- Histórico.
- Indicadores patrimoniais.
- Encerramento.
- Possibilidade de iniciar nova demonstração.

Caso exista uma demonstração válida, ofereça continuidade.

Não substitua silenciosamente uma sessão convencional autenticada por uma sessão demonstrativa.

##### 5. Apresentação técnica do portfólio

Inclua como requisito de experiência uma área pública de apresentação técnica do projeto.

Considere:

- Visão geral da arquitetura.
- Stack tecnológica.
- Decisões arquiteturais.
- Design System.
- Estratégia de testes.
- Segurança.
- Observabilidade.
- SDD.
- TDD.
- OpenSpec.
- Documentação.
- Links para o repositório público, quando disponível.
- Evidências técnicas efetivamente produzidas.

Essa área deverá ser independente da sessão demonstrativa.

Não apresente garantias ainda não implementadas ou comprovadas como resultados concluídos.

##### 6. Encerramento, expiração e retenção

Diferencie:

- Expiração por inatividade.
- Expiração absoluta da sessão.
- Vida máxima da demonstração.
- Revogação.
- Encerramento.
- Retenção.
- Remoção controlada.

Heartbeats, polling e atualizações automáticas de mercado não deverão manter uma demonstração indefinidamente ativa.

Fechar uma aba não deverá ser considerado evidência confiável de encerramento.

Não apague lançamentos isoladamente, comprometendo a consistência contábil.

Avalie subcontas técnicas associadas à identidade demonstrativa como alternativa para facilitar descarte consistente.

Não determine antecipadamente a modelagem física.

##### 7. Controle de admissão e abuso

Avalie:

- Criação concorrente de demonstrações.
- Rate limiting por ação.
- Limites por origem.
- Capacidade global.
- Quantidade de demonstrações simultâneas.
- Limites de consumo de recursos.
- Expiração de conexões privadas.
- Retenção.
- Limpeza.
- Prevenção de abuso.
- Custos operacionais.

O controle de capacidade não deverá depender exclusivamente de uma contagem anterior à criação, caso requisições concorrentes possam ultrapassar o limite.

Não presuma que seja possível garantir uma única conta demonstrativa por pessoa.

CAPTCHA poderá ser avaliado posteriormente mediante evidência de abuso.

##### 8. Dados demonstrativos

A carteira operacional deverá iniciar somente com o crédito virtual aprovado.

Não execute negociações automaticamente para preencher gráficos ou posições.

Fixtures didáticas poderão existir em áreas claramente identificadas, separadas do núcleo financeiro operacional.

Não utilize preços fictícios como fallback silencioso de dados reais indisponíveis.

Preserve as condições de licenciamento e publicação da decisão #014.

##### 9. Testes

Considere:

- Isolamento entre visitantes.
- Criação concorrente.
- Retry após perda de resposta.
- Inicialização incompleta.
- Recuperação autorizada da tentativa.
- Crédito único.
- Sessão expirada.
- Revogação.
- Múltiplas abas.
- Acesso horizontal indevido.
- Capacidade global.
- Encerramento concorrente com operações financeiras.
- Nova demonstração sem transferência de histórico.
- Limpeza consistente dos registros.
- Indisponibilidade de mercado.

Utilize PostgreSQL real para comprovar as garantias transacionais quando chegarmos à implementação.

<a id="decision-017"></a>

## #017 — Infraestrutura e orçamento

**Decisão aprovada:** VPS Linux única com Compose, PostgreSQL local, origem comum, backups externos e observabilidade progressiva.

**Justificativa:** Operação simples e custo proporcional ao portfólio.

**Invariantes:** Desenvolvimento local prioritário; restore verificado; banco não exposto; telemetria não condiciona commit financeiro.

**Condições:** Aprovada como direção; 2 vCPUs/4 GiB hipótese; R$ 300/mês envelope, sem contratação.

**Pendências vigentes:** Provedor/região, domínio, e-mail, capacidade, RPO/RTO, backups, custos e deploy.

**Dependências:** #014, #015/#016, #018.

**Refinamentos posteriores:** #018 indica Caddy, GHCR e Pino candidatos; APM/RUM pagos exigem orçamento próprio.

**Origem:** Anexo `49c48e97-35ef-4500-a27b-2dc5bf0cbe22/Pasted text.txt`.

### Cláusulas de origem preservadas

Aprovo a direção de VPS única com Docker Compose, Next.js, NestJS e PostgreSQL inicialmente local, backups consistentes fora da máquina e observabilidade progressiva.

Aprovo 2 vCPUs e 4 GiB de RAM como hipótese inicial de dimensionamento, não como capacidade comprovada.

##### 1. Estratégia de infraestrutura

Considere:

- Linux.
- VPS.
- Docker.
- Docker Compose.
- Next.js.
- NestJS.
- PostgreSQL.
- Rede interna de containers.
- Volumes persistentes.
- Reverse Proxy.
- Origem pública comum.
- HTTPS e TLS.
- Firewall.
- Gestão de secrets.
- Health checks.
- GitHub Actions.
- Registro de imagens.
- Backups externos.
- Restore testado.

DigitalOcean permanece como referência de orçamento e AWS Lightsail como alternativa comparável.

Provedor, região, sistema operacional e configurações definitivas permanecem sujeitos à validação.

Não introduza inicialmente Kubernetes, microsserviços, infraestrutura distribuída ou alta disponibilidade artificialmente complexa.

##### 2. Estratégia de orçamento

Considere R$ 300 mensais como envelope inicial proposto de planejamento para a publicação, não como autorização de contratação ou obrigação de gasto.

Priorize desenvolvimento local durante:

- Product Discovery.
- Documentação.
- Foundation.
- Implementação das funcionalidades.
- Testes.
- Validações técnicas.

A contratação da infraestrutura deverá ocorrer somente quando houver necessidade concreta e autorização específica.

Não inclua automaticamente Datadog APM/RUM pagos continuamente ou licença comercial de dados no orçamento básico.

Esses serviços deverão possuir avaliação e orçamento próprios.

Não trate créditos promocionais como custos recorrentes sustentáveis.

##### 3. Ambientes

Considere inicialmente:

- Desenvolvimento local.
- Testes automatizados.
- Ambiente de CI.
- Produção, quando autorizada.

Não considere obrigatório um ambiente de staging pago permanentemente ativo.

Avalie ambientes temporários ou locais para validações específicas.

Preserve isolamento entre credenciais, bancos de dados e configurações dos ambientes.

##### 4. Containers e persistência

Utilize Docker Compose como direção para organização do ambiente local e da produção inicial.

Avalie posteriormente as diferenças necessárias entre essas configurações.

Considere:

- Imagens versionadas.
- Containers substituíveis.
- Volumes persistentes.
- Redes privadas.
- Health checks.
- Encerramento gracioso.
- Limites de recursos.
- Usuários sem privilégios desnecessários.
- Imagens mínimas.
- Segurança da cadeia de dependências.

Não trate volumes Docker como substitutos de backup.

Não exponha o PostgreSQL diretamente à internet.

##### 5. Reverse Proxy

Preserve a origem comum aprovada na decisão #015.

Avalie Caddy e Nginx como candidatos.

Considere:

- TLS.
- Renovação automática de certificados.
- Roteamento.
- API.
- SSR.
- WebSocket.
- SSE.
- Timeouts.
- Buffering.
- Headers confiáveis.
- Limites de requisições.
- Segurança HTTP.

Não selecione a tecnologia definitiva sem justificar sua aderência.

##### 6. CI/CD

Utilize GitHub Actions como direção inicial.

Avalie GitHub Container Registry como candidato para publicação de imagens.

Considere:

- Lint.
- Formatação.
- Type checking.
- Testes unitários.
- Testes de integração.
- Testes E2E.
- Análise de dependências.
- Análise de segurança.
- Build.
- Versionamento de imagens.
- Migrações controladas.
- Deploy autorizado.
- Health checks.
- Estratégia de recuperação.

Priorize builds no CI em vez de compilação na VPS pequena.

Não considere rollback de imagem suficiente para desfazer migrações incompatíveis.

##### 7. Backups e recuperação

Diferencie:

- Snapshot da máquina.
- Backup consistente do PostgreSQL.
- Volume persistente.
- Backup externo.
- Restore.
- RPO.
- RTO.
- Retenção.

Antes da publicação, deverá existir uma estratégia de recuperação testada.

O processo deverá considerar:

- Criptografia.
- Controle de acesso.
- Armazenamento externo.
- Restauração isolada.
- Reconciliação entre Ledger e Wallet.
- Reconciliação de execuções e Portfolio.
- Verificação da integridade dos dados.

Não determine frequência e retenção arbitrariamente.

##### 8. Observabilidade progressiva

Preserve Datadog como direção tecnológica do projeto.

Entretanto, diferencie:

- Instrumentação.
- Coleta.
- Transporte.
- Armazenamento.
- Visualização.
- Alertas.
- Produtos pagos.
- Trials.
- Camadas gratuitas.

Considere inicialmente:

- Logs estruturados.
- Métricas essenciais.
- Health checks.
- Correlação de requisições.
- Monitoramento de erros.
- Monitoramento do feed.
- Monitoramento de banco e recursos.
- Controle de custos.

Avalie instrumentação padronizada e desacoplada dos planos comerciais sempre que for útil.

Não introduza uma plataforma de observabilidade excessivamente complexa.

APM e RUM pagos continuamente exigirão aprovação orçamentária específica.

Mantenha Session Replay desativado inicialmente.

Preserve GA4 como analytics de produto, com privacidade e consentimento quando aplicável.

##### 9. Dimensionamento

Os cenários apresentados permanecem ilustrativos.

Avalie posteriormente:

- CPU.
- Memória.
- Pool de conexões.
- Concorrência.
- SSR.
- Hashing de senhas.
- Conexões persistentes.
- Feed de mercado.
- Amostragem patrimonial.
- Armazenamento.
- Backups.
- Logs.
- Traces.
- Tráfego.
- Retenção.
- Contas demonstrativas.

Uma conexão WebSocket ou SSE não deverá ocupar permanentemente uma conexão do PostgreSQL sem necessidade.

Considere aumento vertical da máquina ou separação do banco antes de introduzir arquitetura distribuída.

##### 10. Dependências pendentes

Preserve como pendências:

- Provedor de hospedagem.
- Região.
- Acesso ao provedor de mercado.
- Licenciamento dos dados.
- Domínio.
- Reverse Proxy.
- Serviço de e-mail.
- Orçamento definitivo.
- Dimensionamento.
- RPO.
- RTO.
- Frequência e retenção de backups.
- Limites de contas demonstrativas.
- Custos de observabilidade.
- Estratégia definitiva de deploy.

Não contrate, provisione ou configure serviços nesta interação.

<a id="decision-018"></a>

## #018 — Consolidação da stack

**Decisão aprovada:** pnpm/Turbo, Next/React/TS, Nest/Express, PostgreSQL, contratos públicos e Design System; dependências progressivas.

**Justificativa:** Base coerente com monólito modular, domínio independente e objetivos educacionais.

**Invariantes:** Sem shared genérico, entidades Prisma no domínio ou acesso financeiro direto pelo front-end; cache apenas apropriado.

**Condições:** Aprovada com validações: PostgreSQL 18, Prisma 7, Decimal.js, ESM, SSE e ferramentas candidatas.

**Pendências vigentes:** Compatibilidade conjunta, licenças, versões, transações, decimais, Vitest/DI e SSE autenticado.

**Dependências:** #009B/#009C, #010B, #015–#017.

**Refinamentos posteriores:** #019 define governança e cinco Foundations; aprovação de stack não autoriza instalação.

**Origem:** Anexo `3467f2ab-b22c-46b9-8ab9-9f74ec20dfaf/Pasted text.txt`.

### Cláusulas de origem preservadas

Aprovo a direção tecnológica recomendada, preservando as escolhas condicionais e a introdução progressiva das dependências.

A aprovação da stack não representa autorização para instalação, scaffolding ou implementação.

##### 1. Monorepo

Aprovo:

- pnpm Workspaces.
- Turborepo.
- Aplicações web e API no mesmo repositório.
- Design System compartilhado.
- Contratos públicos compartilhados.
- Configurações compartilhadas quando houver reutilização real.

Considere a organização conceitual:

- apps/web
- apps/api
- packages/ui
- packages/contracts

Evite um pacote shared genérico acumulando responsabilidades.

Não permita que o front-end importe entidades privadas do domínio financeiro ou modelos de persistência.

Configure futuramente o cache do Turborepo considerando a natureza determinística das tarefas.

Não reutilize indiscriminadamente resultados de testes dependentes de banco, rede ou ambiente externo.

Cache remoto e publicação independente de packages não são requisitos iniciais.

##### 2. Front-end

Aprovo a direção:

- Next.js App Router.
- React.
- TypeScript strict.
- Tailwind CSS.
- Design System próprio.
- Tokens CSS.
- Storybook.
- Temas claro e escuro.
- HTML semântico.
- Acessibilidade.
- Responsividade.
- SEO nas páginas públicas.
- TanStack Query para Server State.
- React e URL para estado local.
- React Hook Form e Zod para formulários.

Considere Radix UI para comportamentos complexos, mediante necessidade.

Considere Lightweight Charts como primeira candidata para gráficos financeiros.

Zustand e bibliotecas adicionais de gráficos somente deverão entrar mediante necessidade concreta.

Redux Toolkit não será adotado inicialmente.

Não duplique fontes de verdade para saldos, posições ou outros recursos financeiros.

##### 3. Back-end

Aprovo:

- Node.js.
- NestJS.
- Express.
- TypeScript strict.
- Monólito modular.
- Clean Architecture.
- DDD.
- Dependency Injection.
- Dependency Inversion.
- Zod para validação de contratos.
- OpenAPI.
- Configuração validada.
- Tratamento centralizado de erros na borda HTTP.
- Logging estruturado.

ESM permanece como direção candidata, condicionada à compatibilidade conjunta.

Avalie Pino para logging estruturado, sem duplicação desnecessária de pipelines.

O domínio financeiro deverá permanecer independente de NestJS, Prisma e detalhes dos provedores.

Não transforme cada conceito identificado no discovery obrigatoriamente em uma classe, entidade, tabela ou Value Object.

##### 4. Persistência

Aprovo PostgreSQL 18 como linha candidata e Prisma 7 como primeira alternativa de persistência a validar.

A adoção definitiva do Prisma deverá comprovar:

- Compatibilidade com Node.js, TypeScript e NestJS.
- Compatibilidade com ESM, quando adotado.
- PostgreSQL real.
- NUMERIC.
- Conversão decimal sem Number.
- Transações interativas.
- Contexto transacional compartilhado.
- READ COMMITTED.
- Locks pessimistas.
- Consultas parametrizadas.
- Constraints.
- Migrações SQL revisáveis.
- Rollback.
- Concorrência.
- Pool de conexões.

Não utilize tipos gerados pelo Prisma como entidades do domínio financeiro.

Não encerre a transação isoladamente em cada repositório quando o caso de uso exigir atomicidade entre múltiplas responsabilidades.

Caso Prisma não atenda adequadamente aos requisitos, avalie Kysely ou Drizzle sem instalar múltiplas alternativas desnecessariamente.

##### 5. Aritmética financeira

Aprovo Decimal.js como primeira candidata.

A adoção definitiva permanece condicionada à validação das políticas financeiras.

Considere:

- Precisão intermediária.
- Escalas.
- ROUND_HALF_EVEN.
- Arredondamento.
- Limites de magnitude.
- Divisões.
- Resíduos.
- Custo de aquisição.
- Taxas.
- Reconciliação.
- Serialização.
- Conversão para PostgreSQL NUMERIC.

Não considere a biblioteca suficiente para garantir automaticamente a integridade dos cálculos.

Não utilize configurações globais mutáveis que possam modificar silenciosamente o comportamento financeiro de outros módulos.

##### 6. Comunicação em tempo real

Aprovo WebSocket como direção de integração com o provedor externo.

Considere ws e o cliente nativo do Node.js como candidatos.

Aprovo SSE como primeira candidata para publicação de dados do NestJS ao navegador, mantendo comandos financeiros via HTTP.

A escolha definitiva deverá considerar:

- Autenticação.
- Autorização.
- Revogação.
- Expiração de sessão.
- Snapshot.
- Versionamento.
- Reconexão.
- Eventos perdidos.
- Backpressure.
- Buffering.
- Timeouts.
- Múltiplas abas.
- Limites de conexões.
- Compatibilidade com Reverse Proxy.

Não introduza Socket.IO sem necessidade demonstrável.

##### 7. Identidade

Preserve integralmente as decisões #015 e #016.

Considere:

- Sessões opacas no PostgreSQL.
- Cookies protegidos.
- Argon2id.
- Verificação de e-mail.
- Recuperação de senha.
- Autorização por titular.
- Contas demonstrativas isoladas.

As bibliotecas definitivas de autenticação e sessão permanecem condicionadas à validação técnica.

Não introduza JWT, refresh tokens ou Redis apenas por conveniência de uma biblioteca.

##### 8. Qualidade e testes

Aprovo:

- ESLint.
- Prettier.
- TypeScript strict.
- Vitest como direção comum.
- React Testing Library.
- @nestjs/testing.
- Supertest.
- Playwright.
- Testcontainers como candidato.
- fast-check para propriedades financeiras.

A compatibilidade do Vitest com decorators, metadados e Dependency Injection do NestJS deverá ser comprovada.

Testes com mocks não substituem testes de concorrência, locks, constraints e transações com PostgreSQL real.

Husky, lint-staged e Commitlint poderão ser adotados conforme a governança definida na próxima decisão.

##### 9. Infraestrutura

Preserve a decisão #017.

Considere:

- Docker.
- Docker Compose.
- GitHub Actions.
- GHCR como candidato.
- Caddy como primeira candidata a Reverse Proxy.
- Nginx como alternativa.
- VPS.
- PostgreSQL local inicialmente.
- Backups externos.
- Restore.
- Datadog progressivo.
- GA4.

Não contrate infraestrutura durante a Foundation.

Não introduza Kubernetes, Kafka, microsserviços ou serviços distribuídos sem requisitos concretos.

##### 10. Versões e compatibilidade

As versões apresentadas no relatório são candidatas.

Antes do scaffolding da Foundation, revalide:

- Ambiente WSL.
- Node.js.
- pnpm.
- OpenSpec.
- Docker e Docker daemon.
- Next.js.
- React e React DOM.
- NestJS.
- TypeScript.
- Prisma.
- PostgreSQL.
- Storybook.
- Vitest.
- ESLint.
- Dependências nativas.
- Peer dependencies.
- Licenças.

Fixe posteriormente versões exatas e lockfile.

Não atualize ferramentas globais automaticamente.

Não utilize latest indiscriminadamente em imagens ou dependências.

Não ignore conflitos de peer dependencies.

Caso a combinação candidata não seja viável, apresente alternativas e impactos antes de substituir as tecnologias aprovadas.

##### 11. Foundation v0.1

Aprovo o recorte enxuto proposto:

- Workspace.
- Orquestração de tarefas.
- Aplicação Next.js mínima.
- Aplicação NestJS mínima.
- Configurações compartilhadas necessárias.
- TypeScript.
- Lint e formatação.
- Ambiente PostgreSQL local.
- Caminho inicial de migrações.
- Contrato HTTP mínimo.
- OpenAPI.
- Design System inicial.
- Storybook.
- Health checks.
- Logging.
- Testes mínimos significativos.
- CI de verificação e build.

Organize essas entregas em mudanças pequenas do OpenSpec, conforme a governança que será aprovada.

Não concentre obrigatoriamente toda a Foundation em uma única mudança.

Não implemente antecipadamente autenticação completa, Wallet, Ledger, Trading, Portfolio, feed de mercado ou dashboard financeiro.

<a id="decision-019"></a>

## #019 — Governança e organização

**Decisão aprovada:** SDD/OpenSpec, TDD proporcional, evidências duráveis, contexto persistente e revisão humana.

**Justificativa:** Continuidade, aprendizado e controle de escopo sem burocracia artificial.

**Invariantes:** Sem implementação por aprovação de planejamento; sem Git de escrita sem autorização; sem inventar evidências.

**Condições:** Aprovada; discovery formalmente encerrado pelo checkpoint final.

**Pendências vigentes:** Formalização e aprovação humana do lote documental; preparo de toolchain/OpenSpec em etapa própria.

**Dependências:** #001–#018 e checkpoint final.

**Refinamentos posteriores:** Autorização final permite somente os 16 arquivos documentais e diretórios necessários.

**Origem:** Anexo `c7643722-1144-4707-aa27-165a5ae9193a/Pasted text.txt`.

### Cláusulas de origem preservadas

Aprovo a governança proposta, preservando a estratégia de mudanças pequenas, especificações verificáveis, testes significativos, evidências e aprovação humana.

Considero esta a última decisão planejada do Product Discovery complementar.

##### 1. Governança de engenharia

Aprovo a utilização pragmática de:

- Clean Architecture.
- DDD.
- SOLID.
- Clean Code.
- TypeScript strict.
- Separação de responsabilidades.
- Dependency Injection.
- Dependency Inversion.
- Modularidade.
- Segurança.
- Acessibilidade.
- Performance.
- Observabilidade.
- Documentação.
- Testes.
- Revisão humana.

Não introduza abstrações, interfaces, classes, módulos ou padrões de projeto sem justificar sua necessidade.

Falhas de integridade financeira, autorização ou segurança crítica não deverão ser aceitas como dívida técnica para liberar funcionalidades afetadas.

##### 2. Engenharia de IA

Aprovo:

- Desenvolvimento assistido pelo Codex.
- AGENTS.md como fonte de instruções duráveis.
- SESSION.md como passagem de contexto.
- SDD.
- OpenSpec.
- TDD.
- Human-in-the-Loop.
- Rastreabilidade.
- Controle de escopo.
- Aprovação explícita.
- Validação de resultados.

Ao retomar uma sessão:

1. Leia as instruções aplicáveis.
2. Leia SESSION.md.
3. Verifique o estado real do repositório.
4. Identifique a mudança atual.
5. Consulte especificações e decisões relacionadas.
6. Verifique autorizações vigentes.
7. Identifique inconsistências.
8. Continue somente dentro do escopo autorizado.

Não utilize SESSION.md como substituto de especificações, testes ou evidências.

##### 3. Engenharia de prompt

Considere como estrutura padrão:

- Objetivo.
- Contexto.
- Escopo autorizado.
- Restrições.
- Critérios de aceitação.
- Verificações.
- Aprendizado.

O campo Aprendizado deverá orientar as explicações técnicas relevantes para meu desenvolvimento profissional.

Quero compreender especialmente:

- Arquitetura de back-end.
- NestJS.
- PostgreSQL.
- Prisma.
- Transações.
- Concorrência.
- Locks.
- Idempotência.
- Ledger.
- Precisão financeira.
- Segurança.
- Integrações.
- Observabilidade.
- Infraestrutura.

Não quero apenas receber código gerado.

Explique o problema resolvido, a decisão técnica, alternativas relevantes, trade-offs e como o comportamento foi verificado.

Não transforme cada linha de código em uma explicação desnecessária.

##### 4. Estratégia documental

Aprovo a separação de responsabilidades proposta para:

- README.md.
- AGENTS.md.
- PRD.md.
- ROADMAP.md.
- SESSION.md.
- CONTRIBUTING.md.
- ADRs.
- Registro das decisões de discovery.
- Documentação de arquitetura.
- Registro de riscos.
- Registro de pendências.
- Parâmetros financeiros.
- Relatórios de spikes.
- Documentação de API.
- Evidências.
- Documentação de usuário.
- Apresentação técnica do portfólio.
- Artefatos OpenSpec.

Prefira referências entre documentos em vez de duplicação.

Identifique claramente a fonte de verdade de cada informação.

Não altere silenciosamente decisões aprovadas em documentos posteriores.

Crie documentos progressivamente, conforme necessidade e autorização.

##### 5. Idioma

Aprovo:

- Documentação técnica em português.
- Conteúdo educacional em português.
- Explicações em português.
- Código em inglês.
- Identificadores em inglês.
- Nomes de arquivos e diretórios em inglês.
- Branches em inglês.
- Mensagens de commit em inglês.
- Convenções técnicas em inglês.

Preserve os marcadores obrigatórios dos artefatos OpenSpec.

Um resumo público em inglês poderá ser acrescentado posteriormente.

##### 6. OpenSpec

Aprovo o workflow conceitual:

- Definição da mudança.
- Proposal.
- Specs.
- Design.
- Tasks.
- Validação.
- Revisão humana.
- Autorização de implementação.
- Implementação incremental.
- Verificação.
- Revisão do resultado.
- Integração Git.
- Sincronização e arquivamento autorizados.

Preserve as dependências entre artefatos definidas pelo schema instalado.

Specs e Design poderão ser refinados conjuntamente quando permitido.

Diferencie validação estrutural dos artefatos, verificação da implementação e aprovação humana.

Não considere tarefas marcadas como concluídas uma prova suficiente de implementação.

Utilize skip_specs somente quando a mudança realmente não alterar comportamento especificável e o workflow permitir.

Priorize uma mudança principal em andamento.

##### 7. TDD

Aprovo Red, Green e Refactor para comportamentos relevantes.

Priorize:

- Invariantes financeiras.
- Regras de domínio.
- Precisão.
- Arredondamento.
- Idempotência.
- Concorrência.
- Atomicidade.
- Autorização.
- Validação.
- Tratamento de falhas.

Utilize testes unitários, integração, contratos, E2E, propriedades, concorrência e segurança conforme a necessidade.

Não imponha TDD artificialmente para documentação, formatação ou mudanças exclusivamente cosméticas.

Não estabeleça meta arbitrária de cobertura.

Utilize PostgreSQL real quando a garantia depender do comportamento do banco.

##### 8. Git e versionamento

Aprovo:

- main como branch principal.
- Branches curtas por mudança.
- Conventional Commits.
- Commits pequenos e coesos.
- Pull Requests.
- Revisão humana.
- Squash merge como estratégia inicial candidata.
- Semantic Versioning.
- Tags de releases.
- Notas de versão.
- Proteção da branch principal conforme disponibilidade.

Não introduza uma branch develop permanente.

Oriente-me nos momentos adequados para realizar commits.

Antes de sugerir um commit, apresente:

- Objetivo do incremento.
- Arquivos envolvidos.
- Verificações realizadas.
- Resultado dos testes.
- Limitações.
- Mensagem sugerida.

Nenhuma criação de branch, commit, push, merge, tag ou publicação está autorizada automaticamente.

Não simule revisores humanos inexistentes.

##### 9. Definition of Ready

Uma mudança estará pronta para implementação quando possuir:

- Escopo definido.
- Especificações revisadas.
- Design técnico suficiente.
- Critérios de aceitação verificáveis.
- Dependências conhecidas.
- Bloqueadores resolvidos.
- Autorização explícita.

##### 10. Definition of Done

Uma mudança estará concluída quando possuir:

- Comportamento especificado atendido.
- Testes relevantes executados e aprovados.
- Invariantes preservadas.
- Verificações de qualidade.
- Segurança avaliada conforme o impacto.
- Documentação coerente.
- Evidências preservadas.
- Diff revisado.
- Ausência de defeitos bloqueadores.
- Aprovação humana.

Diferencie implementação concluída, mudança integrada e release publicada.

##### 11. Preservação de evidências

Aprovo a estratégia de:

- Relatórios duráveis.
- Índice de artefatos.
- Evidências públicas sanitizadas.
- Evidências privadas com acesso restrito.
- Retenção explícita.
- Registro de versões e ambiente.
- Identificação da mudança e do commit, quando aplicável.
- Resultados reais de testes.
- Limitações.
- Registro de comandos ou procedimentos relevantes.

Não mantenha evidências necessárias exclusivamente em diretórios temporários.

Não publique credenciais, dados pessoais ou informações cuja licença não permita divulgação.

Preserve o relatório do spike #014 com a indicação de que seus artefatos originais estão indisponíveis.

Não reconstrua evidências ausentes como se fossem originais.

##### 12. Foundation v0.1

Aprovo como direção preliminar a seguinte divisão:

1. Workspace Foundation.
2. Application Foundation.
3. HTTP Contract Foundation.
4. Persistence Foundation.
5. Design System Foundation.

Cada mudança deverá possuir escopo verificável, dependências explícitas e critérios de aceitação.

Esses nomes representam candidatos, não propostas OpenSpec criadas ou aprovadas para implementação.

Não introduza funcionalidades completas do MVP dentro da Foundation.
