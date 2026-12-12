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
