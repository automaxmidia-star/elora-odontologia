import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dúvidas frequentes',
  description: 'Respostas institucionais sobre a proposta demonstrativa da ÉLORA Odontologia e sobre como conhecer as áreas de cuidado odontológico.',
  alternates: { canonical: '/faq' },
};

const questions = [
  { q: 'A ÉLORA é uma clínica em funcionamento?', a: 'A ÉLORA apresentada neste site é uma marca conceitual criada para demonstração de um projeto digital. Os dados de uma clínica real ainda precisam ser inseridos e confirmados.' },
  { q: 'Como saber qual especialidade é adequada para mim?', a: 'A escolha depende de uma avaliação individual realizada por profissional habilitado. As páginas deste projeto apresentam áreas odontológicas de forma introdutória e não substituem uma consulta.' },
  { q: 'Todas as especialidades apresentadas estão disponíveis?', a: 'A lista é conceitual. A oferta efetiva de serviços deverá ser confirmada pela clínica antes de este site ser utilizado como canal institucional real.' },
  { q: 'Como posso agendar um atendimento?', a: 'Os canais oficiais e o agendamento dependem de configuração e confirmação pelo responsável pela clínica. Se o WhatsApp estiver habilitado, você poderá revisar a mensagem preparada pelo site antes de decidir enviá-la. Telefone, endereço e horários oficiais ainda precisam ser confirmados.' },
  { q: 'As informações clínicas substituem uma avaliação profissional?', a: 'Não. Informações gerais não permitem diagnóstico nem indicação individual de tratamento. Procure um cirurgião-dentista habilitado para avaliar suas necessidades.' },
];

export default function FAQPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <main id="conteudo" className="inner-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />
      <section className="inner-hero faq-hero"><div className="wrap"><p className="eyebrow">CLAREZA EM CADA ETAPA</p><h1>Suas dúvidas<br /><em>merecem atenção.</em></h1><p>Reunimos algumas respostas para tornar a proposta ÉLORA mais clara. As informações operacionais serão atualizadas quando os dados reais da clínica forem confirmados.</p></div></section>
      <section className="inner-content section-pad"><div className="wrap faq-layout">
        <div><p className="eyebrow">PERGUNTAS FREQUENTES</p><h2>Informação também<br />faz parte do <em>cuidado.</em></h2></div>
        <div className="faq-list">{questions.map((item, index) => <details className="faq-item" key={item.q} open={index === 0}><summary><span>{item.q}</span><i aria-hidden="true">+</i></summary><p>{item.a}</p></details>)}</div>
      </div></section>
    </main>
  );
}
