# AtendeTI - Docker Compose

## Requisitos

- Docker Desktop em execução.
- Docker Compose.
- Node.js para gerar a chave JWT.

## Configuração

Na raiz do projeto, copie o arquivo de exemplo:

    Copy-Item .env.example .env

Gere uma chave JWT segura:

    $chave = node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
    "JWT_SECRET=$chave" | Set-Content .env -Encoding ASCII

O arquivo .env não deve ser versionado.

## Inicialização

    docker compose up -d --build

## Acesso

- Front-end: http://localhost:5173
- API: http://localhost:3000/api
- Health check: http://localhost:3000/api/health
- MongoDB: porta 27017 na rede interna do Docker.

## Verificação dos serviços

    docker compose ps

## Encerramento

    docker compose down

Os dados permanecem armazenados no volume mongo_data.
Não utilize docker compose down -v, pois remove o volume.

## Segurança

A configuração é destinada ao desenvolvimento local.
O MongoDB não possui porta publicada no host.
A chave JWT é fornecida por variável de ambiente.
O banco não utiliza autenticação própria nesta configuração.
Nenhuma credencial real deve ser versionada.

## Testes realizados

- Inicialização dos três serviços.
- Health check da API.
- Cadastro e login.
- Criação, visualização, edição e exclusão de chamados.
- Persistência dos dados após recriação dos contêineres.
- Correção e validação do timeout dos healthchecks.

Todos os testes acima foram aprovados no ambiente local.
