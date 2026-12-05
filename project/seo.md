# SEO, SEO local, GEO, AIO e AEO — rodada de evolução 1

## Implementado
- Metadata global com `metadataBase`, título padrão e modelo de títulos por página.
- Descrição, canonical e título específico nas páginas institucionais e nas páginas dinâmicas de especialidades.
- Open Graph e Twitter card globais com imagem WebP otimizada.
- `sitemap.xml` com páginas principais, seis especialidades, FAQ, contato e privacidade.
- `robots.txt` permitindo rastreamento e apontando para o sitemap do domínio de referência.
- Conteúdo principal em HTML semântico, links internos e texto visível.

## Decisões de segurança factual
- Não há schema `LocalBusiness` porque a marca é conceitual e endereço/telefone reais não foram fornecidos.
- Não há schema de profissional, reviews, rating, certificações ou depoimentos.
- As páginas de especialidades declaram que oferta e conteúdo clínico precisam de validação profissional.
- A região de Luís Eduardo Magalhães–BA permanece apenas contexto de referência, não endereço comercial confirmado.

## Pendências
- Confirmar se `https://eloraodontologia.netlify.app` será o domínio definitivo.
- Revisar textos clínicos com profissional habilitado.
- Inserir dados reais e consistentes de negócio local antes de criar marcação estruturada local.
- Validar sitemap, robots, canonical e status HTTP após build/deploy.
- Indexação, ranking e citações por sistemas de IA não podem ser garantidos.


## Rodada 12 — conteúdo semântico, AIO e AEO
- Home reorganizada com títulos descritivos, seções semanticamente nomeadas, links internos e conteúdo de especialidades em texto rastreável.
- FAQ visível na home com perguntas formuladas como dúvidas reais e respostas curtas, completas e não promocionais.
- JSON-LD `WebSite`, `Organization` e `FAQPage` alinhado ao conteúdo visível.
- Mantida a decisão de não publicar `LocalBusiness`, `MedicalBusiness`, `Dentist`, endereço, telefone, CRO, avaliações ou credenciais sem validação.
- Imagens ilustrativas com texto alternativo contextual; não devem ser interpretadas como fotos da clínica ou de sua equipe.
- SEO/AIO/AEO não garante indexação, ranking nem citações por sistemas de IA. Dados locais estruturados só devem ser adicionados depois da confirmação dos dados oficiais.
