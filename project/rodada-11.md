# Rodada 11 — auditoria ampliada de acessibilidade e rotas

## Implementado
- Auditoria estática ampliada sem dependências externas: agora verifica referências de navegação interna, rotas declaradas no sitemap, imagens locais, atributo `alt` em componentes `Image`, landmarks `main`, link de salto, idioma do documento, foco visível, preferência por movimento reduzido e presença dos cabeçalhos de segurança na configuração Netlify.
- A auditoria encontrou um caso real: a tela de carregamento não tinha o destino `id="conteudo"` usado pelo link de salto do layout.
- Corrigido o landmark principal da tela de carregamento para receber `id="conteudo"`, preservando a navegação por teclado durante estados de carregamento.
- O verificador passou a reconhecer segmentos dinâmicos de rotas do App Router, além de rotas estáticas.

## Verificações executadas
- `npm run audit:static`: aprovado, sem inconsistências nas verificações cobertas.
- 30 referências de navegação interna verificadas.
- 12 rotas do sitemap verificadas.
- 3 referências de imagens locais verificadas.
- 3 componentes `Image` verificados quanto a `alt`.
- 10 landmarks `main` verificados quanto ao destino do link de salto.
- `node --check scripts/audit-project.mjs`: executado separadamente.
- JSON do `package.json`, TOML da Netlify e estrutura básica do CSS: verificados separadamente.

## Não executado / pendente
- Instalação npm e execução de Next.js, React, GSAP e ferramentas de desenvolvimento.
- Typecheck completo, ESLint e build de produção.
- Testes de navegador com teclado, leitor de tela e tamanhos de viewport reais.
- Confirmação dos cabeçalhos HTTP no domínio publicado.
- Nenhum deploy, push ou alteração no GitHub/Netlify foi realizado.

## Estado
A rodada 11 melhora a auditoria automatizada e corrige um problema concreto de navegação por salto na tela de carregamento. **Não aprovada para produção**: validação com dependências e QA real de navegador ainda são necessários.
