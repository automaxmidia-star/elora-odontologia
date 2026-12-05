# QA e estado da entrega — rodada de evolução 1

## Implementado nesta rodada (ainda não validado em navegador)
- Direção visual refinada com paleta creme, branco quente, verde névoa, sálvia e verde profundo.
- Hierarquia editorial com serifada/sans-serif em pilhas locais, sem dependência de fontes remotas.
- Hero com imagem convertida de PNG para WebP: 1536 × 1024, aproximadamente 47 KB.
- Nova seção de storytelling gráfico com progresso controlado pela rolagem via `requestAnimationFrame` e transforms; conteúdo textual permanece no HTML.
- Fallback `prefers-reduced-motion` para a seção de storytelling.
- Menu mobile refinado, rótulo acessível, estado expandido e fechamento com Escape.
- Rodapé ampliado e navegação atualizada.
- Nova rota `/faq` com respostas institucionais que deixam explícito o caráter demonstrativo do projeto.
- Páginas de especialidades com textos introdutórios individualizados e nota de validação profissional.
- Metadata e canonical por página; Open Graph e Twitter card globais.
- Sitemap inclui `/faq`; `robots.txt` aponta para sitemap do domínio Netlify configurado.
- Home apresenta as seis especialidades candidatas.

## Verificações estáticas realizadas
- Estrutura de rotas e arquivos conferida.
- `package.json` e `project/brief.json` validados como JSON.
- CSS conferido por contagem balanceada de chaves e parênteses.
- Arquivo WebP gerado e tamanho verificado.
- Não foram adicionados dados reais fictícios, depoimentos, profissionais, registros, endereço ou telefone.

## Testes bloqueados / não executados
- `npm install` falhou por indisponibilidade de DNS para `registry.npmjs.org` (`EAI_AGAIN`).
- `npm install --offline` também não foi possível porque as dependências não estão no cache local.
- `npm run typecheck`, `npm run lint` e `npm run build` ainda não puderam ser executados com as dependências reais do Next.js/React.
- Não foi realizado teste visual em navegador nem em dispositivos reais.
- Não foi testada a versão publicada no Netlify nesta rodada.

## Limitações e pendências
- A seção de storytelling atual é uma transformação gráfica original em CSS controlada pela rolagem; não é um vídeo de frame A para frame B. Para concluir a versão de vídeo prevista na skill Scroll Cinema, ainda é necessário gerar e validar os frames e o vídeo de 4–6 segundos, além de adicionar o binding de vídeo com loader e fallback.
- GSAP/ScrollTrigger não foram adicionados nesta rodada porque o ambiente não conseguiu acessar o registro npm. As interações implementadas são CSS e `requestAnimationFrame`, sem nova dependência.
- Arquivos de fontes licenciados não estão incluídos; são usadas pilhas locais do sistema.
- Imagens fotográficas individuais para ambiente, equipe e contexto humano continuam pendentes. A imagem existente é abstrata e conceitual.
- WhatsApp, telefone, e-mail, endereço, horários, agenda e formulário continuam sem integração por falta de dados e destino autorizados.
- Confirmar a disponibilidade real das seis especialidades antes de publicar como clínica.
- Revisar conteúdo clínico e política de privacidade com responsáveis habilitados.

## Estado
Rodada 1 de evolução implementada no código-fonte. **Não considerar pronta para produção nem publicar antes de instalar dependências, executar build/lint/typecheck e validar visualmente em desktop, tablet e mobile.**


## Rodada 2 — atualizações
- [x] Fotografia conceitual original de recepção adicionada e otimizada em WebP.
- [x] Imagem aplicada à seção de acolhimento com texto alternativo.
- [x] Foco visível refinado para navegação por teclado.
- [x] Respeito a movimento reduzido mantido e rolagem suave desativada nesse modo.
- [x] GSAP e `@gsap/react` declarados em `package.json`.
- [x] Componentes `Reveal` e `ScrollStory` integrados a GSAP/ScrollTrigger com escopo e cleanup via `useGSAP`.
- [ ] Integração GSAP ainda não executada: dependências não puderam ser instaladas neste ambiente.
- [ ] Build, lint e typecheck (dependências não instaladas; tentativa npm expirou).
- [ ] Verificação visual desktop/tablet/mobile em navegador.
- [ ] Validar GSAP/ScrollTrigger em build e navegador; vídeo Scroll Cinema final continua pendente.


## Rodada 3 — atualizações
- [x] Cena sticky atualizada com fotografia arquitetônica conceitual original.
- [x] Movimento de câmera GSAP/ScrollTrigger vinculado à rolagem, no código.
- [x] Overlay para legibilidade e ajustes mobile.
- [x] Fallback para movimento reduzido preservado.
- [ ] Dependências GSAP não instaladas: tentativa de npm install expirou.
- [ ] Build, lint, typecheck e validação visual continuam pendentes.


## Rodada 4
- [x] Sistema visual abstrato para as seis páginas de especialidades implementado.
- [x] Responsividade das artes incluída.
- [x] Conteúdo mantém aviso de validação profissional e de disponibilidade dos serviços.
- [ ] Instalação das dependências.
- [ ] Typecheck completo.
- [ ] Lint.
- [ ] Build de produção.
- [ ] QA visual em navegador real.

## Rodada 5 — contato e conversão responsável
- [x] Página de contato reconstruída com hierarquia editorial e layout responsivo.
- [x] Componente de pedido de contato com validação de nome, assunto e mensagem opcional.
- [x] WhatsApp configurável por variável de ambiente; sem número, nenhum dado é coletado e o canal aparece como pendente.
- [x] Aviso de privacidade e confirmação explícita do usuário antes de abrir o WhatsApp.
- [x] JSON-LD FAQPage baseado no conteúdo visível.
- [x] `.env.example` atualizado sem inserir número real.
- [ ] Typecheck e build: dependências ausentes (`next`, `react` e tipos não instalados).
- [ ] Lint e testes de interação em navegador.
- [ ] Conferência visual em desktop, tablet e mobile.

## Rodada 6 — navegação acessível
- [x] Link da página atual identificado com `aria-current`.
- [x] Menu mobile com Escape, restauração de foco, contenção de Tab e bloqueio de rolagem.
- [x] Fechamento por clique externo e mudança de rota.
- [x] Ajustes de altura e rolagem para viewport mobile.
- [ ] Teste real de teclado e leitor de tela.
- [ ] Typecheck, lint e build: instalação de dependências excedeu o tempo limite.
- [ ] Teste visual desktop/tablet/mobile.

## Rodada 7 — acabamento de interação e acessibilidade
- [x] Corrigido `aria-hidden` na navegação: não esconder o menu desktop da árvore de acessibilidade.
- [x] Reforçados focos visíveis e alvos de toque.
- [x] Ajustados estados de interação, links e preferências de movimento reduzido.
- [ ] Teste real com teclado e leitor de tela.
- [ ] Typecheck, lint e build: dependências ainda indisponíveis no ambiente.
- [ ] QA visual desktop/tablet/mobile.

## Rodada 8 — resiliência e validação de contato
- [x] Tela de carregamento com estado acessível e identidade visual.
- [x] Tela de erro com ação de nova tentativa.
- [x] Fechamento do menu mobile ao ampliar a viewport para desktop.
- [x] Validação do formato brasileiro do número WhatsApp antes de habilitar o canal.
- [x] Ajuste dos títulos SEO de Contato e FAQ para respeitar o template global.
- [x] Integridade do ZIP e verificações estáticas básicas.
- [ ] Instalação de dependências: tentativa excedeu 90 segundos.
- [ ] Typecheck, lint e build: não executados porque `node_modules` não está disponível.
- [ ] QA visual e funcional em navegador e dispositivos reais.
- [ ] Teste com leitor de tela.

**Estado geral:** rodada 8 implementada; não considerar pronta para produção até concluir os itens pendentes.

## Rodada 9 — transparência e estabilização
- [x] Aviso de privacidade corrigido para descrever o comportamento condicional do formulário WhatsApp.
- [x] Explicado que os dados são usados para preparar mensagem no WhatsApp, com revisão antes do envio, e que o site não mantém armazenamento próprio.
- [x] FAQ atualizada para não pressupor que WhatsApp estará sempre desativado.
- [x] Link para aviso de privacidade incluído junto ao formulário habilitado.
- [x] README atualizado com comando `npm run typecheck`.
- [x] Verificação estática de JSON, balanceamento CSS, referências de imagens e rotas internas: zero erros encontrados.
- [ ] `npm install`: excedeu 180 segundos.
- [ ] Typecheck completo: dependências de Next.js/React ausentes; TypeScript global isolado não substitui o ambiente do projeto.
- [ ] ESLint: indisponível sem instalação das dependências.
- [ ] Build: não executado.
- [ ] QA visual/funcional em navegador e leitor de tela.

**Estado geral após rodada 9:** melhorias de transparência implementadas; não aprovada para produção até concluir testes com dependências instaladas e QA real.

## Rodada 10 — segurança básica e auditoria reproduzível
- [x] Cabeçalhos HTTP básicos configurados em `netlify.toml` (nosniff, frame deny, referrer policy e permissions policy).
- [x] Script independente de dependências `scripts/audit-project.mjs` criado para verificar rotas internas, imagens locais e arquivos essenciais.
- [x] Comando `npm run audit:static` adicionado.
- [ ] Confirmar cabeçalhos HTTP no domínio publicado após deploy autorizado.
- [ ] `npm install`, typecheck, ESLint e build: continuam pendentes por indisponibilidade do registro npm no ambiente.
- [ ] QA visual e funcional em navegador real.

**Estado geral após rodada 10:** hardening e verificação estática reproduzível implementados; não aprovada para produção até concluir build e QA real.

## Rodada 11 — auditoria ampliada de acessibilidade e rotas
- [x] Auditoria estática ampliada para referências internas, sitemap, imagens locais, atributos `alt`, landmarks `main`, link de salto, idioma, foco visível, movimento reduzido e cabeçalhos configurados.
- [x] Detectado e corrigido destino ausente do link de salto na tela `loading.tsx` (`id="conteudo"`).
- [x] Verificação de rotas dinâmicas do App Router adicionada ao script.
- [x] `npm run audit:static`: aprovado; 30 referências internas, 12 rotas de sitemap, 3 imagens locais, 3 componentes Image e 10 landmarks main verificados.
- [ ] Instalação npm, typecheck, ESLint e build: continuam pendentes por falta de dependências instaladas e indisponibilidade de acesso ao registro npm.
- [ ] QA visual/funcional em navegador, teste real com teclado e leitor de tela.
- [ ] Confirmar cabeçalhos HTTP na hospedagem após deploy autorizado.

**Estado geral após rodada 11:** auditoria estática ampliada aprovada e um problema de navegação corrigido; site ainda não aprovado para produção.
