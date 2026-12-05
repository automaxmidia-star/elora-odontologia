export default function Loading() {
  return (
    <main id="conteudo" className="inner-page loading-page" aria-busy="true" aria-live="polite">
      <div className="wrap loading-content">
        <span className="loading-mark" aria-hidden="true">É</span>
        <p className="eyebrow">ÉLORA ODONTOLOGIA</p>
        <h1>Preparando sua<br /><em>experiência.</em></h1>
        <span className="loading-track" aria-hidden="true"><i /></span>
        <span className="sr-only">Carregando conteúdo</span>
      </div>
    </main>
  );
}
