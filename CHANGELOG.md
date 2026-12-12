# Histórico de alterações

## Preparação da publicação e dos comentários — 12/12/2026

- Integração opcional de comentários e reações pelo GitHub Discussions com giscus.
- Renderização editorial de estimativas com fontes e imagens ilustrativas identificadas para fichas liberadas com revisão por referências.
- Preparação da entrega em repositório público separado, com marcador para publicar os ativos Astro pelo GitHub Pages.

## Busca inicial e ampliação do catálogo — 12/12/2026

- Lupa no cabeçalho e busca estática por título, ingrediente, descrição e tipo de prato.
- Seis fichas adicionais, com imagens ilustrativas e estimativas com fontes.
- Verificação da configuração atual do GitHub Pages e registro das alternativas de publicação e comentários.

## 4.2 — Páginas de receita e lote piloto — 12/12/2026

- Seis rascunhos próprios, dois por tipo de prato, com prévia editorial e rota de ficha individual.
- Páginas estáticas para publicações liberadas, com atalhos para ingredientes e preparo, retorno ao catálogo e capa responsiva quando disponível.
- Metadados individuais e dados estruturados condicionados à origem e à elegibilidade da ficha.
- Verificador de prévia ampliado para conferir o percurso e as âncoras das fichas publicadas.
- Seis ilustrações dos pratos e referências de tempo e rendimento exibidas na prévia editorial, com a logo oficial no cabeçalho.
- Sitemap estático com URLs canônicas, caminho base configurável e exclusão de fichas fora do índice.
- Retirada dos avisos de prévia e teste da interface do catálogo local e das fichas piloto, após a conferência do proprietário.

## 4.1 — Catálogo estruturado — 12/12/2026

- Coleção YAML tipada com validação de IDs, slugs, medidas, referências entre campos, estados e evidências editoriais.
- Consulta que seleciona apenas fichas publicadas para uso futuro em páginas, sitemap e busca.
- Documentação do fluxo editorial e testes de esquema incorporados ao workflow de CI.
- Correção do verificador de prévia para reconhecer CSS embutido com comparações de largura em media queries.

## 3.2 — Página inicial e navegação — 12/12/2026

- Página inicial responsiva no estilo Caderno da Cristina, com capa ilustrativa otimizada e apresentação do futuro catálogo.
- Atalho para pular ao conteúdo, destinos focáveis e agrupamento de cartões pela taxonomia aprovada.
- Prévia local com exemplos em `/previa-inicio/` e cobertura automatizada para garantir que ambas as rotas de demonstração fiquem fora do build.

## 3.1 — Arquitetura da informação — 12/12/2026

- Mapa de navegação da home até as fichas e os atalhos de ingredientes e preparo.
- Definição dos rótulos, dos identificadores dos três grupos e dos caminhos para retorno e recuperação.
- Prova de navegação por teclado em quatro larguras de tela, na raiz e em subdiretório.

## 2.2 — Sistema visual Caderno da Cristina — 11/12/2026

- Formalização das cores de creme e vinho, da tipografia editorial, do espaçamento responsivo e dos estados de interface.
- Cartão e seção de receita reutilizáveis, com prévia de desenvolvimento em `/design-system/` e foto ilustrativa criada para testar o cartão.
- Verificação em celular e desktop, navegação por teclado e checagem da ausência da rota de demonstração no build estático.

## 2.1 — Exploração de marca — 11/12/2026

- Análise do logotipo original e comparação das direções Caderno da Cristina, Mesa brasileira e Cozinha cotidiana.
- Medição de contraste dos pares propostos e provas de aplicação em telas de 320, 375 e 1024 px.
- Recomendação de direção e registro das definições que aguardam aprovação.

## 1.2 — Preparação de CI e hospedagem — 11/12/2026

- Workflow de CI em push e pull request para `main`, com build na raiz e em subdiretório.
- Workflow manual de GitHub Pages que lê o destino real, reutiliza a CI e envia somente `dist/`.
- Verificador de prévia e artefato executado localmente, com validação da sintaxe dos workflows.
- Destino privado criado pelo proprietário e configurado como `origin`. Revisão pré-push com Gitleaks sem credenciais reportadas.
- Primeiro push aceito após correção das permissões do token. Inventário remoto de 51 arquivos confirmado. A primeira execução da CI passou.

## 1.1 — Build local — 11/12/2026

- Base Astro estática com TypeScript, página técnica, 404 e suporte à base via CLI.
- Node e npm fixados, dependências diretas com versões exatas, lockfile e comandos de desenvolvimento, build e prévia.
- Prettier, ESLint e Astro Check configurados e executados. Build e prévia verificados em raiz e subdiretório.
- Ajuste temporário na cadeia de dependências do SVGO e auditoria final sem vulnerabilidades reportadas.

## 0.2 — Aprovação do plano — 11/12/2026

- Atualização da comparação técnica com validação de dados, formato editorial e critérios de migração.
- Aprovação de Astro estático com TypeScript, do recorte móvel, do lote piloto de seis receitas e do roadmap.
- Refinamento do roadmap para validar build local, CI e preparação editorial antes da publicação autorizada.

## 0.1 — Fundação do projeto — 11/12/2026

- Incorporação do protocolo de continuidade, memória, histórico de decisões e regras de contribuição e segurança.
- Benchmark de sete sites e registro das limitações de pesquisa.
- Propostas de arquitetura, modelo de receitas, hospedagem, qualidade e roadmap de 0 a 11.
- Padronização das pastas `Logo/` e `Referências/`, com preservação do arquivo de imagem existente.
- Configuração editorial de UTF-8 e LF, exclusões locais de Git e inicialização de `main`.
