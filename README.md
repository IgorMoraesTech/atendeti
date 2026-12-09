# AtendeTI

Sistema web para registro e acompanhamento de chamados de suporte de informática, desenvolvido utilizando a stack MERN.

Projeto acadêmico da disciplina Linguagens e Tecnologias para Desenvolvimento Web.

## Integrantes

- José Igor Moraes da Silva
- Micael da Silva Gomes

## Objetivo

Permitir que cada usuário registre problemas de informática e acompanhe seus próprios chamados em um único lugar, organizando as solicitações por categoria, prioridade e status.

## Funcionalidades

- Cadastro de usuários.
- Login e logout.
- Autenticação JWT e proteção de rotas.
- Criação, listagem, visualização, edição e exclusão de chamados.
- Confirmação antes da exclusão.
- Organização dos chamados por categoria, prioridade e status.
- Acesso restrito aos chamados do próprio usuário.
- Validação dos dados enviados.
- Tratamento de erros e sessões inválidas ou expiradas.
- Interface responsiva.
- Execução integrada com Docker Compose.

## Tecnologias utilizadas

### Back-end

- Node.js
- Express
- MongoDB
- Mongoose
- bcrypt
- JSON Web Token (JWT)
- CORS
- dotenv

### Front-end

- React
- Vite
- React Router DOM
- Axios
- CSS
- Oxlint

### Infraestrutura

- Docker
- Docker Compose
- Nginx

### Controle de versão

- Git
- GitHub

## Estrutura do projeto

Estrutura simplificada dos principais arquivos e diretórios:

```text
atendeti/
├── backend/
│   ├── scripts/
│   │   ├── README.md
│   │   ├── relatorio-teste-frontend.md
│   │   └── testar-seguranca.js
│   ├── src/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   └── server.js
│   ├── .dockerignore
│   ├── .env.example
│   ├── Dockerfile
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   ├── .dockerignore
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
├── .env.example
├── .gitignore
├── compose.yaml
├── DOCKER.md
└── README.md
```

## Executar com Docker Compose (recomendado)

Esta é a forma recomendada para executar e avaliar o projeto.

O Docker Compose permite iniciar o front-end, o back-end e o MongoDB de forma integrada, sem instalar manualmente as dependências da aplicação ou configurar um servidor MongoDB no computador.

### Pré-requisitos

- Git.
- Docker Desktop em execução ou Docker Engine com Docker Compose compatível com a opção `--wait`.
- Conexão com a internet para baixar as imagens e dependências na primeira instalação.
- Portas 3000 e 5173 disponíveis no computador.

Não é necessário instalar Node.js, npm, MongoDB ou outras dependências da aplicação diretamente no computador. Essas ferramentas são disponibilizadas pelos contêineres Docker.

Downloads:

- Git: https://git-scm.com/downloads
- Docker Desktop: https://www.docker.com/products/docker-desktop/

### 1. Verificar a instalação das ferramentas

Abra o terminal e execute:

```cmd
git --version
docker --version
docker compose version
docker info
```

O Docker deve estar em execução antes de continuar.

### 2. Clonar o repositório

```cmd
git clone https://github.com/IgorMoraesTech/atendeti.git
cd atendeti
```

Os próximos comandos devem ser executados na raiz do projeto, onde está localizado o arquivo `compose.yaml`.

### 3. Configurar o ambiente

Na execução com Docker, o arquivo `.env` deve ficar na raiz do projeto.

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

Execute a cópia apenas na configuração inicial. Caso já exista um arquivo `.env` configurado, não o sobrescreva.

### 4. Gerar a chave secreta JWT

A variável `JWT_SECRET` é utilizada pela API para assinar e validar os tokens de autenticação dos usuários.

Inicialmente, essa variável estará vazia no arquivo `.env` criado a partir do `.env.example`.

A geração da chave será realizada pelo próprio Docker, utilizando um contêiner temporário com Node.js. Portanto, não é necessário instalar o Node.js no computador.

Execute o seguinte comando na raiz do projeto, em uma única linha. O comando pode ser utilizado no CMD, PowerShell, Linux e macOS:

```bash
docker run --rm --mount "type=bind,source=./.env,target=/tmp/atendeti.env" node:24-bookworm-slim node -e "const fs=require('node:fs');const p='/tmp/atendeti.env';const s=fs.readFileSync(p,'utf8');const r=/^JWT_SECRET=[ \t]*(?=\r?$)/m;if(r.test(s)){fs.writeFileSync(p,s.replace(r,'JWT_SECRET='+require('node:crypto').randomBytes(32).toString('hex')));console.log('JWT_SECRET configurada.')}else{console.error('JWT_SECRET ausente ou ja preenchida.');process.exitCode=1;}"
```

Na primeira execução, caso a imagem Node.js ainda não esteja disponível no computador, o Docker realizará seu download automaticamente.

O comando:

- Cria um contêiner temporário com Node.js.
- Permite que o contêiner acesse o arquivo `.env` da raiz do projeto.
- Gera uma chave aleatória de 64 caracteres hexadecimais.
- Preenche a variável `JWT_SECRET`, preservando as demais configurações do arquivo.
- Remove automaticamente o contêiner temporário após a execução.

Resultado esperado:

```text
JWT_SECRET configurada.
```

Caso a variável esteja ausente ou já tenha sido preenchida, o comando não modificará o arquivo e apresentará a seguinte mensagem:

```text
JWT_SECRET ausente ou ja preenchida.
```

Se a chave já estiver configurada, não é necessário gerá-la novamente. Caso a variável esteja ausente, confira se o arquivo `.env` foi criado corretamente a partir do `.env.example`.

Cada instalação deve possuir sua própria chave secreta. A substituição da chave invalida os tokens anteriormente emitidos.

Nunca compartilhe a chave secreta nem envie o arquivo `.env` ao GitHub.

### 5. Validar a configuração

```cmd
docker compose config --quiet
```

Se não houver mensagens de erro, prossiga.

### 6. Construir e iniciar os serviços

```cmd
docker compose up -d --build --wait
```

Na primeira execução, o Docker realizará o download das imagens, instalará as dependências necessárias e construirá as imagens da aplicação.

As opções utilizadas nesse comando são:

- `-d`: executa os serviços em segundo plano.
- `--build`: constrói as imagens da aplicação antes de iniciar os serviços.
- `--wait`: aguarda os serviços atingirem o estado de execução ou de saúde esperado.

O MongoDB e o back-end possuem verificações automáticas de saúde (healthchecks). O front-end é verificado pelo estado de execução do seu contêiner.

O tempo necessário para concluir a inicialização pode variar conforme o desempenho do computador, a velocidade da conexão com a internet e a disponibilidade das imagens Docker.

Aguarde a conclusão do comando antes de acessar a aplicação. Caso ocorra algum erro, consulte a seção de solução de problemas do [DOCKER.md](DOCKER.md).

Verifique a situação dos serviços:

```cmd
docker compose ps
```

Os três serviços devem estar em execução:

| Serviço | Responsabilidade | Estado esperado |
|---|---|---|
| mongodb | Armazenamento dos dados | Healthy |
| backend | API REST | Healthy |
| frontend | Interface React servida pelo Nginx | Running |

### 7. Acessar a aplicação

| Serviço | Endereço |
|---|---|
| Interface | http://localhost:5173 |
| API | http://localhost:3000/api |
| Verificação da API | http://localhost:3000/api/health |

Abra o endereço de verificação da API no navegador.

A resposta esperada é:

```json
{
  "status": "ok"
}
```

Em seguida, acesse a interface em http://localhost:5173.

Crie uma conta e faça login para começar a utilizar o sistema.

Não é necessário possuir uma conta ou dados previamente cadastrados.

### 8. Encerrar a aplicação

Na raiz do projeto, execute:

```cmd
docker compose down
```

Os contêineres serão removidos, mas os dados permanecerão armazenados no volume persistente do MongoDB.

Para iniciar novamente:

```cmd
docker compose up -d --wait
```

**Atenção:** não utilize `docker compose down -v` como procedimento normal de encerramento, pois essa opção remove também o volume de dados.

### Observações

- Não execute simultaneamente a aplicação pelo npm e pelo Docker, pois ambas utilizam as portas 3000 e 5173.
- Não é necessário iniciar manualmente o MongoDB, o Express ou o Vite ao utilizar Docker.
- O MongoDB utiliza a rede interna do Docker, sem exposição direta de sua porta no computador anfitrião.
- A configuração foi desenvolvida para execução e avaliação em ambiente local.
- Consulte a [documentação complementar do Docker](DOCKER.md) para detalhes da infraestrutura e solução de problemas.


### Instalação e testes em ambiente limpo e isolado

Para uma primeira instalação do AtendeTI, os procedimentos anteriores são suficientes.

Entretanto, caso o projeto já tenha sido executado anteriormente no mesmo computador, é importante considerar que os dados do MongoDB são armazenados em um volume persistente do Docker.

Clonar novamente o repositório em outra pasta não garante, por si só, que o banco de dados estará vazio.

Isso ocorre porque o nome padrão do projeto Docker é `atendeti`, definido no arquivo `compose.yaml`, e seu volume de dados é identificado como `atendeti_mongo_data`.

Para realizar uma avaliação independente, sem reutilizar os dados de uma instalação anterior, siga os procedimentos abaixo.

#### 1. Criar um clone independente

Em uma pasta de sua preferência, execute:

```cmd
git clone https://github.com/IgorMoraesTech/atendeti.git atendeti-teste-01
cd atendeti-teste-01
```

#### 2. Configurar o ambiente

Crie o arquivo `.env` a partir do `.env.example` e gere uma nova chave JWT utilizando os procedimentos descritos nas etapas 3 e 4 da execução com Docker Compose.

Não copie o arquivo `.env` de uma instalação anterior.

#### 3. Definir um nome independente para o projeto Docker

Neste exemplo, será utilizado o nome `atendeti-teste-01`.

Antes de iniciar, verifique se já existem contêineres ou volumes associados a esse nome:

```cmd
docker ps -a --filter label=com.docker.compose.project=atendeti-teste-01
docker volume ls --filter name=atendeti-teste-01_mongo_data
```

Caso existam recursos de um teste anterior, escolha outro nome ainda não utilizado, como `atendeti-teste-02`, e mantenha esse mesmo nome nos próximos comandos.

Certifique-se também de que as portas 3000 e 5173 estão disponíveis.

A utilização de nomes diferentes separa os contêineres, as redes e os volumes, mas não altera as portas publicadas no computador.

#### 4. Validar e iniciar o ambiente de teste

```cmd
docker compose -p atendeti-teste-01 config --quiet
docker compose -p atendeti-teste-01 up -d --build --wait
```

A opção `-p` define um nome independente para o projeto Docker.

Verifique os serviços:

```cmd
docker compose -p atendeti-teste-01 ps
```

Nesse ambiente, o MongoDB utilizará um volume independente chamado `atendeti-teste-01_mongo_data`.

Se esse volume ainda não existia, o banco de dados será iniciado sem os usuários e chamados das instalações anteriores.

O Docker poderá reutilizar imagens e caches de construção disponíveis no computador. Essa reutilização não significa que os dados do banco de uma instalação anterior serão utilizados.

#### 5. Testar a aplicação

Acesse:

- Interface: http://localhost:5173
- Verificação da API: http://localhost:3000/api/health

Para verificar o funcionamento de ponta a ponta:

1. Crie uma conta de teste.
2. Realize o login.
3. Crie dois chamados.
4. Verifique se os chamados aparecem na listagem.
5. Visualize os detalhes de um chamado.
6. Edite um chamado e confira se as alterações foram salvas.
7. Exclua um dos chamados e mantenha o outro cadastrado.
8. Realize o logout.
9. Crie uma segunda conta e realize o login.
10. Verifique se a segunda conta não consegue visualizar o chamado da primeira.
11. Realize o logout e entre novamente na primeira conta.
12. Confirme que o chamado não excluído continua cadastrado.

Não é necessário possuir contas ou dados previamente cadastrados.

#### 6. Encerrar o ambiente de teste

Para encerrar os serviços e preservar os dados do teste:

```cmd
docker compose -p atendeti-teste-01 down
```

Para iniciar novamente esse mesmo ambiente:

```cmd
docker compose -p atendeti-teste-01 up -d --wait
```

Caso não seja mais necessário preservar os dados e o objetivo seja remover o ambiente descartável de teste, execute:

```cmd
docker compose -p atendeti-teste-01 down -v
```

**Atenção:** a opção `-v` remove também o volume de dados do projeto informado, excluindo permanentemente os usuários e chamados armazenados nele.

Utilize esse comando somente quando tiver certeza de que os dados daquele ambiente podem ser descartados.

Não execute comandos de limpeza global do Docker, pois eles podem afetar recursos de outros projetos existentes no computador.

## Execução manual pelo npm (alternativa ao Docker)

Esta opção permite executar o projeto diretamente no computador, sem utilizar contêineres.

### Pré-requisitos

- Git.
- Node.js 24 LTS.
- npm.
- MongoDB Community Server instalado e em execução.

Download do MongoDB:

https://www.mongodb.com/try/download/community

Caso a aplicação esteja em execução pelo Docker, encerre os contêineres antes de iniciar a execução manual.

### 1. Instalação

Caso ainda não tenha clonado o projeto:

```cmd
git clone https://github.com/IgorMoraesTech/atendeti.git
cd atendeti
```

Instale as dependências na raiz do projeto:

```cmd
npm --prefix backend ci
npm --prefix frontend ci
```

### 2. Configuração do ambiente

Na execução manual, o arquivo de configuração deve ficar dentro da pasta `backend`.

No Windows (CMD):

```cmd
copy backend\.env.example backend\.env
```

No Windows (PowerShell):

```powershell
Copy-Item backend/.env.example backend/.env
```

No Linux ou macOS:

```bash
cp backend/.env.example backend/.env
```

Execute essa etapa apenas na configuração inicial. Não sobrescreva um arquivo de ambiente já configurado.

O arquivo `backend/.env` possui as seguintes variáveis:

| Variável | Valor inicial ou finalidade |
|---|---|
| PORT | 3000 |
| MONGO_URI | mongodb://127.0.0.1:27017/atendeti |
| JWT_SECRET | Chave secreta gerada pelo comando apresentado abaixo |
| FRONTEND_URL | http://localhost:5173 |

#### Geração da chave secreta JWT

A variável `JWT_SECRET` é utilizada pela API para assinar e validar os tokens de autenticação dos usuários.

Inicialmente, essa variável estará vazia no arquivo `backend/.env`.

Para gerar e configurar automaticamente uma chave segura, execute o comando abaixo na raiz do projeto:

```cmd
node -e "const fs=require('fs');const p='backend/.env';const chave=require('crypto').randomBytes(32).toString('hex');fs.writeFileSync(p,fs.readFileSync(p,'utf8').replace(/^JWT_SECRET=.*$/m,'JWT_SECRET='+chave));"
```

Esse comando gera uma chave aleatória de 64 caracteres hexadecimais e preenche automaticamente a variável `JWT_SECRET`, preservando as demais configurações do arquivo.

O comando não exibe nenhuma mensagem quando executado com sucesso.

Para conferir, abra o arquivo `backend/.env` em um editor de texto e verifique se a variável foi preenchida.

Não é necessário criar uma chave manualmente nem utilizar serviços externos.

Cada instalação deve possuir sua própria chave. Execute esse procedimento apenas durante a configuração inicial.

Nunca compartilhe a chave secreta nem envie o arquivo `.env` ao GitHub.

O front-end utiliza por padrão o endereço `http://localhost:3000/api`, configurável pela variável `VITE_API_URL`.

### 3. Iniciar o back-end

Certifique-se de que o MongoDB está em execução.

No primeiro terminal, na raiz do projeto:

```cmd
npm --prefix backend start
```

A API deverá iniciar na porta 3000.

Mantenha esse terminal aberto.

### 4. Iniciar o front-end

Abra um segundo terminal, acesse a raiz do projeto e execute:

```cmd
npm --prefix frontend run dev
```

Mantenha os dois terminais abertos enquanto estiver utilizando a aplicação.

### 5. Acessar a aplicação

- Interface: http://localhost:5173
- API: http://localhost:3000/api
- Verificação da API: http://localhost:3000/api/health

A rota de verificação deve retornar:

```json
{
  "status": "ok"
}
```

Para encerrar os servidores, pressione `Ctrl+C` nos respectivos terminais.

## Como utilizar

1. Acesse a interface pelo navegador.
2. Crie uma conta na página de cadastro.
3. Realize o login.
4. Clique em Novo chamado.
5. Preencha os campos e salve.
6. Utilize os botões para visualizar, editar ou excluir chamados.
7. Clique em Sair para encerrar a sessão.

Cada usuário possui acesso somente aos próprios chamados.

### Exemplo de chamado

| Campo | Valor de exemplo |
|---|---|
| Título | Computador lento |
| Descrição | O computador apresenta lentidão ao abrir programas. |
| Categoria | Hardware |
| Prioridade | Média |
| Status | Aberto |

## Dados de um chamado

| Campo | Descrição |
|---|---|
| Título | Resumo do problema |
| Descrição | Detalhes do problema |
| Categoria | Hardware, software, rede ou outros |
| Prioridade | Baixa, média ou alta |
| Status | Aberto, em andamento ou resolvido |
| Proprietário | Usuário que criou o chamado |
| Datas | Criação e última atualização |

O proprietário é definido automaticamente pela API a partir do usuário autenticado.

## Endpoints da API

Endereço base: `http://localhost:3000/api`.

| Método | Endpoint | Autenticação | Sucesso |
|---|---|---|---|
| GET | /api/health | Não | 200 |
| POST | /api/auth/register | Não | 201 |
| POST | /api/auth/login | Não | 200 |
| GET | /api/auth/me | Sim | 200 |
| GET | /api/chamados | Sim | 200 |
| POST | /api/chamados | Sim | 201 |
| GET | /api/chamados/:id | Sim | 200 |
| PATCH | /api/chamados/:id | Sim | 200 |
| DELETE | /api/chamados/:id | Sim | 204 |

As requisições protegidas devem utilizar o cabeçalho:

```http
Authorization: Bearer TOKEN
```

Substitua `TOKEN` pelo token recebido após o login.

As requisições com corpo JSON devem utilizar:

```http
Content-Type: application/json
```

### Exemplo de cadastro

`POST /api/auth/register`

```json
{
  "nome": "Usuario Exemplo",
  "email": "usuario@example.com",
  "senha": "SenhaExemplo123"
}
```

### Exemplo de login

`POST /api/auth/login`

```json
{
  "email": "usuario@example.com",
  "senha": "SenhaExemplo123"
}
```

A resposta de um login bem-sucedido contém o token JWT e os dados públicos do usuário.

### Exemplo de criação de chamado

`POST /api/chamados`

```json
{
  "titulo": "Computador lento",
  "descricao": "O computador apresenta lentidão ao abrir programas.",
  "categoria": "hardware",
  "prioridade": "media",
  "status": "aberto"
}
```

### Exemplo de edição de chamado

`PATCH /api/chamados/:id`

```json
{
  "prioridade": "alta",
  "status": "resolvido"
}
```

Substitua `:id` pelo identificador do chamado retornado pela API.

### Códigos de resposta

| Código | Significado |
|---|---|
| 200 | Requisição realizada com sucesso |
| 201 | Recurso criado |
| 204 | Exclusão realizada com sucesso |
| 400 | Requisição ou dados inválidos |
| 401 | Autenticação ausente ou inválida |
| 404 | Recurso não encontrado ou não pertencente ao usuário |
| 409 | Conflito, como cadastro de e-mail já existente |
| 413 | Corpo da requisição acima do limite permitido |
| 500 | Erro interno do servidor |

## Autenticação e segurança

A aplicação implementa as seguintes medidas:

- Armazenamento de senhas como hashes utilizando bcrypt.
- Tokens JWT assinados com HS256 e validade de 24 horas.
- Middleware de autenticação nas rotas protegidas.
- Autorização baseada no proprietário do chamado.
- Validação de campos, tipos e valores no back-end.
- Restrição dos campos aceitos nas operações de cadastro e chamados.
- Rejeição de objetos e operadores indevidos nos campos de entrada.
- Configuração de origens permitidas pelo CORS.
- Tratamento centralizado de erros da API.
- Renderização de conteúdo do usuário como texto no React.
- Segredos mantidos em variáveis de ambiente.
- Arquivos `.env` protegidos pelo `.gitignore`.

O token JWT é mantido em memória no front-end e enviado pelo Axios nas requisições autenticadas.

Ao recarregar a página, é necessário realizar o login novamente.

O logout remove o token e o estado de autenticação do cliente, mas não revoga automaticamente tokens anteriormente emitidos pelo servidor.

Respostas HTTP 401 referentes à sessão autenticada são tratadas pelo front-end, que redireciona o usuário ao login.

## Testes e verificação de qualidade

### Verificações do front-end

Com as dependências do front-end instaladas, execute na raiz do projeto:

```cmd
npm --prefix frontend run lint
npm --prefix frontend run build
```

Na validação realizada em 08/12/2026:

- Lint: zero erros e zero avisos.
- Build: concluído com sucesso.
- Instalação das dependências: concluída com sucesso.
- npm: nenhuma vulnerabilidade reportada na instalação verificada.

### Testes automatizados de segurança da API

Utilize o ambiente de execução manual pelo npm, com o MongoDB local em execução e o arquivo `backend/.env` devidamente configurado.

Inicie a API:

```cmd
npm --prefix backend start
```

Em outro terminal, na raiz do projeto:

```cmd
node backend/scripts/testar-seguranca.js
```

O script verifica os seguintes cenários:

| Categoria | Verificações aprovadas |
|---|---:|
| CORS | 3/3 |
| Autenticação e JWT | 7/7 |
| Prevenção de injeção NoSQL | 6/6 |
| Validação de dados | 10/10 |
| Isolamento entre usuários | 5/5 |
| Total | 31/31 |

O script deve ser executado somente em ambientes de desenvolvimento ou teste.

A cada execução, são criadas duas contas fictícias de teste. O chamado temporário é removido ao final, mas as contas permanecem no banco.

### Testes de integração pelo navegador

Foram registrados 17 cenários aprovados em clone independente, utilizando Docker Compose.

Os testes contemplaram:

- Cadastro e login com duas contas.
- CRUD completo.
- Isolamento entre usuários.
- Renderização segura de conteúdo na listagem e nos detalhes.
- Tratamento de indisponibilidade da API.
- Recuperação da conexão.
- Logout e proteção de rotas.
- Persistência dos dados.

### Testes da infraestrutura Docker

A configuração Docker foi implementada e revisada pelos integrantes do projeto.

Foram verificados:

- Construção das imagens.
- Inicialização dos três serviços.
- Healthchecks do MongoDB e da API.
- Cadastro, login e CRUD completo.
- Cancelamento e confirmação da exclusão.
- Logout e proteção de rotas.
- Persistência dos dados após remoção e recriação dos contêineres.
- Encerramento dos serviços sem remoção do volume.
- Proteção dos arquivos de ambiente.

### Resultados consolidados

| Escopo | Responsável | Resultado |
|---|---|---|
| Testes automatizados da API | José Igor Moraes da Silva | 31/31 |
| Testes de integração pelo navegador | Micael da Silva Gomes | 17/17 |
| Total da issue #15 | Ambos | 48/48 |

Os cenários possuem escopos diferentes e podem apresentar sobreposição.

Os procedimentos, resultados detalhados e limitações estão disponíveis em:

- [Testes de segurança e integração](backend/scripts/README.md)
- [Relatório de testes do front-end](backend/scripts/relatorio-teste-frontend.md)
- [Issue #15 — Segurança e integração](https://github.com/IgorMoraesTech/atendeti/issues/15)
- [Pull Request #36 — Testes de segurança e integração](https://github.com/IgorMoraesTech/atendeti/pull/36)
- [Issue #16 — Docker Compose](https://github.com/IgorMoraesTech/atendeti/issues/16)
- [Pull Request #35 — Infraestrutura Docker](https://github.com/IgorMoraesTech/atendeti/pull/35)

Os resultados não representam uma auditoria completa de segurança.

## Organização do trabalho

O desenvolvimento foi dividido em issues e realizado em branches separadas, com integração por Pull Requests e revisão das implementações.

### José Igor Moraes da Silva

- Estrutura inicial da API com Node.js e Express.
- Conexão com MongoDB e modelagem de usuários.
- Cadastro de usuários, validação e hash de senhas com bcrypt.
- Implementação do login e autenticação JWT.
- Middleware de proteção de rotas.
- Endpoints de criação, listagem e exclusão de chamados.
- Tratamento centralizado de erros da API.
- Telas de cadastro e login integradas ao back-end.
- Formulário reutilizável para criação e edição de chamados.
- Implementação e execução dos testes automatizados de segurança da API.
- Revisão independente da infraestrutura Docker.
- Consolidação da documentação do projeto.

Issues individuais: #2, #3, #4, #5, #7, #9, #11 e #13.

### Micael da Silva Gomes

- Modelagem de chamados e validações.
- Endpoints de consulta individual e edição de chamados.
- Estrutura inicial do front-end com React, Vite e Axios.
- Navegação e componentes reutilizáveis da interface.
- Listagem e visualização dos detalhes dos chamados.
- Exclusão de chamados com confirmação pela interface.
- Logout e tratamento de sessões expiradas.
- Configuração dos Dockerfiles e Docker Compose.
- Configuração do Nginx e persistência do MongoDB.
- Execução e documentação dos testes de integração pelo navegador.

Issues individuais: #6, #8, #10, #12, #14 e #16.

### Atividades compartilhadas

- Organização do repositório e definição do escopo.
- Planejamento e divisão das atividades.
- Revisão de código e Pull Requests.
- Testes de segurança e integração.
- Documentação e validação da instalação.
- Conferência dos requisitos e entrega acadêmica.

Issues compartilhadas: #1, #15, #17 e #18.

O histórico de issues, commits e Pull Requests registra as contribuições dos integrantes ao longo do desenvolvimento.

## Limitações

- Cada usuário gerencia somente seus próprios chamados.
- Não há perfis separados de administrador e técnico.
- A autenticação não persiste após recarregar a página.
- O logout local não revoga tokens previamente emitidos.
- A configuração Docker utiliza um MongoDB sem autenticação própria, restrito à rede interna dos contêineres.
- O projeto foi desenvolvido para fins acadêmicos e execução local.
- A aplicação não foi submetida a uma auditoria completa para utilização em produção.

## Documentação complementar

- [Documentação do back-end](backend/README.md)
- [Documentação do front-end](frontend/README.md)
- [Documentação do Docker](DOCKER.md)
- [Testes de segurança e integração](backend/scripts/README.md)
- [Relatório de testes do front-end](backend/scripts/relatorio-teste-frontend.md)

## Acompanhamento do projeto

- [Issues](https://github.com/IgorMoraesTech/atendeti/issues)
- [Pull Requests](https://github.com/IgorMoraesTech/atendeti/pulls)
- [Validação da documentação e instalação](https://github.com/IgorMoraesTech/atendeti/issues/17)

O repositório reúne o código-fonte, as configurações de execução, a documentação e os registros das atividades realizadas durante o desenvolvimento.
