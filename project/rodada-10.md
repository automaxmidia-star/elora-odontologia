# Rodada 10 — segurança básica e auditoria reproduzível

## Implementado
- Adicionados cabeçalhos HTTP de segurança na configuração Netlify: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` e `Permissions-Policy`.
- Mantida a configuração de build Next.js (`npm run build`) e publicação (`.next`), compatível com o runtime Next.js da Netlify.
- Criado `scripts/audit-project.mjs`, verificador estático sem dependências externas para conferir referências de rotas internas, imagens locais e arquivos essenciais.
- Adicionado o comando `npm run audit:static` para permitir que a auditoria seja repetida em qualquer computador com Node.js.

## Verificações executadas nesta rodada
- Auditoria estática executada localmente com Node.js, sem instalar pacotes npm.
- Integridade do ZIP anterior conferida antes da edição.
- O build, typecheck e ESLint continuam dependendo da instalação de Next.js, React e ferramentas do projeto; não foram declarados como aprovados.
- Não foi feito teste visual em navegador nem deploy.

## Pendências
- Executar `npm install`, `npm run audit:static`, `npm run typecheck`, `npm run lint` e `npm run build` em ambiente com acesso ao npm.
- Confirmar que os cabeçalhos estão efetivamente presentes nas respostas do domínio Netlify após deploy autorizado.
- QA funcional e visual em desktop, tablet e mobile.

## Estado
Implementada uma camada de cabeçalhos de segurança e uma auditoria estática repetível. **Ainda não aprovada para produção**: build, lint, typecheck e validação do deploy permanecem pendentes.
