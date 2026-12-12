# Publicação e hospedagem

Estratégia aprovada na etapa 0.2, com documentação oficial consultada em 11/12/2026. O GitHub Pages é a primeira opção para o lançamento editorial gratuito. O destino real e a autorização para publicar serão definidos na etapa correspondente.

## GitHub Pages e caminho base

| Tipo de site | Domínio padrão ilustrativo | Configuração proposta |
| --- | --- | --- |
| Projeto | `https://<conta>.github.io/<repositorio>/` | `site` com a origem HTTPS e `base` com `/<repositorio>` |
| Usuário ou organização | `https://<conta>.github.io/` | Repositório `<conta>.github.io` e base na raiz |

Confirmar o destino real e a visibilidade antes de configurar publicação. O GitHub Free oferece Pages para repositórios públicos. O artefato será público e a visibilidade dos fontes deve ser decidida considerando arquivos, direitos e histórico. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages). [Astro no Pages](https://docs.astro.build/en/guides/deploy/github/).

## Sequência aprovada no roadmap

- **1.1:** validar build e navegação local em raiz e sob prefixo de teste. A confirmação da conta e do repositório pode ocorrer depois do build local.
- **1.2:** configurar CI quando houver destino real, validar o artefato e deixar o deploy pronto para acionamento autorizado. Verificar o caminho público e o HTTPS após uma publicação autorizada.
- **4.2:** propor a primeira publicação editorial depois da revisão de design, conteúdo, direitos, privacidade e finalidade do serviço. Se o lançamento exigir uma operação comercial incompatível com o Pages, reavaliar a hospedagem antes de publicar.

## Workflow proposto

1. Configurar build reproduzível em GitHub Actions com a versão de Node escolhida, lockfile e verificações de formatação, lint, tipos e conteúdo.
2. Rodar prévia do resultado com o caminho base real. Verificar links internos, fragmentos, imagens, CSS, fontes, URLs canônicas e sitemap.
3. Gerar e validar o `404.html` na raiz do artefato. Verificar o status HTTP 404 e os links de recuperação no subdiretório.
4. Configurar jobs de build e deploy separados, com permissões mínimas. O job de deploy usa o ambiente `github-pages`, `pages: write` e `id-token: write`. Ativar publicação só com autorização. Enviar apenas a saída do build.
5. Validar HTTPS, ausência de conteúdo misto, visualização móvel e endereço final. Registrar o commit e a execução. Em caso de regressão, reverter o commit ou republicar artefato aprovado e repetir a validação.

[Workflows do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages). [HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https). [404 personalizada](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site).

## Limites e uso comercial

O GitHub recomenda até 1 GB para o repositório-fonte e limita a 1 GB o site publicado, com limite brando de 100 GB mensais de transferência. O deploy expira após 10 minutos. Existe limite brando de 10 builds por hora, com exceção para workflows personalizados de GitHub Actions. O serviço também pode aplicar limitação de requisições. O Pages restringe uso como hospedagem gratuita para negócio on-line, e-commerce e sites voltados principalmente a transações comerciais ou SaaS comercial. Avaliar o modelo da operação antes de habilitar monetização ou transações. [Limites oficiais do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

Se o uso se tornar incompatível, a primeira alternativa para testar é publicar a saída estática via Cloudflare Workers Static Assets, após confirmar que o plano e os termos cobrem o caso comercial. Se a operação exigir serviços dinâmicos ou garantias contratuais, avaliar hospedagem com plano comercial explícito e orçamento aprovado. [Limites e cobrança de ativos estáticos](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/). [Termos da Cloudflare](https://www.cloudflare.com/terms/).

## Migração para domínio próprio

Centralizar a configuração de origem e base. Ao migrar, validar DNS e HTTPS, atualizar links e metadados, publicar sitemap novo e testar o comportamento das URLs antigas. Quando houver controle sobre a origem anterior, preservar caminhos e redirecionamentos permanentes para suas equivalentes. Confirmar o comportamento real do host antes de contar com redirecionamentos.
