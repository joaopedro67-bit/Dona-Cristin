# Identidade visual e design system

## Observação do logotipo existente

O original é um PNG RGBA de 2068 × 760 px, com proporção aproximada de 2,72:1. Combina um retrato ilustrado em moldura oval, lettering de aparência manual, contorno vinho e áreas creme e terracota. A composição pede um cabeçalho com espaço horizontal e margem de respiro. As propostas usam o logotipo completo, em escala proporcional, sobre uma superfície clara. O arquivo original permanece intacto na [pasta de marca](../Logo/README.md).

## Direções propostas na etapa 2.1

| Direção | Tipografia e aplicação | Fotografia a explorar |
| --- | --- | --- |
| **Caderno da Cristina** | Títulos em Georgia, textos e controles em fonte do sistema. Fundo creme, ação vinho e títulos editoriais de leitura imediata. No cabeçalho largo, o logotipo fica à esquerda. Nas telas estreitas, título e categorias se empilham. | Luz natural lateral, fundo quente discreto e detalhe do ponto ou da textura do prato. |
| **Mesa brasileira** | Títulos em Palatino, com Georgia ou serifada como alternativas. Verde oliva escuro nas chamadas e fundo palha nas categorias. Logotipo centralizado em uma faixa clara. As categorias em linha passam a uma coluna no celular. | Composição com ingredientes, louças e utensílios que ajudem a situar o prato, com indicação editorial de sua origem quando verificada. |
| **Cozinha cotidiana** | Títulos, textos e controles em `system-ui`, com petróleo nas ações e fundo neutro. Cabeçalho compacto e hierarquia voltada à leitura dos ingredientes e do modo de preparo. | Enquadramentos neutros e próximos que mostrem o resultado e esclareçam um passo quando necessário. |

**Direção aprovada na etapa 2.2.** Caderno da Cristina, com aparência de blog de receitas. O creme e o vinho dialogam com o original. Georgia dá destaque aos títulos e o texto corrido usa a fonte do sistema.

As três direções são propostas de estudo em modo claro. Os exemplos ilustram cabeçalho, entrada por categorias e leitura culinária. Horários de preparo, avaliações e conteúdo de receita ficam reservados ao catálogo editorial revisado.

### Cores por função

| Direção | Fundo | Superfície e texto sobre ação | Texto | Texto secundário | Ação | Foco sobre fundo claro | Linha de controle |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Caderno da Cristina | `#FAF0E2` | `#FFF9F0` | `#2B1A15` | `#6B4C3E` | `#75211F` | `#952C25` | `#8C6958` |
| Mesa brasileira | `#F4EDD9` | `#FFF9EB` | `#29251A` | `#565440` | `#304A34` | `#793A26` | `#817451` |
| Cozinha cotidiana | `#F3F1EC` | `#FFFCF8` | `#202626` | `#536061` | `#27434A` | `#8B3428` | `#687878` |

### Contraste dos pares propostos

Para texto regular, a referência WCAG 2.2 AA é **4,5:1**. Para limites e indicadores visuais que identificam controles, a referência é **3:1** contra a cor adjacente. Nos pares que usam fundo ou superfície, a tabela informa o menor valor medido. Calculei a luminância relativa sRGB e arredondei apenas para exibição. [Contraste de texto](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). [Contraste de componentes](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

| Direção | Texto sobre fundos claros | Texto secundário | Texto sobre ação | Foco sobre fundo claro | Linha sobre fundo claro |
| --- | --- | --- | --- | --- | --- |
| Caderno da Cristina | 14,77:1 | 6,83:1 | 10,06:1 | 6,99:1 | 4,36:1 |
| Mesa brasileira | 13,07:1 | 6,56:1 | 9,28:1 | 7,34:1 | 3,95:1 |
| Cozinha cotidiana | 13,61:1 | 5,79:1 | 10,33:1 | 7,10:1 | 4,09:1 |

Na faixa verde da Mesa brasileira, o indicador de foco usa a cor clara da superfície, com contraste de 9,28:1. Em outras superfícies, use o par aprovado para o fundo adjacente. A legibilidade do logotipo é avaliada visualmente, pois a WCAG isenta o texto que faz parte da marca desse critério.

### Prova em navegador

As três direções foram testadas em larguras de viewport de 320, 375 e 1024 px, sem rolagem horizontal nas amostras. O logotipo foi exibido com 172 px nos dois cenários móveis e 224 px no cenário largo. Os links de exemplo e a abertura do modo de preparo foram verificados por teclado.

Na comparação visual a 172 px, o fundo escuro `#231B17` reduziu a legibilidade da palavra “Dona” e dos traços em vinho. Para aplicações escuras futuras, a proposta inicial é usar uma superfície clara atrás da marca original. A necessidade de uma versão específica para fundo escuro será avaliada com o proprietário.

## Sistema visual da etapa 2.2

- Os [tokens CSS](../src/styles/tokens.css) reúnem a paleta aprovada, a escala de espaçamento de 4 a 48 px na raiz padrão e a largura de leitura de 66 caracteres. As margens internas variam de 16 a 48 px. A grade editorial da amostra passa para uma coluna em telas de até 48 rem.
- O [cartão de receita](../src/components/recipe-card.astro) aceita título, categoria, descrição, destino e uma imagem opcional. O título usa nível 3 por padrão e nível 4 dentro dos grupos de receitas da home. Quando a foto estiver presente, forneça texto alternativo e dimensões. A ordem visual segue a ordem do HTML, e o link do título é o ponto de interação do cartão.
- A [seção de receita](../src/components/recipe-section.astro) identifica ingredientes ou preparo pelo título e admite listas semânticas. As listas ordenadas mantêm a sequência de preparo. A [página individual](../src/components/recipe-page.astro) usa títulos de nível 2 para essas seções e deixa cada uma focável pelo atalho correspondente.
- Os [estilos base](../src/styles/base.css) oferecem ação principal, foco visível, botão desabilitado e aviso com título e corpo. Ações, títulos clicáveis de cartão e atalhos da ficha têm altura mínima de 44 px na raiz padrão. Para carregamento, use um rótulo explícito e sinalize o estado com `aria-busy`. Para erro inserido dinamicamente, use uma região anunciável de acordo com a interação. A prévia mostra estados estáticos.
- Em componentes futuros, usar ícones de traço simples acompanhados de texto ou nome acessível. Setas, sucesso e erro devem ter significado compreensível pela estrutura, pelo rótulo ou pela forma. A primeira versão usa os marcadores semânticos do HTML.

## Prévia local

Execute `npm run dev` e abra `/design-system/` na origem mostrada no terminal. A [prévia](../src/previews/design-system.astro) apresenta um cartão com fotografia, ingredientes, preparo e estados de interface. A rota é registrada somente em desenvolvimento. O verificador do build exige resposta 404 para essa rota na saída estática.

A [foto de demonstração](../src/previews/assets/bolo-de-fuba-demonstracao.webp) foi criada com ImageGen integrado e otimizada para WebP. O texto alternativo descreve a imagem e a legenda identifica sua origem ilustrativa. Use a foto como referência de luz e enquadramento. As receitas publicáveis precisam de imagens e preparos revisados.

<details>
<summary>Prompt da foto de demonstração</summary>

> Use case: photorealistic-natural. Asset type: single editorial food photo for a private Brazilian recipe blog component preview. Subject: a round Brazilian bolo de fubá with a sun-yellow cornmeal crumb and one visibly cut slice on a plain cream ceramic plate, on a light warm linen table. Landscape image, around 4:3, camera at three-quarter angle, cake centred with comfortable margins for responsive cropping. Soft window light from the left, realistic porous crumb, matte surfaces, a restrained warm ivory and terracotta background. Looks like a genuinely homemade unglazed cake. Frame only the plate, cake and one neutral linen napkin. No text, logos, people, hands, frosting, flowers, watermark or decorative props.

</details>

## Página inicial

A [home](../src/components/home-page.astro) aplica as cores e a tipografia do caderno ao cabeçalho, à capa e à seção editorial. Em telas estreitas, o texto antecede a fotografia em uma única coluna. O [layout](../src/layouts/document.astro) oferece um atalho visível ao receber foco para pular ao conteúdo quando há cabeçalho.

O [cabeçalho](../src/components/site-header.astro) mostra a logo oficial completa sobre a superfície creme. A imagem usa variantes WebP para telas normais e de alta densidade, com proporção original. Os cartões da prévia usam imagens em proporção 4:3. As fichas posicionam a imagem após a introdução em telas estreitas.

## Pendências visuais

- Avaliar favicon e aplicação em fundos escuros. Qualquer recorte, simplificação ou recoloração do desenho exige aval do proprietário.
- Validar a direção fotográfica com imagens próprias ou licenciadas, incluindo recortes móveis e créditos.
