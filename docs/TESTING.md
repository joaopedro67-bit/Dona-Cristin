# Estratégia de testes

| Escopo | Verificações propostas | Evidência |
| --- | --- | --- |
| Fundação documental | Inventário, arquivos vazios, links locais, UTF-8/LF, formatação e dados sensíveis | Lista de checagens em STATUS e revisão do commit |
| Infraestrutura | Instalação pelo lockfile, lint, formatação, tipos e build, inclusive sob subdiretório | Resultado local e CI |
| Conteúdo | IDs, slugs, referências, direitos, autor, status e elegibilidade de publicação | Validação de esquema e revisão editorial |
| Rotas públicas | Links, fragmentos, imagens, fontes, canônicas, sitemap e resposta 404 | Saída automatizada e teste no destino |
| Interação | Caminho principal, teclado, erro, lista vazia, carregamento e comportamento alternativo | Testes de regressão dos fluxos entregues |
| Qualidade | Dispositivos móveis, navegadores principais, acessibilidade e desempenho | Relatório com escopo, ambiente e limitações |

Após a implementação, execute a verificação pertinente antes de concluir cada etapa. Use automação para problemas repetíveis e revisão manual para preparo, leitura, voz editorial e fluxos de uso. Registre lacunas de cobertura no [estado do projeto](../STATUS.md).

## Cobertura da etapa 1.1

- Instalação limpa com `npm ci --strict-peer-deps`, auditoria do npm, verificação de formatação, lint e tipos.
- Build e prévia HTTP local em raiz e sob `/validacao-local/`. Verificações de status 200, resposta 404 com página personalizada, link de retorno, CSS e ausência de JavaScript nas páginas do build.
- Otimização de um SVG simples com regra de classe após o ajuste transitivo descrito em [DECISIONS.md](../DECISIONS.md).
- Comportamento no GitHub Pages, HTTPS e auditoria visual em dispositivos ficam para as etapas com ambiente remoto ou interface de produto.

## Cobertura local da etapa 1.2

- Sintaxe e expressões de ambos os workflows validadas com actionlint. Instalação limpa, formatação, lint e tipos executados localmente com os mesmos comandos da CI.
- `npm run check:preview` verificou os builds em raiz, em `/validacao-local/` e com parâmetros de origem e base de teste. O verificador rejeitou o link de retorno quando executado com base diferente da compilada.
- A CI no runner do GitHub concluiu a instalação pelo lockfile, a formatação, o lint, os tipos, o build e as prévias nos dois caminhos base. A verificação de HTTPS público permanece vinculada ao deploy autorizado. [Execução de CI no GitHub](https://github.com/joaopedro67-bit/Dona-Cristina/actions/runs/48913751649).

## Cobertura local da etapa 2.2

- Prettier, ESLint e Astro Check aprovados. Builds estáticos e prévias em raiz e subdiretório conferidos. `/design-system/` retornou 404 na prévia de produção e a amostra de fotografia ficou fora de `dist/`.
- No Chrome, a prévia de desenvolvimento passou em 320, 375, 1024 e 1280 px na raiz e em 375 px sob `/validacao-local/`. Foram conferidos os estilos computados, o texto alternativo e o carregamento da foto, a ausência de rolagem horizontal e a navegação por teclado com JavaScript desativado.
- Botões desabilitados, estado de carregamento e aviso de erro foram inspecionados na amostra. Navegação e testes de leitores de tela da aplicação serão retomados quando houver fluxos reais.

## Cobertura local da etapa 3.1

- No Chrome, um protótipo em HTML sem JavaScript foi verificado por teclado em 320, 375, 1024 e 1280 px, na raiz e sob `/validacao-local/`. Nas oito combinações, os percursos dos três grupos chegaram à ficha, a ingredientes, ao modo de preparo e ao retorno ao catálogo, sem rolagem horizontal.
- A prova também cobriu chegada direta à ficha, recuperação da 404, ausência de atalhos quando o catálogo está vazio, link para pular ao conteúdo e foco nos destinos de navegação.
- A prova foi técnica, com destinos simulados. Repetir a validação com as páginas implementadas e realizar a revisão com leitores de tela e pessoas do público-alvo nas fases correspondentes.

## Cobertura local da etapa 3.2

- Prettier, ESLint e Astro Check aprovados. O build e o teste de prévia passaram na raiz e sob `/validacao-local/`. O verificador conferiu a 404, o link de retorno, o CSS e a ausência de `/design-system/` e `/previa-inicio/` na saída estática.
- No Chrome, a home e a 404 passaram em 320, 375, 1024 e 1280 px, na raiz e em subdiretório, com JavaScript desativado. Foram conferidos ausência de rolagem horizontal, carregamento da variante responsiva da capa, atalho de teclado, foco no conteúdo e funcionamento dos links.
- Na prévia de desenvolvimento, os 24 percursos pelos três grupos chegaram ao respectivo cartão, ao destino de demonstração e de volta à lista. A revisão com leitores de tela e fichas reais segue pendente.

## Cobertura local da etapa 4.1

- Os quatro testes de `npm test` cobrem estados editoriais, campos para publicação, quantidades, tempos, referências, datas e evidências. O workflow de CI inclui o comando.
- Em uma cópia temporária, fichas de teste percorreram os cinco estados editoriais. O build normal gerou apenas a home e a 404. Uma rota temporária alimentada pela consulta retornou somente a ficha publicada, sem dados das outras fichas no artefato. O build rejeitou IDs duplicados, slugs duplicados e a publicação incompleta, e foi recuperado após a remoção da ficha inválida.
- Prettier, ESLint, Astro Check, build e prévia HTTP local aprovados na raiz e em `/validacao-local/`. O verificador aceitou a folha embutida com comparação de largura em media query. O aviso de coleção vazia é esperado até a primeira ficha.
- A validade editorial do lote, a existência e as dimensões das fotos e a renderização das páginas de receita dependem do conteúdo e das rotas da etapa 4.2.

## Cobertura local da etapa 4.2

- Em quatro larguras no Chrome (320, 375, 1024 e 1280 px), foram verificados 48 percursos por teclado a partir do catálogo de prévia, na raiz e em `/validacao-local/`, com JavaScript desativado. As seis fichas mostraram ingredientes e preparo, com foco nos destinos, sem rolagem horizontal e com retorno ao catálogo.
- O build regular passou na raiz e em subdiretório, com a home e a 404. As prévias e os seis rascunhos ficaram fora da saída.
- Em cópia isolada, um registro sintético publicado percorreu o build e a prévia nas duas bases. O teste conferiu status HTTP, links, canônica, variante responsiva da foto, Open Graph e equivalência entre o JSON-LD e o preparo visível. Os outros cinco slugs retornaram 404, o ativo de rascunho ficou fora do build e a divergência de dimensões da foto bloqueou a compilação.
- Formatação, lint, tipos e testes de esquema passaram. A validação de leitores de tela e do lote em uma cozinha permanece pendente.

### Prévia ilustrada e sitemap

- Os 48 percursos foram repetidos em quatro larguras e duas bases após a aplicação da logo e das ilustrações. Foram verificados o carregamento das seis capas e imagens de ficha, os links de fontes em cada painel de estimativas e o retorno ao catálogo por teclado, com JavaScript desativado.
- A comparação SHA-256 confirmou que a cópia da logo é idêntica ao original. O build gera variantes WebP e mantém as seis ilustrações do piloto fora da saída, inclusive em um teste com ficha sintética publicada e foto carregada na home e na receita.
- Fichas sintéticas foram usadas para validar o XML, as canônicas e `lastmod` na raiz e em subdiretório. O sitemap omitiu prévias, fichas aprovadas e fichas marcadas com `noindex`. Com a origem ausente ou com o catálogo só em rascunho, o endereço respondeu 404.
- Prettier, ESLint, Astro Check e cinco testes de esquema passaram. Os dados pesquisados e as ilustrações são recursos da prévia e aguardam validação culinária do lote.
- Na revisão do texto, o catálogo local e as seis fichas responderam com HTTP 200. A checagem confirmou a retirada dos avisos de teste, a presença dos atalhos, as fontes das estimativas e as legendas das imagens.

## Cobertura local da busca e da ampliação

- No Chrome, os doze cartões carregaram suas imagens em 320, 375 e 1280 px, na raiz e sob `/validacao-local/`. Foram verificados a abertura da lupa por teclado, a consulta sem acentos, a ausência de resultados, a restauração da consulta após recarregar e a lista em HTML com JavaScript desativado.
- Um build isolado com fichas sintéticas confirmou a busca pública nos dois caminhos base. A página listou somente a ficha publicada e indexável. A rota de busca editorial respondeu 404 e nenhuma ilustração de rascunho entrou no artefato.
- Prettier, ESLint, Astro Check e sete testes automatizados passaram, incluindo correspondência por ingrediente e prioridade para títulos.

## Preparação do lançamento público

- Um build isolado no caminho planejado gerou as doze receitas, a busca, a home, a 404, `.nojekyll` e treze canônicas no sitemap. As estimativas e as ilustrações receberam identificação e ficaram fora de JSON-LD Recipe.
- Com identificadores de teste do giscus, o Chrome confirmou que a abertura da seção dispara uma única solicitação, usa o ID da receita e oferece um link alternativo quando o carregamento falha. A verificação no serviço real depende da instalação no repositório público.
- Prettier, ESLint, Astro Check e oito testes automatizados passaram. O build padrão continua excluindo o catálogo editorial de desenvolvimento.
