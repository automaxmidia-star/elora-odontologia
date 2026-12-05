import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactRequest } from '@/components/ContactRequest';
import { Reveal } from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Contato',
  description: 'Conheça os canais de contato da proposta ÉLORA Odontologia e saiba como será a experiência de atendimento.',
  alternates: { canonical: '/contato' },
};

export default function Contato() {
  return (
    <main id="conteudo" className="inner-page contact-page">
      <section className="inner-hero contact-hero">
        <div className="wrap contact-hero-grid">
          <div><p className="eyebrow">UM PRIMEIRO PASSO</p><h1>Toda boa jornada<br />começa com <em>escuta.</em></h1><p>Estamos aqui para tornar o próximo passo mais claro, tranquilo e acolhedor.</p></div>
          <div className="contact-hero-mark" aria-hidden="true"><span>É</span><i /><b /></div>
        </div>
      </section>
      <section className="contact-main section-pad">
        <div className="wrap contact-main-grid">
          <Reveal className="contact-aside">
            <p className="eyebrow">FALE COM A ÉLORA</p>
            <h2>Uma conversa<br />pode ser o início<br />de algo <em>bom.</em></h2>
            <p className="contact-aside-copy">Escolha o assunto que deseja conhecer. A equipe poderá orientar os próximos passos após a configuração dos canais oficiais.</p>
            <div className="contact-detail-list">
              <div><span>01</span><p><strong>Com atenção</strong><small>Escuta e clareza em cada conversa.</small></p></div>
              <div><span>02</span><p><strong>Sem pressa</strong><small>Informação para decisões conscientes.</small></p></div>
              <div><span>03</span><p><strong>Com responsabilidade</strong><small>Orientações individuais dependem de avaliação profissional.</small></p></div>
            </div>
          </Reveal>
          <Reveal className="contact-form-wrap"><ContactRequest /></Reveal>
        </div>
      </section>
      <section className="contact-bottom section-pad">
        <div className="wrap contact-bottom-inner"><p className="eyebrow">INFORMAÇÕES INSTITUCIONAIS</p><h2>Transparência também<br />faz parte do <em>cuidado.</em></h2><p>Este site é um projeto conceitual demonstrativo. Telefone, endereço, horários, profissionais e demais informações oficiais ainda precisam ser confirmados antes de qualquer uso como canal de uma clínica real.</p><div className="contact-bottom-links"><Link className="line-link" href="/especialidades">Conhecer especialidades <span>↗</span></Link><Link className="line-link" href="/faq">Consultar dúvidas frequentes <span>↗</span></Link></div></div>
      </section>
    </main>
  );
}
