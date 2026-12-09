# Relatório de Testes do Front-end - Issue #15

## 1. Identificação

- Projeto: AtendeTI
- Responsável: Micael da Silva Gomes
- Data: 08/12/2026
- Branch testada: main
- Commit testado: d8ab720
- Issue: #15 - Segurança e integração

## 2. Ambiente de testes

- Sistema operacional: Windows
- Node.js: v24.19.0
- Docker Compose
- Front-end: React e Nginx
- Back-end: Node.js e Express
- Banco de dados: MongoDB
- Clone independente: atendeti-teste15
- Ambiente Docker isolado do projeto original

## 3. Resultados dos testes

| Cenário | Resultado esperado | Resultado observado | Situação |
|---|---|---|---|
| Inicialização do Docker | Serviços disponíveis | Três serviços iniciados | Aprovado |
| Cadastro | Permitir criar contas | Duas contas cadastradas | Aprovado |
| Login | Permitir acesso autenticado | Acesso realizado nas duas contas | Aprovado |
| Criação de chamado | Salvar chamado | Chamados cadastrados | Aprovado |
| Listagem | Exibir chamados do usuário | Chamados exibidos corretamente | Aprovado |
| Visualização | Exibir detalhes | Informações carregadas | Aprovado |
| Edição | Salvar alterações | Alterações exibidas | Aprovado |
| Cancelamento da exclusão | Preservar chamado | Chamado preservado | Aprovado |
| Exclusão | Remover chamado selecionado | Chamado removido | Aprovado |
| Isolamento de usuários | Exibir somente chamados próprios | Listagens separadas entre as contas | Aprovado |
| XSS na listagem | Exibir conteúdo como texto | Nenhuma execução de script observada | Aprovado |
| XSS nos detalhes | Exibir conteúdo como texto | Nenhuma execução de script observada | Aprovado |
| Back-end indisponível | Exibir mensagem de erro | Mensagem apresentada sem travamento | Aprovado |
| Recuperação da conexão | Restabelecer funcionamento | Interface voltou ao funcionamento normal | Aprovado |
| Logout | Encerrar sessão | Redirecionamento para login | Aprovado |
| Proteção de rotas | Bloquear acesso sem login | Redirecionamento para login | Aprovado |
| Persistência | Preservar dados após reinicialização | Chamados permaneceram salvos | Aprovado |

## 4. Renderização segura

Foram utilizados os seguintes conteúdos de teste:

Título:

    <script>alert('Teste XSS')</script>

Descrição:

    <img src=x onerror=alert('Teste XSS')>

Os conteúdos foram apresentados como texto na interface,
sem execução de JavaScript observada na listagem ou nos detalhes.

## 5. Tratamento de erros e persistência

A indisponibilidade do back-end foi simulada com:

    docker compose -p atendeti-teste15 stop backend

A aplicação apresentou a mensagem:
"Não foi possível carregar os detalhes."

O funcionamento foi restabelecido com:

    docker compose -p atendeti-teste15 start backend

A persistência foi verificada por meio da recriação dos
contêineres, preservando o volume do MongoDB:

    docker compose -p atendeti-teste15 down
    docker compose -p atendeti-teste15 up -d

Os chamados permaneceram armazenados após a reinicialização.

## 6. Verificações técnicas

### Instalação das dependências

- Comando: npm ci
- Pacotes instalados: 111
- Pacotes auditados: 112
- Vulnerabilidades reportadas: 0

### Lint

- Comando: npm run lint
- Ferramenta: Oxlint
- Arquivos analisados: 13
- Regras: 104
- Erros: 0
- Avisos: 0
- Tempo: 165 ms

### Build

- Comando: npm run build
- Vite: 8.4.1
- Módulos transformados: 96
- Tempo: 888 ms
- Resultado: aprovado

## 7. Integridade do código

Ao final dos testes foram executados:

    git status
    git diff --exit-code
    git log -1 --oneline

O repositório permaneceu limpo, no commit d8ab720.

Nenhum arquivo versionado foi alterado durante os testes.
Nenhum commit ou push foi realizado no clone de testes.

## 8. Limitações

Os testes do navegador foram realizados manualmente.
A verificação de XSS ficou limitada aos exemplos registrados.
A expiração natural do JWT não foi testada nesta execução.
Os testes diretos da API, CORS, validações e autorização por
proprietário ficaram sob responsabilidade de Igor.

A ausência de vulnerabilidades reportadas pelo npm não
representa garantia de segurança integral da aplicação.

## 9. Conclusão

Os cenários executados foram aprovados, sem falhas confirmadas.

A aplicação apresentou funcionamento adequado nos fluxos
testados de cadastro, autenticação, gerenciamento de chamados,
isolamento da listagem, renderização segura, tratamento de
erros e persistência dos dados.

A parte de verificação do front-end da issue #15 foi concluída.
