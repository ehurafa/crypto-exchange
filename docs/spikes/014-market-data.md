# Technical Spike #014 — validação técnica básica parcial

Estado: rodada encerrada e aceita como **validação técnica básica parcial**. Adoção definitiva da Binance não aprovada; Mercado Bitcoin é alternativa principal e Brasil Bitcoin secundária. Este documento preserva o registro disponível, não reproduz experimento.

## Fontes e limite de evidência

Autorização histórica: anexo `07a8fe04-887a-4e21-8745-eb116e17c660`. Encerramento aprovado: `1646979b-533c-47fb-ad0a-b92cf2f59090`. #015 registra a indisponibilidade dos artefatos. Fonte canônica: [decisão #014](../discovery/decisions.md#decision-014).

**Artefatos originais indisponíveis.** O diretório temporário anteriormente referido foi `/tmp/cryptoexchange-spike-014-1JhBy8`. Não é um link de evidência recuperável. Nenhum payload, medição, log, checksum ou resultado bruto foi reconstruído. Não houve repetição do experimento neste lote. O relato aprovado é evidência documental histórica; não equivale aos arquivos de execução originais.

## Objetivo e metodologia recuperável

Avaliar viabilidade de cinco pares BRL por REST e WebSocket: metadados, preços/quantidades no topo, representação decimal, candles, atualizações e recuperação controlada de livro. A autorização previa snapshots e atualizações para livro local e avaliação temporal. O encerramento confirma os resultados abaixo, mas não demonstra todos os critérios inicialmente pretendidos.

Ambiente referido no histórico: desenvolvimento local WSL/Ubuntu. Versões exatas dos clientes usados, comandos completos, datas/horários e duração efetiva das observações não estão disponíveis nos materiais recuperados para esta baseline. Não atribuir ao experimento versões observadas posteriormente na discussão da toolchain. Precisão das medições temporais continua pendente.

## Resultados resumidos aceitos

- BTC/BRL, ETH/BRL, SOL/BRL, XRP/BRL e USDT/BRL observados com status TRADING.
- Best bid/ask e respectivas quantidades disponíveis.
- Strings decimais nos campos financeiros avaliados.
- Metadados e incrementos por instrumento observados.
- Candlesticks recentes e amostra histórica.
- Atualizações WebSocket.
- Reconstrução de livros após reconexão controlada.

Esses resultados representam uma observação histórica limitada. Não garantem disponibilidade atual, cobertura integral, liquidez, latência, SLA ou recuperação em todos os tipos de falha. Não recuperar números dos filtros por suposição nem convertê-los automaticamente em política do simulador.

## Pendências técnicas e direitos

Eventos de negócios XRP via WebSocket não observados; detecção/recuperação de lacunas; desconexão involuntária; heartbeat; reconexão após expiração; validação independente do topo; cobertura histórica; clock skew/sincronização; precisão temporal; freshness; região futura de hospedagem. Direitos de utilização, redistribuição pública e retenção continuam pendentes. Acesso técnico à API não demonstra licença de publicação.

## Aprendizados e preservação futura

Separar representação, escala contábil, tick size, step size, quantidade mínima, bruto mínimo e limites internos. Sucesso de reconexão controlada não prova resiliência geral. Próximo experimento, se autorizado, terá relatório durável, data/ambiente, procedimento, artefatos permitidos e retenção explícita; será uma nova execução, nunca reconstrução dos originais. Ver [índice](../evidence/index.md) e [pendências](../governance/pending-items.md).
