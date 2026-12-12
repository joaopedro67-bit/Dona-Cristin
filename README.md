# Dona Cristina

Plataforma brasileira de receitas e gastronomia, com conteúdo próprio, curadoria editorial e foco em uma experiência acessível no celular.

## Execução local

Use o Node 24.22.3, fixado em [.node-version](.node-version). A distribuição oficial inclui o npm 11.19.1, registrado em [package.json](package.json).

```sh
npm ci
npm run dev
```

Abra o endereço local exibido pelo Astro para ver a página inicial do Caderno da Cristina. Ela apresenta o projeto enquanto as primeiras receitas estão em preparação.

No servidor de desenvolvimento, abra `/previa-inicio/` para explorar a navegação com cartões de exemplo e `/design-system/` para conferir os componentes, a ficha de demonstração e seus estados. As duas rotas ficam fora do build.

Abra `/previa-receitas/` para ler as doze fichas em preparo do Caderno da Cristina, com imagens ilustrativas, tempos e rendimento estimados e links das fontes. A lupa abre `/previa-busca/` e encontra receitas por nome, ingrediente ou tipo de prato.

O build estático inclui somente fichas com estado `publicado` na home e em `/receitas/<slug>/`. A busca pública em `/busca/` usa as fichas publicadas e indexáveis.

### Verificações

```sh
npm run format:check
npm run lint
npm run check
npm test
npm run build
npm run check:preview
npm run preview
```

O build grava o site em `dist/`. Abra a raiz exibida pelo servidor e acesse também um caminho inexistente para verificar a página 404 e o link de retorno. Encerre a prévia com Ctrl+C antes de gerar outra versão.

### Prévia em subdiretório

```sh
npm run build -- --base /validacao-local/
npm run check:preview -- /validacao-local/
npm run preview -- --base /validacao-local/
```

Abra `/validacao-local/` na origem local exibida. O novo build substitui o conteúdo de `dist/`. O prefixo de teste é local. O prefixo de produção depende do repositório GitHub real.

## Integração contínua

O [workflow de CI](.github/workflows/ci.yml) repete as verificações em GitHub Actions. O [guia de hospedagem](docs/DEPLOYMENT.md) descreve como confirmar o primeiro CI remoto e preparar a publicação manual.

## Organização

| Local | Conteúdo |
| --- | --- |
| [AGENTS.md](AGENTS.md), [MEMORY.md](MEMORY.md), [STATUS.md](STATUS.md), [HANDOFF.md](HANDOFF.md) | Instruções, memória e continuidade entre sessões |
| [ROADMAP.md](ROADMAP.md), [DECISIONS.md](DECISIONS.md), [BACKLOG.md](BACKLOG.md), [CHANGELOG.md](CHANGELOG.md) | Planejamento, decisões, ideias e histórico |
| [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md) | Contribuição, segurança e tratamento de vulnerabilidades |
| [docs/](docs/) | Produto, arquitetura, conteúdo, design, qualidade e operação |
| [src/content/receitas/](src/content/receitas/) | Coleção YAML e instruções para começar uma ficha |
| [Referências/](Referências/README.md) | Pesquisa de referências brasileiras e internacionais |
| [Logo/](Logo/README.md) | Orientações para preservar e consultar o logotipo original local |

A [arquitetura aprovada](docs/ARCHITECTURE.md) usa Astro estático, TypeScript e coleções de conteúdo. A [estratégia de publicação](docs/DEPLOYMENT.md) depende da confirmação do repositório real e da autorização da fase correspondente.
"# Dona-Cristin" 
