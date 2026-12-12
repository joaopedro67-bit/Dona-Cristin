# Estado do projeto

Atualização de 12/12/2026.

| Item | Estado |
| --- | --- |
| Etapa 0.1 | Documentação, memória persistente, pesquisa de referências, proposta de arquitetura e roadmap concluídos |
| Etapa 0.2 | Concluída com aprovação do proprietário para Astro estático com TypeScript, recorte inicial e roadmap |
| Etapa 1.1 | Concluída. Base estática Astro, configurações de qualidade, lockfile e instruções de execução local |
| Etapa 1.2 | Concluída. CI verificada no GitHub e verificador do artefato validado em raiz e subdiretório |
| Etapa 2.1 | Concluída. Caderno da Cristina escolhido pelo proprietário para o blog de receitas |
| Etapa 2.2 | Concluída. Tokens, componentes, estados e prévia local do sistema visual disponíveis |
| Etapa 3.1 | Concluída. Mapa de navegação, taxonomia e fluxos registrados. Foram verificados 24 percursos de navegação em protótipo |
| Etapa 3.2 | Concluída. Página inicial responsiva, navegação por teclado e prévia local dos três grupos |
| Etapa 4.1 | Concluída. Coleção YAML, esquema, consulta de fichas publicadas e fluxo editorial. A coleção começa vazia |
| Verificações locais | Instalação pelo lockfile, Prettier, ESLint, Astro Check e actionlint aprovados. Builds e prévias passaram na raiz e em subdiretório. O Gitleaks não reportou credenciais na revisão pré-push |
| Dependências | Auditoria final do npm com zero vulnerabilidades reportadas. O ajuste temporário de dependências do SVGO está registrado em D016 |
| Git | `main` acompanha `origin/main`. As etapas 2.1 a 4.1 foram versionadas localmente |
| GitHub | Na última verificação, o repositório estava privado e a [CI do commit `6af6d33`](https://github.com/joaopedro67-bit/Dona-Cristina/actions/runs/48914011194) passou. A etapa 4.1 foi validada localmente |
| Marca | PNG original intacto. Creme, vinho e tipografia editorial aplicados nos [componentes e estilos](docs/DESIGN-SYSTEM.md) |
| Referências | Sete fichas com fontes. Acesso parcial a Receiteria e Receitas Globo, detalhado nos registros respectivos |
| Aplicação e publicação | Página inicial e 404 disponíveis no build. Exemplos acessíveis em `/previa-inicio/` e `/design-system/` no desenvolvimento. O deploy e a verificação de HTTPS público aguardam autorização |

## Próxima etapa

A etapa 4.2, páginas de receita e preparação do lançamento, aguarda autorização expressa. Nela, preparar e revisar o lote piloto, gerar fichas individuais e testar os links da home. O deploy depende de autorização própria. Consulte o [fluxo editorial](docs/CONTENT-STRATEGY.md) e o [roadmap](ROADMAP.md).
