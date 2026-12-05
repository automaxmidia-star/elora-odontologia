import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const sourceRoots = ['app', 'components'];
const sourceExtensions = new Set(['.ts', '.tsx', '.js', '.jsx', '.mdx']);
const errors = [];
const warnings = [];
const checked = {
  sourceFiles: 0,
  internalRoutes: 0,
  sitemapRoutes: 0,
  localImages: 0,
  imageComponents: 0,
  mainLandmarks: 0,
};

function walk(directory) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

function escapeRegex(value) {
  return value.replace(/[|\\{}()[\]^$+*?.-]/g, '\\$&');
}

const files = sourceRoots.flatMap((directory) => walk(path.join(root, directory)))
  .filter((file) => sourceExtensions.has(path.extname(file)));
const routeFiles = walk(path.join(root, 'app')).filter((file) => /page\.(tsx|ts)$/.test(file));
const routePatterns = routeFiles.map((file) => {
  const relative = path.relative(path.join(root, 'app'), path.dirname(file)).split(path.sep).filter(Boolean);
  const segments = relative.map((segment) => {
    if (/^\[\.\.\..+\]$/.test(segment)) return '.+';
    if (/^\[\[\.\.\..+\]\]$/.test(segment)) return '.*';
    if (/^\[.+\]$/.test(segment)) return '[^/]+';
    return escapeRegex(segment);
  });
  return segments.length ? `/${segments.join('/')}` : '/';
});

function routeExists(route) {
  const normalized = route.replace(/\/$/, '') || '/';
  return routePatterns.some((pattern) => new RegExp(`^${pattern}/?$`).test(normalized));
}

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const relativeFile = path.relative(root, file);
  checked.sourceFiles += 1;

  const routeMatches = content.matchAll(/(?:href\s*=\s*|href:\s*)["'](\/[A-Za-z0-9_\-/.[\]]*)["']/g);
  for (const match of routeMatches) {
    const route = match[1];
    if (route.startsWith('/images/')) continue;
    checked.internalRoutes += 1;
    if (!routeExists(route)) errors.push(`${relativeFile}: rota interna sem page correspondente: ${route}`);
  }

  const imageMatches = content.matchAll(/(?:src\s*=\s*|src:\s*)["'](\/images\/[^"']+)["']/g);
  for (const match of imageMatches) {
    checked.localImages += 1;
    const imagePath = path.join(root, 'public', match[1].replace(/^\//, ''));
    if (!fs.existsSync(imagePath)) errors.push(`${relativeFile}: imagem local inexistente: ${match[1]}`);
  }

  for (const match of content.matchAll(/<Image\b[\s\S]*?>/g)) {
    checked.imageComponents += 1;
    if (!/\balt\s*=/.test(match[0])) errors.push(`${relativeFile}: componente Image sem atributo alt`);
  }

  for (const match of content.matchAll(/<main\b([^>]*)>/g)) {
    checked.mainLandmarks += 1;
    if (!/\bid\s*=\s*["']conteudo["']/.test(match[1])) {
      errors.push(`${relativeFile}: landmark main sem id="conteudo" para o link de salto`);
    }
  }
}

const sitemapFile = path.join(root, 'app', 'sitemap.ts');
if (fs.existsSync(sitemapFile)) {
  const sitemap = fs.readFileSync(sitemapFile, 'utf8');
  const sitemapRoutes = [...sitemap.matchAll(/["'](\/(?:[A-Za-z0-9_-]+\/?)*?)["']/g)]
    .map((match) => match[1])
    .filter((route) => route !== '/sitemap.xml');
  for (const route of [...new Set(sitemapRoutes)]) {
    checked.sitemapRoutes += 1;
    if (!routeExists(route)) errors.push(`Sitemap aponta para rota sem page correspondente: ${route}`);
  }
}

const cssFile = path.join(root, 'app', 'globals.css');
const css = fs.existsSync(cssFile) ? fs.readFileSync(cssFile, 'utf8') : '';
if (!/prefers-reduced-motion\s*:\s*reduce/.test(css)) errors.push('CSS global sem tratamento para prefers-reduced-motion: reduce');
if (!/:focus-visible/.test(css)) errors.push('CSS global sem estilo de foco visível (:focus-visible)');

const layoutFile = path.join(root, 'app', 'layout.tsx');
const layout = fs.existsSync(layoutFile) ? fs.readFileSync(layoutFile, 'utf8') : '';
if (!/href="#conteudo"/.test(layout)) errors.push('Layout sem link para pular diretamente ao conteúdo');
if (!/lang="pt-BR"/.test(layout)) errors.push('Documento HTML sem idioma pt-BR declarado');

const netlifyFile = path.join(root, 'netlify.toml');
const netlify = fs.existsSync(netlifyFile) ? fs.readFileSync(netlifyFile, 'utf8') : '';
for (const header of ['X-Content-Type-Options', 'X-Frame-Options', 'Referrer-Policy', 'Permissions-Policy']) {
  if (!netlify.includes(header)) warnings.push(`Cabeçalho de segurança não encontrado em netlify.toml: ${header}`);
}

for (const required of ['package.json', 'netlify.toml', 'app/layout.tsx', 'app/sitemap.ts', 'app/robots.ts', 'public/images/elora-abstract-hero.webp']) {
  if (!fs.existsSync(path.join(root, required))) errors.push(`Arquivo essencial ausente: ${required}`);
}

try {
  JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
} catch {
  errors.push('package.json não contém JSON válido');
}

console.log('Auditoria estática independente de dependências — ÉLORA');
console.log(`Arquivos-fonte: ${checked.sourceFiles}`);
console.log(`Referências internas verificadas: ${checked.internalRoutes}`);
console.log(`Rotas do sitemap verificadas: ${checked.sitemapRoutes}`);
console.log(`Referências de imagens locais verificadas: ${checked.localImages}`);
console.log(`Componentes Image verificados: ${checked.imageComponents}`);
console.log(`Landmarks main verificados: ${checked.mainLandmarks}`);
for (const warning of warnings) console.warn(`AVISO: ${warning}`);
if (errors.length) {
  console.error(`\n${errors.length} problema(s) encontrado(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log('\nNenhuma inconsistência encontrada nas verificações cobertas.');
}
