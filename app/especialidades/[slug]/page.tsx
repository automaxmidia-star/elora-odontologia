import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SpecialtyArtwork } from '@/components/SpecialtyArtwork';

const details: Record<string, {
  title: string;
  intro: string;
  eyebrow: string;
  focusTitle: string;
  focus: string;
  considerations: string[];
  closing: string;
}> = {
  ortodontia: {
    title: 'Ortodontia', eyebrow: 'ALINHAMENTO E EQUILÍBRIO',
    intro: 'Uma área da odontologia relacionada ao posicionamento dos dentes e às relações entre as arcadas, considerando função, saúde e características individuais.',
    focusTitle: 'Cada sorriso tem seu próprio ponto de partida.',
    focus: 'A avaliação ortodôntica considera a posição dos dentes, a mordida e as necessidades de cada pessoa. A indicação de acompanhamento e as possibilidades de cuidado dependem de avaliação profissional.',
    considerations: ['Avaliação individual da posição dentária e da mordida', 'Planejamento compatível com as necessidades identificadas', 'Acompanhamento profissional ao longo do cuidado'],
    closing: 'O planejamento ortodôntico deve ser individualizado e explicado pelo profissional responsável.',
  },
  implantodontia: {
    title: 'Implantodontia', eyebrow: 'REABILITAÇÃO E FUNÇÃO',
    intro: 'Área relacionada à reabilitação de espaços decorrentes da perda dentária, com planejamento que considera saúde, função e condições individuais.',
    focusTitle: 'Planejamento cuidadoso em cada etapa.',
    focus: 'A avaliação para reabilitação oral considera diferentes aspectos da saúde bucal e das condições de cada pessoa. Somente um profissional habilitado pode determinar se uma abordagem é indicada.',
    considerations: ['Avaliação clínica e planejamento individual', 'Análise das condições de saúde bucal', 'Orientações e acompanhamento definidos pelo profissional'],
    closing: 'A indicação de implantes e de qualquer procedimento depende de avaliação clínica individual.',
  },
  'estetica-dental': {
    title: 'Estética dental', eyebrow: 'HARMONIA E NATURALIDADE',
    intro: 'Uma área voltada à harmonia visual do sorriso, com atenção à saúde bucal, às características individuais e às expectativas de cada pessoa.',
    focusTitle: 'A naturalidade começa no respeito à individualidade.',
    focus: 'A conversa sobre estética deve considerar desejos, saúde, proporções e possibilidades reais. Não existe uma única referência de sorriso que sirva para todas as pessoas.',
    considerations: ['Escuta das expectativas e prioridades individuais', 'Avaliação da saúde bucal antes de qualquer indicação', 'Discussão transparente sobre possibilidades e limites'],
    closing: 'Resultados, indicações e alternativas variam de pessoa para pessoa e devem ser discutidos com profissional habilitado.',
  },
  'clinica-geral': {
    title: 'Clínica geral', eyebrow: 'PREVENÇÃO E ACOMPANHAMENTO',
    intro: 'Área ampla da odontologia dedicada à avaliação da saúde bucal, à prevenção e ao acompanhamento das necessidades identificadas em cada pessoa.',
    focusTitle: 'Cuidado contínuo começa com uma boa conversa.',
    focus: 'A avaliação geral permite compreender as condições de saúde bucal e conversar sobre cuidados, prevenção e possíveis encaminhamentos quando necessários.',
    considerations: ['Conhecimento do histórico e das necessidades da pessoa', 'Avaliação da saúde bucal', 'Orientações individualizadas e possíveis encaminhamentos'],
    closing: 'A frequência de acompanhamento e as orientações devem ser definidas de acordo com a avaliação profissional.',
  },
  endodontia: {
    title: 'Endodontia', eyebrow: 'CUIDADO COM A PARTE INTERNA DO DENTE',
    intro: 'Área relacionada ao diagnóstico e ao cuidado de condições que envolvem a polpa dentária e os tecidos ao redor da raiz do dente.',
    focusTitle: 'Compreender a causa orienta o cuidado.',
    focus: 'Situações envolvendo dor ou alterações dentárias precisam ser avaliadas por profissional habilitado. A avaliação determina a necessidade de exames e as possibilidades de tratamento.',
    considerations: ['Investigação profissional dos sinais e sintomas', 'Avaliação das condições do dente e estruturas relacionadas', 'Explicação das alternativas indicadas para cada caso'],
    closing: 'Sintomas não permitem diagnóstico por conta própria. Procure avaliação odontológica para orientação adequada.',
  },
  periodontia: {
    title: 'Periodontia', eyebrow: 'SAÚDE DA GENGIVA E DOS TECIDOS DE SUPORTE',
    intro: 'Área dedicada à prevenção, avaliação e cuidado das gengivas e dos tecidos que dão suporte aos dentes.',
    focusTitle: 'A saúde bucal também envolve o que sustenta o sorriso.',
    focus: 'A avaliação periodontal observa as condições dos tecidos de suporte e considera os hábitos, o histórico e as necessidades de cada pessoa.',
    considerations: ['Avaliação das gengivas e dos tecidos de suporte', 'Orientações de higiene e cuidado individualizadas', 'Acompanhamento conforme a avaliação profissional'],
    closing: 'Sinais como sangramento ou desconforto devem ser avaliados por um cirurgião-dentista.',
  },
};

export function generateStaticParams() {
  return Object.keys(details).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = details[slug];
  if (!item) return { title: 'Especialidade não encontrada' };
  return {
    title: item.title,
    description: `${item.intro} Conteúdo introdutório do projeto conceitual ÉLORA Odontologia.`,
    alternates: { canonical: `/especialidades/${slug}` },
  };
}

export default async function SpecialtyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = details[slug];
  if (!item) notFound();

  return (
    <main id="conteudo" className="inner-page">
      <section className="inner-hero specialty-hero">
        <div className="wrap">
          <p className="eyebrow">ÉLORA / ESPECIALIDADES / {item.eyebrow}</p>
          <h1>{item.title}<br /><em>com atenção a você.</em></h1>
          <p>{item.intro}</p>
        </div>
      </section>
      <section className="inner-content section-pad">
        <div className="wrap specialty-detail specialty-detail-editorial">
          <div className="specialty-detail-art"><SpecialtyArtwork slug={slug} /></div>
          <div className="specialty-detail-copy">
            <p className="eyebrow">UM OLHAR INDIVIDUAL</p><h2>{item.focusTitle}</h2>
            <p>{item.focus}</p>
            <h3>O que merece atenção</h3>
            <ul className="consideration-list">{item.considerations.map((point) => <li key={point}>{point}</li>)}</ul>
            <p className="specialty-closing">{item.closing}</p>
            <div className="notice"><strong>Nota importante:</strong> esta página faz parte de um projeto demonstrativo. A oferta desta especialidade e o conteúdo clínico devem ser revisados e confirmados por profissional habilitado antes da publicação como site de uma clínica real.</div>
            <Link href="/contato" className="button button-dark">Conheça os canais de contato <span>↗</span></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
