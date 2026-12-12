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
