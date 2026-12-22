# Guia de conteúdo do site

Regras para textos, dados e imagens do site. Decisões técnicas ficam em `architecture.md`.

## Onde cada informação vive

| Informação                                                              | Arquivo                                                                         |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Textos da home, menu, rodapé, contato, Iris e aviso de cookies          | `apps/site/lib/content.ts`                                                      |
| Serviços: títulos, slugs, resumo, problemas, entregas, FAQ, tecnologias | `apps/site/lib/services.ts`                                                     |
| Páginas Serviços, Sobre e Fundador; títulos e descrições de SEO         | `apps/site/lib/copy/`                                                           |
| Endereço, horário, e-mail e redes sociais                               | `apps/site/lib/company.ts`                                                      |
| Números da faixa de estatísticas (vazia até haver evidência aprovada)   | `apps/site/lib/stats.ts`                                                        |
| Fatos que a Iris pode usar                                              | `apps/site/lib/iris-policy.ts` (monta a partir de `company.ts` e `services.ts`) |
| Política de privacidade e Termos de uso                                 | `apps/site/lib/copy/legal.ts` (razão social e CNPJ em `company.ts`)             |

Sitemap, `llms.txt`, dados estruturados, as cópias em Markdown, os feeds e o conhecimento da Iris leem esses arquivos. Mudou um dado? Mude na fonte, e o resto acompanha.

## Idiomas

Todo texto existe em pt-BR, en e es, com o mesmo sentido nas três versões. pt-BR é a base. Os slugs das páginas e dos serviços também são traduzidos.

## Tom de voz

- Linguagem simples, para donos de negócio sem formação técnica. Evite jargão como "SaaS", "RAG" ou "ETL" no texto visível; no `llms.txt` e nos dados estruturados esses termos podem aparecer.
- Frases diretas. Prefira o fato específico ao elogio genérico.
- Evite marcas de texto gerado por IA: "robusto", "fluido/seamless", "alavancar", "de ponta", "vibrante", "crucial", "chave" como adjetivo, "não apenas X, mas Y", listas de três por reflexo e travessões em série.

## Fatos e limites

- **Identidade.** Marca IRTC, descritor "Cloud, Software & AI Engineering", slogan "We engineer what moves your business forward." e assinatura "Da Amazônia para o seu próximo desafio." seguem o Brand Book 1.2; descritor e nomes dos pilares ficam em inglês. O slogan visível é localizado: "Engenharia que faz seu negócio avançar." (PT-BR), "We engineer what moves your business forward." (EN) e "Ingeniería que impulsa tu negocio." (ES).
- **Evidências.** Cases, clientes, logos, números, depoimentos, certificações e parcerias só entram com evidência, atribuição e autorização registradas (decisão D10 do Company Blueprint). Os componentes `Stats`, `ProjectShowcase` e `Testimonials` não renderizam nada enquanto as listas estiverem vazias.
- **Serviços.** Os oito serviços pertencem a um pilar (Cloud Engineering, Software Engineering ou AI Engineering) e podem ter pilares de apoio. Critérios de resultado são objetivos do projeto, não resultado garantido. As ofertas do Service Catalog em validação não aparecem como produtos, nem com preço ou prazo.
- **Fundador.** Fatos autorizados por Iago: Founder & Principal Engineer, formado em Sistemas de Informação, vive em Belém; hobbies: videogame, filmes e séries com a família e as gatas Juliette e Luna. A página descreve responsabilidades de projeto e mantém os hobbies confirmados; Experiência em LeafLink, Dasa e Perfect Pay é trabalho pessoal de Iago como contractor, autorizado por ele em 26/10/2026, e aparece apenas com essa atribuição. Essas empresas não são clientes nem cases da IRTC. Não acrescente outros fatos sem evidência. O LinkedIn pessoal aparece só no bloco e na página do fundador; o resto do site usa o LinkedIn da empresa.
- **Cultura, Missão e Visão.** As páginas usam as definições oficiais do Brand Book. Os textos explicam práticas, avaliação de resultado e direção de crescimento. Não usar cenas fictícias como evidência.
- **Endereço.** O site mostra só Belém · PA · Brasil e "Atendimento remoto no Brasil e no exterior", que sustenta o `areaServed: "Worldwide"` do JSON-LD. Não publique rua nem o endereço fiscal.
- **Iris.** Não promete preço, prazo, disponibilidade nem contrato. O rascunho que ela gera é ponto de partida, não proposta comercial.

## Privacidade e termos

`/privacidade` e `/termos` (e os equivalentes em en e es) descrevem o que o site coleta e para onde os dados vão. Revise `lib/copy/legal.ts` sempre que mudar um destes pontos, e atualize `legalUpdatedAt` no mesmo arquivo:

- um campo novo no formulário de contato ou na Iris;
- um fornecedor novo que recebe dados (hospedagem, e-mail, IA, analytics, uma tag nova no GTM);
- um cookie ou item novo no armazenamento do navegador;
- o prazo de guarda dos contatos ou o responsável pelos pedidos de privacidade.

O site mostra razão social e CNPJ só nessas páginas. O endereço fiscal continua fora do site. O texto não substitui revisão jurídica.

## Conteúdo provisório

Estes itens foram criados como marcadores e precisam de confirmação antes de serem tratados como fatos:

| Item                    | Onde                                 | Estado                                                   |
| ----------------------- | ------------------------------------ | -------------------------------------------------------- |
| Fotos geradas de equipe | `public/about/`, `lib/copy/about.ts` | preservadas no repositório, sem exibição na página Sobre |

Quando confirmar ou corrigir um item, atualize esta tabela e o comentário no arquivo correspondente.

## Imagens

Origem e tratamento de cada imagem publicada em `image-sources.md`. Logos e fotos ficam no próprio repositório, otimizados em WebP. Revalide o uso de marcas de clientes antes de qualquer campanha paga.

O favicon (`apps/site/app/icon.svg`) é o símbolo i oficial, cópia de `irtc/assets/03-icone-i.svg`. Os logos ficam em `apps/site/public/brand/`.

## Posicionamento B2B

A comunicação parte do problema de operação, descreve o escopo e informa como avaliar a entrega. `lib/copy/engagement.ts` reúne possíveis escopos iniciais para a conversa comercial; sua presença no site não altera a prontidão das ofertas do catálogo interno. Capacidade, preço e prazo dependem de avaliação e proposta.

A operação atual é conduzida por Iago Rodrigues. Ferramentas de IA e a Iris não constituem uma equipe contratada. Tracejandos é um pequeno projeto de site; não publicar alegações de tração, receita ou resultado comercial.

A home apresenta a IRTC como consultoria de cloud e IA na AWS, com base em Belém, para integrar os sistemas que o cliente já usa e reduzir retrabalho operacional. A ordem de `services` e de `pillars` em `lib/services.ts` coloca AWS, IA aplicada e integrações à frente; apps, plataformas web e software sob medida continuam publicados no fim da lista. O exemplo do pedido aprovado que chega ao financeiro (`lib/copy/use-case.ts`) aparece na página como exemplo ilustrativo e não deve ser apresentado como case de cliente. Os textos do site seguem o tom do Brand Book e evitam listas de três por reflexo, títulos numerados ("Três escopos") e a construção "do X ao Y".

As opções de escopo aparecem em HTML, Markdown e na base da Iris a partir da mesma fonte. A experiência pessoal do fundador permanece na página dele, com contexto completo e sem logos de empresas.

## Antes de publicar uma mudança de conteúdo

1. Atualize as três línguas.
2. Rode `pnpm test`. Ele confere se serviços e recomendações estão completos nos três idiomas; o restante dos textos precisa ser comparado à mão.
3. Rode `pnpm page-dates` para atualizar a data de modificação das páginas que mudaram (sitemap, feeds e IndexNow usam essa data).
4. Se criou uma página ou uma seção nova, inclua o texto no construtor da página em `apps/site/lib/page-markdown.ts` e confira `/llms.txt`, o `sitemap.xml` e a cópia `.md` da página no build local.
5. Se mudou um dado da empresa (endereço, e-mail, horário), confira rodapé, página de contato e respostas da Iris.

### Concisão e espaçamento

Textos visíveis priorizam frases curtas e uma ideia por bloco. As descriptions publicadas permanecem separadas da redação visível: serviços usam `shortSummary` nos cards e na navegação, enquanto `summary` continua nos metadados e dados estruturados. As seções internas têm 80 px de padding vertical; introduções de serviços e contato mantêm a compensação superior do cabeçalho fixo. A home mantém seu espaçamento.

## Clareza da oferta e descoberta orgânica

A página de cloud apresenta a consultoria AWS a partir do diagnóstico de custos, arquitetura e riscos. O slug é `nuvem-e-arquitetura`, com os equivalentes em inglês e espanhol. AWS identifica a tecnologia do serviço; não declara tier, certificação nem parceria da IRTC.

A página AWS lista os escopos de DevOps, CloudOps e FinOps em `lib/copy/service-scopes.ts`, cada um com o que o cliente recebe, o que fica fora e como medir. Não publicar economia garantida, plantão 24×7, incentivos AWS, selo ou nível de parceria, nem fornecimento ao governo ou contratos públicos.

`lib/copy/service-decisions.ts` detalha a primeira decisão em cloud, modernização e IA nos três idiomas. Esse conteúdo substitui o bloco genérico de processo nessas páginas e alimenta HTML, Markdown e Iris. Os CTAs mantêm o serviço selecionado no contato. Diagnóstico, execução e continuidade têm escopos próprios; não publicar prazos, preços, descontos ou cobertura de atendimento sem validação comercial.

Os serviços relacionados seguem as dependências do problema: cloud aponta para integrações, IA e modernização; IA aponta para dados, integrações e cloud. A ordem fica em `relatedServiceIds`, em `lib/services.ts`, e é compartilhada com o Markdown. Novos títulos ou palavras-chave não justificam duplicar páginas com a mesma intenção de busca.
