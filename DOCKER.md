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
- Docker Desktop em execução ou Docker Engine com Docker Compose compatível com a opção `--wait`.
- Conexão com a internet para baixar as imagens e dependências na primeira instalação.
- Portas 3000 e 5173 disponíveis no computador.

Não é necessário instalar Node.js, npm, MongoDB ou outras dependências da aplicação diretamente no computador. Essas ferramentas são disponibilizadas pelos contêineres Docker.

## Configuração inicial

Clone o projeto, caso ainda não tenha realizado essa etapa:

```cmd
git clone https://github.com/IgorMoraesTech/atendeti.git
cd atendeti
```

Todos os comandos a seguir devem ser executados na raiz do projeto.

### Arquivo de ambiente

Na execução com Docker, o arquivo `.env` deve ficar na raiz do projeto.

Execute a cópia apenas na configuração inicial. Caso já exista um arquivo `.env` configurado, não o sobrescreva.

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

A variável `JWT_SECRET` é utilizada pela API para assinar e validar os tokens de autenticação dos usuários.

Inicialmente, essa variável estará vazia no arquivo `.env` criado a partir do `.env.example`.

A geração da chave é realizada pelo próprio Docker, utilizando um contêiner temporário com Node.js.

Execute o seguinte comando na raiz do projeto, em uma única linha:

```bash
docker run --rm --mount "type=bind,source=./.env,target=/tmp/atendeti.env" node:24-bookworm-slim node -e "const fs=require('node:fs');const p='/tmp/atendeti.env';const s=fs.readFileSync(p,'utf8');const r=/^JWT_SECRET=[ \t]*(?=\r?$)/m;if(r.test(s)){fs.writeFileSync(p,s.replace(r,'JWT_SECRET='+require('node:crypto').randomBytes(32).toString('hex')));console.log('JWT_SECRET configurada.')}else{console.error('JWT_SECRET ausente ou ja preenchida.');process.exitCode=1;}"
```

Caso a imagem Node.js ainda não esteja disponível no computador, o Docker realizará seu download automaticamente.

O comando gera uma chave aleatória de 64 caracteres hexadecimais, preenche a variável `JWT_SECRET`, preserva as demais configurações do arquivo e remove automaticamente o contêiner temporário.

Resultado esperado:

```text
JWT_SECRET configurada.
```

Caso a variável esteja ausente ou já tenha sido preenchida, o arquivo não será modificado e a seguinte mensagem será apresentada:

```text
JWT_SECRET ausente ou ja preenchida.
```

Se a chave já estiver configurada, não é necessário gerá-la novamente. Caso a variável esteja ausente, confira se o arquivo `.env` foi criado corretamente a partir do `.env.example`.

Cada instalação deve possuir sua própria chave secreta. A substituição da chave invalida os tokens anteriormente emitidos.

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
docker compose up -d --build --wait
```

Na primeira execução, será necessário baixar as imagens e instalar as dependências.

As opções utilizadas são:

- `-d`: executa os serviços em segundo plano.
- `--build`: constrói as imagens da aplicação antes de iniciar os serviços.
- `--wait`: aguarda os serviços atingirem o estado de execução ou de saúde esperado.

O MongoDB e o back-end possuem healthchecks. O front-end é verificado pelo estado de execução do seu contêiner.

O tempo de inicialização pode variar conforme o desempenho do computador, a conexão com a internet e a disponibilidade das imagens Docker.

Aguarde a conclusão do comando antes de acessar a aplicação. Em caso de falha, consulte os registros dos serviços.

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
docker compose up -d --wait
```

Caso tenha realizado alterações no código ou nas dependências, reconstrua as imagens:

```cmd
docker compose up -d --build --wait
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

O nome padrão do projeto Docker é `atendeti`, definido no arquivo `compose.yaml`.

Clonar o repositório novamente em outra pasta não garante que o banco de dados estará vazio. Os volumes do Docker são independentes das pastas locais e podem permanecer armazenados mesmo após a exclusão dos contêineres ou do repositório clonado.

Para realizar uma instalação independente, crie um novo clone do repositório, configure um novo arquivo `.env` a partir do `.env.example` e utilize um nome de projeto Docker ainda não utilizado.

Neste exemplo, será utilizado o nome `atendeti-teste-01`.

Antes de iniciar, verifique se existem contêineres ou volumes associados a esse nome:

```cmd
docker ps -a --filter label=com.docker.compose.project=atendeti-teste-01
docker volume ls --filter name=atendeti-teste-01_mongo_data
```

Caso existam recursos de uma execução anterior, escolha outro nome ainda não utilizado.

Valide a configuração e inicie os serviços:

```cmd
docker compose -p atendeti-teste-01 config --quiet
docker compose -p atendeti-teste-01 up -d --build --wait
```

Verifique os serviços:

```cmd
docker compose -p atendeti-teste-01 ps
```

O parâmetro `-p` define um nome independente para o projeto Docker, separando seus contêineres, redes e volumes.

O volume desse ambiente será identificado como `atendeti-teste-01_mongo_data`. Caso esse volume ainda não existisse, o banco de dados será iniciado sem os dados das instalações anteriores.

Para consultar os registros desse ambiente:

```cmd
docker compose -p atendeti-teste-01 logs --tail=100
```

Para encerrar o ambiente preservando os dados:

```cmd
docker compose -p atendeti-teste-01 down
```

Para iniciar novamente:

```cmd
docker compose -p atendeti-teste-01 up -d --wait
```

Para remover um ambiente descartável de teste, incluindo seus dados:

```cmd
docker compose -p atendeti-teste-01 down -v
```

**Atenção:** a opção `-v` remove permanentemente o volume de dados associado ao projeto informado. Utilize essa opção somente quando os dados daquele ambiente puderem ser descartados.

Utilize o mesmo nome de projeto em todos os comandos relacionados ao ambiente de teste.

Nomes diferentes isolam os recursos do Compose, mas não alteram as portas publicadas. Não execute simultaneamente dois ambientes que utilizem as mesmas portas 3000 e 5173.

A reutilização de imagens e caches de construção do Docker não implica a reutilização dos dados do MongoDB.

Não utilize comandos de limpeza global do Docker para remover um ambiente específico, pois eles podem afetar outros projetos existentes no computador.

Para consultar o procedimento completo de instalação independente e testes de ponta a ponta, consulte a seção [Instalação e testes em ambiente limpo e isolado](README.md#instalação-e-testes-em-ambiente-limpo-e-isolado) do README principal.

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
