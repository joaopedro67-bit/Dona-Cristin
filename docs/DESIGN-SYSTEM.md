# Identidade visual e design system

## Observação do logotipo existente

O original é um PNG RGBA de 2068 × 760 px, com proporção aproximada de 2,72:1. Combina um retrato ilustrado em moldura oval, lettering de aparência manual, contorno vinho e áreas creme e terracota. A composição pede um cabeçalho com espaço horizontal e margem de respiro. As propostas usam o logotipo completo, em escala proporcional, sobre uma superfície clara. O arquivo original permanece intacto na [pasta de marca](../Logo/README.md).

## Direções propostas na etapa 2.1

| Direção | Tipografia e aplicação | Fotografia a explorar |
| --- | --- | --- |
| **Caderno da Cristina** | Títulos em Georgia, textos e controles em fonte do sistema. Fundo creme, ação vinho e títulos editoriais de leitura imediata. No cabeçalho largo, o logotipo fica à esquerda. Nas telas estreitas, título e categorias se empilham. | Luz natural lateral, fundo quente discreto e detalhe do ponto ou da textura do prato. |
| **Mesa brasileira** | Títulos em Palatino, com Georgia ou serifada como alternativas. Verde oliva escuro nas chamadas e fundo palha nas categorias. Logotipo centralizado em uma faixa clara. As categorias em linha passam a uma coluna no celular. | Composição com ingredientes, louças e utensílios que ajudem a situar o prato, com indicação editorial de sua origem quando verificada. |
| **Cozinha cotidiana** | Títulos, textos e controles em `system-ui`, com petróleo nas ações e fundo neutro. Cabeçalho compacto e hierarquia voltada à leitura dos ingredientes e do modo de preparo. | Enquadramentos neutros e próximos que mostrem o resultado e esclareçam um passo quando necessário. |

**Recomendação técnica.** Caderno da Cristina. O creme e o vinho dialogam diretamente com o original, enquanto a fonte do sistema mantém os controles e o texto corrido simples de ler. Antes de definir a densidade da ficha de receita, comparar a hierarquia de leitura ilustrada pela Cozinha cotidiana.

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

## O que depende de aprovação

- Escolher a direção de marca e ratificar as cores e fontes antes de formalizar tokens.
- Na etapa 2.2, definir espaçamentos, iconografia, componentes e estados de foco, erro e carregamento. Conferir contraste no HTML real de cada componente.
- Confirmar a autorização para colocar a logo em ativos públicos e avaliar favicon e versão para fundos escuros. Qualquer recorte, simplificação, recoloração ou versão derivada exige aval do proprietário.
- Validar as direções de fotografia com imagens próprias ou licenciadas, com recortes móveis e créditos.
