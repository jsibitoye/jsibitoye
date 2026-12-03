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
  '--gc',
  '--minify',
  '--cleanDestinationDir',
  '--baseURL', siteUrl.href,
], { stdio: 'inherit' });
if (result.error) throw result.error;
process.exit(result.status ?? 1);
