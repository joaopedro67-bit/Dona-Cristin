# Memória do projeto

## Diretrizes aprovadas pelo proprietário

- Criar uma plataforma brasileira de receitas e gastronomia com identidade, código, imagens e conteúdo próprios ou devidamente licenciados.
- Manter continuidade e histórico no repositório. Trabalhar uma etapa por vez mediante autorização expressa.
- Adotar GitHub para versionamento e planejar GitHub Pages gratuito em `github.io` para o início, sujeito às regras de uso do serviço.
- Priorizar custo inicial zero, desempenho, SEO, acessibilidade, leitura no celular, manutenção simples e portabilidade.
- Evitar backend complexo, banco remoto, autenticação e APIs pagas no início. Exigir autorização para serviços pagos.
- Preservar o logotipo original fornecido. Submeter a identidade visual definitiva à aprovação do proprietário.
- Trabalhar com conteúdo original e revisão humana. Tempos, avaliações, dados nutricionais, alergênicos e alegações editoriais exigem comprovação para publicação.
- Tratar a memória como potencialmente pública. Guardar segredos, dados pessoais sensíveis e documentos privados em locais apropriados fora do repositório.
- O plano da 0.2 aprovado pelo proprietário prevê Astro estático com TypeScript, navegação para celular e primeira entrega editorial gratuita com seis receitas revisadas em três grupos. Busca e filtros pertencem à fase 5. Consultar [produto](docs/PRODUCT.md) e [roadmap](ROADMAP.md).
- A base local da 1.1 usa o Node fixado em [.node-version](.node-version) e o npm que acompanha a distribuição oficial. Use o lockfile e mantenha o caminho base configurável pela opção `--base` do Astro.
- A CI valida o build na raiz e em subdiretório. A publicação no Pages tem acionamento manual, usa a origem e a base informadas pelo GitHub e depende de autorização do proprietário. Consulte [o guia de operação](docs/DEPLOYMENT.md).
- O repositório de código é `joaopedro67-bit/Dona-Cristina`. O proprietário autorizou o site público. O destino planejado é um repositório público separado para o artefato e os comentários.
- O proprietário aprovou Caderno da Cristina como direção visual de blog de receitas, com creme e vinho, títulos em Georgia e texto em fonte do sistema. Consulte o [design system](docs/DESIGN-SYSTEM.md) para aplicar a identidade aprovada.
- A navegação inicial organiza as receitas em três grupos na home e usa uma ficha por slug. A [arquitetura da informação](docs/UX.md) registra os rótulos, os destinos relativos à base e a classificação editorial.

## Convenções de implementação

- O [vocabulário de categorias](src/data/recipe-categories.ts) registra os identificadores usados pelos cartões e pelas âncoras da home. Os cartões ilustrativos ficam nas prévias de desenvolvimento. O catálogo deve alimentar a home quando houver fichas liberadas com destinos disponíveis.
- As fichas YAML usam IDs permanentes e slugs únicos em todos os estados. A [consulta pública do catálogo](src/lib/recipe-catalog.ts) seleciona apenas `publicado`. A revisão humana e a liberação do proprietário continuam necessárias. Consulte o [modelo de dados](docs/DATA-MODEL.md) e o [fluxo editorial](docs/CONTENT-STRATEGY.md).
- A prévia editorial de desenvolvimento usa `/previa-receitas/`. As rotas em `/receitas/<slug>/` e os cartões da home usam a mesma consulta de fichas publicadas. O SEO usa a origem configurada no build e as prévias ficam fora do artefato público.
- A aplicação da logo oficial no cabeçalho foi autorizada. A cópia usada na interface fica em [src/assets/](src/assets/), com o original preservado em [Logo/](Logo/README.md).
- Fichas publicadas com revisão por referências usam estimativas com fontes e identificam imagens ilustrativas. Fichas com preparo observado podem usar dados medidos e fotografias do prato. O JSON-LD Recipe exige esse segundo caso.
- A lupa do cabeçalho abre a busca em português. A rota editorial `/previa-busca/` consulta as fichas em revisão e a rota pública `/busca/` consulta apenas fichas publicadas e indexáveis.
- Os comentários usam GitHub Discussions com giscus no repositório de entrega. A seção carrega o serviço após interação e vincula as conversas pelo identificador permanente da receita.

## Convenção de estado

**Aprovado** significa autorizado pelo proprietário. **Proposta** indica algo recomendado para avaliação. **Hipótese** indica algo a testar. **Pendente** indica ausência de evidência, definição ou autorização. **Verificado** descreve uma observação com evidência e escopo. Convenções operacionais adotadas para executar a documentação constam separadamente em [DECISIONS.md](DECISIONS.md).
