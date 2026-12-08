# Testes de segurança da API

## Objetivo

Verificar as proteções de autenticação, validação de dados,
CORS e isolamento dos chamados entre usuários.

## Execução

Com as dependências instaladas, o MongoDB conectado e o
arquivo backend/.env configurado, inicie a API.

Na raiz do repositório, execute:

```cmd
node backend/scripts/testar-seguranca.js
```

## Cenários verificados

| Categoria | Verificações | Resultado |
|---|---:|---|
| CORS | 3 | 3/3 |
| Autenticação e JWT | 7 | 7/7 |
| Prevenção de injeção NoSQL | 6 | 6/6 |
| Validação de dados | 10 | 10/10 |
| Isolamento entre usuários | 5 | 5/5 |
| Total | 31 | 31/31 |

## Resultado da execução local

Data: 07/12/2026.
Ambiente: Node.js, Express e MongoDB local.

Todas as 31 verificações foram aprovadas.
O chamado temporário foi removido ao final.

Também foram verificadas as regras do .gitignore,
os arquivos versionados e a ausência da chave JWT
atual nos 27 commits examinados.

## Observações

- Executar somente no ambiente de desenvolvimento ou teste.
- O script cria duas contas de teste a cada execução.
- O chamado temporário é removido, mas as contas permanecem no banco.
- Nenhuma dependência adicional é necessária.
- Tokens e chaves secretas não devem ser compartilhados.
- Os resultados não representam uma auditoria completa de segurança.
- Os testes de integração e segurança pelo navegador
  ainda precisam ser concluídos.

Implementação e testes: José Igor Moraes da Silva.