# workspace-tooling Specification

## Purpose

Oferecer a desenvolvedores e CI um contrato verificável de instalação e qualidade do workspace, preparando as próximas Foundations sem antecipar aplicações.

## Requirements

### Requirement: Instalação reproduzível
O workspace SHALL permitir instalação pelo lockfile versionado sob o runtime e gerenciador declarados, sem atualizar o grafo durante a verificação.

#### Scenario: Instalação de checkout limpo
- **WHEN** o desenvolvedor instala um checkout com as versões declaradas em modo frozen
- **THEN** as dependências são resolvidas pelo lockfile e os arquivos versionados permanecem inalterados.

#### Scenario: Manifest incompatível com lockfile
- **WHEN** a instalação frozen encontra divergência entre manifest e lockfile
- **THEN** falha com código diferente de zero, sem regenerar silenciosamente o lockfile.

### Requirement: Versões controladas
O workspace SHALL declarar runtime suportado, versão exata do gerenciador e versões diretas exatas das ferramentas, sem ignorar incompatibilidades de engines ou peers na instalação prescrita.

#### Scenario: Ambiente compatível
- **WHEN** o desenvolvedor consulta o contrato de ferramentas
- **THEN** encontra versões exatas de referência e instruções para reproduzir o ambiente do CI.

#### Scenario: Dependência incompatível
- **WHEN** a instalação prescrita encontra engine ou peer incompatível
- **THEN** a verificação falha e exige resolução explícita, sem flags de supressão.

### Requirement: Organização sem pacotes artificiais
O workspace SHALL reservar convenções para aplicações e pacotes compartilhados, mantendo somente pacotes com responsabilidade e consumidor reais.

#### Scenario: Foundation sem aplicações
- **WHEN** o grafo inicial é inspecionado
- **THEN** contém as ferramentas da raiz e nenhum pacote fictício ou aplicação antecipada.

#### Scenario: Orientação para futuras dependências internas
- **WHEN** um mantenedor consulta a organização documentada
- **THEN** encontra onde aplicações e pacotes entram e como declarar dependências internas sem publicá-las para resolver o workspace.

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

### Requirement: Verificação estática efetiva
O workspace SHALL aplicar lint e checagem estrita de tipos a configurações executáveis reais, sem apresentar verificação de conjunto vazio como evidência de qualidade.

#### Scenario: Configuração válida
- **WHEN** lint e checagem de tipos analisam os arquivos de configuração incluídos
- **THEN** concluem com sucesso e o conjunto analisado pode ser identificado.

#### Scenario: Defeito deliberado em verificação controlada
- **WHEN** um erro de lint ou de tipo é introduzido temporariamente em um arquivo efetivamente analisado
- **THEN** a verificação correspondente falha; após restauração, volta a passar.

### Requirement: Formatação delimitada e não destrutiva
O workspace SHALL disponibilizar verificação de formatação sem escrita e correção explícita, limitadas aos arquivos declarados desta Foundation, sem reformatação automática da baseline histórica.

#### Scenario: Divergência de estilo
- **WHEN** a verificação encontra um arquivo fora do padrão
- **THEN** retorna falha sem alterar seu conteúdo.

#### Scenario: Correção solicitada
- **WHEN** o desenvolvedor executa a correção de formatação
- **THEN** somente arquivos do conjunto declarado são elegíveis à alteração.

### Requirement: CI de verificação
O CI SHALL instalar pelo lockfile e executar as mesmas verificações prescritas localmente, sem privilégios de escrita, secrets de produto ou operações de deploy.

#### Scenario: Validação de alteração
- **WHEN** um evento configurado dispara o workflow no provedor
- **THEN** usa versões controladas, instalação frozen e verificação agregada, registrando o resultado das etapas.

#### Scenario: Falha no CI
- **WHEN** instalação ou verificação retorna falha
- **THEN** o job não informa sucesso nem ignora o erro.

### Requirement: Documentação e evidências honestas
A documentação SHALL explicar requisitos, instalação, comandos, limites e estrutura futura. Evidências SHALL distinguir validação documental, execução local e execução remota, incluindo falhas e pendências.

#### Scenario: Retomada por outro desenvolvedor
- **WHEN** um desenvolvedor consulta as instruções de execução
- **THEN** consegue identificar o ambiente necessário, os comandos e o que ainda não está implementado.

#### Scenario: CI ainda não executado
- **WHEN** existe apenas inspeção do workflow e execução local
- **THEN** o relatório registra CI remoto pendente e não declara compatibilidade integral comprovada.
