# Rodada 5 — contato, conversão responsável e dados estruturados

## Objetivo
Evoluir a página de contato para uma experiência editorial mais completa e preparar uma integração de WhatsApp configurável, sem inventar número, canal, destino de leads ou prometer envio quando não existe configuração.

## Implementado
- Página `/contato` reconstruída com hierarquia editorial, apresentação do processo e bloco de informações institucionais pendentes.
- Componente `ContactRequest` com campos mínimos (nome, assunto e mensagem opcional), validação básica e limite de caracteres.
- Integração condicional com `NEXT_PUBLIC_WHATSAPP_NUMBER`: quando configurado, a pessoa revisa a mensagem no WhatsApp antes de enviar; sem número configurado, aparece um aviso explícito e nenhum dado é coletado.
- Mensagem de privacidade do formulário esclarece que os dados não são armazenados pelo site e que o envio depende de confirmação no WhatsApp.
- Estilos responsivos para desktop e mobile, com foco visível e estados de formulário.
- JSON-LD `FAQPage` gerado a partir das mesmas perguntas e respostas visíveis na página `/faq`.
- `.env.example` documenta a variável de WhatsApp sem inserir dados reais.

## Decisões e limites
- Não existe número de WhatsApp confirmado; portanto, a integração permanece inativa por padrão.
- O formulário não envia dados para servidor, CRM, webhook ou e-mail.
- O site continua sendo um projeto demonstrativo; a política de privacidade final depende de dados do controlador e revisão jurídica.
- Nenhum dado de paciente, informação clínica sensível, depoimento ou alegação profissional foi adicionado.

## Arquivos alterados/criados
- `app/contato/page.tsx`
- `components/ContactRequest.tsx` (novo)
- `app/globals.css`
- `app/faq/page.tsx`
- `.env.example`
- `project/rodada-5.md`
- `project/qa.md`

## QA
- JSON de `package.json` validado.
- CSS com contagem balanceada de chaves.
- Tentativa de `tsc --noEmit` bloqueada pela ausência das dependências `next`, `react` e respectivas tipagens (node_modules não está instalado). Os erros observados são consequência direta da ausência desses módulos e não permitem concluir typecheck.
- Build, lint, navegação visual e testes em navegador não executados.
