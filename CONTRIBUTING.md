# Contribuição

Consulte [AGENTS.md](AGENTS.md), confirme a etapa autorizada e preserve alterações de outras pessoas. Trabalhe em branches com nomes curtos e descritivos quando o fluxo remoto estiver estabelecido.

- Escreva commits pequenos e coesos. O padrão inicial é um prefixo pelo tipo de mudança, seguido por um resumo em português, como `docs: estabelecer a fundação do projeto`.
- Use `UPPER-KEBAB-CASE.md` nos documentos institucionais e `kebab-case` nos nomes de rotas e ativos novos. Preserve as grafias solicitadas de `Logo/` e `Referências/` e o nome dos arquivos originais. Confirme a capitalização de links em ambiente sensível a maiúsculas.
- Use UTF-8, LF e nova linha no fim do arquivo. Aplique as regras de [.editorconfig](.editorconfig) e [.gitattributes](.gitattributes).
- Anexe verificações executadas, limitações e impacto na experiência móvel, quando aplicável. Revise o diff e confira se somente arquivos da etapa entram no commit.
- Use o Node fixado em [.node-version](.node-version) e o npm declarado em [package.json](package.json). Instale com `npm ci`. Atualize e revise o lockfile quando mudar uma dependência. Ao adicionar dependências diretas, use `npm install --save-exact`.
- Aplique `npm run format` aos arquivos da aplicação e workflows quando necessário. Rode `npm run format:check`, `npm run lint`, `npm run check` e os builds pertinentes com `npm run check:preview` antes do commit. A documentação segue as regras do EditorConfig e passa por revisão de links e conteúdo.
- Em alterações de workflow, confira o YAML com actionlint. Ao atualizar uma ação, use o SHA completo do commit oficial e registre a versão do release no comentário correspondente.
