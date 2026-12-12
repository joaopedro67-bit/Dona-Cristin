# Desempenho

## Referência e medição

Avaliar LCP de até 2,5 s, INP de até 200 ms e CLS de até 0,1 no 75º percentil, separando celular e desktop onde houver dados de campo disponíveis. Sem amostra suficiente, registrar medições de laboratório como linha de base e indicar suas limitações. Definir orçamentos de bytes por tipo de página depois do primeiro build. [Web Vitals](https://web.dev/articles/vitals).

## Proposta técnica

- Gerar HTML estático, restringir hidratação e carregar pesquisa apenas onde fizer sentido.
- Usar imagens responsivas com dimensões declaradas, formatos eficientes e carregamento adiado abaixo da dobra. Priorizar a mídia principal quando ela for determinante para o LCP.
- Limitar pesos e famílias tipográficas. Preferir fontes do sistema ou arquivos permitidos e otimizados, com comportamento de troca definido.
- Medir página inicial, página de receita, categorias e busca em perfil móvel representativo. Registrar versão, dispositivo, condições e causas de regressões.
