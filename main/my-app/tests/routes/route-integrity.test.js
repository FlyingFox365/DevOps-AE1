/** @jest-environment node */
//
// Static checks that need no browser and no database:
//  1. every internal link / router.push / redirect in the app points at a page that exists
//  2. every fetch('/api/...') in the app points at an API route that exists
// Catches broken links after folders are renamed or moved.
//
import fs from 'node:fs';
import path from 'node:path';

const APP_DIR = path.join(process.cwd(), 'app');

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]
  );
}

const files = walk(APP_DIR);
const sourceFiles = files.filter((f) => /\.(js|jsx)$/.test(f));

// ---- which pages / API routes exist ----
const segmentToRegex = (seg) => {
  if (/^\[\[\.\.\..+\]\]$/.test(seg) || /^\[\.\.\..+\]$/.test(seg)) return '.*';
  if (/^\[.+\]$/.test(seg)) return '[^/]+';
  return seg.replace(/[.*+?^${}()|\\]/g, '\\$&');
};

function routeRegex(file) {
  const rel = path.relative(APP_DIR, path.dirname(file)).split(path.sep).filter((s) => s && !/^\(.*\)$/.test(s));
  return new RegExp(`^/${rel.map(segmentToRegex).join('/')}${rel.length ? '' : ''}/?$`);
}

const pageRoutes = files.filter((f) => /[\\/]page\.(js|jsx|tsx)$/.test(f)).map(routeRegex);
const apiRoutes = files.filter((f) => /[\\/]route\.(js|ts)$/.test(f)).map(routeRegex);

// ---- what the code links to ----
const LINK_PATTERNS = [
  /href=\{?\s*["'`](\/[^"'`]*)["'`]/g,
  /router\.(?:push|replace)\(\s*["'`](\/[^"'`]*)["'`]/g,
  /location\.href\s*=\s*["'`](\/[^"'`]*)["'`]/g,
  /redirectTo:\s*["'`](\/[^"'`]*)["'`]/g,
];
const FETCH_PATTERN = /fetch\(\s*["'`](\/api\/[^"'`]*)["'`]/g;

const clean = (raw) => raw.replace(/\$\{[^}]*\}/g, 'x').split(/[?#]/)[0].replace(/\/+$/, '') || '/';

function collect(patterns) {
  const found = [];
  for (const file of sourceFiles) {
    const text = fs.readFileSync(file, 'utf8');
    for (const re of patterns) {
      for (const m of text.matchAll(re)) found.push({ file: path.relative(process.cwd(), file), link: clean(m[1]), raw: m[1] });
    }
  }
  return found;
}

describe('route integrity', () => {
  it('finds the pages and API routes it checks against', () => {
    expect(pageRoutes.length).toBeGreaterThan(5);
    expect(apiRoutes.length).toBeGreaterThan(5);
  });

  it('every internal link, router.push and redirect points at an existing page', () => {
    const links = collect(LINK_PATTERNS).filter((l) => !l.link.startsWith('/api/') && !/\.[a-z0-9]+$/i.test(l.link));
    const broken = links.filter((l) => !pageRoutes.some((re) => re.test(l.link)));
    expect(broken.map((b) => `${b.file} -> ${b.raw}`)).toEqual([]);
  });

  it("every fetch('/api/...') points at an existing API route", () => {
    const calls = collect([FETCH_PATTERN]);
    const broken = calls.filter((c) => !apiRoutes.some((re) => re.test(c.link)));
    expect(broken.map((b) => `${b.file} -> ${b.raw}`)).toEqual([]);
  });
});
