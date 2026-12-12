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
| Etapa 4.2 | Páginas individuais e sitemap validados localmente. O proprietário conferiu a experiência e pediu a retirada dos avisos de teste das seis fichas. O aceite editorial aguarda registros de preparo e fotos do prato |
| Verificações locais | Instalação pelo lockfile, Prettier, ESLint, Astro Check e actionlint aprovados. Builds e prévias passaram na raiz e em subdiretório. O Gitleaks não reportou credenciais na revisão pré-push |
| Dependências | Auditoria final do npm com zero vulnerabilidades reportadas. O ajuste temporário de dependências do SVGO está registrado em D016 |
| Git | `main` acompanha `origin/main`. O trabalho das etapas 2.1 a 4.2 permanece nos commits locais |
| GitHub | Na última verificação, o repositório estava privado e a [CI do commit `6af6d33`](https://github.com/joaopedro67-bit/Dona-Cristina/actions/runs/48914011194) passou |
| Marca | Logo oficial no cabeçalho, com variantes WebP e PNG original intacto. Consulte os [componentes e estilos](docs/DESIGN-SYSTEM.md) |
| Referências | Sete fichas com fontes. Acesso parcial a Receiteria e Receitas Globo, detalhado nos registros respectivos |
| Aplicação e publicação | Home e 404 no build atual. As seis fichas piloto estão em `/previa-receitas/` no desenvolvimento. O lançamento depende da revisão do lote, do destino confirmado e de autorização expressa |

## Próxima etapa

Retomar a revisão das seis fichas da etapa 4.2 com as medidas, os tempos, o rendimento observado e as fotos. Com o lote revisado, validar a saída de produção no destino definido e propor o lançamento. A etapa 5.1 exige conclusão da etapa 4.2 e autorização expressa. Consulte o [fluxo editorial](docs/CONTENT-STRATEGY.md) e o [roadmap](ROADMAP.md).
