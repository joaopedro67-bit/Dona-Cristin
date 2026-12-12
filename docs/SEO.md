# SEO técnico e editorial

## Arquitetura e indexação propostas

- Renderizar HTML semântico em `pt-BR`, com título principal, landmarks e links navegáveis. Usar `receitas/<slug>/` sob a base do site para fichas e âncoras na home para os grupos iniciais. Páginas próprias em `categorias/<slug>/` ficam para a fase 5. Tratar fragmentos como navegação dentro da página e registrar no sitemap apenas a URL canônica da página. Consulte a [arquitetura da informação](UX.md).
- Definir título, descrição, canônica absoluta e Open Graph por página elegível. Gerar imagens compartilháveis com URL absoluta e texto alternativo quando aplicável. Padronizar barra final, evitar versões duplicadas e alinhar links e canônicas ao sitemap.
- Gerar sitemap XML com URLs públicas, canônicas e indexáveis. Excluir rascunhos, 404 e páginas combinatórias de filtros sem curadoria. Enviar o sitemap na propriedade de prefixo de URL do Search Console quando o destino estiver confirmado. [Sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).
- Publicar `robots.txt` na raiz da origem quando controlada. Em um projeto Pages servido sob subdiretório, um arquivo sob a base do projeto não serve como regra da origem. Se a raiz estiver fora do controle, enviar o sitemap pelo Search Console e aplicar controles de indexação por página quando pertinentes. [Localização do robots.txt](https://developers.google.com/crawling/docs/robots-txt/create-robots-txt).
- Aplicar JSON-LD `Recipe` em receitas elegíveis e `BreadcrumbList` onde houver trilha correspondente, com atributos condizentes com o conteúdo visível. Validar no teste de resultados avançados. Só incluir avaliações, nutrição, tempos e alegações com dados reais e revisados. [Receitas no Google Search](https://developers.google.com/search/docs/appearance/structured-data/recipe).

## Qualidade editorial e técnica

Use conteúdo original que responda à tarefa de quem cozinha. Informe autoria, revisão, fontes e correções relevantes. Conecte receitas a categorias, guias e coleções com links úteis. Otimize dimensões, formatos e carregamento das imagens e acompanhe [Core Web Vitals](PERFORMANCE.md). Após publicação, revisar cobertura, resultados avançados e páginas de baixo valor no Search Console. A política editorial exclui spam, palavras-chave artificiais, avaliações falsas e produção em massa sem revisão.

## Implementação inicial nas fichas

O HTML da ficha inclui título e descrição. Quando o build recebe a origem oficial, a ficha publicada ganha canônica absoluta e Open Graph. O título social usa os metadados da ficha e a foto principal serve de imagem social quando uma foto específica estiver ausente. Páginas de prévia, a 404 e a home com catálogo vazio usam `noindex`.

Fichas indexáveis com preparo observado e fotografia do prato recebem JSON-LD `Recipe` com os ingredientes, as instruções e as informações de preparo visíveis. Fichas baseadas em referências podem exibir estimativas com fontes e imagens ilustrativas identificadas no HTML. Essas fichas ficam fora da geração de JSON-LD `Recipe`. O build valida a existência e as dimensões das imagens que renderiza. Antes do lançamento, conferir canônicas, URLs de imagens e elegibilidade dos dados estruturados no destino. [Requisitos de Recipe no Google](https://developers.google.com/search/docs/appearance/structured-data/recipe).

## Sitemap

O [endpoint estático](../src/pages/[sitemap].xml.ts) gera `sitemap.xml` sob o caminho base quando o build recebe `--site` e o catálogo tem ao menos uma ficha publicada. O mapa inclui a home e as fichas indexáveis com URLs absolutas. Em cada ficha, `lastmod` usa a data de atualização ou, na ausência dela, a data de publicação. O verificador local compara o XML às canônicas das páginas indexáveis. A propriedade do Search Console depende da origem definitiva e do deploy autorizado. [Sitemaps no Google](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

A página de busca usa `noindex` em todas as consultas. O índice da busca pública deriva somente das fichas publicadas e indexáveis. A busca editorial de desenvolvimento fica fora do build.
