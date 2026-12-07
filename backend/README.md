# API do AtendeTI

A API usa Node.js e Express. A rota `GET /api/health` permite verificar se o servidor está respondendo.

## Como executar no Windows

Com Node.js 24 e npm instalados, abra o Prompt de Comando na raiz do repositório e entre na pasta da API:

```cmd
cd backend
```

Na primeira execução, instale as dependências e crie a configuração local a partir do modelo:

```cmd
npm ci
copy .env.example .env
```

O modelo usa `PORT=3000` e `MONGO_URI=mongodb://127.0.0.1:27017/atendeti`. Antes de iniciar a API, inicie o serviço do MongoDB Community na sua máquina. A API cria a coleção de usuários e o índice único de e-mail ao conectar.

Se usar o Atlas, coloque a URI de conexão no `.env` local, informe o banco `atendeti` na URI e libere o acesso do seu IP no cluster. Use uma conta do banco com permissão de leitura e escrita. Se você já tinha um `.env` da etapa anterior, acrescente a linha `MONGO_URI` nele. Mantenha credenciais somente no ambiente local.

Inicie o servidor:

```cmd
npm start
```

Para desenvolver com reinício automático ao salvar alterações no código, use `npm run dev` no lugar de `npm start`.

## Como verificar

Deixe o servidor rodando e execute em outro terminal:

```cmd
curl.exe -i http://localhost:3000/api/health
```

A resposta esperada tem o código `200 OK` e o corpo `{"status":"ok"}`. Para encerrar o servidor, pressione `Ctrl+C` na janela em que ele está rodando.
