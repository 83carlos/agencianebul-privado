# Carlos Alberto — Mídia Kit

[Abrir o mídia kit publicado](https://carlos-alberto-nebul.smarttoucan9.chatgpt.site/)

Site estático em React, TypeScript e Vite. As seções usam Framer Motion, CSS e Lucide. Os textos e as métricas partem do formulário enviado à Agência Nebul. As imagens e os seis Reels vêm de [@soucarlosalb](https://www.instagram.com/soucarlosalb/).

## Desenvolvimento

Use Node.js 22.12+ e npm.

```sh
npm ci
npm run dev
```

`npm run check` valida os tipos. `npm run build` gera a pasta estática `dist/`. Para conferir o resultado do build, use `npm run preview`.

## Personalização

O arquivo [src/creator.config.ts](src/creator.config.ts) concentra o perfil, as fotos, as fontes das publicações, as métricas, a audiência, os serviços, o contato e o tema. Os números são os informados no briefing. Os percentuais de gênero estão em duas barras independentes e preservam o arredondamento de origem.

A pasta `public/midia` inclui as fotos WebP e suas versões menores, os MP4 completos com áudio, as prévias curtas sem áudio e as faixas WebVTT que identificam a trilha sonora. Os Reels em paisagem mantêm sua proporção no player. Para ajustar o enquadramento da capa, edite as regras de `.still` em [src/styles.css](src/styles.css).

Os atalhos de contato abrem o Instagram. A ação de conversar leva ao Direct e o perfil também está disponível no rodapé.

## Publicação

Na Netlify ou Vercel, use `npm run build` e o diretório `dist`. A variável `SITE_URL` aceita a origem completa para os metadados de compartilhamento e o endereço canônico. O build também lê as variáveis de domínio padrão dessas plataformas.
