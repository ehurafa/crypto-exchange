# Fluxo de desenvolvimento e aprendizado

Conteúdo complementar em português para estudo; aplicação CryptoExchange — Dev Academy & Project Hub permanece independente e não foi alterada. Fonte de regras: [#019](../discovery/decisions.md#decision-019), [AGENTS](../../AGENTS.md) e [contribuição](../../CONTRIBUTING.md). Exemplos são conceituais, não código implementado.

## Do problema à evidência

```mermaid
flowchart TD
    A[Problema e escopo] --> B[Planejamento autorizado]
    B --> C[Proposal e Specs/Design]
    C --> D[Tasks e validação OpenSpec]
    D --> E[Revisão humana e autorização de implementação]
    E --> F[Red: teste falha pelo motivo esperado]
    F --> G[Green: comportamento mínimo correto]
    G --> H[Refactor: clareza preservando comportamento]
    H --> I[Verificação e evidências duráveis]
    I --> J[Revisão humana do resultado]
    J --> K[Git e arquivamento autorizados]
```

SDD define comportamento e critérios antes de construir. OpenSpec organiza os artefatos e suas dependências. TDD dá feedback durante a construção: o teste falhando precisa representar comportamento ausente, não mero erro de ambiente. Validação estrutural da spec não executa o programa. Human-in-the-Loop aceita escolhas e resultado; não exige permissão repetida para cada arquivo já abrangido.

DoR significa pronto para iniciar uma mudança específica; DoD significa resultado aceitável com evidência e revisão. Integração e release são estados posteriores distintos. Git permite rastrear incrementos, mas commit não prova corretude. SESSION ajuda a retomar contexto, não substitui testes nem especificação.

## Responsabilidades e back-end

Monorepo reúne aplicações/pacotes sem eliminar fronteiras. packages/contracts expõe contratos públicos; packages/ui expõe UI; apps/api protege regras e persistência. Clean Architecture orienta dependências para regras estáveis. DI fornece dependências; DIP impede que políticas de alto nível dependam de detalhes concretos. Injetar Prisma diretamente no domínio ainda pode violar essa separação.

ORM facilita persistência, mas não define sozinho a transação de negócio. Um caso de uso que altera Wallet e Ledger precisa compartilhar contexto transacional; commits independentes por repositório podem produzir saldo sem movimento ou movimento sem saldo. PostgreSQL real é necessário para demonstrar locks e constraints.

TypeScript verifica tipos durante desenvolvimento, mas uma requisição pode conter qualquer dado: runtime validation verifica representação e limites na borda. Aritmética decimal exige políticas de precisão/quantização; biblioteca não substitui aprovação dessas regras.

Exemplo futuro de TDD: duas solicitações concorrentes de concessão devem produzir um único crédito. Primeiro explicitar o resultado esperado; depois implementar constraints/coordenação; por fim comprovar no banco real. Desabilitar botão no front-end melhora UX, mas não impede retries ou múltiplas instâncias.

## Governança de prompts e evidências

Prompt padrão: objetivo, contexto, escopo autorizado, restrições, critérios de aceitação, verificações e aprendizado. O agente ensina problema, escolha, alternativa, trade-off e como verificou, especialmente em NestJS, transações, locks, idempotência, Ledger, precisão, autorização, integrações, observabilidade e infraestrutura. Não é necessário explicar toda linha.

Evidência durável registra ambiente, versão, procedimento e limites. Um relatório de sucesso sem saída ou artefato disponível deve declarar essa limitação. /tmp é temporário; hash não prova autenticidade. Logs operacionais não substituem contabilidade.

## Perguntas de entrevista com respostas comentadas

- **Por que idempotência não é apenas uma chave HTTP?** A intenção precisa de proteção durável contra efeitos repetidos, inclusive com chaves distintas e resposta perdida após commit.
- **Por que READ COMMITTED pode exigir locks?** Leituras concorrentes não reservam saldo; coordenação e constraints protegem a atualização e a revalidação dentro da transação.
- **Por que Ledger e Wallet coexistem?** Ledger guarda movimentos; Wallet oferece disponibilidade materializada com atualização atômica e reconciliação.
- **Por que usar strings decimais na API?** Preservam representação sem perda no transporte por tipos binários comuns; ainda exigem validação, limites e canonicalização.
- **Por que bid para patrimônio não garante venda integral?** Preço de referência não assegura liquidez suficiente para toda posição; execução tem regras próprias.
- **Por que não adotar microsserviços já?** O monólito modular permite atomicidade e aprendizado com custo operacional menor; extração futura exige necessidade concreta.
- **O que distingue spec, teste e aprovação?** Spec descreve o contrato; teste produz evidência do comportamento; aprovação humana aceita decisões e resultado no escopo definido.
- **O que apresentar em uma PR?** Problema, mudança observável, limites, evidências e riscos; sem esconder testes não executados ou simular revisão inexistente.

## Estudo progressivo

Workspace: dependências e CI. Application: Nest, DI, validação e logs. Persistence: NUMERIC, transações, locks e pool. Núcleo financeiro: idempotência, Ledger e propriedades. Portfolio: custo, agregação e reconstrução. Publicação: secrets, backup/restore, RPO/RTO, capacidade e custos. Diagramas e exemplos devem acompanhar o estado realmente entregue, não prometer garantias ainda não demonstradas.
