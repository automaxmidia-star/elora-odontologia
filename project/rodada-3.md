# ÉLORA — evolução, rodada 3

## Objetivo
Avançar a narrativa visual da Home, substituindo a composição inteiramente abstrata da seção sticky por uma fotografia arquitetônica original e uma animação de câmera vinculada à rolagem.

## Implementado
- Novo ativo visual conceitual `public/images/elora-cinematic-story.webp`, derivado de imagem original criada para o projeto.
- Arquivo otimizado em WebP (1536 × 1024; aproximadamente 93 KB).
- `ScrollStory` agora utiliza `next/image` com `fill`, `sizes="100vw"` e prioridade de carregamento.
- Movimento de câmera com escala e deslocamento vertical vinculados ao progresso da seção via GSAP/ScrollTrigger.
- Sobreposição em gradiente para manter legibilidade do texto sobre a imagem.
- Ajustes específicos para telas menores.
- Fallback de movimento reduzido mantido; a imagem continua visível sem depender da animação.
- Elementos gráficos abstratos existentes permanecem como camadas decorativas complementares.

## Limites
- O ativo é conceitual e não representa uma clínica real.
- Esta implementação é uma cena estática com movimento de câmera controlado pelo scroll; não é um vídeo de 4–6 segundos nem uma sequência de frames de vídeo.
- GSAP/ScrollTrigger permanecem declarados em `package.json`, mas a instalação não foi concluída neste ambiente.
- Nenhum deploy, push ou alteração em GitHub/Netlify foi realizado.

## QA
- [x] Arquivo de imagem existe, dimensões conferidas e otimização WebP verificada.
- [x] Referência do ativo no componente conferida.
- [x] Importação e marcação JSX revisadas estaticamente.
- [x] CSS da cena e fallback `prefers-reduced-motion` revisados.
- [x] `package.json` continua válido.
- [ ] `npm install` — tentativa expirou por indisponibilidade de rede.
- [ ] `npm run typecheck`, `npm run lint` e `npm run build` — bloqueados pela ausência das dependências.
- [ ] Teste visual em navegador desktop, tablet e mobile — pendente.
- [ ] Verificação de scroll para frente e para trás em navegador — pendente.

## Estado
Rodada 3 implementada no código-fonte, mas ainda não validada por build nem por navegador. Não publicar antes dos testes pendentes.
