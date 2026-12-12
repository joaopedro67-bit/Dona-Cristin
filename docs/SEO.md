# SEO técnico e editorial

## Arquitetura e indexação propostas

- Renderizar HTML semântico em `pt-BR`, com título principal, landmarks e links navegáveis. Organizar categorias, subcategorias e receitas com rótulos consistentes e breadcrumbs visíveis. Proposta de caminhos sob a base do site, `receitas/<slug>/` e `categorias/<slug>/`, sujeita à validação de taxonomia.
- Definir título, descrição, canônica absoluta e Open Graph por página elegível. Gerar imagens compartilháveis com URL absoluta e texto alternativo quando aplicável. Padronizar barra final, evitar versões duplicadas e alinhar links e canônicas ao sitemap.
- Gerar sitemap XML com URLs públicas, canônicas e indexáveis. Excluir rascunhos, 404 e páginas combinatórias de filtros sem curadoria. Enviar o sitemap na propriedade de prefixo de URL do Search Console quando o destino estiver confirmado. [Sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).
- Publicar `robots.txt` na raiz da origem quando controlada. Em um projeto Pages servido sob subdiretório, um arquivo sob a base do projeto não serve como regra da origem. Se a raiz estiver fora do controle, enviar o sitemap pelo Search Console e aplicar controles de indexação por página quando pertinentes. [Localização do robots.txt](https://developers.google.com/crawling/docs/robots-txt/create-robots-txt).
- Aplicar JSON-LD `Recipe` em receitas elegíveis e `BreadcrumbList` onde houver trilha correspondente, com atributos condizentes com o conteúdo visível. Validar no teste de resultados avançados. Só incluir avaliações, nutrição, tempos e alegações com dados reais e revisados. [Receitas no Google Search](https://developers.google.com/search/docs/appearance/structured-data/recipe).

## Qualidade editorial e técnica

Use conteúdo original que responda à tarefa de quem cozinha. Informe autoria, revisão, fontes e correções relevantes. Conecte receitas a categorias, guias e coleções com links úteis. Otimize dimensões, formatos e carregamento das imagens e acompanhe [Core Web Vitals](PERFORMANCE.md). Após publicação, revisar cobertura, resultados avançados e páginas de baixo valor no Search Console. A política editorial exclui spam, palavras-chave artificiais, avaliações falsas e produção em massa sem revisão.
