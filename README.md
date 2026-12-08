# AtendeTI

Sistema web para registro e acompanhamento de chamados de suporte de informática.

Projeto acadêmico da disciplina Linguagens e Tecnologias para Desenvolvimento Web, desenvolvido utilizando a stack MERN.

## Integrantes

- José Igor Moraes da Silva
- Micael da Silva Gomes

## Objetivo

Permitir que cada usuário registre problemas de informática e acompanhe seus próprios chamados em um único lugar.

## Funcionalidades

- Cadastro de usuários.
- Login e logout.
- Autenticação e proteção de rotas com JWT.
- Criação, listagem, visualização, edição e exclusão de chamados.
- Confirmação antes da exclusão.
- Organização dos chamados por categoria, prioridade e status.
- Acesso restrito aos chamados do próprio usuário.
- Tratamento de erros e sessões inválidas ou expiradas.
- Interface responsiva.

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

## Estrutura do projeto

```text
atendeti/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
├── .gitignore
└── README.md
```

## Pré-requisitos

- Git.
- Node.js 24 LTS.
- npm.
- MongoDB Community Server.

O MongoDB deve estar instalado e em execução.

Download do MongoDB:

https://www.mongodb.com/try/download/community

## Instalação

Clone o repositório:

```cmd
git clone https://github.com/IgorMoraesTech/atendeti.git
cd atendeti
```

Instale as dependências na raiz do projeto:

```cmd
npm --prefix backend ci
npm --prefix frontend ci
```

## Configuração do ambiente

Crie o arquivo de configuração do back-end.

No Windows (CMD):

```cmd
copy backend\.env.example backend\.env
```

No Linux ou macOS:

```bash
cp backend/.env.example backend/.env
```

O arquivo backend/.env possui as seguintes variáveis:

| Variável | Valor inicial ou finalidade |
|---|---|
| PORT | 3000 |
| MONGO_URI | mongodb://127.0.0.1:27017/atendeti |
| JWT_SECRET | Chave secreta gerada pelo comando apresentado na seção abaixo |
| FRONTEND_URL | http://localhost:5173 |

### Geração da chave secreta JWT

A variável `JWT_SECRET` é utilizada pela API para assinar e validar os tokens de autenticação dos usuários.

Inicialmente, essa variável estará vazia no arquivo `backend/.env`.

Para gerar e configurar automaticamente uma chave segura, execute o comando abaixo no terminal, na raiz do projeto:

```cmd
node -e "const fs=require('fs');const p='backend/.env';const chave=require('crypto').randomBytes(32).toString('hex');fs.writeFileSync(p,fs.readFileSync(p,'utf8').replace(/^JWT_SECRET=.*$/m,'JWT_SECRET='+chave));"
```

Esse comando gera uma chave aleatória de 64 caracteres hexadecimais e preenche automaticamente a variável `JWT_SECRET` no arquivo `backend/.env`.

O comando não exibe nenhuma mensagem quando executado com sucesso.

Para conferir, abra o arquivo `backend/.env` em um editor de texto e verifique se a variável `JWT_SECRET` foi preenchida.

Não é necessário criar uma chave manualmente nem utilizar serviços externos.

Cada instalação deve possuir sua própria chave secreta. Execute esse procedimento apenas durante a configuração inicial, pois gerar uma nova chave invalida os tokens anteriores.

Nunca compartilhe a chave secreta nem envie o arquivo `.env` ao GitHub.

O front-end utiliza por padrão o endereço http://localhost:3000/api, configurável pela variável VITE_API_URL.

## Execução

### Back-end

No primeiro terminal, na raiz do projeto:

```cmd
npm --prefix backend start
```

### Front-end

No segundo terminal, na raiz do projeto:

```cmd
npm --prefix frontend run dev
```

### Endereços

- Interface: http://localhost:5173
- API: http://localhost:3000
- Verificação da API: http://localhost:3000/api/health

A rota de verificação deve retornar:

```json
{
  "status": "ok"
}
```

Para encerrar os servidores, pressione Ctrl+C nos respectivos terminais.

## Como utilizar

1. Acesse a interface pelo navegador.
2. Crie uma conta na página de cadastro.
3. Realize o login.
4. Clique em Novo chamado.
5. Preencha os campos e salve.
6. Utilize os botões para visualizar, editar ou excluir chamados.
7. Clique em Sair para encerrar a sessão.

Não é necessário possuir dados previamente cadastrados no banco.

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

Requisições com corpo JSON devem utilizar:

```http
Content-Type: application/json
```

### Exemplo de cadastro

POST /api/auth/register

```json
{
  "nome": "Usuario Exemplo",
  "email": "usuario@example.com",
  "senha": "SenhaExemplo123"
}
```

### Exemplo de login

POST /api/auth/login

```json
{
  "email": "usuario@example.com",
  "senha": "SenhaExemplo123"
}
```

A resposta de um login bem-sucedido contém o token JWT e os dados públicos do usuário.

### Exemplo de criação de chamado

POST /api/chamados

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

PATCH /api/chamados/:id

```json
{
  "prioridade": "alta",
  "status": "resolvido"
}
```

Substitua :id pelo identificador do chamado retornado pela API.

## Autenticação e segurança

- Senhas armazenadas como hashes utilizando bcrypt.
- Tokens JWT assinados com HS256 e validade de 24 horas.
- Middleware de autenticação nas rotas protegidas.
- Autorização baseada no proprietário do chamado.
- Validação de campos, tipos e valores no back-end.
- Restrição dos campos aceitos nas operações de cadastro e chamados.
- Configuração de origens permitidas pelo CORS.
- Tratamento centralizado de erros da API.
- Renderização de conteúdo do usuário como texto no React.
- Segredos mantidos em variáveis de ambiente.
- Arquivo .env protegido pelo .gitignore.

O token JWT é mantido em memória no front-end e enviado pelo Axios nas requisições autenticadas.

Ao recarregar a página, é necessário realizar o login novamente.

O logout remove o token e o estado de autenticação do cliente, mas não revoga automaticamente tokens anteriormente emitidos pelo servidor.

Respostas HTTP 401 referentes à sessão autenticada são tratadas pelo front-end, que redireciona o usuário ao login.

## Verificação de qualidade

Na raiz do projeto, execute:

```cmd
npm --prefix frontend run lint
npm --prefix frontend run build
```

## Organização do trabalho

O desenvolvimento foi dividido em issues e realizado em branches separadas, com integração por Pull Requests.

José Igor Moraes da Silva contribuiu principalmente com a estrutura da API, autenticação, operações de chamados, formulários, testes de segurança e documentação.

Micael da Silva Gomes contribuiu principalmente com o modelo de chamados, endpoints de consulta e edição, estrutura React, listagem, detalhes, exclusão pela interface e gerenciamento de sessão.

Os dois integrantes participaram do desenvolvimento e da revisão das implementações.

## Documentação complementar

- [Documentação do back-end](backend/README.md)
- [Documentação do front-end](frontend/README.md)
- [Issues do projeto](https://github.com/IgorMoraesTech/atendeti/issues)
- [Pull Requests](https://github.com/IgorMoraesTech/atendeti/pulls)

## Limitações

- Cada usuário gerencia seus próprios chamados.
- Não há perfis separados de administrador e técnico.
- A autenticação não persiste após recarregar a página.
- O logout local não revoga tokens previamente emitidos.
- O projeto foi desenvolvido para fins acadêmicos e não representa uma aplicação auditada para uso em produção.

## Validação final

Os testes finais de segurança e integração são acompanhados na issue #15.

A configuração opcional do Docker Compose é acompanhada na issue #16.

A validação da instalação em clone limpo é acompanhada na issue #17.
