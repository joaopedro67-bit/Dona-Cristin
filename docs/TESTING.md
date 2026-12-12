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
