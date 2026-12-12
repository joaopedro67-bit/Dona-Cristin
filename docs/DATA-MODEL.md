# Modelo de dados de receitas

A coleção [`receitas`](../src/content.config.ts) carrega uma ficha `.yaml` ou `.yml` por arquivo em [`src/content/receitas/`](../src/content/receitas/). O [esquema](../src/lib/recipe-schema.ts) valida os campos no build. O identificador interno do Astro vem do nome do arquivo, o que permite detectar fichas duplicadas antes que um slug compartilhado possa ocultar um registro.

| Campo | Tipo ou estrutura | Regra aplicada |
| --- | --- | --- |
| `id` | Identificador editorial permanente | Único em toda a coleção. Use letras minúsculas sem acentos, dígitos e hífens |
| `slug` | Identificador da futura URL | Mesmo formato de `id`, também único em todos os estados. Preserve o slug publicado até haver um redirecionamento |
| `title`, `description` | Texto editorial | Título em todas as fichas e descrição em fichas aprovadas ou publicadas |
| `categoryId`, `subcategoryId` | Identificadores de taxonomia | [Categoria principal](../src/data/recipe-categories.ts) obrigatória ao aprovar. Subcategoria opcional, identificada dentro dessa categoria. O vocabulário de subcategorias fica pendente até haver demanda editorial |
| `ingredients[]` | `id` e `name`, mais `quantity` estruturada | IDs locais únicos. `group` e `note` são opcionais. Consulte as formas de quantidade abaixo |
| `steps[]` | Lista em ordem de preparo | Cada passo tem `instruction` e pode incluir `ingredientIds` e `photoIds`. Os IDs devem existir na mesma ficha |
| `prepMinutes`, `cookMinutes`, `totalMinutes` | Minutos inteiros, a partir de zero | O total deve cobrir a etapa mais longa. Se diferir da soma, `timeNote` explica espera ou sobreposição |
| `yield` | `quantity`, `unit` e `note` opcional | Quantidade positiva e unidade conforme rendimento observado |
| `estimate` | Intervalos de preparo, cozimento e tempo total, rendimento em texto e fontes HTTPS | Estimativas para prévias e fichas publicadas com `review.basis: referencias`. A ficha identifica os valores como estimativas e oferece os links das fontes |
| `difficulty` | `facil`, `media` ou `dificil` | Critérios editoriais pendentes de calibração com o lote piloto |
| `photos[]` | `id`, `src`, dimensões, `alt`, `credit`, `license`, `role` e `illustrative` opcional | IDs únicos, até uma foto `principal` e papéis adicionais `preparo` e `galeria`. O caminho `src` é relativo à raiz. Mantenha as ilustrações de prévia em `src/previews/assets/receitas/` e os ativos liberados em `src/assets/receitas/`. A legenda identifica ilustrações publicadas |
| `nutrition` | `basis`, `source`, `method`, `verifiedAt` e uma lista `values` de valores com `name`, `value` e `unit` | Opcional. Registrar a base e o método de cálculo ou medição. Omitir estimativas sem verificação |
| `dietary[]`, `allergens[]` | Alegação ou alergênico com `evidence` contendo `source` e `verifiedAt` | Ausência de registro significa desconhecido. A ficha distingue `presente`, `risco-contato-cruzado` e `ausencia-verificada` |
| `authorId`, `origin`, `license` | Identificador editorial do autor, origem com `kind` e `reference`, licença com `name` e `reference` | Origem `propria` ou `licenciada`. Direitos registrados para aprovação e publicação. As fotos usam a mesma estrutura de licença |
| `publishedAt`, `updatedAt` | Datas de calendário em `AAAA-MM-DD` | Data obrigatória para `publicado` e mantida em fichas publicadas que forem arquivadas. A atualização e a última revisão seguem ordem cronológica |
| `seo` | `title`, `description`, `socialPhotoId` e `indexable`, todos opcionais | Foto social deve existir na ficha. A indexabilidade fica separada da liberação editorial. As rotas futuras cuidam de canônicas e indexação |
| `review` | `status`, `reviewerId`, `reviewedAt`, `evidenceRef` e `basis` opcional | Estados `rascunho`, `em-revisao`, `aprovado`, `publicado` e `arquivado`. Responsável, data e referência são obrigatórios para aprovar ou publicar. Use `referencias` para fichas com estimativas apoiadas em fontes e `preparo-observado` para dados medidos. Quando `basis` está ausente, a ficha aprovada ou publicada exige os dados medidos |

## Quantidades

- `kind: exata` usa `value` e `unit`. Use número positivo ou fração entre aspas, como `"1/2"` e `"1 1/2"`.
- `kind: intervalo` usa `min`, `max` e `unit`, com o máximo maior que o mínimo. Os limites aceitam os mesmos formatos da medida exata.
- `kind: texto` usa `text` para medidas livres como “a gosto”.
- As unidades iniciais são `g`, `kg`, `ml`, `l`, `xicara`, `colher-de-sopa`, `colher-de-cha`, `unidade` e `pitada`. Preserve as medidas originais. Conversões de volume para massa exigem fator verificado para o ingrediente.

## Consulta e publicação

A [consulta do catálogo](../src/lib/recipe-catalog.ts) seleciona somente fichas com estado `publicado`. Reutilize-a na geração de páginas, sitemap e índice de busca quando esses consumidores forem implementados. A home passa a listar as fichas quando as rotas individuais estiverem disponíveis.

O build verifica a estrutura, a unicidade e as referências internas. As páginas conferem a existência e as dimensões das fotos principais e sociais que renderizam. A revisão humana verifica o preparo, a origem dos dados, os direitos, o histórico de mudanças de estado e a correspondência entre imagem e preparo. Consulte o [fluxo editorial](CONTENT-STRATEGY.md) e as condições dos dados estruturados [Recipe](SEO.md).
