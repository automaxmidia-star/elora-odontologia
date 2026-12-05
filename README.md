# ÉLORA Odontologia — site completo

Projeto institucional conceitual em **Next.js 15 + React 19 + TypeScript**.

## Começar

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Publicar

Leia [`DEPLOY.md`](./DEPLOY.md) para publicar na Vercel ou em outra hospedagem compatível com Next.js.

## Estrutura

- `app/` — páginas, metadados, sitemap, robots e estilos.
- `components/` — cabeçalho responsivo e animações de entrada.
- `public/` — imagens e ícone do site.
- `project/` — briefing, estratégia, mapa de páginas, conteúdo, direção visual, SEO, premissas e QA.
- `.env.example` — variável de ambiente necessária para configurar o domínio.

## Comandos

- `npm run dev` — desenvolvimento local.
- `npm run build` — compilação de produção.
- `npm run start` — servidor de produção.
- `npm run lint` — análise estática.
- `npm run typecheck` — verificação de tipos TypeScript.

## Estado do projeto

O site foi estruturado para implantação em hospedagem compatível com Next.js. O build e a instalação das dependências precisam ser executados no ambiente de publicação, pois o ambiente de preparação não conseguiu acessar o registro npm. Veja `project/qa.md` e `DEPLOY.md`.

**Atenção:** a ÉLORA está tratada como marca conceitual. Confirme todos os dados reais da clínica antes de publicar como negócio em operação.


## Evolução visual — rodada 1
A rodada 1 refinou o sistema visual, o menu, o rodapé, a home, as páginas de especialidades, SEO e FAQ. A seção de storytelling usa transformações gráficas CSS sincronizadas à rolagem; a versão de vídeo cinematográfico A/B continua pendente de produção dos ativos e validação.

Antes de publicar, execute `npm install`, `npm run typecheck`, `npm run lint` e `npm run build`. A instalação não foi validada neste ambiente por indisponibilidade de DNS no registro npm.


## Evolução — rodada 2

Esta versão adiciona uma fotografia conceitual de recepção otimizada em WebP à seção de acolhimento e refina foco de teclado, rolagem e responsividade. Consulte `project/rodada-2.md` e `project/qa.md` para o registro de alterações e pendências. O projeto ainda requer instalação de dependências e validação real de build e navegador.

A rodada 2 declara GSAP e `@gsap/react` e integra ScrollTrigger aos reveals e ao storytelling de rolagem. A instalação e a validação de build ainda estão pendentes por indisponibilidade de acesso ao registro npm no ambiente de edição.


## Evolução — rodada 3
A Home recebeu uma cena arquitetônica conceitual otimizada em WebP e movimento de câmera vinculado à rolagem. Consulte `project/rodada-3.md` para escopo, limitações e estado de QA. A implementação ainda precisa de instalação de dependências, build e teste em navegador antes de publicação.

## Evolução — rodada 8
A rodada 8 adiciona estados de carregamento e recuperação de erro, reforça o comportamento do menu em mudanças de viewport, valida o formato do número brasileiro de WhatsApp e corrige títulos de metadados. A instalação das dependências excedeu o limite do ambiente; typecheck, lint, build e QA visual continuam pendentes. Consulte `project/rodada-8.md` e `project/qa.md`.

## Auditoria estática rápida

Sem precisar instalar as dependências do Next.js, execute:

```bash
npm run audit:static
```

O comando verifica referências estáticas de rotas internas, imagens locais e arquivos essenciais. Ele complementa, mas não substitui, `npm run typecheck`, `npm run lint`, `npm run build` ou testes em navegador.

## Evolução — rodada 10
A rodada 10 adiciona cabeçalhos HTTP básicos de segurança na configuração da Netlify e um script de auditoria estática reproduzível. Consulte `project/rodada-10.md` e `project/qa.md`. Build, lint, typecheck e QA visual continuam pendentes.

## Evolução — rodada 11
A rodada 11 amplia a auditoria estática para rotas do sitemap, atributos alternativos de imagens, landmarks, link de salto, idioma, foco visível e movimento reduzido. O verificador encontrou e corrigiu o destino ausente do link de salto na tela de carregamento. Consulte `project/rodada-11.md` e `project/qa.md`. Typecheck, lint, build e QA visual real continuam pendentes.
