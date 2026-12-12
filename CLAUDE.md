## Categorização editorial: Ferramentas vs. AI Indica

- **Ferramentas** (`category: "ferramentas"`): reviews e novidades sobre
  ferramentas de IA em si (softwares, apps, modelos), incluindo as
  atualizações mais recentes de cada uma. Sem link de compra/afiliado nem
  nota por critério no estilo produto físico.
- **AI Indica** (`category: "ai-indica"`): todo review que tem link direto
  de compra (afiliado Amazon ou outro), com nota por critério — produto
  físico ou não. É a categoria de "review com CTA de compra", não só
  eletrônico. Ver `kind: "review"` e o campo `review` em `lib/types.ts`.

Ao criar um artigo novo, decidir a categoria por essa regra: se tem link de
compra com afiliado, é AI Indica; se é sobre a ferramenta de IA e sua
evolução, é Ferramentas.

## Nota (0-10) em todo artigo AI Indica, não só nos reviews (desde out/2026)

Todo artigo de AI Indica mostra o selo de nota no card (`ReviewBadge` em
`components/ArticleCard.tsx`), comparativo ou review único:

- **Review de produto único** (`kind: "review"`): a nota já vem de
  `review.score` (campo existente, 0-10, uma casa decimal).
- **Comparativo** (`kind: "guia"`, 2-3 produtos): não tem campo `review`
  (compara mais de um produto), então usa o campo novo `productScore`
  (`lib/types.ts`), mesma escala 0-10 — a nota editorial do produto que o
  texto recomenda no fim, não a média/estrela da Amazon citada na tabela
  ("nota de compradores" é outra coisa, mantém como está no texto).
- `ArticleCard` resolve a nota com `article.review?.score ??
  article.productScore`: todo artigo ai-indica precisa ter um dos dois
  preenchido pra mostrar o selo.
- A régua de nota (o que significa 7, 8, 9...) é explicada pelo componente
  `components/ScoreScaleNote.tsx`, mostrado na home (seção AI Indica) e no
  topo de `/categoria/ai-indica`. Nota quebrada (ex.: 7,8) é proposital,
  não erro de arredondamento — mostra diferença real entre dois produtos
  que em nota inteira pareceriam iguais.

## Filtros de navegação (desde nov/2026): listagens paginadas, filtro principal por rota

Desde 16/11/2026 (recuperação do Search Console) nenhuma listagem mostra
tudo numa página só: todas paginam e os filtros principais são **rotas
estáticas indexáveis** (geradas com `generateStaticParams`), com os chips
como links `<a href>`. Só filtros secundários continuam no navegador, e
valem apenas para os cards da página atual.

- **Paginação**: `/artigos`, `/categoria/ai-indica`, as 5 categorias gerais e
  todas as rotas de filtro usam 30 cards por página (`LISTING_PER_PAGE` em
  `components/listing/paginate.ts`); `/categoria/ferramentas` segue com 12
  (`ARTICLES_PER_PAGE`, mantém as URLs antigas). Página N em
  `<base>/pagina/N`, com canonical próprio e links reais de paginação
  (`components/Pagination.tsx`). `<base>/pagina/1` e página além do fim
  redirecionam (301) para `<base>`, então endereço antigo não quebra.
- **Rotas de filtro** (`components/listing/categoriaViews.ts`, que resolve
  título, descrição, itens, breadcrumbs e se é indexável; usado pelas páginas
  e pelo sitemap):
  - `/categoria/ai-indica/<productCategory>` e
    `/categoria/ai-indica/<productCategory>/<productSubcategory>` (ex.:
    `/categoria/ai-indica/cozinha/air-fryer`).
  - `/categoria/<geral>/<articleSubcategory>` para iniciantes, monetização,
    negócios, carreira e futuro (ex.: `/categoria/monetizacao/produtos-digitais`).
  - Cada uma com `/pagina/N`. Só existem as combinações com pelo menos 1
    artigo (`dynamicParams = false`); com menos de 3 artigos
    (`MIN_INDEXABLE_FILTER`) a rota fica no ar, mas `noindex, follow` e fora
    do sitemap (página rala).
- Por isso todo artigo de AI Indica precisa de `productCategory` e
  `productSubcategory`, e todo artigo das 5 gerais de `articleSubcategory`
  (`lib/types.ts`): sem eles, o artigo só aparece na raiz da categoria, em
  nenhuma rota de filtro. Tema novo sem subtipo/subcategoria que sirva:
  adicionar em `lib/types.ts` antes de publicar.
- **`/artigos`**: todos os artigos (inclusive AI Indica e reviews de
  ferramenta), paginado. `ArtigosAreaChips` (`components/ArtigosAreaFilter.tsx`)
  são links por área: as 5 categorias gerais, "Reviews de ferramentas"
  (`/reviews`), "Guias de ferramentas" (`/categoria/ferramentas`) e "AI
  Indica" (`/categoria/ai-indica`).
- **`/categoria/[slug]`** das 5 gerais: `ArticleCategoryChips`
  (`components/ArticleCategoryChips.tsx`, categorias gerais de
  `articleFilterCategories` em `lib/articles.ts`) e, abaixo,
  `ArticleSubcategoryLinks` (`components/ArticleSubcategoryFilter.tsx`), links
  para as rotas de subtipo. Ferramentas e AI Indica não aparecem nesses chips.
- **`/categoria/ai-indica`**: `ProductCategoryLinks`
  (`components/ProductCategoryFilter.tsx`), duas camadas de links (categoria
  de produto; dentro dela, tipo de produto). Abaixo, o filtro secundário
  `AiIndicaKindFilter` (`components/AiIndicaFilter.tsx`): "Todos os tipos /
  Review individual / Review comparativo" (`kind: "review"` = individual,
  `kind: "guia"` = comparativo), no navegador, só sobre os cards da página
  (atributo `data-kind` em `ArticleCard`, combinado por
  `components/filterVisibility.ts`). O card de AI Indica mostra ao lado do
  selo da categoria o sub-rótulo "Review individual" ou "Review comparativo",
  com `title` explicando as duas.
- **`/reviews`**: só reviews de ferramenta de IA (`category: "ferramentas"`
  **e** `kind: "review"`, `getReviews()` em `lib/articles.ts`), com
  `ReviewToolChips` (`components/ReviewToolChips.tsx`, filtro no navegador
  por `review.tool`, escondido enquanto só existir 1 ferramenta revisada).
- **Menu do topo** (`components/Header.tsx`, `MobileMenu.tsx`): não existe mais
  o item solto "Categorias". "Artigos" abre um submenu (hover/foco no desktop,
  toque no mobile, via `<details>`) com Todos os artigos, as 5 categorias
  gerais, "Reviews de ferramentas" (aponta para `/reviews`; o slug
  `/categoria/ferramentas` segue existindo por SEO, mas não aparece no menu) e
  "AI Indica". O botão "AI Indica" do menu tem cor de destaque (gradiente
  accent -> accent-2).
- **`ScoreScaleNote`** é retrátil (`<details>`, fechada por padrão, com seta);
  aparece em toda listagem da AI Indica.
- **Abertura curta**: `/reviews` (título "Reviews de ferramentas") e
  `/categoria/ai-indica` têm no máximo ~2 linhas antes do filtro; o texto
  longo (intro da categoria, "Como avaliamos") vai para o fim da página,
  depois da lista (`footerText` em `ArticleListing`).
- **`/categoria/ferramentas`** continua existindo (link antigo, SEO), sem
  chip de filtro extra.
- A home (`/`) e a página 404 continuam usando o `CategoryChips` original
  (site inteiro: todas as categorias + Reviews + Notícias).

Taxonomia de produto hoje (`lib/types.ts`): Cozinha, Casa Inteligente,
Segurança, Áudio e Vídeo, Informática e Acessórios, Saúde e Bem-estar,
Automotivo, Casa e Utilidades, Ferramentas Domésticas, Celulares e
Acessórios (slug `acessorios-celular`, que inclui `smartphone` desde
16/11/2026), Jardim e Quintal, Pet, Escritório, Bebê, Esporte e Lazer e
Viagem, cada uma com suas subcategorias. Ao cobrir um tipo de produto novo que não se
encaixa em nenhuma subcategoria existente, adicionar a subcategoria nova
(e, se precisar, a categoria nova) em `lib/types.ts` antes de publicar.

## Sitemap, robots e noindex (desde nov/2026)

- `/sitemap.xml` é um **índice** (`app/sitemap.xml/route.ts`) que aponta para
  `/sitemaps/sitemap/paginas.xml`, `/sitemaps/sitemap/artigos.xml` e
  `/sitemaps/sitemap/noticias.xml` (`app/sitemaps/sitemap.ts`, com
  `generateSitemaps`; entradas em `lib/sitemap.ts`) e para
  `/news-sitemap.xml` (Google News: só notícias das últimas 48 h, revalida de
  hora em hora). Sem `priority`/`changeFrequency`; `lastModified` =
  `updated ?? date` no artigo, `publishedAt ?? date` na notícia.
- **`noindex?: boolean`** em `Article` e `NewsItem` (`lib/types.ts`): vira
  `robots: { index: false, follow: true }` no metadata e tira a URL do
  sitemap e do feed, sem apagar a página. Só marcar com decisão do dono, a
  partir dos dados do Search Console.
- `/busca` é `noindex, follow` e fica liberada no `robots.txt` (o robô precisa
  abrir a página para ver o noindex).

## Imagens de pessoas e empresas reais (artigos e notícias, qualquer categoria)

Quando o texto fala de uma pessoa real (ex.: Elon Musk, Sam Altman) ou de uma
empresa específica, a capa deve ser uma foto real dessa pessoa/empresa, não
uma ilustração genérica de banco de imagem. Isso já é automático: o
`imageQuery` (texto livre descrevendo a foto desejada, ex.: `"Elon Musk
portrait"`, `"OpenAI logo"`) passa primeiro pela cascata abaixo antes de cair
em Pexels/Pixabay. Em artigo é campo de sempre; em notícia (`NewsItem`, ver
"Padrão de imagem em notícias" abaixo) é opcional e novo — sem ele, a notícia
simplesmente não mostra capa, como sempre foi.

- **Wikimedia Commons** (`lib/wikimedia.ts`) é a primeira fonte: só fotos sob
  Creative Commons ou domínio público, com crédito e licença sempre visíveis
  no site. Não precisa de chave de API.
- **Google Custom Search** (`lib/google-cse.ts`, variáveis
  `GOOGLE_CUSTOM_SEARCH_API_KEY` e `GOOGLE_CUSTOM_SEARCH_ENGINE_ID`) entra só
  como localizador dentro do próprio Wikimedia Commons
  (`site:commons.wikimedia.org`), quando a busca direta na API do Commons não
  acha nada com aquela frase. Nunca usar para baixar imagem de outro domínio
  ou de resultado de busca genérico: o fato de uma foto aparecer em vários
  sites não significa que ela tem licença para reuso (fotos de agência/
  imprensa de uma pessoa pública costumam ser protegidas por direito de autor
  mesmo quando circulam bastante), e isso vale tanto para risco de direitos de
  autor quanto para direito de imagem da pessoa retratada.
- **Pexels/Pixabay** seguem como último recurso, só para temas abstratos sem
  pessoa/empresa real identificável (ex.: "inteligência artificial
  conceitual").
- Para **produto físico** (categoria AI Indica), a regra já existente abaixo
  continua valendo e tem prioridade sobre toda essa cascata: foto oficial do
  fabricante, baixada manualmente, nunca Wikimedia/banco de imagem.

## Padrão de imagem em notícias (desde out/2026)

Toda notícia nova deve, a partir de agora, ter:

- **`imageQuery`** (campo opcional em `NewsItem`, `lib/types.ts`): texto livre
  descrevendo a capa, igual ao de artigo (ex.: `"Dario Amodei portrait"`,
  `"OpenAI logo"`). Passa pela mesma cascata Wikimedia-primeiro da seção
  acima. Sem pessoa/empresa identificável no fato (ex.: um lançamento de
  modelo), descreva o tema mesmo assim (ex.: `"servidor data center"`) — a
  cascata cai em Pexels/Pixabay sozinha quando o Wikimedia não acha nada.
- **`topic`** (campo opcional em `NewsItem`): um dos slugs de `newsTopics`
  (`lib/types.ts`): `lancamentos`, `regulacao`, `mercado-trabalho`,
  `seguranca`, `negocios`. Alimenta o filtro em `/noticias`
  (`components/NewsTopicFilter.tsx`), que é diferente do `CategoryChips` de
  artigo (iniciantes, monetização...) — não usar esse último em notícia.
- **1 ou 2 imagens no corpo**, nas notícias com pelo menos 900 palavras, pra
  não ficar só texto corrido. Mesmo esquema de `<figure><img><figcaption>`
  dos comparativos de produto (ver seção abaixo), mas aqui a foto vem direto
  de uma URL real do Wikimedia Commons (`https://upload.wikimedia.org/...`),
  igual ao processo de busca da cascata: buscar na API do Commons
  (`action=query&generator=search&gsrsearch=<termo> filetype:bitmap...`),
  confirmar a licença (`extmetadata.LicenseShortName`) e usar o `url`/
  `thumburl` retornado, com `<figcaption>Foto: <autor> / Wikimedia Commons
  (<licença>)</figcaption>`. `scripts/check-content.mjs` já libera
  `upload.wikimedia.org` como domínio permitido em `<img src>` de notícia.
  Nunca inventar uma URL de imagem: só usar a que a própria API retornou.

Notícia sem `imageQuery` continua publicando normalmente (sem capa, como
sempre foi) — isso é só o padrão daqui pra frente, não uma obrigação
retroativa nas ~380 notícias antigas.

## Horário, ordenação e crédito de fonte em notícias (desde out/2026)

- **`publishedAt`** (campo opcional em `NewsItem`, `lib/types.ts`): horário
  exato de publicação em ISO 8601 com offset (ex.:
  `"2026-10-05T14:32:00-03:00"`, fuso America/Sao_Paulo). Toda notícia nova
  deve ter esse campo, com o horário real em que a rotina publica (use a
  hora atual em Brasília no momento de escrever o esqueleto do arquivo, não
  um horário fixo). Mostrado ao lado da data na listagem e no topo da
  notícia (`lib/seo.ts`: `formatTime`). Notícia antiga sem `publishedAt`
  mostra só a data, como sempre foi.
- **Listagem em `/noticias`** tem um controle de ordenação
  (`components/NewsSortControl.tsx`, "Ordenar: Mais recentes / Mais
  antigas / Mais lidas") — não é filtro, só reordena o que já está na
  página. "Mais lidas" usa o mesmo proxy sem analytics que
  `getPopularArticles` (nº de links internos recebidos, ver
  `newsPopularity` em `lib/news.ts`), não existe contagem de visualização
  real no site.
- **Crédito de fonte**: a listagem (`NewsRow`) e o topo da página da
  notícia mostram só `"via Portal da AI"` (nunca o nome do veículo
  original, tipo "via TechCrunch" ou "via Central de Ajuda") — o crédito à
  fonte real (`sourceName`/`sourceUrl`) fica só dentro da matéria: citado
  no texto (já é regra) e na caixa "Fonte original" ao fim do corpo (já
  existe, não precisa de nada novo).

## Política de fonte das notícias (desde 27/10/2026)

Notícia apoiada em fonte única ou secundária (CNBC, The Verge, The Decoder,
The Register, TechCrunch, TNW etc.) **pode e deve** ser publicada, desde que
o fato seja relevante, verificável na própria matéria aberta e a reportagem
seja detalhada. Fonte primária continua preferida quando existe, mas a falta
dela não descarta a notícia. Segue proibido boato, fato sem data, cópia de
trechos e invenção.

- O texto é do Portal da AI (análise própria). A fonte é creditada no fim,
  como texto simples: `sourceName` com o(s) veículo(s) de onde veio o fato,
  ex.: `CNBC` ou `CNBC, OpenAI`. A caixa "Fonte original" ao fim da notícia já
  mostra esse nome. Link no meio do texto não é mais obrigatório.
- `sourceUrl` continua obrigatório (o `check-content` exige https): use a
  matéria real que foi aberta.
- Topo e listagem seguem só com "via Portal da AI".

## Merge automático

Toda PR criada pelas rotinas e pelo Claude é feita contra a `main` e mesclada por
squash assim que `npm run check:content` e `npm run lint` passam, sem pedir
aprovação (autorização permanente do dono). A publicação é feita pelo servidor
(seção Deploy).

## Imagens de produto (categoria AI Indica)

Nunca usar gerador de imagem por IA (ElevenLabs ou qualquer outro) para criar
ou compor capa/imagem de review de produto. Já testamos: a IA erra marca e
logo dos produtos reais (ex.: escreveu "JBL" num produto que era Xiaomi),
o que é inaceitável numa página que promete foto oficial do fabricante.

Em vez disso, sempre montar as imagens localmente com `sharp` (biblioteca já
usada no projeto, sem custo e sem inventar nenhum pixel do produto):

- **Foto real do produto**: baixar do site oficial do fabricante (nunca
  capturar da página da Amazon), salvar em `public/images/products/`, e
  referenciar via `coverImage` no `Article` (ver `lib/types.ts` e
  `components/CoverImage.tsx`). O componente usa `object-cover` pra preencher
  a caixa 16:9/16:10 do card por completo, sem faixa vazia nas bordas — por
  isso a foto de produto sempre precisa chegar já enquadrada em 16:9 (foto
  horizontal do fabricante, ou vertical processada por
  `build-product-cover.mjs`, ver abaixo), nunca uma foto vertical crua: nesse
  componente `object-cover` corta o excesso pra preencher a caixa, em vez de
  esticar.
- **Comparativo com várias fotos**: montar um card branco com sombra suave
  para cada produto, com o nome do modelo escrito por nós (não gerado por
  IA) embaixo, sobre um fundo com leve gradiente. Ver
  `scripts/build-product-cover.mjs` como referência do estilo (mesma paleta
  clara e mesma técnica de composição local).
- **Produto único com foto só vertical** (o que deixa espaço vazio nas
  laterais da capa 16:9): rodar
  `node scripts/build-product-cover.mjs <foto-de-entrada> <arquivo-de-saida>`
  antes de usar a foto como `coverImage`. O script amostra a cor real de
  fundo da própria foto (mediana dos pixels da borda, pra não pegar o
  produto por engano) e preenche o resto do quadro 16:9 com essa cor sólida,
  em vez de blur ou espaço vazio, mantendo o produto nítido e centralizado
  por cima. Sem blur: cor chapada igual à da foto original, sem inventar
  nada.

Essas fotos de produto, quando usadas dentro do corpo do comparativo em
`<figure><img></figure>` (uma por seção, uma por produto), já saem com
tamanho padronizado automaticamente: `.prose-article figure img` em
`app/globals.css` força a mesma caixa (proporção 4:3, `object-fit: contain`,
fundo neutro) pra toda foto de produto, não importa a resolução original do
fabricante. Não precisa editar a foto nem adicionar `width`/`height` manual
no HTML pra igualar o tamanho entre produtos — isso é só CSS, automático.

## Botão de compra (categoria AI Indica)

Todo artigo de AI Indica precisa converter, não só linkar. Além dos links
normais no texto, usar o botão de destaque `buy-btn` (classe liberada em
`lib/html.ts` e estilizada em `app/globals.css`):

```html
<div class="buy-btn">
  <a href="https://www.amazon.com.br/dp/<ASIN>?tag=portaldaai-20" rel="sponsored noopener noreferrer" target="_blank">Comprar agora na Amazon ↗</a>
</div>
```

- Sempre um `buy-btn` logo abaixo da foto de cada produto (`<figure>`) num
  comparativo, um por produto.
- Em review de produto único, pelo menos um `buy-btn` no meio do corpo
  (além do botão que já existe no topo, no bloco de veredito), por exemplo
  depois da seção "para quem vale a pena".
- `href` sempre com o link de afiliado real (`tag=portaldaai-20`), nunca um
  link genérico de busca. `rel="sponsored noopener noreferrer"` e
  `target="_blank"` sempre presentes.

## Transparência Amazon: uma vez só (desde out/2026)

Em review de produto único (`kind: "review"`), a página já mostra a caixa
"Transparência" automaticamente logo abaixo do veredito
(`ReviewDisclosure` em `components/article/ReviewVerdict.tsx`, renderizada
por `app/artigos/[slug]/page.tsx` sempre que o artigo tem `review`). Por
isso, o `content` de um review único **não leva** o callout
`<div class="callout-box"><span class="callout-label">Transparência
Amazon</span>...</div>` — isso duplicava o mesmo aviso duas vezes na
mesma página. Só o comparativo (`kind: "guia"`, sem campo `review`, sem
`ReviewDisclosure` automática) precisa desse callout de transparência no
corpo, uma vez, perto do início do texto.

## Continue lendo (categoria AI Indica)

A seção "Continue lendo" ao fim de todo artigo (`app/artigos/[slug]/page.tsx`,
via `getRelatedArticles`) já prioriza artigos da mesma categoria antes de
completar com outras categorias (`lib/articles.ts`). Isso já mantém quem lê
um AI Indica dentro do fluxo de outros comparativos e reviews de produto:
não precisa de nenhuma seção nova, só continuar publicando AI Indica
suficiente pra essa seção ter o que mostrar.

## Rotina editorial diária (desde 16/11/2026)

Histórico: em 04/11/2026 o ritmo caiu de ~20 para 10 publicações por dia.
Em 16/11/2026, depois de uma queda forte de impressões e cliques no Search
Console, o dono aprovou o plano de recuperação: o site publicou ~1.550 páginas
em ~10 semanas, um padrão que o Google trata como conteúdo em escala. No
mesmo dia o dono ajustou o ritmo: o portal é um hub de notícias de IA e
precisa ser rápido nas notícias, com volume baixo e qualidade alta no resto.

- **Radar de notícias** (rotina "Portal da AI — radar de notícias", de hora
  em hora, das 07:00 às 23:00 Brasília; detalhes em
  `docs/rotinas/noticias.md`): cada rodada publica no máximo 1 notícia, e só
  se houver fato forte e novo de IA (mesmo critério de impacto de antes).
  Teto de 4 notícias novas por dia. Sem pauta forte, a rodada termina em
  silêncio. Regras:
  - Notícia de última hora pode sair com no mínimo ~500 palavras, desde que
    tenha as seções "O que se sabe", "O que ainda não está confirmado" e
    "Por que isso importa para você", com fonte aberta e conferida. Notícia
    sem urgência segue com ~900 palavras.
  - Quando houver fato novo sobre o mesmo caso, uma rodada seguinte
    aprofunda a MESMA URL: acrescenta uma seção "Atualização (HH:MM)" no topo
    do corpo e preenche `updatedAt` (campo de `NewsItem`, ISO 8601 com
    -03:00) com a hora real. `date` e `publishedAt` não mudam.
  - Desdobramento pequeno do mesmo caso = atualização da notícia existente,
    nunca URL nova. URL nova só para fato novo de verdade (ex.: investigação
    aberta e, dias depois, renúncia).
  - Nunca reescrever matéria de outro veículo sem análise própria; sempre
    creditar a fonte (ver "Política de fonte das notícias").
  - Fora das rodadas, o dono pode pedir no chat uma notícia urgente, que é
    publicada na hora (conta no teto do dia).
- **1 artigo geral** (rotina "Portal da AI — 1 artigo geral por dia", 05:00
  Brasília): rodízio por dia do mês com resto da divisão por 6: 0 =
  iniciantes, 1 = monetização, 2 = negócios, 3 = ferramentas, 4 = carreira,
  5 = futuro. Sem link de afiliado. Antes de escrever, confirme que não há
  artigo publicado com a mesma intenção de busca (não criar mais um
  "como usar IA para X" se já existe um parecido: melhore o existente).
- **AI Indica: 2 por dia, um da Amazon e um da Shopee.**
  - **Amazon** (rotina "Portal da AI — 1 AI Indica Amazon por dia", 06:07
    Brasília) e **Shopee** (rotina "Portal da AI — 1 AI Indica Shopee por
    dia", 07:37 Brasília, de volta desde 16/11/2026).
  - Em cada dia, uma das duas é comparativo (`kind: "guia"`) e a outra é
    review de produto único (`kind: "review"`): dia do mês par = Amazon
    comparativo e Shopee review; dia ímpar = Amazon review e Shopee
    comparativo.
  - Qualquer categoria de produto vendida na Amazon e na Shopee (a AI Indica
    indica de tudo, não só tecnologia): variar as categorias ao longo da
    semana e não repetir a mesma `productSubcategory` em 15 dias (somando
    Amazon e Shopee).
  - Continuam valendo foto oficial do fabricante, preço em faixa de
    mercado, botões de compra, nunca alegar teste sem uso real e nunca
    mamadeira, bico ou chupeta (Lei 11.265/2006).
- **Qualidade e poda** (rotina "Portal da AI — manutenção diária", 15:43
  Brasília): em vez de "melhorar 5 a 8 páginas", segue o plano de
  recuperação (ver `docs/rotinas/manutencao.md`): aprofunda páginas que já
  têm impressões, junta páginas que disputam a mesma busca e propõe
  `noindex` para as fracas. Mudança de `updated` só quando a página mudou de
  verdade (texto novo relevante), nunca para só trocar links.

Todo artigo de AI Indica segue as regras de imagem da seção acima (foto
real oficial do fabricante, nunca gerador de IA, `build-product-cover.mjs`
para foto vertical de produto único, composição em cards pra comparativo) e
nunca alega teste físico pessoal que não aconteceu: é análise a partir da
ficha técnica oficial e das avaliações reais de compradores na Amazon.

### Título do artigo de AI Indica: variar o formato (desde out/2026)

`title` (e `seoTitle`, quando usado) não pode cair sempre no mesmo molde
("`<produto>` vale a pena"). Olhe como site de afiliado de verdade escreve
chamada e alterne entre formatos ao longo da semana, por exemplo:

- Superlativo/ano: "Os 3 melhores fones bluetooth baratos de 2026"
- Pergunta direta: "Vale a pena comprar a air fryer Philco PFR11P?"
- Comparação direta: "Soundcore P20i ou JBL Tune 510BT: qual comprar?"
- Uso/cenário: "Fone bluetooth até R$ 150: o que realmente vale o dinheiro"
- Veredito antecipado: "Teclado Logitech K380: compacto, mas com uma falha
  que pesa no preço"

Nunca usar "testamos", "testei" ou "no nosso teste" (no título ou no texto)
quando não houve uso real do produto: a análise parte da ficha técnica e das
avaliações de compradores, e o texto deve dizer isso.

Evite repetir a mesma estrutura de título em dois artigos da mesma rodada
ou de rodadas consecutivas. O `seoTitle`
(quando o `title` editorial for mais criativo/curto) pode levar a palavra-
chave de busca por extenso; o `title` do card não precisa.

### Preços da Amazon (AI Indica): faixa de mercado, nunca preço exato

- Preço exato nunca: não escrever valor de centavos nem "R$ X a menos" que
  compare preço exato entre produtos.
- Todo artigo de AI Indica tem uma seção h2 própria, "Variação de preço"
  (ou título parecido), que dá a faixa aproximada de mercado de cada
  produto ("costuma variar de R$ X a R$ Y"), faixa larga e arredondada
  (±15%, múltiplos de R$ 5; R$ 10 acima de R$ 500), a partir de pesquisa
  de mercado (preço visto na Amazon Brasil, Zoom, Buscapé, site do
  fabricante). Em comparativo, uma faixa por produto e a conclusão de qual
  costuma sair mais em conta e qual tem melhor custo-benefício. Em review
  único, a faixa, o que faz o preço subir ou cair e o custo-benefício.
  A seção fecha dizendo que o preço do dia aparece ao clicar no botão de
  compra.
- Sem data de verificação no texto: não escrever "verificado em dd/mm/aaaa",
  "faixa aproximada em dd/mm" nem "o preço da Amazon não exibiu nessa
  checagem". Chamar de "faixa de mercado", nunca "da Amazon". Se nenhuma
  fonte der o valor, escrever a seção sem números ("o preço varia entre
  vendedores e épocas, veja o valor atual no botão").
- A faixa vem de pesquisa na internet como um todo (lojas, comparadores e
  site do fabricante), não só da Amazon. Por isso a seção "Variação de
  preço" leva sempre uma observação curta dizendo isso, por exemplo:
  `<p><em>Observação: esta faixa é o preço consultado na internet como um
  todo (lojas, comparadores de preço e site do fabricante), não apenas na
  Amazon. O valor do dia aparece ao clicar no botão de compra.</em></p>`.
- Nunca pôr faixa ou preço no `title`, `seoTitle`, `excerpt`,
  `metaDescription`, nem no botão `buy-btn` ou no texto dele.
- Nota e número de avaliações podem ser citados, sem data.
- Futuro: preços automáticos via API ou bloco do painel de Associados da
  Amazon, quando disponível (pendente de credenciais do dono).

### Botão de compra espalhado pelo artigo e "na Amazon" (AI Indica)

- Texto do botão sempre igual e sempre cita a Amazon (passa mais
  segurança): `Comprar agora na Amazon ↗`, sem nome de produto e sem
  preço. Vale para o `buy-btn` do corpo e para o rótulo do botão do bloco
  de veredito (`review.ctaLabel`: "Comprar agora na Amazon"). Num
  comparativo, o botão fica logo abaixo da foto/título de cada produto, então
  o contexto de qual produto é vem do bloco onde ele está.
- Shopee segue o mesmo padrão (decisão do dono, 16/11/2026): texto exato
  `Comprar agora na Shopee ↗` em todo `buy-btn` com link
  `s.shopee.com.br` (sem nome de produto e sem preço) e `review.ctaLabel`:
  "Comprar agora na Shopee". Os artigos antigos da Shopee já foram
  padronizados.
- Botões espalhados pelo artigo todo, mínimo 5 por artigo e nunca mais de
  ~3 parágrafos longos seguidos sem um botão. Comparativo: abaixo da foto
  de cada produto, depois da seção de preço e no veredito final. Review
  único: depois da introdução/veredito curto, depois de prós e contras,
  depois de "para quem vale a pena", depois da seção de preço e no fecho.
- ASIN e link sempre reais (`tag=portaldaai-20`); sem ASIN real, sem botão.

## Deploy

O site é publicado a partir da branch `main`, no VPS (KVM 4): o atualizador busca `origin/main` a cada 10 minutos, compila e troca a versão no ar; se o build falhar, o site atual continua. Domínio principal:
`www.portaldaai.com.br` (com `portaldaai.com.br` redirecionando para ele).
O workflow do GitHub Pages (`.github/workflows/deploy-gh-pages.yml`) segue
existindo só como preview auxiliar, não é mais o deploy de referência.

@AGENTS.md
