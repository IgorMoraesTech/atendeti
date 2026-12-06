# API do AtendeTI

A API usa Node.js e Express. A rota `GET /api/health` permite verificar se o servidor está respondendo.

## Como executar no Windows

Com Node.js e npm instalados, abra o Prompt de Comando na raiz do repositório e entre na pasta da API:

```cmd
cd backend
```

Na primeira execução, instale as dependências e crie a configuração local a partir do modelo:

```cmd
npm ci
copy .env.example .env
```

O arquivo `.env` define a porta da API. O modelo usa `PORT=3000`.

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