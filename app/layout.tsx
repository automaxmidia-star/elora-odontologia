import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import { Header } from '@/components/Header';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://eloraodontologia.netlify.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'ÉLORA Odontologia | Seu sorriso, nossa essência', template: '%s | ÉLORA Odontologia' },
  description: 'ÉLORA Odontologia: uma proposta de experiência odontológica que valoriza acolhimento, escuta, conhecimento e cuidado individualizado. Conheça as áreas da odontologia e entenda como começa uma jornada de cuidado.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'ÉLORA Odontologia | Seu sorriso, nossa essência',
    description: 'Acolhimento, escuta e conhecimento em uma proposta de experiência odontológica.',
    type: 'website', locale: 'pt_BR', url: siteUrl, siteName: 'ÉLORA Odontologia',
    images: [{ url: '/images/elora-abstract-hero.webp', width: 1536, height: 1024, alt: 'Composição abstrata da identidade visual ÉLORA' }],
  },
  twitter: { card: 'summary_large_image', title: 'ÉLORA Odontologia', description: 'Seu sorriso, nossa essência.' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <Header />{children}
    <footer className="site-footer"><div className="wrap footer-main">
      <div className="footer-brand-block"><Link href="/" className="wordmark footer-wordmark"><span className="wordmark-main">ÉLORA</span><span className="wordmark-sub">ODONTOLOGIA</span></Link><p>Seu sorriso, nossa essência.</p><span className="footer-location">Projeto conceitual · Luís Eduardo Magalhães, BA</span></div>
      <div className="footer-column"><span className="footer-label">EXPLORE</span><div className="footer-links"><Link href="/sobre">A ÉLORA</Link><Link href="/especialidades">Especialidades</Link><Link href="/faq">Dúvidas frequentes</Link></div></div>
      <div className="footer-column"><span className="footer-label">INFORMAÇÕES</span><div className="footer-links"><Link href="/contato">Contato</Link><Link href="/privacidade">Privacidade</Link><a href="#topo">Voltar ao topo ↑</a></div></div>
      <div className="footer-note">Projeto conceitual demonstrativo.<br />Informações institucionais aguardam validação.</div>
    </div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} ÉLORA Odontologia</span><span>Design com intenção. Cuidado com essência.</span></div></footer>
  </body></html>;
}
