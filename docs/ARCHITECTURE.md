# Arquitetura técnica

## Proposta para revisão na etapa 0.2

Gerar HTML estático com Astro e TypeScript. Usar HTML semântico, CSS moderno e JavaScript restrito a interações que precisem de estado. Gerar o site por build e manter o conteúdo versionado em coleções com esquema validado. Usar Markdown para texto editorial, metadados estruturados para receitas e reservar MDX para necessidades comprovadas de componentes no conteúdo. [Documentação de coleções do Astro](https://docs.astro.build/en/guides/content-collections/).

| Alternativa | Pontos favoráveis | Custo ou limitação |
| --- | --- | --- |
| Astro estático | Componentes, rotas, coleções tipadas e controle de JS entregue | Requer Node, build e manutenção do framework |
| Eleventy | Geração enxuta e múltiplos formatos de conteúdo. [Documentação do Eleventy](https://www.11ty.dev/docs/) | Exige definir validação de dados e convenções de componentes e tipos para este projeto |
| Hugo | Binário de build e geração estática. [Recursos do Hugo](https://gohugo.io/about/features/) | Adota outra linguagem de templates e exige uma estratégia própria para interações e validação |
| HTML/CSS manual | Pouca infraestrutura para um punhado de páginas | Reutilização, validação do catálogo e consistência de SEO exigem lógica adicional à medida que o catálogo cresce |

Astro é a proposta inicial por reunir estrutura editorial e saída estática com baixo uso de JavaScript. A etapa 0.2 deve aprovar a escolha, o formato dos dados e os critérios de migração.

## Separação e migração

- Organizar apresentação, regras culinárias e carregamento de conteúdo por responsabilidades. Mapear dados de origem para o [modelo de receitas](DATA-MODEL.md) antes da renderização, com IDs estáveis e validação.
- Manter o build portável, com URLs e caminhos gerados a partir da origem e do caminho base. O mesmo catálogo deve poder alimentar outro gerador, CMS ou API sem reescrever todas as páginas editoriais.
- Avaliar Pagefind na fase 5, com testes de acentos e sinônimos em português, filtros, tamanho do índice e latência em aparelhos móveis. Comparar com um índice JSON simples para catálogo pequeno. [Pagefind](https://pagefind.app/docs/).
- Propor `localStorage` para favoritos e preferências não sensíveis, com chave versionada e fallback quando indisponível. Adiar backend, autenticação, banco remoto e serviços pagos até existir um caso de uso aprovado.

## Estrutura proposta

| Caminho | Finalidade | Criar quando |
| --- | --- | --- |
| `Logo/`, `Referências/`, `docs/` | Marca original, pesquisa e decisões | 0.1 |
| `src/pages/`, `src/layouts/`, `src/components/`, `src/styles/` | Rotas, estrutura de página, componentes e CSS | Conforme a primeira entrega técnica ou visual |
| `src/content/`, `src/content.config.ts` | Catálogo, fontes editoriais e esquema do Astro | Ao adotar coleções estruturadas |
| `src/data/`, `src/lib/` | Taxonomia e regras reutilizáveis, como URLs e medidas | Quando houver dados compartilhados ou regras comuns |
| `src/assets/`, `public/` | Imagens processadas no build e arquivos públicos que exigem caminho fixo | Quando houver ativos aptos a publicação |
| `scripts/`, `tests/`, `.github/workflows/` | Verificações, testes e CI/deploy | Quando houver verificação, teste ou workflow executável |

Crie subpastas públicas de ícones, fontes e imagens somente quando surgirem arquivos que precisem delas. Adicione `src/utils/` apenas se houver utilitários com escopo distinto de `src/lib/`.
