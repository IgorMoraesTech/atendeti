# AtendeTI — Docker Compose

Documentação complementar da infraestrutura utilizada para executar o AtendeTI com Docker.

Para a instalação completa do projeto, consulte também o [README principal](README.md).

## Arquitetura

A aplicação é composta por três serviços:

| Serviço | Tecnologia | Responsabilidade |
|---|---|---|
| frontend | React e Nginx | Disponibilizar a interface web |
| backend | Node.js e Express | Executar a API REST |
| mongodb | MongoDB 8.0 | Armazenar os dados |

O front-end é compilado utilizando Vite durante a construção da imagem e disponibilizado pelo Nginx.

O back-end é executado em uma imagem Node.js 24, utilizando um usuário não root.

O MongoDB utiliza uma imagem oficial e armazena os dados em um volume persistente.

## Requisitos

- Git.
- Docker Desktop em execução ou Docker Engine com Docker Compose.
- Node.js 24 LTS para gerar a chave secreta JWT.

## Configuração inicial

Clone o projeto, caso ainda não tenha realizado essa etapa:

```cmd
git clone https://github.com/IgorMoraesTech/atendeti.git
cd atendeti
```

Todos os comandos a seguir devem ser executados na raiz do projeto.

### Arquivo de ambiente

No Windows (CMD):

```cmd
copy .env.example .env
```

No Windows (PowerShell):

```powershell
Copy-Item .env.example .env
```

No Linux ou macOS:

```bash
cp .env.example .env
```

### Chave secreta JWT

Execute:

```cmd
node -e "const fs=require('fs');fs.writeFileSync('.env','JWT_SECRET='+require('crypto').randomBytes(32).toString('hex')+'\n');"
```

O comando gera e grava automaticamente uma chave secreta de 64 caracteres hexadecimais.

Execute a cópia do arquivo e a geração da chave apenas durante a configuração inicial. Não sobrescreva um arquivo `.env` já configurado.

Não compartilhe a chave secreta nem versione o arquivo `.env`.

Na execução com Docker, as demais variáveis necessárias são fornecidas ao back-end pelo arquivo `compose.yaml`.

## Variáveis e comunicação

| Variável | Configuração |
|---|---|
| PORT | 3000 |
| MONGO_URI | mongodb://mongodb:27017/atendeti |
| JWT_SECRET | Chave fornecida pelo arquivo `.env` da raiz |
| FRONTEND_URL | http://localhost:5173 |
| VITE_API_URL | http://localhost:3000/api |

A API utiliza o nome do serviço `mongodb` para localizar o banco de dados na rede interna do Docker.

O front-end utiliza o endereço `http://localhost:3000/api`, pois as requisições do Axios são realizadas pelo navegador do usuário.

## Inicialização

Valide a configuração:

```cmd
docker compose config --quiet
```

Construa as imagens e inicie os serviços:

```cmd
docker compose up -d --build
```

Na primeira execução, será necessário baixar as imagens e instalar as dependências.

## Endereços e portas

| Serviço | Acesso |
|---|---|
| Front-end | http://localhost:5173 |
| API | http://localhost:3000/api |
| Healthcheck da API | http://localhost:3000/api/health |
| MongoDB | Porta 27017 na rede interna do Docker |

As portas do front-end e do back-end são publicadas somente no endereço local do computador, `127.0.0.1`.

O MongoDB não possui porta publicada no computador anfitrião.

## Verificação dos serviços

```cmd
docker compose ps
```

Estados esperados:

- MongoDB: em execução e saudável.
- Back-end: em execução e saudável.
- Front-end: em execução.

O Compose utiliza healthchecks e dependências entre serviços para aguardar a disponibilidade do MongoDB antes de iniciar o back-end e a disponibilidade da API antes de iniciar o front-end.

Acesse:

http://localhost:3000/api/health

Resposta esperada:

```json
{
  "status": "ok"
}
```

## Logs

Consultar os registros de todos os serviços:

```cmd
docker compose logs --tail=100
```

Consultar os registros do back-end:

```cmd
docker compose logs --tail=100 backend
```

Consultar os registros do MongoDB:

```cmd
docker compose logs --tail=100 mongodb
```

Acompanhar os registros em tempo real:

```cmd
docker compose logs -f
```

Pressione `Ctrl+C` para sair do acompanhamento dos logs.

Não compartilhe registros que contenham informações sensíveis.

## Encerramento

```cmd
docker compose down
```

Esse comando remove os contêineres e a rede do projeto, mas preserva o volume de dados do MongoDB.

Para iniciar novamente:

```cmd
docker compose up -d
```

Caso tenha realizado alterações no código ou nas dependências, reconstrua as imagens:

```cmd
docker compose up -d --build
```

## Persistência dos dados

O MongoDB utiliza o volume nomeado `mongo_data`, configurado no arquivo `compose.yaml`.

Com o nome padrão do projeto, o volume é identificado como `atendeti_mongo_data`.

Para listar os volumes:

```cmd
docker volume ls
```

Os dados permanecem armazenados após a remoção e recriação dos contêineres, desde que o volume seja preservado e o mesmo projeto Docker seja utilizado.

**Atenção:** o comando `docker compose down -v` remove também os volumes do projeto e pode causar perda dos dados armazenados.

Não utilize essa opção como procedimento normal de encerramento.

## Solução de problemas

### Docker indisponível

Verifique se o Docker Desktop ou Docker Engine está em execução:

```cmd
docker info
```

### Chave JWT não configurada

Verifique se o arquivo `.env` existe na raiz do projeto e se a variável `JWT_SECRET` foi preenchida.

Não confunda esse arquivo com o `backend/.env`, utilizado na execução manual pelo npm.

### Portas em uso

As portas 3000 e 5173 devem estar disponíveis.

Encerre outras instâncias do AtendeTI ou serviços que estejam utilizando essas portas antes de iniciar o Compose.

### Serviço não saudável

Verifique a situação dos serviços:

```cmd
docker compose ps
```

Consulte os registros:

```cmd
docker compose logs --tail=100
```

Identifique a causa do problema antes de reiniciar ou reconstruir os serviços.

### Isolamento de ambientes de teste

É possível utilizar um nome de projeto diferente para criar contêineres, redes e volumes separados:

```cmd
docker compose -p atendeti-teste up -d --build
```

Para encerrar esse ambiente:

```cmd
docker compose -p atendeti-teste down
```

Utilize o mesmo nome de projeto em todos os comandos relacionados ao ambiente de teste.

Nomes diferentes isolam os recursos do Compose, mas não alteram as portas publicadas. Não execute simultaneamente dois ambientes que utilizem as mesmas portas.

## Segurança e limitações

- Os arquivos de ambiente são protegidos pelo `.gitignore`.
- Os arquivos `.dockerignore` restringem o conteúdo enviado ao contexto de construção das imagens.
- A chave JWT é fornecida ao back-end por variável de ambiente.
- O back-end utiliza um usuário não root no contêiner.
- O MongoDB não possui porta publicada no computador anfitrião.
- O banco não utiliza autenticação própria nesta configuração.
- Nenhuma credencial real deve ser versionada.
- A configuração é destinada ao desenvolvimento e à avaliação acadêmica em ambiente local, não à produção.

## Testes realizados

A infraestrutura foi implementada por Micael da Silva Gomes e revisada independentemente por José Igor Moraes da Silva.

Foram verificados:

- Construção das imagens do front-end e do back-end.
- Inicialização dos três serviços.
- Healthchecks do MongoDB e da API.
- Resposta HTTP 200 no endpoint de saúde.
- Cadastro e login.
- Criação, listagem, visualização, edição e exclusão de chamados.
- Cancelamento da exclusão.
- Logout e proteção de rotas.
- Persistência dos dados após remoção e recriação dos contêineres.
- Encerramento dos serviços sem remoção do volume.
- Proteção do arquivo de ambiente.

A revisão independente foi realizada em 08/12/2026, no Windows, utilizando Docker Desktop e Docker Compose, a partir do commit `ac65e7b`.

Todos os cenários previstos para a revisão foram aprovados.

## Referências

- [README principal](README.md)
- [Issue #16 — Docker Compose](https://github.com/IgorMoraesTech/atendeti/issues/16)
- [Pull Request #35 — Infraestrutura Docker](https://github.com/IgorMoraesTech/atendeti/pull/35)
- [Testes de segurança e integração](backend/scripts/README.md)
