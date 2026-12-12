# Proposta de modelo de dados de receitas

O plano técnico da etapa 0.2 adota uma ficha YAML por receita em coleção estática. O formato pode ser lido por outras ferramentas e acomoda ingredientes estruturados e instruções de preparo. A definição do esquema e dos vocabulários ocorre na etapa 4.1, com validação no build. Os campos exigidos para publicação podem permanecer pendentes em rascunhos locais.

| Campo | Tipo ou estrutura | Regra proposta |
| --- | --- | --- |
| `id` | Identificador textual imutável | Único e independente de slug, categoria ou fonte |
| `slug` | Texto em minúsculas, sem acentos, com hífens | Único entre receitas públicas. Registrar alias e destino para mudanças de URL |
| `title`, `description` | Texto editorial | Título, descrição própria e úteis para identificação |
| `categoryId`, `subcategoryId` | Identificadores de taxonomia | Uma categoria principal entre `pratos-principais`, `acompanhamentos` e `sobremesas` no lançamento. Subcategoria opcional e vinculada à principal. Reutilize o [vocabulário da home](../src/data/recipe-categories.ts) e consulte a [taxonomia inicial](UX.md) |
| `ingredients[]` | Ingrediente com ID local, nome, quantidade, unidade, grupo e observação | Aceitar quantidade exata ou intervalo. Medidas livres, como a gosto, usam texto qualitativo explícito |
| `steps[]` | Lista ordenada com instrução e referências opcionais a ingredientes e imagens | Pelo menos um passo. Referências válidas, com instrução compreensível sem fotografia |
| `prepMinutes`, `cookMinutes`, `totalMinutes` | Minutos inteiros verificados | Valores não negativos. Documentar espera e sobreposição de atividades. Zero explicita que a etapa foi dispensada |
| `yield` | Quantidade, unidade editorial e observação opcional | Quantidade positiva, com porção, unidade, fatia ou outra medida validada |
| `difficulty` | Enumeração proposta de fácil, média e difícil | Critérios editoriais pendentes de calibração |
| `photos[]` | Referência ao ativo, dimensões, alt, crédito, licença e papel | Imagem principal licenciada para páginas que pretendam elegibilidade Recipe no Google |
| `nutrition` | Valores e unidades por porção ou base definida, fonte, método e data de verificação | Opcional. Omitir estimativas sem verificação |
| `dietary`, `allergens` | Alegações, estados e evidências revisadas | Ausência de registro significa desconhecido. Distinguir presença e risco de contato cruzado quando verificados |
| `authorId`, `origin`, `license` | Autor, origem, referência e licença ou autorização | Exigir autoria e direitos registrados na publicação |
| `publishedAt`, `updatedAt` | Datas ISO 8601 | Publicação só após aprovação. Atualização quando houver mudança editorial relevante |
| `seo` | Título e descrição opcionais, imagem social e indexabilidade | Derivar padrões do conteúdo. Gerar URL canônica pela rota configurada |
| `review` | Estado, responsável, data e referência da evidência | Estados propostos de rascunho, em revisão, aprovado, publicado e arquivado |

## Validação e publicação

- Validar unicidade, relações, unidades do vocabulário culinário, integridade de referências e transições editoriais.
- Preservar frações e medidas originais. Conversões de volume para massa exigem fator verificado para o ingrediente. Renderizar números conforme `pt-BR`.
- Manter rascunhos confidenciais e evidências de revisão fora de um repositório público. Versionar apenas arquivos e metadados com autorização de divulgação.
- Usar somente registros com estado `publicado` para rotas, sitemap e busca. O estado `aprovado` indica que houve revisão editorial e que falta a liberação para publicar. Incluir JSON-LD quando elegível e refletir o conteúdo visível. Consulte [SEO](SEO.md) e [critérios editoriais](CONTENT-STRATEGY.md).
