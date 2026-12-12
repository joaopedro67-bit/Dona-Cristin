# Continuidade entre sessões

## Contexto de 11/12/2026

A etapa 0.1 organizou o projeto em documentação versionável. A pasta começou com dois diretórios preexistentes, um PNG do Dona Cristina e nenhum histórico Git. O original está em `Logo/` e foi excluído do primeiro commit pela regra de preservação de originais locais. O commit inicial usa identidade local do Codex, pois o Git estava sem identidade configurada. A lista de remotos estava vazia.

A etapa 0.2 foi concluída com a aprovação do plano. A arquitetura é Astro estático com TypeScript. A primeira experiência móvel terá seis receitas editoriais gratuitas em três grupos. O roadmap prevê o primeiro lançamento após revisão editorial e autorização.

A etapa 1.1 concluiu o build local. Consulte o [README](README.md) para executar os comandos. O prefixo `/validacao-local/` foi verificado em HTTP local e a saída padrão em `dist/` está com base na raiz. A página inicial é técnica e o layout marca as páginas com `noindex`. Antes do lançamento editorial, aplicar a regra de indexação por página e validar as canônicas e o sitemap.

Na etapa 1.2, `origin` foi configurado para o repositório privado `joaopedro67-bit/Dona-Cristina`. O primeiro push bem-sucedido enviou seis commits até `b2a30ad`. O Gitleaks não encontrou credenciais no histórico revisado. A árvore remota coincidiu com a local nos 51 arquivos rastreados. O PNG original está fora do histórico Git.

A primeira execução de CI passou na instalação reproduzível, na formatação, no lint, nos tipos e nas prévias na raiz e em subdiretório. [Execução da CI](https://github.com/joaopedro67-bit/Dona-Cristina/actions/runs/48913751649).

A etapa 2.1 desenvolveu três direções visuais em modo claro. O proprietário escolheu Caderno da Cristina, com aparência de blog de receitas, mantendo o creme e o vinho da prévia. O PNG original permaneceu íntegro.

A etapa 2.2 formalizou tokens, estilos base, cartão e seção de receita. Execute `npm run dev` e abra `/design-system/` para conferir exemplos, fotografia ilustrativa e estados de interface. A rota e seus exemplos ficam fora do build estático. [DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md) reúne as regras e [TESTING.md](docs/TESTING.md) registra as verificações.

## Arquitetura da informação — 12/12/2026

A etapa 3.1 registrou o mapa de navegação em [UX.md](docs/UX.md). O cabeçalho usa o link da marca e a entrada Receitas quando houver conteúdo disponível. A home usa âncoras para os três grupos. A ficha futura tem atalhos para ingredientes e preparo e retorno ao catálogo. Um protótipo sem JavaScript confirmou os fluxos em celular, desktop, raiz e subdiretório.

## Página inicial e navegação — 12/12/2026

A etapa 3.2 implementou a [página inicial](src/components/home-page.astro) com capa ilustrativa, atalho de teclado e conteúdo sobre o caderno. Por enquanto, o catálogo está em preparação. O componente pode receber cartões de fichas disponíveis, agrupados pelo [vocabulário de categorias](src/data/recipe-categories.ts).

Execute `npm run dev` para ver a raiz e a rota `/previa-inicio/`, que demonstra os cartões e os destinos. O build entrega a home e a 404. As duas prévias de desenvolvimento retornam 404 na saída estática. Os testes locais de navegação, foco e imagem passaram em quatro larguras, com JavaScript desativado, na raiz e em subdiretório. Consulte a [cobertura](docs/TESTING.md).

O trabalho da etapa 3.2 está em `main` local. Na última verificação remota, `origin/main` estava em `6af6d33`, a CI desse commit passou e o repositório permaneceu privado. O deploy tem autorização própria.

## Catálogo estruturado — 12/12/2026

A etapa 4.1 criou a [coleção YAML](src/content.config.ts), o [esquema](src/lib/recipe-schema.ts) e a [consulta das fichas publicadas](src/lib/recipe-catalog.ts). O diretório de fichas começa vazio. O Astro emite um aviso esperado de coleção sem arquivos. A próxima etapa pode usar a consulta para gerar rotas e alimentar os cartões da home. Use o caminho base ao montar cada URL.

O [fluxo editorial](docs/CONTENT-STRATEGY.md) diferencia aprovação de publicação e mantém evidências fora do Git. A validação em build checa a estrutura, as referências internas, os estados e a unicidade global de ID e slug. A preparação do lote piloto inclui verificação humana de preparo, direitos e fotos.

Os testes em uma cópia temporária do projeto exercitaram os cinco estados, colisões de ID e slug, publicação incompleta e recuperação após remover uma ficha inválida. Consulte a [cobertura](docs/TESTING.md). Esta etapa foi versionada localmente. A última CI remota verificada continua sendo a de `6af6d33`.

## Páginas de receita e lote piloto — 12/12/2026

A [página individual](src/components/recipe-page.astro) renderiza ingredientes, preparo e dados verificados da ficha. Em desenvolvimento, abra `/previa-receitas/` para ler as seis fichas piloto. A home pública e a rota `/receitas/<slug>/` consultam apenas fichas com estado `publicado`.

As seis fichas permanecem em rascunho. O [lote piloto e o roteiro de teste](docs/CONTENT-STRATEGY.md) registram o que precisa ser medido na cozinha e quais fotografias e direitos faltam. Concluir a revisão e confirmar a hospedagem antes de obter a liberação editorial. Validar sitemap e origem na preparação do primeiro deploy.

A CI remota de `6af6d33` segue como última execução verificada. O trabalho da etapa 4.2 ficou em `main` local. O plano de [publicação](docs/DEPLOYMENT.md) preserva a visibilidade privada e mantém o deploy sujeito a autorização.

Na continuação da etapa 4.2, o proprietário pediu pesquisa de tempos, imagens de todos os pratos e a logo no cabeçalho. A prévia agora mostra os intervalos e o rendimento com fontes por ficha e identifica as imagens geradas. Os arquivos e prompts estão no [registro de ativos](docs/CONTENT-LICENSING.md). O build de lançamento usa fotos e dados de preparo verificados.

O [sitemap](docs/SEO.md) foi validado nas bases `/` e `/validacao-local/` com fichas sintéticas isoladas. Em um build só com rascunhos ou sem origem configurada, o arquivo fica ausente. A CI remota e o deploy permanecem pendentes de autorização para sincronização e publicação.

Depois de conferir a experiência local, o proprietário solicitou a retirada dos avisos de prévia e teste no catálogo e nas seis fichas. A rota local continua em `/previa-receitas/`, com tempos identificados como estimativas e imagens com indicação de origem.

## Ampliação e busca — 12/12/2026

O proprietário solicitou o endereço GitHub Pages, mais receitas com imagens, uma lupa e comentários. O catálogo local recebeu seis fichas adicionais e totaliza doze. O [registro de ativos](docs/CONTENT-LICENSING.md) reúne as imagens e os prompts. A busca abre em `/previa-busca/` no desenvolvimento e em `/busca/` na saída estática. A busca pública usa apenas as fichas publicadas e indexáveis.

A consulta autenticada confirmou o repositório privado com Pages inativo. A API de configuração respondeu HTTP 403 pelo escopo da credencial atual. O proprietário recebeu as opções de publicar o artefato em um repositório público separado ou usar um plano elegível no repositório privado. Também foi consultado sobre comentários via GitHub Discussions ou por formulário moderado. Os dois itens dependem dessa definição e da configuração do destino.

## Publicação autorizada — 12/12/2026

O proprietário autorizou que o site seja público. O destino planejado é `joaopedro67-bit/Dona-Cristina-Site`, separado do código. O token salvo recebeu HTTP 403 ao tentar criá-lo. A aba de login do GitHub ficou aberta para o proprietário se autenticar. Retomar pela criação desse repositório, configurar Pages e Discussions e instalar o giscus apenas ali.

O código já aceita fichas revisadas com referências, mantendo estimativas e ilustrações identificadas. Um build de teste exercitou as doze receitas sob o caminho de entrega planejado e a configuração do giscus com valores sintéticos. As fichas reais continuam em rascunho no repositório local até a preparação do artefato definitivo. Consulte as [instruções de entrega](docs/DEPLOYMENT.md).

## Retomada

1. Siga o protocolo de [AGENTS.md](AGENTS.md) e reconcilie [STATUS.md](STATUS.md) com o Git local.
2. Leia a [comparação de arquiteturas](docs/ARCHITECTURE.md), o [plano de hospedagem](docs/DEPLOYMENT.md), a [proposta de dados](docs/DATA-MODEL.md) e o [roadmap](ROADMAP.md).
3. Consulte as duas fichas com acesso parcial no [índice de referências](Referências/README.md) se uma decisão exigir detalhes de suas páginas iniciais.
4. Confira [DECISIONS.md](DECISIONS.md) e [STATUS.md](STATUS.md). Retome a etapa 4.2 pela aba de login e pelo destino de entrega autorizado. Revalide as fichas e a configuração dos comentários no endereço efetivo antes de encerrar o lançamento.
5. Na próxima atualização do Astro ou do SVGO, reavalie o ajuste temporário registrado em D016 e repita a auditoria e o teste de otimização.
