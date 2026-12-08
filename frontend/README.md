# AtendeTI - Front-end

Interface web para gerenciamento de chamados de suporte de informática.

## Tecnologias

- React
- Vite
- React Router DOM
- Axios
- Oxlint
- CSS

## Requisitos

- Node.js (LTS)
- npm
- Back-end do AtendeTI em execução

## Instalação

Dentro da pasta frontend, execute:

```cmd
npm ci
```

## Execução

```cmd
npm run dev
```

Acesse http://localhost:5173.

## Rotas

- /login - Página de login.
- /cadastro - Página de cadastro.
- /chamados - Área protegida de chamados.

## Estrutura

- src/components: componentes reutilizáveis.
- src/pages: páginas da aplicação.
- src/services: configuração das requisições HTTP.

## Configuração da API

O Axios utiliza por padrão:

http://localhost:3000/api

O endereço pode ser alterado pela variável VITE_API_URL.

As variáveis VITE_ são públicas e não devem conter segredos.

## Autenticação

O cadastro e o login utilizam a API REST do AtendeTI.

O token JWT permanece em memória durante a sessão e é enviado pelo Axios no cabeçalho Authorization: Bearer.

O token não é persistido no localStorage. Ao recarregar a página, será necessário autenticar novamente.

Essa estratégia reduz a exposição persistente do token, mas não elimina os riscos de XSS.

As senhas não são armazenadas pela aplicação no navegador.

## Verificação de qualidade

```cmd
npm run lint
```

## Build de produção

```cmd
npm run build
```

## Funcionalidades implementadas

- Estrutura React e Vite.
- Navegação entre páginas.
- Componentes Layout, Input e Mensagem.
- Cliente Axios centralizado.
- Layout responsivo.
- Cadastro e login integrados à API.
- Validação de formulários.
- Mensagens de sucesso e erro.
- Proteção da rota de chamados.
- Envio do token JWT nas requisições autenticadas.

## Desenvolvimento

- Issue #10: estrutura inicial do front-end, implementada por Micael da Silva Gomes.
- Issue #11: integração do cadastro e login, implementada por José Igor Moraes da Silva.
## Listagem e detalhes de chamados - Issue #12

- Listagem dos chamados reais do usuario autenticado.
- Consulta individual dos detalhes pela API.
- Exibicao de titulo, descricao, categoria, prioridade, status e datas.
- Estados de carregamento, lista vazia e erro.
- Botao para tentar novamente em caso de falha.
- Layout responsivo para computador e celular.

### Testes realizados

- Listagem com dois chamados cadastrados.
- Visualizacao dos detalhes individuais.
- Lista vazia em uma segunda conta.
- Isolamento na listagem entre usuarios.
- Recarregamento da pagina e novo login.
- Simulacao de indisponibilidade da API.
- Recuperacao da listagem pelo botao Tentar novamente.
- Responsividade no iPhone 16 Pro Max.
- Lint: zero erros e zero avisos.
- Build de producao concluido com sucesso.

## Formulário de chamados - Issue #13

- Componente FormularioChamado reutilizado para criação e edição.
- Preenchimento automático dos dados na edição.
- Validação dos campos conforme as regras da API.
- Integração com POST e PATCH utilizando Axios.
- Tratamento de erros e estado de carregamento.
- Bloqueio do botão de salvar durante o envio.
- Cancelamento sem persistir alterações.
- Atualização automática da listagem após salvar.

### Testes realizados

- Criação e edição de chamados pela interface.
- Validação de campos obrigatórios e inválidos.
- Cancelamento de alterações.
- Persistência dos dados.
- Tratamento de indisponibilidade da API.
- Exibição do formulário em conta sem chamados.
- Lint sem erros ou avisos.
- Build de produção aprovado.

Implementação: José Igor Moraes da Silva.
## Exclusao de chamados e gerenciamento de sessao - Issue #14

- Exclusao de chamados com confirmacao do usuario.
- Atualizacao da listagem apos exclusao bem-sucedida.
- Tratamento de falhas preservando os chamados existentes.
- Logout com remocao do token e do estado de autenticacao.
- Tratamento centralizado de respostas HTTP 401.
- Redirecionamento ao login em caso de sessao invalida.
- Protecao das rotas autenticadas.

### Testes realizados

- Cancelamento da exclusao.
- Confirmacao da exclusao.
- Persistencia da exclusao apos novo login.
- Indisponibilidade da API durante exclusao.
- Logout e redirecionamento ao login.
- Simulacao de token invalido.
- Lint sem erros ou avisos.
- Build de producao aprovado.

### Limitacoes

O logout local nao revoga tokens JWT ja emitidos pelo servidor.
O tratamento de sessao invalida foi testado por troca temporaria
da chave JWT, sem aguardar a expiracao natural do token.
