// Generador estático sin dependencias: node build.mjs → dist/
import { mkdir, writeFile, rm, cp } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { site } from './src/data/site.mjs';
import { routes } from './src/pages/index.mjs';

const OUT = 'dist';
await rm(OUT, { recursive: true, force: true });
await cp('public', OUT, { recursive: true });

const indexable = [];
for (const [path, render] of routes()) {
  const file = path === '/404' ? join(OUT, '404.html') : join(OUT, path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, render());
  if (path !== '/404') indexable.push(path);
}

if (site.siteUrl) {
  const urls = indexable.map((p) => `  <url><loc>${site.siteUrl}${p}</loc></url>`).join('\n');
  await writeFile(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
}
await writeFile(join(OUT, 'robots.txt'), `User-agent: *\n${process.env.INDEXABLE ? 'Allow: /' : 'Disallow: /'}\n${site.siteUrl ? `Sitemap: ${site.siteUrl}/sitemap.xml\n` : ''}`);

console.log(`✓ ${indexable.length} páginas generadas en ${OUT}/`);
if (!site.siteUrl) console.log('  Aviso: SITE_URL no definido → sin canonical ni sitemap.xml');
