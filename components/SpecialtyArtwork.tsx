const motifs: Record<string, { label: string; shape: string }> = {
  ortodontia: { label: 'Linhas em equilíbrio', shape: 'orbit' },
  implantodontia: { label: 'Estrutura e sustentação', shape: 'pillar' },
  'estetica-dental': { label: 'Luz e harmonia', shape: 'halo' },
  'clinica-geral': { label: 'Cuidado contínuo', shape: 'layers' },
  endodontia: { label: 'Precisão em detalhe', shape: 'core' },
  periodontia: { label: 'Base e equilíbrio', shape: 'contour' },
};

/** Abstract brand artwork: intentionally non-clinical and not a representation of a procedure. */
export function SpecialtyArtwork({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const motif = motifs[slug] ?? { label: 'Cuidado em cada detalhe', shape: 'halo' };
  return (
    <div className={`specialty-art specialty-art-${motif.shape}${compact ? ' specialty-art-compact' : ''}`} aria-hidden="true">
      <span className="specialty-art-kicker">ÉLORA · ESTUDO VISUAL</span>
      <span className="specialty-art-orb specialty-art-orb-a" />
      <span className="specialty-art-orb specialty-art-orb-b" />
      <span className="specialty-art-line specialty-art-line-a" />
      <span className="specialty-art-line specialty-art-line-b" />
      <span className="specialty-art-caption">{motif.label}</span>
    </div>
  );
}
