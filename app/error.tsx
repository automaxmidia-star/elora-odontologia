'use client';

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="conteudo" className="inner-page error-page">
      <section className="inner-hero">
        <div className="wrap error-content">
          <p className="eyebrow">UMA PAUSA INESPERADA</p>
          <h1>Não foi possível<br /><em>abrir esta página.</em></h1>
          <p>Ocorreu uma falha ao carregar o conteúdo. Você pode tentar novamente.</p>
          <button className="button button-dark" type="button" onClick={() => reset()}>Tentar novamente <span aria-hidden="true">↻</span></button>
        </div>
      </section>
    </main>
  );
}
