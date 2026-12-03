# Proposal

## Why

A baseline aprovada ainda não oferece instalação reproduzível nem verificações locais/CI padronizadas. Esta primeira mudança prepara a experiência de desenvolvimento necessária às próximas Foundations, preservando as decisões #018 e #019 e o recorte do ROADMAP.

## What Changes

- Estabelecer raiz privada do monorepo com runtime/gerenciador controlados, pnpm Workspaces, dependências de ferramentas com versões exatas e lockfile único.
- Preparar organização futura apps/* e packages/* sem criar aplicações ou pacotes vazios/artificiais.
- Oferecer comandos reais de lint, checagem estática das configurações, formatação e verificação agregada pelo Turborepo.
- Definir TypeScript strict, ESLint e Prettier sem pacotes compartilhados sem consumidores.
- Introduzir exclusões Git e convenções de texto locais ao repositório; nenhum git config global, hook obrigatório ou proteção remota nesta mudança.
- Planejar CI inicial de instalação frozen e verificações, documentação mínima e registro de evidências reais na futura implementação.

Objetivo observável: um checkout com runtime suportado instala o grafo bloqueado e executa as mesmas verificações localmente e em CI, com erros propagados e sem claims de aplicações ainda inexistentes.

Exclusões: Next/Nest, UI/contratos compartilhados, Docker, banco/migrations, identidade, mercado, domínio financeiro, deploy, cache remoto, publicação de pacotes e scaffolding de aplicações. Não fornecer scripts falsos de build/test/dev; esses comandos entram com consumidores reais nas mudanças posteriores.

## Capabilities

### New Capabilities

- `workspace-tooling`: contrato de desenvolvimento do repositório — instalação, organização, versões, tarefas, verificações estáticas/formatação, CI e documentação. São comportamentos consumidos por desenvolvedores e CI, não requisitos de negociação.

### Modified Capabilities

Nenhuma. Não existem specs principais neste repositório. Não usar skip_specs: há um contrato de desenvolvimento observável a introduzir.

## Impact

Implementação futura: manifest/lockfile, configuração do runtime/workspace/Turbo/TypeScript/lint/format, .gitignore/.gitattributes/.editorconfig, workflow CI e documentação delimitados no design. Nesta atividade são criados apenas artefatos OpenSpec e atualizado SESSION.md; nenhum desses arquivos efetivos será criado agora.

Dependências: baseline aprovada, OpenSpec 2.1.1 configurado, Node 24/pnpm 11 e autorização de implementação posterior. Docker não bloqueia este recorte. Versões candidatas e fontes estão no design; engines/peers são evidência documental, não execução comprovada.

Riscos: incompatibilidades reais durante instalação; tarefas sem consumidores gerarem sucesso vazio; recursão de tarefas root do Turbo; formatação em massa do histórico; acesso ao CI depender de push autorizado. Controles e critérios de verificação correspondentes estão nas specs/design/tasks. Resultado esperado é uma base mínima verificável, não a Foundation v0.1 completa.
