# ÉLORA — evolução visual, rodada 1

Data: 04/12/2026

## Escopo executado
- Refinamento da identidade visual e da hierarquia editorial.
- Otimização da imagem principal de PNG para WebP.
- Implementação de uma seção de storytelling gráfico sincronizada à rolagem, com fallback de movimento reduzido.
- Refinamento de navegação desktop/mobile e acessibilidade básica do menu.
- Rodapé ampliado com links de navegação e informação explícita de projeto conceitual.
- Nova página `/faq`.
- Página Sobre ampliada com princípios editoriais da marca.
- Páginas individuais de especialidades com conteúdo introdutório específico para cada área e nota de validação clínica.
- Metadata e canonical por página, Open Graph, sitemap e robots.
- Documentação de publicação atualizada para Netlify com Next.js.

## O que esta rodada ainda não entrega
- Não inclui o vídeo cinematográfico A/B de 4–6 segundos descrito na skill Scroll Cinema. A seção atual é uma composição gráfica CSS scrubbed pela rolagem.
- Não inclui GSAP/ScrollTrigger. O ambiente não conseguiu acessar o registro npm para instalar dependências. A seção atual usa `requestAnimationFrame` e propriedades transform.
- Não inclui fotografias individuais de clínica, profissionais ou pacientes.
- Não ativa formulário, WhatsApp, agenda, CRM ou e-mail porque os dados reais e o destino dos leads não foram informados.

## Estado de validação
- Verificação estática de rotas, links internos, JSON, CSS e presença de assets: realizada.
- Verificação de sintaxe TSX com declarações temporárias para Next/React: passou. Isso não substitui typecheck com as dependências oficiais.
- Instalação npm, lint, typecheck oficial, build e teste de navegador: pendentes por falha de DNS no registro npm e indisponibilidade de navegador conectado.

## Próxima etapa
Instalar dependências no ambiente Netlify/Git conectado, executar build e corrigir eventuais erros. Depois, validar desktop/tablet/mobile e concluir a produção do ativo cinematográfico A/B.
