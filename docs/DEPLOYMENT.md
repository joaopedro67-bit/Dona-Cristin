# Publicação e hospedagem

Estratégia aprovada na etapa 0.2, com documentação oficial consultada em 11/12/2026. O GitHub Pages é a primeira opção para o lançamento editorial gratuito. O destino real e a autorização para publicar serão definidos na etapa correspondente.

## GitHub Pages e caminho base

| Tipo de site | Domínio padrão ilustrativo | Configuração proposta |
| --- | --- | --- |
| Projeto | `https://<conta>.github.io/<repositorio>/` | `site` com a origem HTTPS e `base` com `/<repositorio>` |
| Usuário ou organização | `https://<conta>.github.io/` | Repositório `<conta>.github.io` e base na raiz |

Confirmar o destino real e a visibilidade antes de configurar publicação. O GitHub Free oferece Pages para repositórios públicos. O artefato será público e a visibilidade dos fontes deve ser decidida considerando arquivos, direitos e histórico. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages). [Astro no Pages](https://docs.astro.build/en/guides/deploy/github/).

O repositório `joaopedro67-bit/Dona-Cristina` deve permanecer privado. Isso permite versionamento e CI. A hospedagem desse repositório privado pelo GitHub Pages requer um plano GitHub elegível. Qualquer decisão futura sobre hospedagem ou custo depende de autorização do proprietário. [Disponibilidade do GitHub Pages por plano](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#who-can-use-this-feature).

## Sequência aprovada no roadmap

- **1.1:** validar build e navegação local em raiz e sob prefixo de teste. A confirmação da conta e do repositório pode ocorrer depois do build local.
- **1.2:** configurar CI quando houver destino real, validar o artefato e deixar o deploy pronto para acionamento autorizado. Verificar o caminho público e o HTTPS após uma publicação autorizada.
- **4.2:** propor a primeira publicação editorial depois da revisão de design, conteúdo, direitos, privacidade e finalidade do serviço. Se o lançamento exigir uma operação comercial incompatível com o Pages, reavaliar a hospedagem antes de publicar.

## Preparação de lançamento da etapa 4.2

O lote usa revisão editorial e ativos com direitos registrados. As fichas baseadas em referências mostram tempos estimados e identificam imagens ilustrativas. A relação de testes para substituir estimativas por medidas está no [fluxo editorial](CONTENT-STRATEGY.md). Após a liberação do lote, validar o sitemap, as canônicas e as imagens com a origem confirmada.

Mantenha o repositório privado. A primeira opção continua sendo GitHub Pages se o plano atual da conta já aceitar Pages para repositórios privados. Caso o plano não ofereça essa opção, avaliar o envio manual do artefato estático para Cloudflare Workers Static Assets, com custos e termos verificados antes da escolha. [Disponibilidade do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#who-can-use-this-feature). [Ativos estáticos do Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/).

Em 12/12/2026, uma consulta autenticada confirmou que o repositório continua privado e o Pages está inativo. A API de Pages respondeu HTTP 403 por falta de permissão do token atual. A conta e o destino precisam liberar Pages antes de verificar uma URL pública. Se o plano for Free, a opção com GitHub Pages é um repositório público separado com somente o artefato estático revisado, sujeito à escolha do proprietário. [Permissões da API do GitHub Pages](https://docs.github.com/en/rest/pages/pages).

## Destino público autorizado

O proprietário autorizou tornar o site público em 12/12/2026. O destino escolhido é um repositório de entrega separado, com o nome planejado `joaopedro67-bit/Dona-Cristina-Site`. O repositório de código, o histórico de trabalho e os rascunhos permanecem no ambiente privado. A tentativa de criar o repositório pelo token atual recebeu HTTP 403. O navegador abriu a página de login do GitHub.

Após a autenticação do proprietário, criar o projeto de entrega e confirmar nome, visibilidade e caminho base. Publicar apenas o conteúdo de `dist/` no repositório de entrega. Para publicação a partir da raiz de uma branch, manter `.nojekyll` no artefato, como já prevê a pasta `public/`. Essa configuração preserva os arquivos de `_astro/`. Verificar o HTTPS, a lupa, o sitemap, as imagens e a 404 no endereço que o Pages retornar. [Criar um site do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

## Configuração dos comentários

Ativar GitHub Discussions no repositório de entrega, instalar o giscus apenas nesse repositório e criar uma categoria de comentários de receitas. Obter os valores pelo configurador oficial e passá-los ao build como `PUBLIC_GISCUS_REPO`, `PUBLIC_GISCUS_REPO_ID`, `PUBLIC_GISCUS_CATEGORY` e `PUBLIC_GISCUS_CATEGORY_ID`. São identificadores da integração e devem conter somente os valores públicos necessários. O identificador permanente da receita liga a ficha à discussão. A ficha envia a primeira solicitação ao giscus ao abrir **Comentários e elogios**. [Configurar o giscus](https://giscus.app/).

## Workflows da etapa 1.2

- [CI](../.github/workflows/ci.yml) roda em push para `main`, pull requests para `main` e acionamento manual. Instala as dependências pelo lockfile e verifica formatação, lint, tipos, build e prévia nas bases `/` e `/validacao-local/`.
- [Publicação](../.github/workflows/pages.yml) tem acionamento manual em `main`. Reutiliza a CI e consulta o GitHub Pages para obter a origem e o caminho base reais. Usa esses valores no build, valida a prévia e envia somente `dist/`. O job de publicação usa o ambiente `github-pages`, com `pages: write` e `id-token: write`.
- O [verificador da prévia](../scripts/check-preview.mjs) confere a home, a 404, o CSS, a navegação das fichas publicadas e a correspondência entre o sitemap e as canônicas indexáveis. Também verifica os arquivos e o isolamento das rotas de desenvolvimento.

## Operação no GitHub

1. Confirmar a conta ou organização, o nome e a visibilidade do repositório. Verificar se `main` é a branch padrão e se Actions está habilitado. Após o primeiro push autorizado, conferir a execução da CI no commit enviado.
2. Em **Settings → Pages → Build and deployment**, selecionar **GitHub Actions** como origem para permitir o workflow personalizado. Confirmar que o modelo de uso atende aos termos. A CI funciona independentemente dessa seleção.
3. Com autorização de publicação, executar **Publicar no GitHub Pages** a partir de `main`. O workflow usa o caminho retornado pelo GitHub. A URL final aparece na execução de deploy.
4. Depois do deploy autorizado, verificar HTTPS, a página inicial, uma URL inexistente com HTTP 404 e o link de retorno no domínio final. Registrar o commit e a execução. Em caso de regressão, preparar uma reversão e repetir a validação antes de publicar a correção.

[Workflows do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages). [HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https). [404 personalizada](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site).

## Limites e uso comercial

O GitHub recomenda até 1 GB para o repositório-fonte e limita a 1 GB o site publicado, com limite brando de 100 GB mensais de transferência. O deploy expira após 10 minutos. Existe limite brando de 10 builds por hora, com exceção para workflows personalizados de GitHub Actions. O serviço também pode aplicar limitação de requisições. O Pages restringe uso como hospedagem gratuita para negócio on-line, e-commerce e sites voltados principalmente a transações comerciais ou SaaS comercial. Avaliar o modelo da operação antes de habilitar monetização ou transações. [Limites oficiais do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

Se o uso se tornar incompatível, a primeira alternativa para testar é publicar a saída estática via Cloudflare Workers Static Assets, após confirmar que o plano e os termos cobrem o caso comercial. Se a operação exigir serviços dinâmicos ou garantias contratuais, avaliar hospedagem com plano comercial explícito e orçamento aprovado. [Limites e cobrança de ativos estáticos](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/). [Termos da Cloudflare](https://www.cloudflare.com/terms/).

## Migração para domínio próprio

Centralizar a configuração de origem e base. Ao migrar, validar DNS e HTTPS, atualizar links e metadados, publicar sitemap novo e testar o comportamento das URLs antigas. Quando houver controle sobre a origem anterior, preservar caminhos e redirecionamentos permanentes para suas equivalentes. Confirmar o comportamento real do host antes de contar com redirecionamentos.
