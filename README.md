# Rádio Habblive — Player Externo (Vercel)

Este projeto é estático com uma função serverless em `/api/status` que faz proxy da API do status para evitar CORS.

## Como rodar na Vercel

1. Faça upload destes arquivos para um repositório no GitHub.
2. Na Vercel, clique em **New Project** → **Import Git Repository** → selecione seu repositório.
3. Preset: **Other**. Não precisa de build.
4. Clique **Deploy**.
5. Abra o link do deploy e clique em **Tocar** para iniciar o áudio.

## Onde editar
- **Stream**: arquivo `script.js`, constante `STREAM_URL`.
- **API**: `STATUS_API` já aponta para `/api/status` (proxy).
- **Fallbacks**: `FALLBACK_DJ` e `FALLBACK_PROGRAM`.
- **Cores/estilo**: `styles.css`.
