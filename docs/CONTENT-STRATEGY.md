# Estratégia de conteúdo

## Proposta editorial

Começar com um conjunto aprovado de receitas brasileiras úteis no dia a dia. Avaliar recortes econômicos e regionais sem presumir que já exista um catálogo ou capacidade de produção. Cada página deve servir de guia de preparo, com contexto quando ele ajudar a executar a receita ou entender sua origem.

## Fluxo editorial

1. **Rascunho.** Selecionar pauta, responsável, origem e público. Criar uma ficha em [`src/content/receitas/`](../src/content/receitas/) com `id`, `slug`, `title` e `review.status: rascunho`. O [modelo de dados](DATA-MODEL.md) lista o restante dos campos.
2. **Em revisão.** Preparar a receita e registrar medidas, rendimento e tempos observados. Revisar preparo, texto, fotografia, direitos, créditos e metadados. Salvar como `em-revisao`. Revisar alegações alimentares e nutricionais com evidência verificável.
3. **Aprovado.** Após a revisão humana, usar `aprovado` e registrar `reviewerId`, `reviewedAt` e `evidenceRef` junto aos dados obrigatórios. Use identificadores editoriais para pessoas e evidências. Guarde os registros de teste, documentos de direitos e dados pessoais fora do Git.
4. **Publicado.** Com liberação expressa, registrar `publicado` e `publishedAt`. Rodar `npm test` e `npm run build`. Quando as páginas individuais estiverem disponíveis, conferir os links, as imagens e a ficha renderizada. Ao corrigir uma ficha publicada, repetir a revisão e registrar `updatedAt`.
5. **Arquivado.** Alterar para `arquivado` quando a ficha for retirada do catálogo. Conservar identificador, slug e histórico editorial. Planejar o tratamento da URL se a página chegou a ser publicada.

A geração assistida pode apoiar pautas e revisão. Todo texto publicável passa por validação humana. Use um registro de pauta com responsável, evidência, direitos e data de revisão. Para conteúdo econômico, registrar moeda, praça, data e método de cálculo antes de exibir valores.

Quando o preparo foi revisado por referências, use `review.basis: referencias` e registre as fontes junto aos tempos e rendimentos estimados. Imagens ilustrativas liberadas devem ter legenda de origem. Quando houver medições em cozinha, registre os dados observados na ficha e use `review.basis: preparo-observado`.

## Lote piloto da etapa 4.2

As seis fichas foram redigidas para a prévia editorial. As quantidades são propostas de preparo. Os tempos e rendimentos são estimativas próprias com referências de receitas semelhantes, consultadas em 12/12/2026 e vinculadas em cada ficha. O tempo total contempla esperas e etapas simultâneas quando aplicáveis. As imagens dos pratos foram geradas para ilustrar os rascunhos. O teste de cozinha determina as medidas finais, os tempos, o rendimento e a dificuldade. Cada ficha permanece em `rascunho` até a revisão.

| Ficha | Tipo de prato | O que observar no teste |
| --- | --- | --- |
| [Arroz de lentilha com cebola dourada](../src/content/receitas/arroz-de-lentilha.yaml) | Prato principal | Ponto da lentilha antes de misturar, proporção de água e textura final dos grãos |
| [Macarrão com molho de tomate e abobrinha](../src/content/receitas/macarrao-com-abobrinha.yaml) | Prato principal | Espessura da abobrinha, redução do tomate e quantidade de água usada para envolver a massa |
| [Abóbora assada com alecrim](../src/content/receitas/abobora-assada.yaml) | Acompanhamento | Espessura dos pedaços, ponto interno, rendimento limpo e aproveitamento da casca |
| [Farofa de cebola](../src/content/receitas/farofa-de-cebola.yaml) | Acompanhamento | Dourado da cebola e proporção de manteiga para deixar a farinha solta |
| [Banana dourada com canela](../src/content/receitas/banana-dourada.yaml) | Sobremesa | Maturação da banana, ponto de virar e porção servida |
| [Bolo de fubá](../src/content/receitas/bolo-de-fuba.yaml) | Sobremesa | Tamanho da forma, ponto de forno, textura depois de morno e total de fatias |

Para cada teste, anote a data, o equipamento usado, os ajustes de ingredientes, o tempo de preparo, o tempo de cozimento, a espera, o tempo total e o rendimento observado. Registre a dificuldade conforme o preparo executado. Fotografe o prato final e guarde o original e a autorização de uso. Nomeie a versão apta à publicação em `src/assets/receitas/` e registre na ficha as dimensões, o texto alternativo, o crédito e a referência da autorização.

## Ampliação solicitada do catálogo

Foram preparadas outras seis fichas em rascunho, duas por grupo. A expansão usa a mesma consulta local, o mesmo esquema e o mesmo roteiro editorial do lote piloto.

| Grupo | Novas fichas |
| --- | --- |
| Pratos principais | [Cuscuz de milho com ovo mexido](../src/content/receitas/cuscuz-com-ovo.yaml) e [feijão-fradinho com vinagrete](../src/content/receitas/feijao-fradinho-com-vinagrete.yaml) |
| Acompanhamentos | [Couve refogada com alho](../src/content/receitas/couve-refogada.yaml) e [mandioca cozida na manteiga](../src/content/receitas/mandioca-na-manteiga.yaml) |
| Sobremesas | [Arroz-doce com canela](../src/content/receitas/arroz-doce.yaml) e [cocada de colher](../src/content/receitas/cocada-de-colher.yaml) |
