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

## Retomada

1. Siga o protocolo de [AGENTS.md](AGENTS.md) e reconcilie [STATUS.md](STATUS.md) com o Git local.
2. Leia a [comparação de arquiteturas](docs/ARCHITECTURE.md), o [plano de hospedagem](docs/DEPLOYMENT.md), a [proposta de dados](docs/DATA-MODEL.md) e o [roadmap](ROADMAP.md).
3. Consulte as duas fichas com acesso parcial no [índice de referências](Referências/README.md) se uma decisão exigir detalhes de suas páginas iniciais.
4. Confira [DECISIONS.md](DECISIONS.md) e [STATUS.md](STATUS.md). Aguarde autorização expressa para a etapa 4.1. Nela, valide a proposta de dados e prepare a coleção e o fluxo editorial. As fichas e o fluxo com receitas reais pertencem à 4.2. Preserve a visibilidade privada e mantenha o deploy sujeito a autorização própria.
5. Na próxima atualização do Astro ou do SVGO, reavalie o ajuste temporário registrado em D016 e repita a auditoria e o teste de otimização.
