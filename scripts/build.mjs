import { copyFileSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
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
copyFileSync('static/robots.txt', 'public/robots.txt');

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
