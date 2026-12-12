# Estado do projeto

Atualização de 11/12/2026.

| Item | Estado |
| --- | --- |
| Etapa 0.1 | Documentação, memória persistente, pesquisa de referências, proposta de arquitetura e roadmap concluídos |
| Etapa 0.2 | Concluída com aprovação do proprietário para Astro estático com TypeScript, recorte inicial e roadmap |
| Etapa 1.1 | Concluída. Base estática Astro, configurações de qualidade, lockfile e instruções de execução local |
| Etapa 1.2 | Workflows e verificador do artefato preparados e validados localmente. A execução remota depende da criação do repositório |
| Verificações locais | Instalação pelo lockfile, Prettier, ESLint, Astro Check e actionlint aprovados. Os builds e as prévias passaram na raiz e em subdiretório |
| Dependências | Auditoria final do npm com zero vulnerabilidades reportadas. O ajuste temporário de dependências do SVGO está registrado em D016 |
| Git | A pasta chegou sem repositório. Histórico iniciado em `main` no commit de fundação. Consultar `git log -1 --oneline` para o identificador |
| GitHub | O proprietário informou que o repositório ainda não existe. Conta ou organização, visibilidade e autenticação estão pendentes |
| Marca | PNG presente e analisado visualmente. A pasta foi padronizada como `Logo/`. O original é mantido localmente |
| Referências | Sete fichas com fontes. Acesso parcial a Receiteria e Receitas Globo, detalhado nos registros respectivos |
| Aplicação e publicação | Página técnica e 404 disponíveis localmente, com `noindex`. CI remoto e publicação continuam pendentes |

## Próxima etapa

Concluir a etapa 1.2 depois de confirmar o destino e a visibilidade, criar o repositório, fazer o push autorizado e verificar a execução da CI remota. A publicação depende de autorização própria. Consulte [DECISIONS.md](DECISIONS.md) e [o guia de operação](docs/DEPLOYMENT.md).
