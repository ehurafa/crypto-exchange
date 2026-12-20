# Spec Delta

## MODIFIED Requirements

### Requirement: Tarefas agregadas verificáveis
O workspace SHALL oferecer uma verificação agregada que execute lint, checagem de tipos e formatação sobre arquivos reais e propague falhas. Quando aplicações reais existirem, SHALL incluir seus testes e builds pertinentes no agregado. Não SHALL anunciar build ou testes de aplicações inexistentes.

#### Scenario: Execução do grafo inicial
- **WHEN** a verificação agregada é executada no workspace sem aplicações
- **THEN** as três verificações da raiz são executadas sem recursão e identificadas na saída.

#### Scenario: Falha de uma tarefa
- **WHEN** uma verificação componente falha
- **THEN** o comando agregado termina com código diferente de zero.

#### Scenario: Aplicações reais no workspace
- **WHEN** web e API mínimas estão presentes e o operador executa a verificação agregada
- **THEN** lint, tipos, formato, testes pertinentes e builds de ambas são executados, propagando falhas e sem reaproveitar resultados de cache nesta Foundation.
