# Rodada 8 — resiliência, navegação e conversão responsável

## Implementado
- Criada uma tela de carregamento (`app/loading.tsx`) com identidade visual ÉLORA, estado `aria-busy`, anúncio acessível e animação discreta.
- Criada uma tela de recuperação de erro (`app/error.tsx`) com ação funcional para tentar renderizar a rota novamente.
- O menu mobile agora fecha ao redimensionar a janela para desktop, restaurando o fluxo normal de rolagem pelo cleanup do efeito.
- O canal WhatsApp só é considerado configurado quando o número corresponde ao formato brasileiro internacional (55 + DDD + número, 12 ou 13 dígitos). Números ausentes ou incompletos mantêm o estado de canal pendente e não habilitam coleta/envio.
- Atualizado o comentário de configuração em `.env.example` para documentar o formato esperado.
- Corrigidos títulos de metadados em Contato e FAQ para evitar repetição da marca causada pelo template global de títulos.

## Verificações realizadas
- ZIP da rodada 7 extraído com sucesso e integridade conferida antes das alterações.
- `package.json` e `project/brief.json` analisados como JSON válido.
- CSS global conferido por contagem de chaves e parênteses balanceados.
- Arquivos novos e componentes alterados conferidos após edição.
- ZIP da rodada 8 conferido com `unzip -t` após geração.

## Testes não executados
- `npm install --ignore-scripts --no-audit --no-fund` excedeu o limite de 90 segundos neste ambiente.
- Por ausência de `node_modules`, `npm run typecheck`, `npm run lint` e `npm run build` não foram executados.
- Não houve QA visual em navegador, teste com leitor de tela ou dispositivos físicos.
- Nenhuma publicação no GitHub ou Netlify foi realizada.

## Pendências antes de produção
- Instalar dependências em ambiente com acesso ao registro npm e executar typecheck, lint e build.
- Validar visual e funcionalmente desktop, tablet e mobile, incluindo navegação por teclado e leitor de tela.
- Confirmar dados reais da clínica, profissionais, especialidades, canais oficiais, endereço e política de privacidade.
- Validar o número real de WhatsApp antes de configurar a variável de ambiente.
- O storytelling permanece uma composição gráfica/fotográfica controlada pela rolagem; não é ainda a sequência de vídeo A/B de 4–6 segundos prevista na direção cinematográfica.

## Estado
Rodada 8 implementada e empacotada. **Ainda não aprovada para produção**: testes de compilação e QA real permanecem pendentes.
