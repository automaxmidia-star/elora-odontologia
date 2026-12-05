# Rodada 4 — Sistema visual das especialidades

## Objetivo
Aprofundar a experiência das páginas internas sem apresentar imagens genéricas como fotografias clínicas reais.

## Entregas
- Criado `components/SpecialtyArtwork.tsx`, com seis composições abstratas distintas, uma por área conceitual.
- Aplicadas composições visuais na listagem de especialidades e nas páginas individuais.
- Diferenciação visual por cor, geometria, profundidade e legenda editorial.
- Ajustes responsivos para as composições em desktop, tablet e celular.
- Mantida a nota de que as especialidades e os serviços precisam ser confirmados pela clínica real.

## Decisões de conteúdo e confiança
- As artes são abstratas e não simulam radiografias, procedimentos, resultados ou equipamentos.
- Não foram criados depoimentos, profissionais, credenciais, endereços ou canais de contato fictícios.
- O contato continua sem envio de formulário até que exista um destino real e autorizado para os dados.

## Verificações
- Revisão manual da estrutura de rotas e componentes.
- Verificação de sintaxe TSX pendente de execução com dependências do projeto.
- `npm install` excedeu o tempo limite neste ambiente; build, lint e typecheck completo não puderam ser executados.

## Próxima etapa
- Instalar dependências em ambiente com acesso ao registro npm.
- Executar `npm run typecheck`, `npm run lint` e `npm run build`.
- Fazer QA visual em navegador, com foco em mobile, menu, rolagem cinematográfica e páginas de especialidades.
- Preparar formulário e WhatsApp somente após receber dados reais e autorização.
