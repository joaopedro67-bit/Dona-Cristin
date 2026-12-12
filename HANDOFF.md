# Continuidade entre sessões

## Contexto de 11/12/2026

A etapa 0.1 organizou o projeto em documentação versionável. A pasta começou com dois diretórios preexistentes, um PNG do Dona Cristina e nenhum histórico Git. O original está em `Logo/` e foi excluído do primeiro commit pela regra de preservação de originais locais. O commit inicial usa identidade local do Codex, pois o Git estava sem identidade configurada. A lista de remotos estava vazia.

A etapa 0.2 foi concluída com a aprovação do plano. A arquitetura é Astro estático com TypeScript. A primeira experiência móvel terá seis receitas editoriais gratuitas em três grupos. O roadmap prevê o primeiro lançamento após revisão editorial e autorização.

A etapa 1.1 concluiu o build local. Consulte o [README](README.md) para executar os comandos. O prefixo `/validacao-local/` foi verificado em HTTP local e a saída padrão em `dist/` está com base na raiz. A página inicial é técnica e o layout marca as páginas com `noindex`. Antes do lançamento editorial, aplicar a regra de indexação por página e validar as canônicas e o sitemap.

Na etapa 1.2, os workflows de CI e publicação manual e o verificador do artefato foram preparados e validados localmente. O repositório privado `joaopedro67-bit/Dona-Cristina` está configurado como `origin` e o acesso autenticado de leitura foi confirmado. O Gitleaks não reportou credenciais na revisão pré-push. O PNG original está fora do histórico Git.

O GitHub recusou o primeiro push por falta de permissão para gravar `.github/workflows/ci.yml` e retornou HTTP 403 à consulta de Actions. Após a tentativa, o repositório permaneceu privado e sem `main` remota. Para retomar, confirmar no PAT escopado ao repositório as permissões Contents e Workflows de leitura e gravação e Actions de leitura.

## Retomada

1. Siga o protocolo de [AGENTS.md](AGENTS.md) e reconcilie [STATUS.md](STATUS.md) com o Git local.
2. Leia a [comparação de arquiteturas](docs/ARCHITECTURE.md), o [plano de hospedagem](docs/DEPLOYMENT.md), a [proposta de dados](docs/DATA-MODEL.md) e o [roadmap](ROADMAP.md).
3. Consulte as duas fichas com acesso parcial no [índice de referências](Referências/README.md) se uma decisão exigir detalhes de suas páginas iniciais.
4. Confira [DECISIONS.md](DECISIONS.md) e [STATUS.md). Após o ajuste da credencial, revise o histórico a enviar, faça o push de `main` e confira a execução da CI e a árvore remota. O repositório deve permanecer privado.
5. Na próxima atualização do Astro ou do SVGO, reavalie o ajuste temporário registrado em D016 e repita a auditoria e o teste de otimização.
