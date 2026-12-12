# Experiência de uso

## Arquitetura da informação da primeira versão

O percurso atende quem cozinha em casa e consulta o Dona Cristina no celular. A entrada é a página inicial ou, quando o conteúdo estiver publicado e indexado, um link externo para uma receita.

```mermaid
flowchart TD
    home["Início"]
    recipes["Receitas na página inicial"]
    main["Pratos principais"]
    sides["Acompanhamentos"]
    desserts["Sobremesas"]
    recipe["Página da receita"]
    ingredients["Ingredientes"]
    method["Modo de preparo"]
    outside["Link externo após publicação"]
    home --> recipes
    recipes --> main
    recipes --> sides
    recipes --> desserts
    main --> recipe
    sides --> recipe
    desserts --> recipe
    outside --> recipe
    recipe --> ingredients
    recipe --> method
    recipe -->|Todas as receitas| recipes
```

### Navegação e destinos

Todos os caminhos abaixo são relativos à base do Astro. Em um host com subdiretório, preservar o prefixo também nos links entre páginas. Uma âncora leva a uma seção da página existente.

| Rótulo ou entrada | Destino relativo à base | Quando exibir |
| --- | --- | --- |
| Dona Cristina | `/` | O logotipo oficial leva ao início e tem nome acessível. |
| Receitas | `/#receitas` | Quando houver ao menos uma receita disponível. Agrupar os cartões por tipo de prato na home. |
| Pratos principais, Acompanhamentos, Sobremesas | `/#pratos-principais`, `/#acompanhamentos`, `/#sobremesas` | Exibir somente grupos com receitas disponíveis. |
| Título da receita | `/receitas/<slug>/` | Quando a ficha correspondente estiver liberada. A primeira entrega de páginas individuais está na fase 4. |
| Ingredientes, Modo de preparo | `#ingredientes`, `#modo-de-preparo` | Atalhos no topo da ficha, antes das instruções. |
| Todas as receitas | `/#receitas` | Retorno explícito da ficha ao catálogo inicial. |
| Voltar ao início | `/` | Recuperação na página 404 existente. |
| Buscar receitas | `/busca/` | Lupa no cabeçalho. A busca encontra nomes, ingredientes e tipos de prato com ou sem acento. |
| Páginas de categoria e filtros | Fase 5.2 | Inserir na navegação quando houver conteúdo e destinos operacionais. |

A página inicial apresenta o caderno e leva à seção **As primeiras receitas estão em preparação** enquanto o catálogo está vazio. O cabeçalho oferece **Pular para o conteúdo** antes da navegação principal. Quando a página recebe cartões com destinos disponíveis, a chamada principal leva à seção **Receitas** e os atalhos aparecem somente para os grupos preenchidos.

A rota `/previa-inicio/` demonstra a navegação com cartões de exemplo. A rota `/previa-receitas/` usa as fichas piloto em revisão e abre as páginas individuais em uma prévia de desenvolvimento. As fichas liberadas aparecem na home e em `/receitas/<slug>/`.

O catálogo de desenvolvimento usa `/previa-busca/` para consultar as fichas em revisão. A busca pública conserva a consulta em `?q=`, prioriza ocorrências no título e anuncia a quantidade de resultados. O HTML mantém a lista de receitas navegável com JavaScript desativado.

### Taxonomia inicial

Os três tipos de prato foram aprovados no [recorte de produto](PRODUCT.md). Cada receita tem uma categoria principal. A classificação considera o papel que o prato cumpre na refeição conforme o texto editorial.

| Rótulo | Identificador | O que entra |
| --- | --- | --- |
| Pratos principais | `pratos-principais` | Preparações apresentadas como a parte central da refeição. |
| Acompanhamentos | `acompanhamentos` | Guarnições e preparações apresentadas para acompanhar outro prato. |
| Sobremesas | `sobremesas` | Doces e preparações apresentadas como sobremesa, incluindo bolos doces do recorte inicial. |

Se uma preparação servir a mais de um contexto, mantenha a categoria coerente com a apresentação da ficha. As seis receitas piloto podem começar com duas em cada grupo, sujeito à revisão editorial. Ocasião, região e técnica são eixos de descoberta a avaliar conforme o catálogo crescer. Subcategorias exigem vínculo com uma categoria principal e podem ser omitidas nas fichas iniciais. Consulte o [modelo de dados](DATA-MODEL.md).

### Fluxos das páginas de receita

1. **Quem entra pelo início.** Aciona **Receitas**, escolhe um tipo de prato ou percorre os cartões e abre uma receita pelo título. Os cabeçalhos dos grupos seguem a mesma ordem dos atalhos.
2. **Quem chega por um link externo.** Encontra o título e o resumo da receita, então escolhe **Ingredientes** ou **Modo de preparo**. O conteúdo essencial e os atalhos funcionam com links HTML nativos.
3. **Quem quer continuar explorando.** Usa **Todas as receitas** para voltar à seção de receitas da home. Se abriu um endereço indisponível, usa **Voltar ao início** na 404.

### Critérios de navegação

- Usar o início da marca e **Receitas** na navegação principal. Manter o menu visível e permitir quebra de linha em vez de esconder um único destino em menu recolhível.
- Nomear as regiões de navegação pelo propósito, como **Principal**, **Tipos de prato** e **Seções da receita**. Preservar a ordem de leitura e o foco visível e incluir **Pular para o conteúdo** quando houver navegação repetida.
- Usar títulos focáveis por fragmento quando necessário, com `tabindex="-1"`, e manter os atalhos e links de retorno acessíveis por teclado.
- Na etapa de implementação, revisar rótulos em desktop e celular e testar o conteúdo em zoom e com leitor de tela. Em testes com pessoas, observar se completam a tarefa, quais rótulos geram hesitação e como voltam ao catálogo.
