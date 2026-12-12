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
| Etapa 4.1 | Concluída. Coleção YAML, esquema, consulta de fichas publicadas e fluxo editorial |
| Etapa 4.2 | Doze fichas ilustradas em desenvolvimento. A estratégia de publicação com estimativas referenciadas foi validada em build de teste. O lançamento aguarda acesso à conta GitHub |
| Busca da etapa 5.1 | Lupa e busca estática por nome, ingrediente e grupo, com teste local e de build. A validação do catálogo publicado depende da etapa 4.2 |
| Comentários | Integração com GitHub Discussions e giscus implementada. A ativação aguarda o repositório de entrega e a instalação |
| Verificações locais | Instalação pelo lockfile, Prettier, ESLint, Astro Check e actionlint aprovados. Builds e prévias passaram na raiz e em subdiretório. O Gitleaks não reportou credenciais na revisão pré-push |
| Dependências | Auditoria final do npm com zero vulnerabilidades reportadas. O ajuste temporário de dependências do SVGO está registrado em D016 |
| Git | `main` acompanha `origin/main`. O trabalho das etapas 2.1 a 4.2 permanece nos commits locais |
| GitHub | Repositório de código privado confirmado via API. A criação do repositório público de entrega recebeu HTTP 403 pela permissão do token. A aba do GitHub aguarda login. Última [CI remota verificada](https://github.com/joaopedro67-bit/Dona-Cristina/actions/runs/48914011194) no commit `6af6d33` |
| Marca | Logo oficial no cabeçalho, com variantes WebP e PNG original intacto. Consulte os [componentes e estilos](docs/DESIGN-SYSTEM.md) |
| Referências | Sete fichas com fontes. Acesso parcial a Receiteria e Receitas Globo, detalhado nos registros respectivos |
| Aplicação e publicação | Home, busca e 404 no build atual. O catálogo de desenvolvimento tem doze fichas em `/previa-receitas/`. A publicação depende da revisão do lote e da definição do destino |

## Próxima etapa

Após o login no GitHub, criar o repositório de entrega público, configurar Pages e Discussions, instalar a integração e conferir o destino retornado pelo GitHub. Gerar o artefato com as fichas liberadas e verificar o endereço, a busca e os comentários após a publicação. Consulte o [fluxo editorial](docs/CONTENT-STRATEGY.md) e o [plano de publicação](docs/DEPLOYMENT.md).
