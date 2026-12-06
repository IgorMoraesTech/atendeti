# AtendeTI - Front-end

Interface web para gerenciamento de chamados de suporte de informatica.

## Tecnologias

- React
- Vite
- React Router DOM
- Axios
- Oxlint
- CSS

## Requisitos

Ambiente utilizado no desenvolvimento:

- Node.js v24.19.0
- npm 11.17.0

## Instalacao

Dentro da pasta frontend, execute:

npm ci

## Executar o projeto

npm run dev

Acesse http://localhost:5173

## Rotas

- /login - Pagina de login
- /cadastro - Pagina de cadastro
- /chamados - Pagina de chamados

## Estrutura

- src/components: componentes reutilizaveis.
- src/pages: paginas da aplicacao.
- src/services: configuracao das requisicoes HTTP.

## Configuracao da API

O Axios utiliza por padrao:

http://localhost:3000/api

O endereco pode ser alterado pela variavel VITE_API_URL.
Variaveis VITE_ sao publicas e nao devem conter segredos.

## Estrategia de autenticacao

A proposta inicial e manter o token JWT em memoria durante
a sessao e envia-lo no cabecalho Authorization: Bearer.

O token nao sera persistido no localStorage.
Ao recarregar a pagina, sera necessario autenticar novamente.
Essa estrategia reduz a exposicao persistente do token,
mas nao elimina riscos de XSS.

A implementacao da autenticacao sera realizada na issue #11.

## Verificacao de qualidade

npm run lint

## Build de producao

npm run build

## Situacao da issue #10

- Base React e Vite configurada.
- Navegacao entre as tres paginas.
- Componentes Layout, Input e Mensagem.
- Cliente Axios centralizado.
- Layout responsivo.
- Navegacao e recarregamento testados manualmente.

Os formularios funcionais, a autenticacao e a integracao
com o backend pertencem às proximas etapas.

## Responsaveis

Implementacao: Micael da Silva Gomes.
Revisao: Jose Igor Moraes da Silva.

Issue relacionada: #10.
