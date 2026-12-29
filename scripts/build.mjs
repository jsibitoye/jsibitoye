import { writeFileSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { randomBytes } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import hugo from 'hugo-extended';

// Set SITE_URL only after that domain is owned, attached, and serving this site.
const siteUrl = new URL(process.env.SITE_URL || process.env.RENDER_EXTERNAL_URL || 'http://localhost:1313/');
if (!['http:', 'https:'].includes(siteUrl.protocol) || siteUrl.username || siteUrl.password || siteUrl.search || siteUrl.hash) {
  throw new Error('SITE_URL must be an HTTP(S) URL without credentials, query, or fragment.');
}
if (!siteUrl.pathname.endsWith('/')) siteUrl.pathname += '/';

const binary = await hugo();
const result = spawnSync(binary, [
  '--environment', 'production',
  '--disableKinds', 'rss,sitemap',
  '--gc',
  '--minify',
  '--cleanDestinationDir',
  '--baseURL', siteUrl.href,
], { stdio: 'inherit' });
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);

// Hugo can generate a permissive robots.txt over a static file. Use our explicit policy last.
const robots = readFileSync('static/robots.txt', 'utf8');
if (!/^User-agent: [*]\s+Disallow: \/\s*$/m.test(robots)) throw new Error('Missing crawler policy');
if (!/^User-agent: Googlebot\s+User-agent: Google-InspectionTool\s+User-agent: Google-Site-Verification\s+Allow: \/\s*$/m.test(robots)) throw new Error('Missing Google Search permission');
const sitemapURL = new URL('sitemap.xml', siteUrl);
writeFileSync('public/robots.txt', 'Sitemap: ' + sitemapURL.href + '\n\n' + robots);

// Synthetic, incompressible speed-test payloads. No user data or uploads.
writeFileSync('public/tools/speed-test/probe-small.bin', randomBytes(1024));
writeFileSync('public/tools/speed-test/probe-download.bin', randomBytes(2*1024*1024));

// Documents are shared by their owner only. Never carry a cached attachment into production.
rmSync('public/profile/Joshua-Ibitoye-Profile.pdf', { force: true });
rmSync('public/research/trail-evaluation-guide.md', { force: true });
function checkPublishedFiles(dir) {
  for (const entry of readdirSync(dir, {withFileTypes:true})) {
    const file = join(dir,entry.name);
    if (entry.isDirectory()) checkPublishedFiles(file);
    else if (/\.(?:pdf|docx?|odt|rtf|epub|pptx?|xlsx?|zip|vcf|vcard)$/i.test(entry.name)) {
      throw new Error('Public attachment blocked: ' + file);
    }
  }
}
checkPublishedFiles('public');

// Include only explicitly public, canonical HTML. Omit downloads, request pages and redirects.
const urls = [];
for (const path of readdirSync('public', { recursive: true })) {
  const rel = path.replaceAll('\\', '/');
  if (!/^(?:(?:experience|projects|research|publications|contributions|credentials|notes|guides|case-studies|tools)\/(?:[a-z0-9-]+\/)*)?index\.html$/.test(rel)) continue;
  const html = readFileSync(join('public', path), 'utf8').split(/<\/head>/i)[0];
  if (/<meta[^>]*(?:noindex|http-equiv=["']?refresh)/i.test(html)) continue;
  const canonical = html.match(/<link\b[^>]*\brel=["']?canonical\b[^>]*>/i)?.[0].match(/\bhref=["']?([^"'\s>]+)/i)?.[1];
  const url = new URL(rel.slice(0,-'index.html'.length),siteUrl);
  if (canonical === url.href) urls.push(url.href);
}
for (const route of ['', 'experience/', 'projects/', 'research/', 'contributions/', 'guides/', 'tools/', 'case-studies/']) {
  if (!urls.includes(new URL(route,siteUrl).href)) throw new Error('Missing public canonical page: /' + route);
}
const elements=urls.sort().map(url=>'  <url><loc>'+url.replaceAll('&','&amp;')+'</loc></url>');
writeFileSync('public/sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...elements, '</urlset>', ''
].join('\n'));
console.log('Public search sitemap:', urls.length, 'canonical URLs');

