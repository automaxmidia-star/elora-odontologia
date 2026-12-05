# Rodada 12 — direção editorial premium e experiência visual

## Mudança de direção
A home deixa a composição anterior, mais abstrata e baseada em elementos gráficos, e passa a adotar uma narrativa editorial com fotografia, hierarquia tipográfica, espaços negativos e blocos de conteúdo mais variados.

## Implementado
- Hero em composição assimétrica com fotografia odontológica, texto editorial, CTA e legenda contextual.
- Nova narrativa humana com fotografia de consulta odontológica.
- Seção arquitetônica usando fotografia conceitual da recepção já presente no projeto.
- Especialidades em lista editorial com interação de foco/hover, sem depender de ícones decorativos.
- Bloco escuro para conhecimento e precisão, com imagem em contraponto.
- FAQ visível na home com JSON-LD `FAQPage`, além de `WebSite` e `Organization` sem dados comerciais inventados.
- Novas imagens externas da Unsplash, com uso ilustrativo e crédito documentado.
- Configuração de `remotePatterns` para `images.unsplash.com`.
- Responsividade desktop/tablet/mobile, estados de interação e `prefers-reduced-motion`.
- Metadata global atualizada com descrição mais específica.

## Diretrizes aplicadas das skills AI for UI
- Design Engineering: decisões de hierarquia e motion baseadas em contexto, não animação por padrão.
- Animate: movimento curto de entrada de imagem e press states discretos; fallback de movimento reduzido.
- Find Opportunities: movimento restrito a transições e feedback, mantendo texto e imagens estáveis durante leitura.
- Review Animations: evitado `transition-all`, escalas exageradas e hover dependente de toque.
- Fix Layout Shift: imagens em containers com dimensões/alturas reservadas e `sizes` explícitos.
- Mobile Native: alvos de toque, layouts fluidos e tipografia responsiva.

## Imagens e créditos
- Consultório odontológico: Benyamin Bohlouli, Unsplash, https://unsplash.com/photos/modern-dental-office-with-chair-and-equipment-e7MJLM5VGjY — Unsplash License.
- Consulta odontológica: Ozkan Guner, Unsplash, https://unsplash.com/photos/a-dentist-examining-a-patient-rRgjO2Y1g1E — Unsplash License.
- Recepção conceitual: ativo local original já incluído no projeto.

## Limitações preservadas
- A ÉLORA permanece identificada como projeto conceitual; não foram inventados endereço, equipe, CRO, telefone, avaliações, resultados ou diferenciais clínicos.
- Não foi criado `Dentist`, `MedicalBusiness` ou `LocalBusiness` schema sem dados reais confirmados.
- WhatsApp e agendamento seguem dependentes de configuração autorizada.

## QA pendente
- Instalação de dependências, typecheck, ESLint e build de produção.
- QA visual em navegador real, desktop/tablet/mobile e rede lenta.
- Conferência de carregamento das imagens externas em produção.
- Testes de teclado, leitor de tela e movimento reduzido.
