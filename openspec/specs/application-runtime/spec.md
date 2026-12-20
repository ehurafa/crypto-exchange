# application-runtime Specification

## Purpose

Permitir executar e diagnosticar as aplicações web e API de forma independente e verificável, antes de introduzir funcionalidades financeiras ou persistência.

## Requirements

### Requirement: Aplicações mínimas independentes
As aplicações SHALL iniciar a partir dos comandos documentados sem banco, credenciais de mercado ou serviços externos, e permitir verificar separadamente seu funcionamento.

#### Scenario: Inicialização sem infraestrutura externa
- **WHEN** o desenvolvedor inicia cada aplicação com configuração válida
- **THEN** ambas atendem nas interfaces locais documentadas sem exigir Docker ou banco.

#### Scenario: API indisponível
- **WHEN** a API está parada e a aplicação web está iniciada
- **THEN** a página inicial técnica continua acessível sem anunciar disponibilidade da API.

### Requirement: Página técnica acessível
A aplicação web SHALL apresentar uma página inicial em português com título identificável, estrutura semântica e indicação de simulação, sem saldos, preços ou funcionalidades financeiras fictícias.

#### Scenario: Acesso à raiz
- **WHEN** um visitante abre a raiz da aplicação web
- **THEN** recebe HTTP 200, conteúdo CryptoExchange e identificação de ambiente em construção para simulação.

#### Scenario: Navegação sem dispositivo apontador
- **WHEN** o visitante percorre a página usando teclado
- **THEN** quaisquer controles existentes têm foco visível e nome acessível; título, idioma e região principal são identificáveis.

### Requirement: Configuração validada
A API SHALL validar a configuração operacional antes de abrir seu listener e rejeitar valores inválidos com saída não zero e diagnóstico que identifique o campo sem divulgar seu conteúdo.

#### Scenario: Configuração inválida
- **WHEN** a porta não é um inteiro entre 1 e 65535 ou o nível de log não é reconhecido
- **THEN** o processo termina sem disponibilizar o listener e informa o campo inválido sem imprimir o valor recebido.

#### Scenario: Configuração local documentada
- **WHEN** o operador utiliza os valores locais documentados
- **THEN** a API inicia nessa interface e porta, sem exigir secrets inexistentes nesta Foundation.

### Requirement: Liveness sem promessa de prontidão
A API SHALL responder GET /health com HTTP 200 e JSON {"status":"ok"} enquanto puder atender requisições, sem expor configurações, versões, credenciais ou declarar prontidão de serviços externos.

#### Scenario: Processo atendendo
- **WHEN** o monitor solicita GET /health à API iniciada
- **THEN** recebe a resposta definida sem consultas externas.

#### Scenario: Processo parado
- **WHEN** a API é encerrada e o monitor tenta uma nova conexão
- **THEN** não obtém uma resposta de liveness bem-sucedida desse processo.

### Requirement: Diagnóstico operacional seguro
Os eventos operacionais emitidos pela API SHALL ser estruturados em JSON com nível, instante e contexto identificáveis; nenhuma entrada sensível SHALL ser registrada por cópia integral de configuração ou requisição.

#### Scenario: Inicialização registrada
- **WHEN** a API conclui sua inicialização
- **THEN** emite um evento operacional parseável, sem dump do ambiente.

#### Scenario: Dados sensíveis recebidos
- **WHEN** uma requisição de health contém cabeçalhos Authorization/Cookie ou uma query com um valor sentinela sensível
- **THEN** esse valor não aparece nos logs da requisição nem nos eventos operacionais observados.

### Requirement: Encerramento controlado
As aplicações SHALL permitir encerramento pelos sinais operacionais documentados, liberando seus listeners sem processos órfãos nos procedimentos de desenvolvimento e teste.

#### Scenario: Encerramento solicitado
- **WHEN** o operador solicita SIGTERM após inicialização
- **THEN** o processo encerra e uma nova instância pode utilizar a mesma porta.

#### Scenario: Falha de inicialização
- **WHEN** a porta configurada já está ocupada
- **THEN** a inicialização falha com saída não zero, sem anunciar que a aplicação está disponível.
