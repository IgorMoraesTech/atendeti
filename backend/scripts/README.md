# Testes de segurança e integração

## Objetivo

Verificar as proteções de autenticação, validação de dados,
CORS, isolamento dos chamados entre usuários e integração
entre o front-end e o back-end.

## Testes automatizados da API

### Responsável

José Igor Moraes da Silva.

### Execução

Com as dependências instaladas, o MongoDB em execução e o
arquivo `backend/.env` configurado, inicie a API na raiz
do projeto:

```cmd
npm --prefix backend start
```

Em outro terminal, na raiz do projeto, execute:

```cmd
node backend/scripts/testar-seguranca.js
```

### Cenários verificados

| Categoria | Verificações | Resultado |
|---|---:|---|
| CORS | 3 | 3/3 |
| Autenticação e JWT | 7 | 7/7 |
| Prevenção de injeção NoSQL | 6 | 6/6 |
| Validação de dados | 10 | 10/10 |
| Isolamento entre usuários | 5 | 5/5 |
| Total | 31 | 31/31 |

### Resultado da execução final

- Data: 08/12/2026.
- Ambiente: Windows, Node.js, Express e MongoDB local.
- Commit testado: `977a824`.
- Verificações aprovadas: 31.
- Verificações reprovadas: 0.
- Chamado temporário removido ao final da execução.

## Testes de integração pelo navegador

### Responsável

Micael da Silva Gomes.

Foram realizados 17 cenários de teste em clone independente,
utilizando Docker Compose.

Os testes contemplaram:

- Cadastro e login com duas contas.
- CRUD completo de chamados.
- Isolamento entre usuários.
- Renderização segura de conteúdo na listagem e nos detalhes.
- Tratamento de indisponibilidade da API.
- Recuperação da conexão.
- Logout e proteção de rotas.
- Persistência dos dados.

Todos os 17 cenários registrados foram aprovados.

O relatório detalhado, incluindo ambiente, resultados,
procedimentos e limitações, está disponível em:

[Relatório de testes do front-end](relatorio-teste-frontend.md).

## Verificações complementares

Na validação final foram confirmados:

- Instalação das dependências do back-end e do front-end.
- Nenhuma vulnerabilidade reportada pelo npm.
- Lint com zero erros e zero avisos.
- Build do front-end concluído com sucesso.
- Proteção dos arquivos `.env` pelo `.gitignore`.
- Versionamento somente dos arquivos de exemplo de ambiente.
- Ausência de commits nos caminhos `.env` e `backend/.env`
  no histórico examinado.
- Ausência de problemas no comando `git diff --check`.

## Resultado consolidado

| Responsável | Escopo | Executados | Aprovados | Reprovados |
|---|---|---:|---:|---:|
| José Igor Moraes da Silva | Segurança da API | 31 | 31 | 0 |
| Micael da Silva Gomes | Integração pelo navegador | 17 | 17 | 0 |
| Total | | 48 | 48 | 0 |

Os cenários possuem escopos diferentes e podem apresentar
sobreposição entre as verificações.

## Observações e limitações

- Executar os testes somente em ambiente de desenvolvimento
  ou teste.
- O script cria duas contas de teste a cada execução.
- O chamado temporário é removido, mas as contas permanecem
  no banco de dados.
- Nenhuma dependência adicional é necessária para executar
  o script além das dependências do projeto.
- Tokens e chaves secretas não devem ser compartilhados.
- Os testes pelo navegador foram realizados manualmente.
- Os testes de XSS estão limitados aos exemplos registrados
  no relatório do front-end.
- A expiração natural da sessão pelo navegador foi verificada
  durante a revisão da issue #14.
- A ausência de vulnerabilidades reportadas pelo npm não
  garante a segurança integral da aplicação.
- Os resultados não representam uma auditoria completa
  de segurança.

## Referências

- [Issue #14](https://github.com/IgorMoraesTech/atendeti/issues/14)
- [Issue #15](https://github.com/IgorMoraesTech/atendeti/issues/15)
- [Issue #16](https://github.com/IgorMoraesTech/atendeti/issues/16)
- [Relatório de testes do front-end](relatorio-teste-frontend.md)
