import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Especialidades odontológicas', description: 'Conheça as áreas odontológicas apresentadas no projeto conceitual ÉLORA. A disponibilidade dos serviços depende de confirmação pela clínica.', alternates: { canonical: '/especialidades' } };

import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
import { SpecialtyArtwork } from '@/components/SpecialtyArtwork';

const items = [
  ['Ortodontia', 'Alinhamento dentário e equilíbrio da mordida.', 'ortodontia'],
  ['Implantodontia', 'Reabilitação oral com planejamento individualizado.', 'implantodontia'],
  ['Estética dental', 'Harmonia do sorriso com atenção à saúde e naturalidade.', 'estetica-dental'],
  ['Clínica geral', 'Prevenção, avaliação e acompanhamento da saúde bucal.', 'clinica-geral'],
  ['Endodontia', 'Cuidado relacionado à parte interna do dente.', 'endodontia'],
  ['Periodontia', 'Atenção aos tecidos que sustentam os dentes.', 'periodontia'],
];

export default function Especialidades() {
  return <main id="conteudo" className="inner-page"><section className="inner-hero"><div className="wrap"><p className="eyebrow">CUIDADO EM DIFERENTES MOMENTOS</p><h1>Especialidades<br />com olhar <em>integrado.</em></h1><p>Uma visão ampla do cuidado odontológico, construída a partir das necessidades de cada pessoa.</p></div></section><section className="inner-content section-pad"><div className="wrap"><div className="notice"><strong>Nota de projeto:</strong> esta é uma seleção conceitual de especialidades. A disponibilidade e os serviços efetivamente oferecidos precisam ser confirmados pela clínica antes da publicação.</div><div className="specialty-cards">{items.map(([name, desc, slug], i) => <Reveal key={slug} className="specialty-card"><SpecialtyArtwork slug={slug} compact /><span>0{i + 1}</span><h2>{name}</h2><p>{desc}</p><Link href={`/especialidades/${slug}`} className="line-link">Conhecer <span>↗</span></Link></Reveal>)}</div></div></section></main>;
}
