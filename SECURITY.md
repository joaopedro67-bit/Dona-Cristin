# Segurança

- Mantenha senhas, tokens, chaves privadas e dados pessoais sensíveis fora do Git, da documentação pública, de logs e dos artefatos de publicação. `.gitignore` auxilia a revisão, e arquivos já rastreados exigem tratamento próprio.
- Considere público todo valor injetado em HTML, JavaScript, CSS, mapas de código e arquivos estáticos. Use GitHub Secrets para credenciais necessárias em tarefas de CI, com permissões mínimas e sem repasse ao frontend.
- Antes de um push, examine o diff e os metadados do commit. Antes de um deploy, verifique conteúdo, dependências, permissões do workflow e composição do artefato.
- Use lockfile e revisão de atualizações quando houver dependências. Priorize correções conforme impacto e exposição. Proponha alertas de dependências na configuração do GitHub.
- Em caso de vazamento, revogue ou rotacione a credencial, investigue os locais afetados e coordene eventual limpeza de histórico com o proprietário. Consulte [privacidade](docs/PRIVACY.md) para incidentes com dados pessoais.

## Relato de vulnerabilidades

Compartilhe o relato por canal privado do projeto. Inclua escopo, efeito observado e passos mínimos para triagem, omitindo segredos e dados pessoais. O canal oficial será definido com o repositório GitHub. Até lá, encaminhe a questão ao proprietário pelo canal privado já utilizado para o projeto. A triagem deve registrar impacto, prioridade, responsável e evidências, e combinar eventual divulgação depois da correção.
