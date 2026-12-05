import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="conteudo" className="inner-page">
      <section className="inner-hero">
        <div className="wrap">
          <p className="eyebrow">404 / PÁGINA NÃO ENCONTRADA</p>
          <h1>Este caminho<br /><em>não existe.</em></h1>
          <p>O endereço pode ter mudado ou não estar disponível.</p>
          <Link className="button button-dark" href="/">Voltar ao início <span>↗</span></Link>
        </div>
      </section>
    </main>
  );
}
