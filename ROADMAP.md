# Roadmap

O proprietário aprovou o plano na etapa 0.2. As dependências indicam pré-requisitos técnicos e editoriais. Cada nova etapa exige autorização expressa.

| Etapa | Objetivo | Dependências | Critério de conclusão | Entregável |
| --- | --- | --- | --- | --- |
| **0.1 — Fundação e contexto** | Organizar memória, pesquisa e propostas | Solicitação do proprietário | Documentos completos, links conferidos e commit preparado | Fundação versionável |
| **0.2 — Validar o plano** | Definir recorte inicial, arquitetura e sequência de entregas | 0.1 e autorização expressa | Alternativas e pendências revisadas, com registro das decisões aprovadas | Escopo inicial e decisões consolidadas |
| **1.1 — Build local** | Criar a base estática e o padrão técnico | 0.2 e arquitetura aprovada | Instalação reproduzível, lint, formatação, tipos e build local em raiz e subdiretório | Projeto mínimo, documentação de execução e lockfile |
| **1.2 — CI e hospedagem** | Preparar a entrega ao GitHub Pages | 1.1, remoto real e termos atendidos | CI e artefato aprovados, com 404, links e ativos testados em prévia. Publicação e HTTPS são verificados após autorização | Workflows, artefato estático e guia de operação |
| **2.1 — Exploração de marca** | Usar o original para explorar identidade e opções para celular | Análise do PNG e autorização sobre ativos | Alternativas legíveis e contraste medido para a revisão | Propostas de identidade e aplicações |
| **2.2 — Design system** | Formalizar os elementos visuais selecionados | 2.1 e aprovação visual | Tokens e estados revistos em mobile, desktop e teclado | Tokens e componentes reutilizáveis |
| **3.1 — Arquitetura da informação** | Mapear primeira navegação, grupos editoriais e caminhos de descoberta | 0.2 e proposta de UX | Jornada, taxonomia inicial e rótulos revisados em celular e desktop | Mapa de navegação, taxonomia inicial e fluxos |
| **3.2 — Página inicial** | Construir a página inicial e navegação | 1.1, 2.2 e 3.1 | Navegação responsiva e por teclado, sem links de produto vazios | Página inicial e layouts |
| **4.1 — Catálogo estruturado** | Implementar validação e fluxo editorial | 1.1, 3.1 e modelo de dados aprovado | IDs e slugs únicos, status editorial validado e rascunhos excluídos da saída pública | Coleção, esquema e processo editorial |
| **4.2 — Páginas de receita e lançamento** | Validar a navegação da home para as receitas e propor o lançamento editorial | 1.2, 3.2 e 4.1. Publicação exige autorização expressa | Todas as receitas piloto revisadas, links e experiência móvel validados. Após publicação autorizada, HTTPS e URLs conferidos | Páginas individuais e lote editorial apto à publicação |
| **5.1 — Busca estática** | Escolher e integrar uma solução de pesquisa | 4.2 e corpus inicial | Relevância em português, índice restrito a conteúdo elegível e uso móvel verificados | Busca e relatório comparativo |
| **5.2 — Categorias e filtros** | Organizar categorias e refinar resultados | 4.1, 4.2 e 5.1 | Combinações de filtros, estados vazios e navegação por teclado testados | Páginas de categorias e filtros |
| **6.1 — Medidas e porções** | Apoiar conversões e ajuste de rendimento | 4.1 e regras culinárias validadas | Frações, arredondamento e medidas dependentes do ingrediente cobertos | Conversor e ajuste de porções |
| **6.2 — Apoio ao preparo** | Oferecer modo interativo, temporizador e lista de compras | 4.2, 6.1 e recorte aprovado | Fluxo acessível, retorno do temporizador e limpeza da lista verificados | Ferramentas liberadas no recorte aprovado |
| **7.1 — Favoritos locais** | Guardar escolhas no dispositivo | 4.2 e revisão de privacidade | Adição, remoção, recarga e armazenamento indisponível testados | Favoritos locais |
| **7.2 — Preferências** | Aplicar preferências aprovadas e oferecer restauração | 7.1 e 2.2 | Persistência, limpeza e acessibilidade verificadas | Preferências locais e controles |
| **8.1 — Conteúdo editorial** | Organizar guias, coleções e sugestões de refeições | 4.2 e capacidade editorial confirmada | Conteúdo, autoria, licenças e links revisados | Guias e coleções piloto |
| **8.2 — Expansão do catálogo** | Ampliar receitas econômicas e regionais com curadoria | 8.1 e demanda validada | Lotes revisados, com origem e representação regional registradas | Catálogo ampliado e pauta revisada |
| **9.1 — SEO avançado** | Diagnosticar indexação e descoberta | 1.2 e páginas públicas | Sitemaps, canônicas, Recipe e Search Console revisados | Auditoria de indexação e correções |
| **9.2 — Desempenho em produção** | Medir Core Web Vitals e tratar regressões | 9.1 e tráfego ou medição de laboratório | Métricas registradas por modelo de página, com cobertura e causas explícitas | Relatório e melhorias verificadas |
| **10.1 — Auditoria de qualidade** | Rever acessibilidade, segurança, conteúdo e compatibilidade | Etapas entregues e ambiente de validação | Auditoria manual e automatizada, com problemas classificados | Relatório consolidado e backlog |
| **10.2 — Correções e regressões** | Corrigir os problemas prioritários | 10.1 | Correções retestadas e exceções registradas com responsável | Versão auditada e evidências |
| **11.1 — Avaliar novas capacidades** | Investigar planejamento semanal, substituições e outros pedidos | Sinais de uso e 10.2 | Valor, risco, privacidade e custo avaliados | Propostas priorizadas para aprovação |
| **11.2 — Validar evolução técnica** | Testar necessidades de CMS, APIs, banco ou nova hospedagem | 11.1 e caso de uso aprovado | Prova de conceito reversível e plano de migração avaliados | Decisão de evolução e plano de implementação |
