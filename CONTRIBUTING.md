# Contribuição

Consulte [AGENTS.md](AGENTS.md), confirme a etapa autorizada e preserve alterações de outras pessoas. Trabalhe em branches com nomes curtos e descritivos quando o fluxo remoto estiver estabelecido.

- Escreva commits pequenos e coesos. O padrão inicial é um prefixo pelo tipo de mudança, seguido por um resumo em português, como `docs: estabelecer a fundação do projeto`.
- Use `UPPER-KEBAB-CASE.md` nos documentos institucionais e `kebab-case` nos nomes de rotas e ativos novos. Preserve as grafias solicitadas de `Logo/` e `Referências/` e o nome dos arquivos originais. Confirme a capitalização de links em ambiente sensível a maiúsculas.
- Use UTF-8, LF e nova linha no fim do arquivo. Aplique as regras de [.editorconfig](.editorconfig) e [.gitattributes](.gitattributes).
- Anexe verificações executadas, limitações e impacto na experiência móvel, quando aplicável. Revise o diff e confira se somente arquivos da etapa entram no commit.
- Na fase 1, propor lint com regras essenciais, formatação reproduzível, versão LTS do Node compatível com a ferramenta escolhida e um único gerenciador com lockfile versionado. O CI deve instalar pelo lockfile e executar os mesmos comandos de qualidade locais. Avaliar ESLint com suporte a Astro e TypeScript e Prettier com o plugin oficial do ecossistema Astro antes de adicionar dependências.
