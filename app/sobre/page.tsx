import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Sobre a ÉLORA',
  description: 'Conheça o conceito e os princípios de acolhimento, escuta e cuidado humano que orientam a identidade ÉLORA.',
  alternates: { canonical: '/sobre' },
};

const principles = [
  { number: '01', title: 'Escuta antes de tudo', text: 'Cada pessoa chega com uma história, uma expectativa e dúvidas próprias. A comunicação deve abrir espaço para compreender essas necessidades.' },
  { number: '02', title: 'Clareza em cada escolha', text: 'Informação acessível e conversa transparente ajudam a construir decisões conscientes junto ao profissional responsável.' },
  { number: '03', title: 'Cuidado com responsabilidade', text: 'A tecnologia e o conhecimento têm valor quando aplicados com critério, ética e atenção à individualidade.' },
];

export default function Sobre() {
  return (
    <main id="conteudo" className="inner-page">
      <section className="inner-hero">
        <div className="wrap">
          <p className="eyebrow">A ESSÊNCIA ÉLORA</p>
          <h1>Cuidado que acolhe.<br /><em>Conhecimento que transforma.</em></h1>
          <p>Uma proposta de odontologia em que cada detalhe importa — da escuta ao planejamento, da informação à relação de confiança.</p>
        </div>
      </section>
      <section className="inner-content section-pad">
        <div className="wrap about-grid">
          <Reveal><p className="eyebrow">NOSSO OLHAR</p><h2>O sorriso é único.<br />O cuidado também.</h2></Reveal>
          <Reveal>
            <p>A ÉLORA nasce como um conceito de marca que une sofisticação, acolhimento e precisão. Acreditamos que uma experiência positiva começa quando a pessoa se sente ouvida e participa das decisões sobre seu cuidado.</p>
            <p>Mais do que uma estética, essa identidade propõe uma forma de comunicar: com calma, clareza e respeito. Um espaço digital que valoriza tanto o conhecimento quanto a dimensão humana de cada encontro.</p>
            <p className="about-disclaimer">Este projeto é demonstrativo. A história real da clínica, sua equipe, estrutura, serviços e princípios de atendimento serão inseridos após validação das informações.</p>
          </Reveal>
        </div>
      </section>
      <section className="principles-section section-pad">
        <div className="wrap">
          <div className="principles-heading"><p className="eyebrow">O QUE ORIENTA A MARCA</p><h2>Três princípios.<br /><em>Uma mesma essência.</em></h2></div>
          <div className="principles-list">{principles.map((item) => <Reveal className="principle-row" key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></Reveal>)}</div>
        </div>
      </section>
      <section className="about-end section-pad"><div className="wrap about-end-inner"><p className="eyebrow">SEU SORRISO, NOSSA ESSÊNCIA</p><h2>Uma boa experiência<br />começa com <em>escuta.</em></h2><Link href="/especialidades" className="button button-dark">Conheça as especialidades <span>↗</span></Link></div></section>
    </main>
  );
}
