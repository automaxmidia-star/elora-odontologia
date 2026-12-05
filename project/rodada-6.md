# Rodada 6 — navegação acessível e acabamento de interface

## Objetivo
Aprimorar a navegação global, especialmente no celular, sem adicionar dependências nem inventar dados institucionais.

## Implementado
- Navegação principal passou a identificar a página atual com `aria-current="page"`.
- Menu mobile move o foco para o primeiro link ao abrir.
- Tecla Escape fecha o menu e devolve o foco ao botão de abertura.
- Navegação por Tab fica contida nos links do menu enquanto ele está aberto.
- Rolagem do documento é bloqueada enquanto o menu mobile está aberto e restaurada ao fechar.
- Clique fora do menu fecha a navegação.
- Mudança de rota fecha automaticamente o menu.
- Área rolável do menu limitada à altura disponível em telas menores.
- Estados visuais para link atual e foco preservados.
- Respeito a `prefers-reduced-motion` para transições do menu.

## Arquivos alterados
- `components/Header.tsx`
- `app/globals.css`
- `project/rodada-6.md`
- `project/qa.md`

## QA
- Revisão estática do componente e das regras CSS realizada.
- `npm install --no-audit --no-fund` tentou executar, mas excedeu o tempo limite deste ambiente.
- Typecheck, lint, build e teste em navegador continuam pendentes por ausência de dependências instaladas.
- Nenhuma publicação, push ou alteração no Netlify/GitHub foi realizada.

## Pendências
- Validar foco, teclado, clique externo e rolagem em navegador real.
- Executar `npm ci`, `npm run typecheck`, `npm run lint` e `npm run build` em ambiente com acesso ao registro npm.
- Revisar contraste e navegação em dispositivos reais.
