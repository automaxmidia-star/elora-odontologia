import type { MetadataRoute } from 'next';

const paths = [
  '/',
  '/sobre',
  '/especialidades',
  '/especialidades/ortodontia',
  '/especialidades/implantodontia',
  '/especialidades/estetica-dental',
  '/especialidades/clinica-geral',
  '/especialidades/endodontia',
  '/especialidades/periodontia',
  '/faq',
  '/contato',
  '/privacidade',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://eloraodontologia.netlify.app').replace(/\/$/, '');
  return paths.map((path) => ({ url: `${siteUrl}${path}`, changeFrequency: 'monthly', priority: path === '/' ? 1 : 0.7 }));
}
