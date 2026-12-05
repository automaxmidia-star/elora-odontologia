# Rodada 9 — auditoria de transparência e estabilização

## Implementado
- Revisado o aviso de privacidade para não afirmar incorretamente que não existe formulário ativo: o canal pode ser habilitado por variável de ambiente.
- Explicado que o site não armazena mensagens, mas prepara um texto com os dados digitados e abre o WhatsApp para revisão e envio voluntário.
- Incluído alerta para não enviar dados sensíveis ou detalhes clínicos desnecessários pelo canal demonstrativo.
- Atualizada a resposta da FAQ sobre contato para contemplar o cenário em que o WhatsApp esteja habilitado.
- Incluído link para o aviso de privacidade junto ao formulário ativo.
- Documentado no README o comando `npm run typecheck` já disponível no `package.json`.

## Auditoria técnica e verificações
- ZIP da rodada 8 extraído e integridade confirmada (`unzip -t`).
- Verificação estática adicional: JSONs de configuração válidos, chaves/parênteses do CSS balanceados, referências locais de imagens existentes e rotas internas principais mapeadas (zero erros encontrados).
- `tsc --noEmit` foi tentado com TypeScript global, mas falhou por ausência dos módulos `next`, `react` e dos tipos JSX; o resultado não representa um diagnóstico válido do código com dependências instaladas.
- Versões locais identificadas: Node.js 22.16.0 e npm 10.9.2.
- Tentativa de `npm install --ignore-scripts --no-audit --no-fund` excedeu 180 segundos; não foi possível instalar dependências.
- TypeScript global disponível (5.8.3), mas o projeto não tem as dependências e tipos de Next.js/React instalados; uma verificação completa não pode ser considerada válida sem essas dependências.
- ESLint não está disponível globalmente e não foi instalado localmente.
- Build de produção não executado por ausência das dependências.
- Nenhum teste visual ou de interação em navegador foi executado nesta rodada.
- Nenhuma publicação ou alteração remota foi realizada.

## Pendências
- Executar `npm install`, `npm run typecheck`, `npm run lint` e `npm run build` em ambiente com acesso ao registro npm.
- Fazer QA visual e funcional em desktop, tablet e mobile, incluindo teclado, leitor de tela, navegação e formulário com/sem WhatsApp configurado.
- Completar e validar a política de privacidade com os dados e práticas reais da clínica antes de produção.
- Confirmar informações institucionais, profissionais, especialidades e canais oficiais.

## Estado
Rodada 9 implementada e empacotada após auditoria estática e correção de transparência. **Não aprovada para produção**: instalação, typecheck completo, lint, build e QA em navegador continuam pendentes.
