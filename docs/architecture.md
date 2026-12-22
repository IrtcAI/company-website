# Arquitetura do site

Decisões técnicas do site institucional em `apps/site`. Para regras de conteúdo e tom, veja `site-guide.md`. Para comandos e variáveis, veja o `README.md` da raiz.

## Stack

Next.js 16 (App Router, Turbopack), React 19 e TypeScript. CSS nativo, sem framework de estilos. Three.js só para os objetos 3D. Testes com Vitest e Testing Library. Hospedagem na Vercel (plano Pro), com o domínio registrado na GoDaddy.

## Renderização

Todas as páginas são geradas estaticamente no build (`generateStaticParams`). As únicas rotas dinâmicas são as APIs `/api/chat` e `/api/contact`.

A estrutura segue "servidor por padrão, ilhas no cliente":

- `SiteShell` (`components/site-shell.tsx`) é um componente de servidor. Ele renderiza o rodapé inteiro e passa só os textos necessários para as ilhas cliente: `SiteHeader` (menu, idioma, tema) e `ShellProvider` (estado de pausa, Iris, aviso de cookies, barra de acessibilidade).
- A home (`components/site-experience.tsx`) também é de servidor. Hero, carrossel de projetos, recomendações, contadores e objetos 3D são ilhas.
- Componentes cliente nunca importam `lib/content.ts` ou `lib/services.ts` como valor. Esses arquivos têm o texto dos três idiomas e as FAQs de todos os serviços; importá-los no cliente coloca tudo no bundle. Use `import type` e receba os dados por props.

Cada área tem seu arquivo de CSS em `styles/`, importado em `layout/main.tsx`. O Next junta tudo num arquivo cacheado entre páginas. `experimental.inlineCss` foi testado e descartado: no Next 16.3 ele repete o CSS três vezes no HTML (no `<style>` e duas vezes no payload RSC), o que levou a home de 120 KB para 380 KB e piorou o LCP.

Uma splash com a marca cobre a página até o evento `load` e as fontes, com limite de 2,2 s. Ela é renderizada no servidor, escondida por um script inline e desativada sem JavaScript.

## Identidade visual

Cores, tipografia, espaçamento, raios e movimento seguem o Design System IRTC 1.0. Os tokens ficam em `styles/globals.css` com o prefixo `--irtc-` (por exemplo `--irtc-color-action-primary-bg`), em `light-dark()` para os dois temas; as variáveis antigas dos componentes apontam para eles. A fonte é Inter, carregada por `next/font` com o eixo `opsz`.

O logo usa os arquivos oficiais em `public/brand/`: `irtc-wordmark-deep-teal.svg` em fundo claro e `irtc-wordmark-offwhite.svg` em fundo escuro. O arquivo off-white traz o descritor desenhado na arte; o CSS recorta a área do wordmark (517 × 219) e o descritor "Cloud, Software & AI Engineering" aparece como texto HTML onde há espaço. O favicon é o símbolo i. Não redesenhe nem recolora esses arquivos: novas variantes vêm de `irtc/assets`.

## Rotas e idiomas

pt-BR é o idioma base, na raiz. en e es ficam em `/en` e `/es`. As páginas internas usam segmentos traduzidos (`/servicos`, `/en/services`, `/es/servicios`), que `next.config.ts` reescreve para `app/[locale]/<página>`. A home pt-BR (`/`) é reescrita para `app/[locale]/page.tsx` com `pt-BR`. Os endereços internos (`/pt-BR`, `/pt-BR/services`) redirecionam para os públicos. A fonte da verdade é `lib/routes.ts`.

O layout raiz é `app/[locale]/layout.tsx`, que põe o idioma da rota no `<html lang>` do HTML do servidor. Robôs que não executam JavaScript, como o Bingbot, leem esse atributo. URLs sem rota caem em `app/global-not-found.tsx`, que não passa pelo layout e por isso importa o próprio CSS.

Cada URL pública serve seu idioma para visitantes e robôs. O cabeçalho usa links HTML para a versão equivalente da página. Links voltados ao público de língua inglesa podem apontar direto para `/en` ou para a página traduzida.

Todas as páginas têm `canonical`, `hreflang` e Open Graph por idioma, com a imagem de `app/opengraph-image.tsx`, gerados por `lib/seo.ts`.

## Objetos 3D

Cinco objetos formam a identidade visual: terminal (CSS), navegador, banco de dados, servidor e celular (Three.js, em `lib/studio-scene.ts`).

- O primeiro paint mostra imagens WebP pré-renderizadas de cada objeto na pose de repouso (`public/studio`). O canvas WebGL substitui a imagem sem salto visível.
- O Three.js (cerca de 140 KB gzip) só carrega em desktop, quando o navegador fica ocioso, e nunca com movimento reduzido. No celular, as imagens flutuam com animações CSS, pausadas fora da tela.
- Um único canvas por cena desenha em várias "slots" do DOM com scissor. O loop para quando a aba está oculta, quando o usuário pausa ou quando a cena sai da tela.
- Depois de mudar um modelo, regenere a imagem: `node apps/site/scripts/render-posters.mjs <tipo>`.

A seção 2 da home usa `ScrollStory`: o terminal do hero cresce até virar o painel "Nosso jeito", com scroll nativo e `position: sticky`. Só é ativado em telas de pelo menos 1024 × 760 e sem movimento reduzido. O cabeçalho aparece no topo da página, some enquanto o terminal cresce e volta fixo quando a animação termina.

## SEO, AEO e descoberta por IA

Tudo é derivado dos dados em `lib/`, para não ficar desatualizado. A ordem abaixo segue o que robôs e agentes de IA de fato buscam (referência: https://pournasserian.com/writing/ai-friendly-website-2026).

1. **HTML renderizado no servidor.** Os robôs da OpenAI, Anthropic e Perplexity não executam JavaScript. Todo texto de conteúdo precisa estar no HTML do servidor, dentro do único `<main>`, com headings reais. Nunca carregue conteúdo só no cliente.
2. **JSON-LD** (`lib/structured-data.ts`), montado dos mesmos dados da página: Organization e ProfessionalService com endereço e horário, WebSite, Person (fundador), Service, FAQPage, BreadcrumbList, AboutPage, ProfilePage e ContactPage. O JSON-LD só pode afirmar o que a página mostra.
3. **robots.txt** (`lib/robots.ts`, servido por `app/robots.txt/route.ts`). Robôs agrupados por finalidade: índices de busca, buscas que uma pessoa dispara num assistente, e treino de modelos. Busca e assistentes leem tudo menos `/api/`. Robôs de treino (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, Amazonbot, Meta-ExternalAgent, CCBot) ficam bloqueados no site inteiro, por decisão da IRTC: o conteúdo não deve treinar modelos. Todo grupo leva `Content-Signal: search=yes, ai-input=yes, ai-train=no`. Bloquear o Google-Extended não tira o site da busca do Google nem dos AI Overviews, que usam o Googlebot. Para mudar a política de uma finalidade, mude só o grupo dela; um blog futuro pode ter regra própria por caminho.
4. **Sitemap com `lastmod` real** (`app/sitemap.ts`). A data vem de `lib/page-dates.json`, que guarda o hash da cópia em Markdown de cada página e o dia em que ela mudou. Nunca use a data do build. `tests/ai-discovery.test.ts` falha quando o conteúdo muda sem `pnpm page-dates`.
5. **IndexNow.** A cada deploy de produção, `.github/workflows/indexnow.yml` compara `page-dates.json` com o do deploy anterior e envia só as URLs que mudaram (`apps/site/scripts/indexnow.mjs`). Rodar o workflow à mão (Actions → IndexNow → Run workflow) envia todas as páginas. A chave fica em `public/<chave>.txt` e no script. Bing, Yandex e outros compartilham o aviso entre si; o Google não participa.
6. **Cópia em Markdown de cada página** (`lib/page-markdown.ts`). Montada das mesmas fontes que a página, não convertida do HTML. Endereço: o caminho da página + `.md` (a home é `/index.md`), ou o próprio endereço da página com `Accept: text/markdown`. As duas formas são reescritas em `next.config.ts` para `app/md/[...path]/route.ts`, que responde com `noindex`, `Link: rel="canonical"` para a página e `Vary: Accept`. Cada página aponta para a sua cópia com `<link rel="alternate" type="text/markdown">`, gerado por `lib/seo.ts`. As cópias não entram no sitemap nem são bloqueadas no robots.txt. Limite conhecido: o Next sobrescreve o `Vary` das páginas HTML, então só a resposta em Markdown declara `Vary: Accept`.
7. **Feeds RSS** (`lib/feed.ts`): `/rss.xml`, `/en/rss.xml` e `/es/rss.xml`, com o texto completo de cada página em `content:encoded` e a data de `page-dates.json`.
8. **llms.txt** (`app/llms.txt`, `app/llm.txt`, `app/llms-full.txt`, gerados por `lib/llms-txt.ts`). Útil para agentes de código; robôs de busca praticamente não leem. Toda página aponta para ele com `rel="describedby"` (llms.txt v2).
9. `app/opengraph-image.tsx`: imagem de compartilhamento padrão.

### Ao criar ou mudar uma página

- Página nova: adicione o tipo em `lib/routes.ts` e o construtor em `lib/page-markdown.ts`. Sitemap, cópia em Markdown, reescritas, feeds e `page-dates.json` saem dessa lista.
- Uma seção nova numa página precisa entrar também no construtor da cópia em Markdown dela. A cópia deve ter o mesmo texto que a página mostra, sem botões e sem navegação.
- Depois de qualquer mudança de conteúdo, rode `pnpm page-dates`. Se mudou só o formato do Markdown, sem mudar o texto, rode `pnpm --filter @irtc/site page-dates --rehash` para não mexer nas datas.
- Use `pageMetadata` (`lib/seo.ts`) em toda página nova; é ele que gera `canonical`, `hreflang` e os links para a cópia em Markdown e o feed.

### Medição

Analytics em JavaScript (GTM) não vê robôs de IA, porque eles não executam scripts. Para contar quem busca o quê, use os logs da Vercel (Observability ou um log drain), contando só robôs verificados, não o nome no `User-Agent`. Para ver citações, use o relatório de desempenho de IA do Bing Webmaster Tools e o relatório de IA generativa do Search Console.

## Analytics e desempenho real

- **Google Tag Manager** (`@next/third-parties`) carrega depois que o visitante aceita o aviso de analytics (`components/analytics-consent.tsx`). A escolha fica no `localStorage`, é enviada como atualização do Consent Mode e pode ser mudada no rodapé. O código envia ao `dataLayer` os eventos `iris_open`, `contact_submit` e `web_vitals`; o GA4 e as conversões são configurados no painel do GTM.
- **Vercel Speed Insights** coleta Core Web Vitals reais. Não conta visitas, não usa cookies e carrega do mesmo domínio em produção.
- **Metricool** mede visitas em `irtc.com.br` após o consentimento. Não envia a visita se a URL ou o referrer tiverem fragmento ou parâmetros fora da lista de campanha (`utm_*` com valores simples e IDs de clique como `fbclid` e `gclid`; regra em `lib/tracking-url.ts`). O coletor usa uma imagem e não recebe eventos de conversão.
- A CSP em `next.config.ts` libera `tracker.metricool.com` para scripts, `googletagmanager.com` e os domínios de coleta do Google Analytics. Qualquer tag de HTML personalizado no GTM que carregue script de outro domínio precisa ser adicionada ali. Só em desenvolvimento a CSP inclui `'unsafe-eval'`, que o React usa para montar as pilhas de erro do servidor.

## Privacidade e LGPD

A Política de privacidade e os Termos de uso são páginas como as outras (`lib/routes.ts`, `lib/page-markdown.ts`), com o texto em `lib/copy/legal.ts`. Links no texto usam `[rótulo](alvo)`, em que o alvo é `privacy`, `terms` (com `#âncora` opcional), `mailto:` ou `https://`; `legalHref` resolve o caminho por idioma tanto no HTML quanto na cópia em Markdown.

O rodapé tem links para as duas páginas e o botão de preferências de cookies. O aviso de consentimento leva a `#cookies` na política, e o formulário de contato e a Iris levam à política. O Vercel Web Analytics e o Speed Insights rodam sem consentimento, por legítimo interesse, porque não usam cookies nem identificam o visitante; GTM e Metricool continuam atrás do aviso. O formulário não tem caixa de consentimento: a base legal do contato é o procedimento preliminar a contrato, a pedido do visitante.

## Iris

Iris é a assistente de IA da IRTC. Explica a empresa e os serviços e ajuda o visitante a organizar o contexto do problema (o que acontece, quem é afetado, o que precisa mudar) para a equipe analisar, em até três pontos e 250 caracteres. Não é uma assistente geral e não assume compromisso comercial.

- As instruções do modelo ficam em inglês em `lib/iris-policy.ts`; a resposta sai no idioma do visitante. A rota ignora qualquer conhecimento enviado pelo navegador.
- O conhecimento vem de RAG. `lib/knowledge/sources.ts` monta trechos a partir do conteúdo publicado em `lib/` (empresa, pilares e Continuous Engineering, serviços com FAQ e critérios de resultado, Sobre, fundador e contato). Projetos, números e depoimentos ficam fora até terem evidência e autorização de publicação. `pnpm knowledge` gera os embeddings (`text-embedding-3-small`, 512 dimensões, int8) em `lib/knowledge/index.json` e só recalcula trechos cujo texto mudou. `tests/knowledge-index.test.ts` falha quando o conteúdo muda sem regenerar o índice.
- A cada mensagem, `lib/knowledge/search.ts` busca no idioma da página os quatro trechos mais próximos das duas últimas mensagens do visitante, acima de um limiar de similaridade, mais o trecho de contato. Eles vão ao modelo numa mensagem `developer` separada (`<company_facts>`), fora das instruções. Se a busca falhar, a rota usa o bloco fixo `companyKnowledge`.
- A resposta traz `intent` (`answer`, `idea` ou `refuse`) e `sources`, os IDs dos trechos usados. Uma resposta factual sem fonte, ou com fonte que não foi enviada, vira o texto fixo `iris.unknown`. Respostas `idea`, que organizam o contexto do visitante sem afirmar fatos sobre a IRTC, não precisam de fonte.
- A mensagem do visitante vai delimitada e normalizada (NFKC, sem caracteres invisíveis). Entradas codificadas são recusadas. A saída segue um schema JSON estrito e passa por checagem de links, e-mails e de um canário contra vazamento das instruções.
- Só as respostas assinadas por HMAC (chave derivada de `OPENAI_API_KEY`) voltam ao histórico, o que impede que o navegador forje falas da assistente.
- Entrada e saída passam pela moderação `omni-moderation-latest` em paralelo. Limites: 10 mensagens por minuto e 100 por dia por IP, 3.000 por dia no total, corpo de até 16 KB, timeout de 20 s e `store: false` na OpenAI.
- A base segue OWASP LLM01, LLM07 e LLM10. `tests/iris-security.test.ts` cobre os ataques conhecidos nos três idiomas.

O índice em JSON serve enquanto a base tiver poucas centenas de trechos e mudar só com deploy. Com milhares de trechos, ou conteúdo editado fora do código, o caminho é PostgreSQL com pgvector. Nunca indexar leads, conversas ou material privado.

## Contato

`/api/contact` recebe o formulário e os rascunhos aprovados na Iris. Valida e normaliza os campos, aceita só assuntos da lista de serviços (agrupados por pilar no formulário) ou `undecided`, para quem ainda não sabe qual serviço precisa, tem honeypot e limite de 4 envios a cada 15 minutos por IP. O e-mail sai pelo Resend para `CONTACT_TO`, com o visitante em `reply_to`.

Falhas de HTTP no formulário e na Iris disparam um aviso (`reportHttpError` em `lib/toast.ts`), mostrado por `components/toaster.tsx` no idioma da página. O aviso usa `popover` para ficar acima do diálogo da Iris. Quando o Resend recusa o envio, a rota registra o status e a resposta dele no log da Vercel.

Os limites de requisição ficam em memória (`lib/rate-limit.ts`). Na Vercel cada instância tem o seu; se o tráfego crescer, mover para uma store compartilhada, como Upstash Redis.

## Acessibilidade

HTML semântico com landmarks, skip link, um `h1` por página e foco visível (sublinhado nos campos de formulário). O item do menu da seção visível recebe `aria-current`. No celular e no tablet o menu abre em tela cheia num `<dialog>` modal, que prende o foco, trava a rolagem da página e fecha com Esc. A barra de acessibilidade abre por clique e pode ser arrastada para qualquer borda da tela (ou movida com Alt e as setas). Ela oferece cinco tamanhos de texto, alto contraste e pausa das animações, salvos no navegador. O tamanho de texto (`lib/text-scale.ts`) só altera textos de até 24 px, para não quebrar os títulos, e é reaplicado quando a página muda. O alto contraste leva os tokens de cor ao preto e branco do tema atual e aplica um filtro de contraste nas áreas com cores fixas da marca. Os textos da barra ficam em `lib/content.ts`. Todas as animações respeitam `prefers-reduced-motion`, e o conteúdo aparece sem JavaScript.

## Metas de qualidade

- Lighthouse mobile acima de 95 em performance, acessibilidade, boas práticas e SEO em todas as páginas. Meça com build de produção (`pnpm build && pnpm start`), não com o servidor de desenvolvimento.
- Contraste AA nos temas claro e escuro.
- `pnpm format`, `pnpm lint`, `pnpm typecheck`, `pnpm test` e `pnpm build` passando antes de cada merge.
