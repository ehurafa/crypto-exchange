# Registro de parâmetros financeiros e relacionados

Fonte canônica dos valores e estados da baseline. Origem: [decisões](../discovery/decisions.md). “Indefinido” não autoriza default provisório em produção ou implementação da regra dependente. Unidades, escalas, magnitude, vigência, versão e origem deverão acompanhar cada futura aprovação. Nenhum valor externo vira automaticamente política interna.

| ID | Parâmetro/política | Estado e valor | Origem | Resolve antes de |
|---|---|---|---|---|
| FIN-00 | Crédito inicial | Aprovado: 10000 BRL por conta elegível; concessão única; configuração sem retroatividade | #004/#015/#016 | Fluxo de inicialização |
| FIN-01 | Taxa percentual única | Percentual e precisão indefinidos; BRL, sem fixa/mínima | #008/#009C | Estimativa/execução |
| FIN-02 | Escala contábil BRL e custo | Indefinidas; não presumir centavos | #009B/#009C/#012A | Modelo NUMERIC financeiro e cálculo |
| FIN-03 | Escalas de criptoativos, preços e percentuais | Indefinidas por finalidade/ativo | #009B | Persistência/contratos financeiros |
| FIN-04 | Magnitude e precisão intermediária | Indefinidas; biblioteca decimal não garante política | #009B/#009C/#018 | Cálculos e validação de limites |
| FIN-05 | Incrementos e limites por instrumento | Quantidade mínima/máxima, bruto mínimo/máximo, step/tick aplicáveis indefinidos | #003/#009A/#009B | Habilitação da negociação |
| FIN-06 | Tolerância de piora | Percentual indefinido; configuração pelo usuário e limites não aprovados | #006C | Confirmação/execução |
| FIN-07 | Validade da estimativa e autorização | Prazos independentes indefinidos | #006C/#010A | Estimativas/intenção |
| FIN-08 | Freshness de execução | TTL, clock skew, timeout, saúde/continuidade e recuperação numéricos pendentes | #006B/#014 | Feed elegível para execução |
| FIN-09 | Arredondamento do bruto/taxa | Aprovado: ROUND_HALF_EVEN; taxa sobre bruto contabilizado; totais por soma/subtração | #009C | Escalas ainda necessárias |
| FIN-10 | Quantidade derivada | Ajuste conservador ao incremento antes da confirmação; quantidade digitada inválida é rejeitada | #009A/#009C | Regra de orçamento/atalhos |
| FIN-11 | Custo e resultado realizado | Média ponderada móvel; taxa de compra no custo; custo parcial HALF_EVEN; baixa integral final | #012A | Escala/ordenação/projeção pendentes |
| FIN-12 | Referência patrimonial | Best bid; sem taxa hipotética de saída; sem reavaliação no Ledger | #012B | Valorização |
| FIN-13 | Freshness patrimonial e agregação | Limites temporais, diferença máxima entre referências, escalas e quantização indefinidos | #012B/#013 | Portfolio |
| FIN-14 | Retorno | Simples sobre capital efetivamente concedido; total incompleto indisponível | #013 | Precisão derivada pendente |
| FIN-15 | Histórico patrimonial | Frequência, retenção, resolução, inatividade, filtros e eventos a especificar | #013 | Histórico |
| FIN-16 | Idempotência e transações | Retenção de resultados/chaves, timeouts, retries, pool e orçamento temporal indefinidos | #010A/#010B | Execução persistida |
| FIN-17 | Reconciliação e correções | Periodicidade, retenção, mecanismo e política operacional a especificar | #011/#012A | Núcleo financeiro/recuperação |

## Ordem financeira aprovada

Bruto contabilizado = quantização HALF_EVEN de quantidade × preço; taxa contabilizada = quantização HALF_EVEN do bruto contabilizado × percentual. Compra debita bruto + taxa; venda credita bruto − taxa. Não arredondar totais independentemente. Compra requer bruto/débito positivos; venda requer bruto/líquido positivos; taxa não negativa, podendo quantizar a zero. Nenhuma operação ultrapassa recursos ou autorização. Estimativa não reserva. Orçamento não utilizado e quantidades residuais permanecem do usuário. Sem cobrança oculta de resíduos ou conversão automática de dust.

A política vigente e componentes contabilizados devem ser rastreáveis. Histórico não muda com política nova. Preço médio é derivado, não fonte para recálculo impreciso do custo. No encerramento real da posição, baixar integralmente custo remanescente; dust não vendido mantém custo correspondente.

## Parâmetros operacionais e de segurança relacionados

- Sessões convencionais/demos, vida da demonstração, tokens, hashing, rate limits, capacidade e retenção: indefinidos; #015/#016. Atividade automática não prolonga demo indefinidamente.
- RPO/RTO, frequência/retenção de backups, pool operacional, dimensionamento e custos finais: indefinidos; #017.
- 2 vCPUs/4 GiB: hipótese de dimensionamento, não capacidade comprovada. R$ 300/mês: envelope de planejamento, não gasto autorizado.
- Incrementos observados no spike são evidência externa histórica, sem valores recuperáveis suficientes para configurar o simulador nesta baseline.

## Refinamentos que encerraram pendências históricas

#009C resolveu modo/momento de arredondamento e política geral de resíduos; #010B resolveu direção de locking/isolamento; #012A resolveu custo médio e custo residual; #012B resolveu referência e não realizado; #013 resolveu metodologia de retorno. Escalas e configurações permanecem abertas. Ver [pendências por etapa](../governance/pending-items.md).
