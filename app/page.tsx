import Image from 'next/image';
import Link from 'next/link';

const clinicImage = 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&fm=jpg&q=85&w=2200';
const careImage = 'https://images.unsplash.com/photo-1662837625421-5fd8ed6131a0?auto=format&fit=crop&fm=jpg&q=85&w=1800';

const specialties = [
  { number: '01', title: 'Ortodontia', copy: 'Alinhamento dentário e equilíbrio da mordida.', href: '/especialidades/ortodontia' },
  { number: '02', title: 'Implantodontia', copy: 'Planejamento para reabilitação oral e função.', href: '/especialidades/implantodontia' },
  { number: '03', title: 'Estética dental', copy: 'Harmonia do sorriso com respeito à naturalidade.', href: '/especialidades/estetica-dental' },
  { number: '04', title: 'Clínica geral', copy: 'Prevenção, avaliação e acompanhamento.', href: '/especialidades/clinica-geral' },
  { number: '05', title: 'Endodontia', copy: 'Cuidado com a parte interna do dente.', href: '/especialidades/endodontia' },
  { number: '06', title: 'Periodontia', copy: 'Atenção à saúde dos tecidos de suporte.', href: '/especialidades/periodontia' },
];

const questions = [
  { q: 'Como saber qual especialidade odontológica procurar?', a: 'A escolha começa por uma avaliação individual com cirurgião-dentista habilitado. O profissional considera sua saúde bucal, suas necessidades e seus objetivos antes de orientar qualquer cuidado.' },
  { q: 'O atendimento odontológico deve ser planejado para cada pessoa?', a: 'Sim. Condições de saúde, histórico, expectativas e possibilidades variam. A avaliação profissional é essencial para definir orientações e alternativas adequadas a cada caso.' },
  { q: 'As especialidades apresentadas estão disponíveis na ÉLORA?', a: 'Esta versão é um projeto demonstrativo. A disponibilidade dos serviços, a equipe e os canais oficiais precisam ser confirmados antes de o site representar uma clínica em funcionamento.' },
];

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: 'ÉLORA Odontologia', inLanguage: 'pt-BR', description: 'Projeto conceitual de experiência digital para odontologia.' },
    { '@type': 'Organization', name: 'ÉLORA Odontologia', description: 'Identidade conceitual que apresenta uma experiência de cuidado odontológico com acolhimento, clareza e atenção à individualidade.' },
    {
      '@type': 'FAQPage',
      mainEntity: questions.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })),
    },
  ],
};

export default function Home() {
  return (
    <main id="conteudo" className="elora-home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />

      <section className="lux-hero" aria-labelledby="hero-title">
        <div className="lux-hero-copy">
          <p className="lux-kicker"><span /> ODONTOLOGIA COM ESSÊNCIA <span className="lux-kicker-line" /></p>
          <h1 id="hero-title">O cuidado que<br />você sente.<br /><em>O sorriso que revela.</em></h1>
          <p className="lux-hero-lead">Uma experiência de cuidado que começa pela escuta, respeita sua história e valoriza cada detalhe.</p>
          <div className="lux-hero-actions">
            <Link className="lux-button lux-button-dark" href="/contato">Inicie uma conversa <span>↗</span></Link>
            <Link className="lux-underlink" href="/especialidades">Explore as especialidades <span>↓</span></Link>
          </div>
          <div className="lux-hero-foot"><span>01 — 06</span><span>LUZ · PRESENÇA · CUIDADO</span></div>
        </div>
        <div className="lux-hero-visual">
          <Image src={clinicImage} alt="Ambiente odontológico contemporâneo com cadeira clínica, iluminação suave e equipamentos modernos" fill priority sizes="(max-width: 900px) 100vw, 58vw" className="lux-hero-photo" />
          <div className="lux-hero-veil" />
          <div className="lux-visual-caption"><span>UM NOVO OLHAR PARA A ODONTOLOGIA</span><span>ÉLORA / 2026</span></div>
          <div className="lux-visual-note"><span className="lux-note-mark">É</span><span>Seu sorriso,<br />nossa essência.</span></div>
        </div>
        <div className="lux-hero-index" aria-hidden="true">ÉLORA — ODONTOLOGIA</div>
      </section>

      <section className="lux-intro section-pad">
        <div className="lux-intro-aside"><p className="lux-kicker">01 / NOSSA ESSÊNCIA</p><span className="lux-vertical-word">CUIDADO COM PRESENÇA</span></div>
        <div className="lux-intro-copy">
          <p className="lux-overline">UM CUIDADO QUE COMEÇA ANTES DO SORRISO</p>
          <h2>Antes de cuidar<br />do sorriso, é preciso<br /><em>enxergar a pessoa.</em></h2>
          <div className="lux-intro-bottom"><p>Cada pessoa chega com uma história, expectativas e necessidades próprias. Por isso, acreditamos que uma boa experiência começa com atenção, conversa clara e respeito à individualidade.</p><Link className="lux-arrow-link" href="/sobre">Conheça a essência ÉLORA <span>↗</span></Link></div>
        </div>
      </section>

      <section className="lux-image-story" aria-label="Uma experiência de cuidado acolhedora">
        <Image src={careImage} alt="Paciente em consulta odontológica conversando com profissional em ambiente clínico" fill sizes="100vw" className="lux-story-photo" />
        <div className="lux-story-overlay" />
        <div className="lux-story-content"><p className="lux-kicker lux-kicker-light">02 / O CUIDADO É HUMANO</p><h2>Confiança também<br />faz parte do <em>tratamento.</em></h2><p>Escuta, orientação e clareza ajudam a tornar cada etapa mais compreensível.</p><Link className="lux-button lux-button-light" href="/sobre">Descubra nosso olhar <span>↗</span></Link></div>
        <span className="lux-story-index">PRESENÇA EM CADA DETALHE</span>
      </section>

      <section className="lux-architecture section-pad">
        <div className="lux-architecture-image"><Image src="/images/elora-reception.webp" alt="Recepção conceitual com materiais naturais, luz do sol e arquitetura acolhedora" fill sizes="(max-width: 800px) 100vw, 48vw" /></div>
        <div className="lux-architecture-copy"><p className="lux-kicker">03 / UM ESPAÇO PARA ACOLHER</p><h2>O ambiente também<br />faz parte da <em>experiência.</em></h2><p>Uma identidade visual inspirada na luz natural, em materiais orgânicos e em uma sensação de tranquilidade — para comunicar cuidado sem excessos.</p><div className="lux-materials"><span>LUZ NATURAL</span><span>FORMAS ORGÂNICAS</span><span>CALMA VISUAL</span></div><Link className="lux-arrow-link" href="/sobre">Conheça a proposta <span>↗</span></Link></div>
      </section>

      <section className="lux-specialties section-pad">
        <div className="lux-specialties-head"><div><p className="lux-kicker">04 / POSSIBILIDADES DE CUIDADO</p><h2>Conhecimento em<br />diferentes <em>especialidades.</em></h2></div><div className="lux-specialties-intro"><p>A odontologia reúne diferentes áreas de atuação. Entender cada uma delas é um primeiro passo para conversar com clareza sobre suas necessidades.</p><Link className="lux-arrow-link" href="/especialidades">Ver todas as especialidades <span>↗</span></Link></div></div>
        <div className="lux-specialty-grid">{specialties.map((item) => <Link className="lux-specialty-item" href={item.href} key={item.number}><span className="lux-specialty-number">{item.number}</span><div><h3>{item.title}</h3><p>{item.copy}</p></div><span className="lux-specialty-arrow">↗</span></Link>)}</div>
        <p className="lux-disclaimer">A lista é conceitual. A disponibilidade de cada especialidade deve ser confirmada pela clínica antes da publicação.</p>
      </section>

      <section className="lux-precision">
        <div className="lux-precision-copy"><p className="lux-kicker lux-kicker-light">05 / CONHECIMENTO E PRECISÃO</p><h2>Tecnologia com<br />propósito. Cuidado<br /><em>com humanidade.</em></h2><p>Recursos e conhecimento fazem sentido quando ajudam o profissional a avaliar, explicar e planejar com responsabilidade — sempre considerando cada pessoa.</p><Link className="lux-underlink lux-underlink-light" href="/especialidades">Explore as áreas de cuidado <span>↗</span></Link></div>
        <div className="lux-precision-image"><Image src={clinicImage} alt="Detalhe de consultório odontológico contemporâneo e equipamentos clínicos" fill sizes="(max-width: 800px) 100vw, 50vw" /></div>
      </section>

      <section className="lux-faq section-pad">
        <div className="lux-faq-heading"><p className="lux-kicker">06 / INFORMAÇÃO E CLAREZA</p><h2>Perguntas que<br />merecem <em>respostas.</em></h2><p>Informação geral para ajudar você a entender melhor as áreas de cuidado odontológico.</p><Link className="lux-arrow-link" href="/faq">Acesse todas as dúvidas <span>↗</span></Link></div>
        <div className="lux-faq-list">{questions.map((item, index) => <details className="lux-faq-item" key={item.q} open={index === 0}><summary><span>{item.q}</span><i>+</i></summary><p>{item.a}</p></details>)}</div>
      </section>

      <section className="lux-final-cta"><div className="lux-final-orb" /><div className="lux-final-content"><p className="lux-kicker lux-kicker-light">A ESSÊNCIA ÉLORA</p><h2>Seu sorriso,<br /><em>nossa essência.</em></h2><p>O primeiro passo começa com uma conversa.</p><Link className="lux-button lux-button-light" href="/contato">Fale com a ÉLORA <span>↗</span></Link></div><span className="lux-final-signature">LUZ · CUIDADO · ESSÊNCIA</span></section>

      <p className="lux-project-note">Projeto conceitual demonstrativo. Equipe, estrutura, serviços, endereço e canais oficiais precisam ser confirmados antes do uso como site institucional de uma clínica real. Imagens fotográficas são ilustrativas.</p>
    </main>
  );
}
