# Arquitetura técnica

## Arquitetura aprovada na etapa 0.2

Gerar HTML estático com Astro e TypeScript. Usar HTML semântico, CSS moderno e JavaScript restrito a interações que precisem de estado. O plano técnico adota uma ficha YAML por receita e Markdown para textos editoriais. Validar as fichas com coleções do Astro no build. A separação mantém os ingredientes e tempos disponíveis como dados e permite editar guias como texto corrido. Reservar MDX para necessidades comprovadas de componentes no conteúdo. [Documentação de coleções do Astro](https://docs.astro.build/en/guides/content-collections/).

| Alternativa | Pontos favoráveis | Custo ou limitação |
| --- | --- | --- |
| Astro estático | Componentes, rotas, coleções tipadas e controle de JS entregue | Requer Node, build e manutenção do framework |
| Eleventy | Geração enxuta, vários formatos e suporte a validação de dados com esquema escolhido pelo projeto. [Validação no Eleventy](https://www.11ty.dev/docs/data-validate/) | Exige definir como compartilhar os tipos entre os dados validados e os templates |
| Hugo | Binário de build e geração estática. [Recursos do Hugo](https://gohugo.io/about/features/) | Adota outra linguagem de templates e exige uma estratégia própria para interações e validação |
| HTML/CSS manual | Pouca infraestrutura para um punhado de páginas | Reutilização, validação do catálogo e consistência de SEO exigem lógica adicional à medida que o catálogo cresce |

Astro reúne tipagem de coleções, componentes e saída estática no mesmo fluxo de trabalho. Eleventy continua viável caso a equipe prefira templates mais simples e assuma a integração de tipos. Na etapa 1.1, usar npm com lockfile, instalação via `npm ci` e uma única versão LTS do Node compatível com a versão estável do Astro escolhida na implementação. Fixar a versão usada no desenvolvimento e no CI. [Releases do Node.js](https://nodejs.org/en/about/previous-releases). [Requisitos do Astro](https://docs.astro.build/en/install-and-setup/).

## Separação e migração

- Organizar apresentação, regras culinárias e carregamento de conteúdo por responsabilidades. Mapear dados de origem para o [modelo de receitas](DATA-MODEL.md) antes da renderização, com IDs estáveis e validação.
- Manter o build portável, com URLs e caminhos gerados a partir da origem e do caminho base. O mesmo catálogo deve poder alimentar outro gerador, CMS ou API sem reescrever todas as páginas editoriais.
- Reavaliar a fonte de conteúdo se o Git impedir a colaboração editorial, se o build exceder o orçamento medido ou se surgir uma necessidade aprovada de dados dinâmicos. Antes de migrar, provar que a nova fonte preserva IDs, slugs, direitos, status editorial e rotas públicas em uma amostra do catálogo.
- Avaliar Pagefind na fase 5, com testes de acentos e sinônimos em português, filtros, tamanho do índice e latência em aparelhos móveis. Comparar com um índice JSON simples para catálogo pequeno. [Pagefind](https://pagefind.app/docs/).
- Propor `localStorage` para favoritos e preferências não sensíveis, com chave versionada e fallback quando indisponível. Adiar backend, autenticação, banco remoto e serviços pagos até existir um caso de uso aprovado.

## Estrutura proposta

| Caminho | Finalidade | Criar quando |
| --- | --- | --- |
| `Logo/`, `Referências/`, `docs/` | Marca original, pesquisa e decisões | 0.1 |
| `src/pages/`, `src/layouts/`, `src/styles/` | Rotas, estrutura de página e CSS | Base criada em 1.1 |
| `src/components/` | Componentes reutilizáveis | Quando houver componentes para compartilhar |
| `src/content/`, `src/content.config.ts` | Catálogo, fontes editoriais e esquema do Astro | Ao adotar coleções estruturadas |
| `src/data/`, `src/lib/` | Taxonomia e regras reutilizáveis, como URLs e medidas | Quando houver dados compartilhados ou regras comuns |
| `src/assets/`, `public/` | Imagens processadas no build e arquivos públicos que exigem caminho fixo | Quando houver ativos aptos a publicação |
| `scripts/`, `tests/`, `.github/workflows/` | Verificações, testes e CI/deploy | Quando houver verificação, teste ou workflow executável |

Crie subpastas públicas de ícones, fontes e imagens somente quando surgirem arquivos que precisem delas. Adicione `src/utils/` apenas se houver utilitários com escopo distinto de `src/lib/`.
