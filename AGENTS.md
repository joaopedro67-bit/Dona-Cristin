# Instruções permanentes do Dona Cristina

O repositório é a fonte oficial de continuidade. Use português do Brasil na documentação e no conteúdo. Preserve o trabalho existente e mantenha informações pessoais sensíveis, credenciais e documentos privados fora do Git e da memória.

## Início de cada sessão

1. Leia [AGENTS.md](AGENTS.md).
2. Leia [MEMORY.md](MEMORY.md).
3. Leia [STATUS.md](STATUS.md).
4. Leia [HANDOFF.md](HANDOFF.md).
5. Consulte [ROADMAP.md](ROADMAP.md) e [DECISIONS.md](DECISIONS.md).
6. Verifique o estado do Git e os commits recentes com `git status --short --branch`, `git log -5 --oneline` e a lista de remotos. Quando não houver histórico, registre a condição. Evite imprimir URLs remotas que possam conter segredos.
7. Identifique a etapa em execução e confira se ela foi expressamente autorizada antes de alterar arquivos.
8. Respeite as decisões aprovadas. Para mudá-las, registre a justificativa e obtenha autorização do proprietário.

## Durante o trabalho

- Trabalhe somente na etapa autorizada. Consulte o roadmap para dependências e preserve funcionalidades futuras como propostas até receber autorização.
- Use referências externas para pesquisa conceitual. Crie código, textos e identidade próprios e verifique a licença de cada ativo de terceiros.
- Preserve os originais de [Logo](Logo/README.md). Alterações da marca e a identidade definitiva exigem aprovação.
- Priorize acessibilidade, leitura no celular, desempenho e simplicidade. Acrescente dependências e refatorações apenas com finalidade concreta. Serviços pagos exigem autorização.
- Identifique demonstrações e protótipos como tais. Exclua dados fictícios da publicação e do índice de pesquisa. Mantenha os ativos públicos separados dos originais e arquivos de trabalho.
- Faça commits pequenos, descritivos e restritos à tarefa. Antes de um push autorizado, revise os arquivos, o destino e os metadados do commit.

## Encerramento de cada tarefa

1. Execute as verificações pertinentes e registre o resultado e sua cobertura.
2. Atualize [STATUS.md](STATUS.md).
3. Atualize [HANDOFF.md](HANDOFF.md).
4. Atualize [CHANGELOG.md](CHANGELOG.md).
5. Registre novas decisões em [DECISIONS.md](DECISIONS.md), com data, justificativa e estado.
6. Atualize [MEMORY.md](MEMORY.md) quando houver informações duradouras.
7. Informe os arquivos modificados.
8. Informe erros, riscos, limitações e pendências.
9. Indique a próxima etapa recomendada. Aguarde autorização expressa para iniciá-la.
