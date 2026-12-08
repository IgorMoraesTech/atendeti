# Atende TI

Sistema web para registrar e acompanhar chamados de suporte de informática.

Projeto acadêmico da disciplina Linguagens e Tecnologias para Desenvolvimento Web.

## Integrantes

- José Igor Moraes da Silva
- Micael da Silva Gomes

## Objetivo

Permitir que cada usuário registre problemas de informática e acompanhe
seus próprios chamados em um único lugar.

## Funcionalidades previstas

- Cadastro de usuários.
- Login e logout.
- Criação, listagem, visualização, edição e exclusão de chamados.
- Organização dos chamados por categoria, prioridade e status.
- Acesso restrito aos chamados do próprio usuário.

Nesta versão, o próprio usuário gerencia seus chamados.
Não haverá um perfil separado de técnico.

## Dados de um chamado

- Título: resumo do problema.
- Descrição: detalhes do problema.
- Categoria: hardware, software, rede ou outros.
- Prioridade: baixa, média ou alta.
- Status: aberto, em andamento ou resolvido.
- Proprietário: usuário que criou o chamado.
- Datas de criação e atualização.

## Tecnologias previstas

- React para a interface.
- Node.js e Express para a API.
- MongoDB para armazenar os dados.
- Mongoose para definir os modelos e suas validações.
- Axios para as requisições da interface à API.
- bcrypt para gerar e verificar hashes de senhas.
- JWT para autenticação.
- Docker e Docker Compose para execução em contêineres.

## Organização do trabalho

As tarefas são acompanhadas pelas issues deste repositório.

Cada tarefa será desenvolvida em uma branch e submetida por pull request.
Os dois integrantes contribuirão no front-end e no back-end.

## Situação atual

Projeto em desenvolvimento. As funcionalidades acima representam o
escopo planejado e serão implementadas por etapas.


## Pré-requisitos

- Git
- Node.js 24 LTS
- npm
- MongoDB Community Server

O MongoDB deve estar instalado e em execução.

## Instalação

Clone o repositório:

```cmd
git clone https://github.com/IgorMoraesTech/atendeti.git
cd atendeti
```

Instale as dependências:

```cmd
npm --prefix backend ci
npm --prefix frontend ci
```

## Configuração do ambiente

No Windows, execute na raiz do projeto:

```cmd
copy backend\.env.example backend\.env
```

O arquivo backend/.env utiliza as seguintes variáveis:

| Variável | Finalidade |
|---|---|
| PORT | Porta da API |
| MONGO_URI | Endereço de conexão com o MongoDB |
| JWT_SECRET | Chave secreta para autenticação |
| FRONTEND_URL | Origem autorizada pelo CORS |

Gere uma chave JWT segura:

```cmd
node -e "const fs=require('fs');const p='backend/.env';const chave=require('crypto').randomBytes(32).toString('hex');fs.writeFileSync(p,fs.readFileSync(p,'utf8').replace(/^JWT_SECRET=.*$/m,'JWT_SECRET='+chave));"
```

Não compartilhe nem versione o arquivo .env.

O front-end utiliza por padrão http://localhost:3000/api.
Esse endereço pode ser alterado pela variável VITE_API_URL.

## Execução

No primeiro terminal, na raiz do projeto:

```cmd
npm --prefix backend start
```

No segundo terminal:

```cmd
npm --prefix frontend run dev
```

Endereços:

- Front-end: http://localhost:5173
- API: http://localhost:3000
- Verificação da API: http://localhost:3000/api/health

Para encerrar os servidores, pressione Ctrl+C.

## Endpoints da API

| Método | Endpoint | Autenticação |
|---|---|---|
| GET | /api/health | Não |
| POST | /api/auth/register | Não |
| POST | /api/auth/login | Não |
| GET | /api/auth/me | Sim |
| GET | /api/chamados | Sim |
| POST | /api/chamados | Sim |
| GET | /api/chamados/:id | Sim |
| PATCH | /api/chamados/:id | Sim |
| DELETE | /api/chamados/:id | Sim |

A rota DELETE está em processo de revisão na issue #9.

As requisições protegidas utilizam o cabeçalho:

```http
Authorization: Bearer TOKEN
```

## Segurança

- Senhas armazenadas como hashes utilizando bcrypt.
- Autenticação por JWT.
- Autorização por proprietário do chamado.
- Validação de campos e tipos no back-end.
- Restrições de origem configuradas pelo CORS.
- Arquivos de ambiente e segredos não versionados.
- Token mantido em memória no front-end.

Ao recarregar a página, o usuário precisa autenticar novamente.

## Verificação de qualidade

Na raiz do projeto:

```cmd
npm --prefix frontend run lint
npm --prefix frontend run build
```

## Documentação complementar

- [Documentação do back-end](backend/README.md)
- [Documentação do front-end](frontend/README.md)
- [Issues do projeto](https://github.com/IgorMoraesTech/atendeti/issues)
- [Pull Requests](https://github.com/IgorMoraesTech/atendeti/pulls)

## Limitações e pendências

O sistema não possui um perfil separado de técnico.

A integração completa das operações de chamados pela interface,
os testes finais de segurança, a execução com Docker Compose
e a validação em clone limpo ainda precisam ser concluídos.

Esta seção será atualizada após a conclusão das respectivas issues.