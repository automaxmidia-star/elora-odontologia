# Direção visual — ÉLORA

## Conceito aprovado
“A luz de um novo sorriso”: luxo silencioso, arquitetura orgânica, luz natural, materiais translúcidos e acolhimento com precisão contemporânea.

## Paleta aplicada
- Creme: `#F5F1E8`
- Branco quente: `#FCFBF8`
- Verde névoa: `#E5E8DD`
- Verde sálvia: `#71816D`
- Verde profundo: `#293A30`

## Tipografia
Direção editorial com serifada elegante em títulos e sans-serif legível em interface e textos. A implementação atual usa pilhas de fontes locais do sistema (`Iowan Old Style`, `Baskerville`, `Palatino Linotype`, `Avenir Next`, `Avenir`, `Segoe UI`) para evitar dependência de fontes remotas durante o build. A incorporação de arquivos licenciados Cormorant Garamond e Manrope pode ser feita quando os arquivos forem fornecidos/obtidos.

## Princípios
1. Sofisticação silenciosa, sem excesso decorativo.
2. Tecnologia apresentada com humanidade, sem imagens clínicas frias.
3. Narrativa visual integrada ao conteúdo HTML, nunca substituindo navegação ou informação.
4. Contraste, foco visível, navegação por teclado e alvos de toque confortáveis.

## Movimento
Intensidade 3/4. O hero mantém uma abertura estável; a seção Scroll Story implementa uma composição abstrata scrubbed pela rolagem com `requestAnimationFrame`, transformações de compositor e fallback de `prefers-reduced-motion`. As outras seções usam revelações por IntersectionObserver e microinterações CSS. Não há vídeo de fundo nesta iteração: o efeito é uma transformação gráfica original em CSS, leve e sem download adicional.

## Imagens
A imagem existente é abstrata/conceitual e não deve ser tratada como fotografia documental de uma clínica real. A produção de ativos fotográficos individuais permanece pendente.
