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
```

O arquivo .env não deve ser enviado ao GitHub.

## Execução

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