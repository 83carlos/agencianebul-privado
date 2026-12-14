# Ruan Pereira — mídia kit digital

[Visitar o site](https://83carlos.github.io/agencianebul-privado/ruan-pereira/) · [Instagram](https://www.instagram.com/ruanpereiraof/)

Projeto independente em React, TypeScript e Vite. As fotos, os vídeos, as fontes e os logotipos são servidos localmente. Não há necessidade de um servidor de aplicação ou de chaves de API.

## Desenvolvimento

Use Node.js 22.12 ou superior. No terminal, entre nesta pasta e execute os comandos abaixo.

```sh
npm ci
npm run dev
```

## Conteúdo

- Edite `src/creator.config.ts` para atualizar dados, cores, textos, métricas, contatos, marcas e referências às mídias.
- Os indicadores são os informados no mídia kit de agosto de 2025. Eles não são sincronizados automaticamente.
- As fotos e os Reels da galeria têm links para as publicações originais em @ruanpereiraof. Os vídeos MP4 só são requisitados depois que o visitante escolhe um conteúdo.
- A assessoria recebe propostas pelo WhatsApp ou pelo e-mail indicado. O formulário cria um rascunho local. O envio depende da ação do visitante no aplicativo de e-mail.
- Ao reutilizar a estrutura, substitua os arquivos de mídia, a identidade da marca, a imagem de compartilhamento, o favicon e o texto de contingência em `index.html`. Os direitos sobre marcas e conteúdos são dos respectivos titulares.

## Publicação

```sh
npm run build
npm run preview
```

O build verifica os tipos e produz uma pasta `dist` com caminhos relativos. O endereço canônico e os metadados de compartilhamento podem ser ajustados pela variável de ambiente `SITE_URL`. No GitHub Pages desta agência, apenas o conteúdo de `dist` deve ser colocado no diretório `ruan-pereira/` da branch `gh-pages`. Preserve os demais diretórios e a página da raiz.

## Verificação

Teste o menu em tela estreita, a pausa das animações, a preferência por movimento reduzido, as setas dos carrosséis e o fechamento dos modais com Esc. Verifique a reprodução dos seis vídeos, os links do Instagram e a abertura do rascunho sem enviar uma mensagem.
