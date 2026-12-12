# Registro de decisões

## 11/12/2026

| ID | Estado | Decisão ou questão | Motivo e acompanhamento |
| --- | --- | --- | --- |
| D001 | Aprovado no escopo | Executar exclusivamente 0.1 e manter a memória no Git | Continuidade entre sessões com histórico verificável. 0.2 exige autorização expressa. |
| D002 | Aprovado como diretriz | Versionar no GitHub e planejar Pages gratuito no domínio padrão | Confirmar conta, repositório, visibilidade e conformidade do uso antes de publicar. |
| D003 | Aprovado como diretriz | Preservar a marca existente e usar sites como referências conceituais | Revisar licenças e autorizar qualquer adaptação da marca na fase 2. |
| D004 | Adotado para 0.1 | Inicializar Git em `main`, padronizar Markdown em UTF-8/LF e manter o PNG original local | A pasta estava sem histórico. Versionar somente os arquivos necessários à fundação e revisar a autorização do logotipo antes de sua inclusão em um repositório remoto. |
| D005 | Proposta | Astro estático, TypeScript, CSS simples, HTML semântico e conteúdo estruturado versionado | Revisar alternativas e convenções em [arquitetura](docs/ARCHITECTURE.md) e [modelo de dados](docs/DATA-MODEL.md) na 0.2. |
| D006 | Proposta | Roadmap em fases 0 a 11, com autorização por etapa | Revisar recorte, dependências e critérios com o proprietário. |
| D007 | Hipótese | Pagefind pode atender à busca inicial em português | Comparar relevância, indexação, filtros e tamanho do índice na fase 5. |
| D008 | Pendente | Destino GitHub, autorização de publicação do original, licença do código e estratégia de monetização | Obter as definições no momento pertinente. Rever hospedagem se houver operação comercial incompatível. |
| D009 | Aprovado no escopo | Iniciar a etapa 0.2 | O proprietário autorizou a revisão do plano. A aprovação da proposta e a autorização para implementar a 1.1 são decisões separadas. |
| D010 | Aprovado | Astro estático com TypeScript | A comparação revisada, critérios de migração e escopo do build estão em [arquitetura](docs/ARCHITECTURE.md). |
| D011 | Aprovado | Primeira entrega com home, navegação móvel e seis receitas editoriais gratuitas em três grupos | O lote piloto permite validar descoberta e preparo com uma carga editorial limitada. Consulte [produto](docs/PRODUCT.md). |
| D012 | Aprovado | Roadmap com build local em 1.1, CI em 1.2, proposta de lançamento em 4.2 e busca e filtros na fase 5 | GitHub Pages é a primeira opção se o destino real, a visibilidade e a finalidade forem compatíveis. A autorização de cada etapa segue obrigatória. Consulte [roadmap](ROADMAP.md) e [hospedagem](docs/DEPLOYMENT.md). |
| D013 | Adotado no plano técnico | npm com lockfile, fichas YAML para receitas e Markdown para textos editoriais | Os formatos mantêm os dados portáveis e suportam validação no build. A versão das ferramentas será fixada na implementação autorizada. |
| D014 | Aprovado no escopo | Executar 1.1, build local | O proprietário autorizou a base técnica local. A etapa 1.2 depende de autorização expressa. |
| D015 | Adotado em 1.1 | Node 24.22.3, npm 11.19.1, Astro 7.5.1 e TypeScript 6.0.3 | Usar o npm que acompanha a distribuição oficial do Node escolhido. Fixar as dependências diretas, versionar o lockfile e passar o caminho base pelo CLI do Astro. |
| D016 | Adotado em 1.1 | Ajuste temporário de `css-select` e `css-what` limitado ao SVGO 4.1.0 | Revisar ao atualizar Astro ou SVGO. Retirar o ajuste quando a cadeia padrão incluir a correção e passar na auditoria e na otimização de SVG. [Correções do css-what](https://github.com/fb55/css-what/releases/tag/v8.1.0). |
| D017 | Aprovado no escopo | Iniciar 1.2, CI e hospedagem | Preparar e validar os workflows. A publicação do site tem autorização própria. |
| D018 | Adotado em 1.2 | CI em `main`, publicação manual e ações fixadas por SHA completo | A CI usa permissão de leitura, valida a saída nos dois caminhos base e é obrigatória antes do build de publicação. Só o job de publicação tem permissão para gravar no Pages. |
| D019 | Encerrado por D020 | Definir o repositório de destino | O proprietário criou o repositório e confirmou a visibilidade privada. |
| D020 | Aprovado | Manter `joaopedro67-bit/Dona-Cristina` privado e enviar `main` após autenticação | O proprietário criou o repositório e confirmou o destino. Esta decisão resolve D019. O deploy e a próxima etapa continuam sujeitos a autorização expressa. |
| D021 | Aprovado no escopo | Executar 2.1, exploração de marca | Comparar propostas usando a logo original. Definição e implementação do sistema visual pertencem à 2.2 após escolha e autorização expressa. |
| D022 | Aprovada em D023 | Adotar Caderno da Cristina como direção visual | Creme, vinho e tipografia editorial dialogam com a marca existente. Consulte [design system](docs/DESIGN-SYSTEM.md). |
| D023 | Aprovado | Caderno da Cristina com visual de blog de receitas e execução da etapa 2.2 | O proprietário confirmou a direção e as cores da proposta. Os tokens e componentes são a base para as etapas posteriores. |
| D024 | Adotado em 2.2 | Isolar os exemplos do sistema visual em uma rota de desenvolvimento | A revisão de cartões, fotos ilustrativas e estados pode ocorrer em `/design-system/`. A rota e a imagem de demonstração ficam fora do artefato estático. |

## 12/12/2026

| ID | Estado | Decisão ou questão | Motivo e acompanhamento |
| --- | --- | --- | --- |
| D025 | Aprovado no escopo | Executar 3.1, arquitetura da informação | Planejar a navegação e validar os percursos em protótipo antes de implementar a home na etapa 3.2. |
| D026 | Adotado como base de implementação | Uma categoria principal por receita, três grupos na home e ficha com slug próprio | Manter a navegação inicial curta e oferecer acesso direto à leitura. Páginas de categorias, busca e filtros ficam na fase 5. Consulte [UX.md](docs/UX.md). |
| D027 | Aprovado no escopo | Executar 3.2, página inicial e navegação | Aplicar a direção visual Caderno da Cristina e o mapa da etapa 3.1. |
| D028 | Adotado em 3.2 | Apresentar o caderno enquanto o catálogo está em preparação e isolar os cartões de exemplo em `/previa-inicio/` | A navegação mostra apenas destinos disponíveis e a prévia verifica a organização por grupo antes da fase 4. |
| D029 | Aprovado no escopo | Executar 4.1, catálogo estruturado | Implementar a coleção, a validação e o fluxo editorial. Páginas individuais e lançamento exigem autorização própria. |
| D030 | Adotado em 4.1 | Validar fichas YAML com o esquema da coleção do Astro e checar ID e slug em todos os estados | Manter identificação estável, evitar colisões mesmo em rascunhos e exigir dados completos e evidência editorial para aprovação e publicação. Consulte o [modelo de dados](docs/DATA-MODEL.md). |
| D031 | Adotado em 4.1 | Usar a consulta `getPublishedRecipes()` para os consumidores públicos | O estado `aprovado` registra a revisão e permanece fora da consulta até a liberação expressa para `publicado`. |
| D032 | Aprovado no escopo | Executar 4.2, páginas de receita e preparação do lançamento | Preparar o lote piloto, a navegação e a validação local. O deploy exige autorização própria. |
| D033 | Adotado em 4.2 | Revisar as seis fichas piloto em `/previa-receitas/` e usar `/receitas/<slug>/` para fichas publicadas | O mesmo componente atende os dois percursos. As fichas piloto permanecem em rascunho até haver teste culinário e revisão humana. |
| D034 | Pendente | Confirmar lote e destino antes do primeiro lançamento | Faltam testes de cozinha, fotografias do preparo, liberação editorial, validação do sitemap no destino e confirmação do plano para hospedar mantendo o GitHub privado. Consulte o [plano de publicação](docs/DEPLOYMENT.md). |
| D035 | Adotado em 4.2 | Gerar sitemap somente com origem configurada e catálogo publicado disponível | A home e as fichas indexáveis usam URLs canônicas sob o caminho base. O XML exclui qualquer ficha com `noindex`. |
| D036 | Aprovado | Aplicar a logo oficial no cabeçalho | O proprietário pediu a logo na interface. O Astro usa cópia idêntica do PNG, com variantes de entrega que preservam o desenho. |
| D037 | Adotado em 4.2 | Exibir referências de preparo e imagens geradas na prévia editorial | O proprietário pediu pesquisa de tempos e imagens para as seis fichas. Estimativas e ilustrações ficam identificadas na prévia até a verificação do lote. |
| D038 | Aprovado | Retirar os avisos de prévia e teste da interface das seis fichas e do catálogo local | O proprietário conferiu a experiência e solicitou a retirada dos avisos. A interface identifica os tempos estimados e a origem das imagens. |
| D039 | Aprovado no escopo | Acrescentar receitas com imagens, uma lupa e comentários nas fichas, e preparar o endereço GitHub Pages | O pedido autoriza essas funcionalidades. A visibilidade privada do repositório de código continua como requisito. |
| D040 | Adotado | Começar a busca com um filtro local sem dependências adicionais | O lote tem doze fichas. A busca trata acentos e encontra títulos, descrições, ingredientes e tipos de prato. O índice público usa somente fichas publicadas e indexáveis. |
| D041 | Encerrado por D042 e D043 | Confirmar o destino de publicação e o tipo de comentários | O proprietário autorizou tornar o site público e delegou a escolha técnica. |
| D042 | Aprovado | Publicar o site em repositório público de entrega separado | A entrega contém o artefato estático. A criação pela API recebeu HTTP 403. A ativação depende do login administrativo do GitHub. |
| D043 | Adotado | Usar giscus e GitHub Discussions para comentários e reações | A integração carrega ao abrir a seção. A instalação deve ter acesso apenas ao repositório público de entrega. |
| D044 | Adotado | Permitir fichas publicadas com estimativas apoiadas em fontes | A revisão por referências mantém estimativas e ilustrações identificadas. Dados medidos continuam necessários para o fluxo de preparo observado e para emitir JSON-LD Recipe. |
