import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const checker = fileURLToPath(new URL('./check-site.py', import.meta.url));
const page = (head = '', body = '') => `<!doctype html><html><head><title>Fixture</title><link rel="canonical" href="https://portfolio.test/">${head}</head><body><main><h1>Fixture</h1>${body}</main></body></html>`;

function check({ head = '', body = '', files = {}, privateFixture = false } = {}) {
  const temporary = mkdtempSync(join(tmpdir(), 'portfolio-integrity-'));
  const root = join(temporary, 'public');
  try {
    mkdirSync(root);
    writeFileSync(join(root, 'index.html'), page(head, body));
    for (const [path, content] of Object.entries(files)) {
      const target = join(root, path);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, content);
    }
    const args = privateFixture ? ['-c',
      'import hashlib, pathlib, runpy, sys; scope = runpy.run_path(sys.argv[1]); scope["PRIVATE_DOCUMENT_HASHES"].add(hashlib.sha256(b"%PDF-private test fixture").hexdigest()); sys.exit(scope["SiteCheck"](pathlib.Path(sys.argv[2])).run())',
      checker, root] : [checker, root];
    return spawnSync('python3', args, { encoding: 'utf8' });
  } finally {
    rmSync(temporary, { recursive: true, force: true });
  }
}

test('local social images, encoded asset names and internal fragments resolve', () => {
  const result = check({
    head: '<meta property="og:image" content="https://portfolio.test/media/social/a%20card.svg"><meta name="twitter:image" content="/media/social/a%20card.svg">',
    body: '<a href="/guide/#detail">Guide</a>',
    files: { 'media/social/a card.svg': '<svg/>', 'guide/index.html': page('', '<section id="detail">Detail</section>') }
  });
  assert.equal(result.status, 0, result.stderr);
});

test('missing and empty social-image references fail the release check', () => {
  const result = check({ head: '<meta property="og:image" content="/media/social/missing.png"><meta name="twitter:image" content="">' });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /missing local target: \/media\/social\/missing\.png/);
  assert.match(result.stderr, /twitter:image metadata has no image URL/);
});

test('malformed local links are diagnosed instead of silently normalized', () => {
  const result = check({
    body: '<a href="/guide/\n#detail">Control character</a><a href="/bad%ZZ.txt">Bad escape</a>',
    files: { 'guide/index.html': page('', '<section id="detail">Detail</section>'), 'bad%ZZ.txt': 'fixture' }
  });
  assert.equal(result.status, 1);
  assert.equal((result.stderr.match(/malformed local URL/g) || []).length, 2);
});

test('malformed URL authorities produce a diagnostic without crashing the checker', () => {
  const result = check({ body: '<a href="https://[broken">Malformed authority</a><a href="https:/portfolio.test/guide/">Missing authority</a>' });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /malformed URL/);
  assert.match(result.stderr, /HTTP URL lacks a hostname/);
  assert.doesNotMatch(result.stderr, /Traceback/);
});

test('external image references remain outside the local-file check', () => {
  const result = check({ head: '<meta property="og:image" content="https://images.example.invalid/external.png">' });
  assert.equal(result.status, 0, result.stderr);
});

test('unlinked personal-document files block publication', () => {
  const result = check({ files: {
    'downloads/josh-ibitoye-resume.pdf': '%PDF-fixture',
    'uploads/resume.pdf': '%PDF-fixture',
    'uploads/ECC-DFE-Certificate.pdf': '%PDF-fixture',
    'media/recognition/nita-award-original.pdf': '%PDF-fixture'
  } });
  assert.equal(result.status, 1);
  assert.equal((result.stderr.match(/private document path was published/g) || []).length, 4);
});

test('a renamed private PDF is blocked without keeping the original in the repository', () => {
  const result = check({ privateFixture: true, files: { 'media/renamed.PDF': '%PDF-private test fixture' } });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /private document content was published/);
});
