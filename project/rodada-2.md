# ÉLORA — evolução, rodada 2

## Objetivo
Aprimorar a narrativa visual com o primeiro ativo fotográfico original do projeto e refinar a camada de acessibilidade e acabamento sem introduzir dependências que o ambiente não conseguiu instalar.

## Implementado
- Imagem original conceitual de recepção em `public/images/elora-reception.webp` (1536 × 1024; WebP; aproximadamente 174 KB).
- Substituição da composição abstrata da seção “Um espaço para acolher” por fotografia conceitual de arquitetura e recepção.
- `alt` descritivo e tamanhos responsivos na imagem via `next/image`.
- GSAP e `@gsap/react` adicionados como dependências declaradas.
- `Reveal` migrado para GSAP + ScrollTrigger, com `useGSAP`, escopo local e limpeza automática.
- Storytelling principal migrado do cálculo manual por scroll para timeline/tween com ScrollTrigger e `scrub`, mantendo texto HTML acessível.
- `gsap.matchMedia()` usado para separar movimento normal e movimento reduzido.
- Tratamento de contraste sobre a imagem para manter legibilidade do rótulo.
- Estados de foco visível para links, botões e itens de FAQ.
- Ajuste de `scroll-padding-top` e respeito a `prefers-reduced-motion` para rolagem suave.
- Refinamento de comportamento da imagem em telas menores.

## Decisões e limites
- A imagem é conceitual, não representa a instalação real de uma clínica.
- Não foram usados mockups de interface gerados por IA como imagens do site.
- Não foram inventados canais de contato, profissionais, depoimentos ou equipamentos.
- GSAP/ScrollTrigger e `@gsap/react` foram adicionados ao código e ao `package.json`, mas a instalação real das dependências não concluiu no ambiente. Portanto, a integração ainda precisa de build e teste no navegador.
- O vídeo cinematográfico de 4–6 segundos e os frames A/B continuam pendentes; esta rodada não os simula como concluídos.

## QA desta rodada
- Arquivo WebP criado e dimensões/peso conferidos.
- Referência da imagem na Home conferida.
- CSS e TSX alterados por inspeção estática.
- Build, lint, typecheck e teste em navegador ainda não executados: dependências do projeto não estão instaladas neste ambiente e a tentativa de instalação npm expirou.

## Estado
Implementado no código-fonte, mas não validado por build nem em navegador. Não publicar antes de executar `npm install`, `npm run typecheck`, `npm run lint` e `npm run build`, além dos testes responsivos.
