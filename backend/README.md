# API do AtendeTI

API desenvolvida com Node.js, Express e MongoDB.

## Pré-requisitos

- Node.js (LTS)
- npm
- MongoDB Community Server

O MongoDB pode ser baixado em:
https://www.mongodb.com/try/download/community

No Windows, instale o MongoDB como serviço e verifique se está em execução.

## Instalação

Na raiz do projeto, execute:

```cmd
cd backend
npm ci
copy .env.example .env
```

## Configuração

O arquivo .env deve conter:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/atendeti
JWT_SECRET=
FRONTEND_URL=http://localhost:5173
```

Antes de iniciar a API, gere uma chave secreta para o JWT.

Execute o comando abaixo na pasta backend após criar o arquivo .env:

```cmd
node -e "const fs = require('fs'); const chave = require('crypto').randomBytes(32).toString('hex'); fs.writeFileSync('.env', fs.readFileSync('.env', 'utf8').replace(/^JWT_SECRET=.*$/m, 'JWT_SECRET=' + chave));"
```

A chave deve permanecer apenas no arquivo .env e não deve ser compartilhada.

O arquivo .env não deve ser enviado ao GitHub.

A variável FRONTEND_URL define a origem permitida pelo CORS. Por padrão, a API permite http://localhost:5173.

## Execução

Dentro da pasta backend, execute:

```cmd
npm start
```

Para desenvolvimento com reinício automático:

```cmd
npm run dev
```

## Teste

Acesse http://localhost:3000/api/health no navegador.

A resposta esperada é:

```json
{"status":"ok"}
```

Para encerrar o servidor, pressione Ctrl+C.

## Cadastro de usuários

POST /api/auth/register

Campos obrigatórios:

- nome: entre 3 e 100 caracteres.
- email: endereço de e-mail válido e único.
- senha: mínimo de 8 caracteres e máximo de 72 bytes.

As senhas são armazenadas como hash utilizando bcrypt.

### Respostas

- 201: usuário cadastrado com sucesso.
- 400: dados inválidos ou campos obrigatórios ausentes.
- 409: e-mail já cadastrado.
- 500: erro interno do servidor.

A resposta do cadastro não contém a senha nem seu hash.

## Login de usuários

POST /api/auth/login

Campos obrigatórios:

- email
- senha

O login válido retorna os dados públicos do usuário e um token JWT com validade de 24 horas.

### Respostas

- 200: login realizado com sucesso.
- 400: dados inválidos.
- 401: e-mail ou senha incorretos.
- 500: erro interno do servidor.

## Autenticação

As rotas protegidas exigem o envio do token no cabeçalho:

```http
Authorization: Bearer TOKEN
```

O middleware verifica a assinatura, a expiração e a identificação do usuário.

### Verificação da autenticação

GET /api/auth/me

- 200: token válido, retorna o ID do usuário.
- 401: token ausente, inválido ou expirado.

## Modelo Chamado - Issue #6

O modelo Chamado representa um chamado de suporte
relacionado ao seu proprietario.

### Campos e validacoes

- titulo: obrigatorio, entre 3 e 100 caracteres.
- descricao: obrigatoria, entre 10 e 2000 caracteres.
- categoria: hardware, software, rede ou outros.
- prioridade: baixa, media ou alta. Padrao: media.
- status: aberto, em andamento ou resolvido. Padrao: aberto.
- usuario: ObjectId obrigatorio com referencia ao modelo Usuario.
- createdAt e updatedAt: gerenciados pelo Mongoose.

### Verificacoes realizadas

- Validacao de um chamado valido.
- Aplicacao dos valores padrao.
- Rejeicao de campos obrigatorios ausentes.
- Rejeicao de valores fora das enumeracoes.
- Rejeicao de identificador invalido.
- Validacao dos limites de caracteres.
- Conferencia da referencia ao Usuario.
- Conferencia da configuracao de timestamps.

As 15 verificacoes realizadas foram aprovadas.

Os testes verificaram o schema sem conexao com o MongoDB.
A persistencia e as rotas serao verificadas nas proximas issues.

Implementacao: Micael da Silva Gomes.
Revisao: Jose Igor Moraes da Silva.

## Criação e listagem de chamados

Todas as rotas de chamados exigem autenticação JWT.

### Criar chamado

POST /api/chamados

Campos obrigatórios:

- titulo
- descricao
- categoria

Campos opcionais:

- prioridade (padrão: media)
- status (padrão: aberto)

O proprietário é identificado pelo token JWT. Não é permitido informar o campo usuario no corpo da requisição.

Respostas:

- 201: chamado criado com sucesso.
- 400: dados inválidos ou campos não permitidos.
- 401: token ausente, inválido ou expirado.
- 500: erro interno do servidor.

### Listar chamados

GET /api/chamados

Retorna somente os chamados do usuário autenticado, ordenados do mais recente para o mais antigo.

Respostas:

- 200: lista de chamados, podendo estar vazia.
- 401: token ausente, inválido ou expirado.
- 500: erro interno do servidor.

### Testes realizados

- Criação e listagem de chamados.
- Rejeição de requisição sem autenticação.
- Validação dos campos obrigatórios e valores permitidos.
- Rejeição de tentativa de alterar o proprietário.
- Rejeição de campos contendo operadores NoSQL.
- Isolamento dos chamados entre duas contas.
- Persistência dos registros após reiniciar a API.
## Consulta e edicao de chamados - Issue #8

### Novos endpoints

- GET /api/chamados/:id
- PATCH /api/chamados/:id

Ambos exigem autenticacao JWT e verificam o proprietario
do chamado.

### Campos permitidos na atualizacao

- titulo
- descricao
- categoria
- prioridade
- status

A alteracao do proprietario nao e permitida.

### Codigos HTTP

- 200: operacao realizada com sucesso.
- 400: identificador ou dados invalidos.
- 401: autenticacao invalida ou ausente.
- 404: chamado inexistente ou pertencente a outro usuario.
- 500: erro interno do servidor.

### Testes realizados

- Consulta do proprio chamado: aprovado.
- Edicao do proprio chamado: aprovado.
- Consulta de chamado alheio: bloqueada com 404.
- Edicao de chamado alheio: bloqueada com 404.
- Identificador invalido: bloqueado com 400.
- Status invalido: bloqueado com 400.
- Alteracao do proprietario: bloqueada com 400.
- Persistencia confirmada por nova consulta ao MongoDB.

As 8 verificacoes foram aprovadas utilizando duas contas
de teste e MongoDB 8.0 executado localmente via Docker.

Implementacao: Micael da Silva Gomes.
Revisao: Jose Igor Moraes da Silva.

## Exclusão de chamados

DELETE /api/chamados/:id

A exclusão exige autenticação JWT e somente pode ser realizada pelo proprietário do chamado.

Respostas:

- 204: chamado excluído com sucesso, sem corpo na resposta.
- 400: identificador inválido.
- 401: autenticação ausente ou inválida.
- 404: chamado inexistente ou pertencente a outro usuário.
- 500: erro interno do servidor.

## Tratamento de erros

A API utiliza um middleware central para tratar exceções e retornar mensagens padronizadas em JSON.

O formato das respostas de erro é:

```json
{
  "mensagem": "Descrição do erro."
}
```

O middleware trata erros de validação, identificadores inválidos, registros duplicados, JSON inválido, requisições muito grandes e falhas inesperadas.

Detalhes internos das exceções não são enviados ao cliente.

### Testes realizados

- Exclusão do próprio chamado.
- Bloqueio da exclusão de chamados de outros usuários.
- Rejeição de identificadores inválidos.
- Consulta e nova tentativa de exclusão após remover o chamado.
- Tratamento de JSON inválido e rotas inexistentes.
- Rejeição de requisições muito grandes.
- Testes de regressão das funcionalidades anteriores.
- Testes isolados do middleware central de erros.
