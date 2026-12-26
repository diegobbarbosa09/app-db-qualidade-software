# DB Qualidade de Software

Site de apresentação de sites e soluções digitais para pequenos empreendimentos de bairro, com atendimento remoto em todo o Brasil. Cada projeto considera a identidade e as necessidades do empreendimento.

## Desenvolvimento

React 19.3.1, TypeScript, Vite 5 e Tailwind CSS 4, com Astryx 0.7.36 nos botões de contato e Motion 14.5.0 na entrada da imagem de abertura. O package.json especifica Node 24.x. Nesta sessão, as verificações foram executadas com Node 22.23.2; validar também em Node 24 no ambiente de publicação.

```sh
npm ci
npm run dev
npm run typecheck
npm run lint
npm run build
npx astryx doctor --built dist
npm run preview
```

O build gera a página em dist/ e pré-renderiza o conteúdo com react-dom/server. A página final contém o portfólio e os contatos mesmo sem JavaScript. O React hidrata esse HTML; no desenvolvimento, renderiza no cliente. FAQ e detalhes de tecnologias usam elementos HTML nativos.

O portfólio usa uma introdução fixa e imagens vinculadas à rolagem no desktop a partir de 1024 px. Em telas menores, mantém a lista vertical. Com movimento reduzido, a animação é desativada e o desktop volta à grade estática. Não há bloqueio ou substituição da rolagem nativa. A imagem de abertura usa Motion Mini e permanece visível sem JavaScript.

## Onde editar

- src/data/projects.ts: projetos, estágios, descrições, capturas e links.
- src/data/site.ts: WhatsApp, Instagram e endereço público.
- src/components/: abertura, portfólio, soluções, apresentação, dúvidas e contato.
- src/components/ContactButton.tsx: botão de contato Astryx compartilhado; src/astryx-themes.ts é gerado pelo CLI, não editar manualmente.
- src/tokens.css, src/base.css e src/index.css: identidade visual e responsividade.
- index.html: título, descrição, canonical, compartilhamento e dados estruturados.
- public/robots.txt, public/sitemap.xml, public/llms.txt e public/index.md: rastreamento e apresentação textual.

## Conteúdo e publicação

VERO Assistência é a solução com uso por cliente confirmado. SR Bolsas Femininas, Simplesmente Amor Eventos e KLC Guinchos são projetos autorais para empreendimentos existentes. Salões e barbearias é um protótipo. Não apresentar os projetos autorais como contratações ou depoimentos.

As imagens de VERO e KLC ainda mostram Nexa e Buldogue, respectivamente, e são identificadas como versões anteriores. A demonstração da KLC mantém o endereço anterior até a atualização da marca. Não divulgar futuras variantes da VERO como entregas concluídas.

O domínio configurado continua sendo https://db-qualidade-software.vercel.app/. Se houver mudança, atualizar também canonical, Open Graph, JSON-LD, sitemap e os arquivos Markdown públicos. O sitemap contém somente a página real /; âncoras não são páginas independentes. Omitimos lastmod para não publicar datas sem confirmação.

llms.txt complementa a apresentação textual; não garante indexação, posição no Google ou citação por assistentes. Após publicar, conferir as URLs reais e acompanhar o Search Console. O arquivo de verificação do Google foi preservado.

## Validação e próximas melhorias

Veja [o registro da reformulação e validação](docs/VALIDACAO_REFORMULACAO.md). As alterações estão locais, sem publicação remota nesta sessão.
