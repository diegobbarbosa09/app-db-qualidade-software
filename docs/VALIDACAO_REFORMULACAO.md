# Reformulação da DB Qualidade de Software

Data: 26/12/2026. Alterações locais; nenhuma publicação remota executada.

## Direção e conteúdo

- Público: pequenos empreendimentos de bairro, com atendimento remoto em todo o Brasil.
- Objetivo: conhecer trabalhos e iniciar uma conversa no WhatsApp sobre um projeto personalizado.
- Visual: tema Coral da Hallmark, com superfícies claras, General Sans, texto escuro, controles sóbrios e capturas reais. O logo existente foi preservado; não foram criados depoimentos, métricas ou selos.
- A estrutura usa um índice de projetos em lugar do diagrama sugerido pelo sorteio b10b8e: o material disponível é um portfólio visual. A navegação aponta para destinos reais, sem criar busca sem conteúdo.
- VERO Assistência identifica o uso por cliente; as variantes futuras não são apresentadas como entregas. Nexa aparece somente como contexto da captura anterior.
- KLC mantém a captura e o link de Buldogue como versão anterior. Simplesmente Amor e SR Bolsas são projetos autorais; salões e barbearias é protótipo.
- A grade mantém todos os projetos no HTML; o carrossel e seus controles foram substituídos. Os componentes existentes e os identificadores about, projects e contact foram mantidos.
- Missão, visão, valores e diferenciais foram condensados em um detalhe expansível. As descrições foram reescritas para necessidades do negócio e os marcadores [cite: ...] foram removidos.

## Implementação

- Título e descrição orientados a pequenos negócios; canonical preservado.
- Open Graph, Twitter Card e dados estruturados Organization, WebSite e Service, sem inventar endereço, avaliações ou preços.
- Sitemap com apenas a URL canônica da página. robots.txt já permitia rastreamento e foi preservado. Arquivos de verificação Google preservados.
- llms.txt e index.md públicos com contexto e estágios reais do portfólio. Esses arquivos não prometem posição ou citações em buscas.
- Pré-renderização no build com React DOM Server e hidratação no cliente, sem framework adicional.
- Link para pular ao conteúdo, hierarquia H1/H2/H3, foco visível, movimento reduzido e detalhes nativos.
- Lint passou a incluir TypeScript/TSX; adicionado comando typecheck.

## Verificações

- TypeScript, ESLint e build de produção aprovados.
- Playwright: larguras 320, 375, 768, 1280, 1440 e 1920 px sem rolagem horizontal ou estouro nos botões.
- Primeira tela: título, ação e imagem dentro da altura de 800 px em desktop de 1280 px.
- Todas as sete imagens carregaram na inspeção completa; imagens do portfólio usam carregamento adiado.
- Navegação pelo teclado: link de pular conteúdo recebe foco, Enter leva ao main e Enter abre a primeira pergunta.
- Modo de movimento reduzido aplicado aos controles.
- Produção local: robots.txt, sitemap.xml, llms.txt e index.md responderam 200 com tipos textuais correspondentes.
- Contexto separado com JavaScript desativado: H1, cinco projetos e link do WhatsApp disponíveis.
- Nenhum erro de execução ou erro no console na verificação final da produção local. O aviso inicial de fetchPriority no React 18 foi corrigido usando preload no HTML.
- Hallmark estática: 0 FAIL e 3 WARN. Avisos revisados: 44ch é uma introdução curta; a imagem inicial do portfólio está abaixo da dobra e pode usar lazy; o botão tem white-space: nowrap no CSS e foi medido em todas as larguras.
- Renderizador da Hallmark indisponível por falta de puppeteer-core. A inspeção visual foi feita pelo MCP do Playwright; não se declara aprovação do renderizador da skill.
- Revisão visual feita na própria conversa, sem subagente: contraste visual, ordem do conteúdo e leitura no celular. O site anterior mantinha o nome completo no cabeçalho móvel; a nova versão usa logo e DB, com o nome completo no rodapé.

## Astryx e ambiente

Na primeira etapa, o Astryx Core não foi instalado por exigir React >=19. Após autorização do usuário, React e React DOM foram atualizados para 19.3.1, com tipagens 19. As dependências oficiais Astryx Core, CLI e tema Neutral estão alinhadas em 0.7.36, com StyleX 0.19. O botão de contato compartilhado usa Button e Theme do Astryx com tema pré-compilado, preservando os links reais do WhatsApp e o HTML pré-renderizado. A integração é incremental; o restante da página mantém sua estrutura e identidade Coral.

O CLI gerou AGENTS.md, GEMINI.md e src/astryx-themes.ts. O tema é registrado com `npx astryx theme add neutral`; não editar manualmente o módulo gerado. `astryx doctor --built dist`: 27 verificações aprovadas, zero falhas e um aviso sobre um comando global no PATH. Os comandos locais do projeto funcionam normalmente; a configuração global não foi alterada.

## Atualização de React e movimento

- React e React DOM 19.3.1 confirmados por npm ls, sem dependências de React inválidas. Motion 14.5.0 existente foi mantido.
- Motion Mini anima somente a imagem de abertura em 0,75 segundo. O HTML inicial mostra a imagem; a animação começa após a hidratação e é pulada com movimento reduzido.
- Portfólio com introdução e índice fixos no desktop a partir de 1024 px, acompanhando os projetos. Imagens usam animation-timeline: view() quando disponível. A rolagem permanece nativa.
- Telas menores recebem lista sem pin ou animação de rolagem. Com movimento reduzido, desktop recebe grade estática, sem deixar uma coluna vazia ao longo do portfólio.
- Playwright confirmou o pin a 40 px do topo, a animação project-arrive e view() no desktop; o modo reduzido desativa ambos.
- Larguras 320, 375, 768, 1024, 1280, 1440 e 1920 px sem rolagem horizontal. Os botões têm 48 px de altura.
- Novo contexto sem JavaScript confirmou cinco projetos, dois links de contato e imagem da abertura com opacidade 1. Teclado, FAQ e hidratação sem erros verificados novamente.
- Typecheck, lint e build aprovados após a atualização. Hallmark estática: zero FAIL e dois WARN revisados (introdução curta e lazy loading abaixo da dobra). Renderizador próprio da Hallmark segue indisponível; inspeção feita por Playwright.
- Astryx adiciona CSS e código de componentes. No build desta etapa, CSS total de aproximadamente 392 kB (64 kB gzip) e entrada JS de 482 kB (156 kB gzip), além de chunks secundários. Motion Mini reduziu a entrada em cerca de 59 kB frente ao import completo usado durante a implementação. Não foi feita medição de Core Web Vitals nem se declara ganho de desempenho.

Node disponível nesta sessão: 22.23.2; package.json solicita 24.x. A instalação informou 17 vulnerabilidades na árvore de dependências; não foi feita atualização geral nem análise de segurança nesta tarefa.

## Próximos passos

- Revisar a apresentação com o usuário antes de publicar.
- Substituir as duas capturas antigas: VERO/Nexa e KLC/Buldogue. A VERO precisa de uma captura autorizada, sem dados de clientes. Atualizar o link da KLC quando a nova versão existir.
- Otimizar os PNGs existentes e preparar uma imagem horizontal de compartilhamento. A configuração atual usa o logo existente; não se declara ganho de Core Web Vitals sem medição.
- Considerar páginas próprias de serviços e estudos de caso com conteúdo suficiente e fatos aprovados. Não foram criadas páginas repetidas por cidade.
- Confirmar domínio próprio quando houver. Depois da publicação, conferir os endpoints no domínio público, validar dados estruturados e acompanhar indexação e consultas pelo Search Console.
- Medir cliques no WhatsApp e desempenho com uma ferramenta aprovada; não foi adicionado rastreamento nesta sessão.
