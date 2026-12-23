// Turns a finished exercise app into the demo the book embeds: type check,
// `vite build`, and everything in one file, demos/<name>/index.html.
//
//   node scripts/exercise-pictures/build-demo.mjs <app folder> <name>
//
// The app folder is a starter app with its npm packages installed. It stays
// outside the repo, because it holds the readable solution.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const [app, name] = process.argv.slice(2);
if (!app || !/^[a-z0-9-]+$/.test(name ?? '')) {
  console.error('usage: build-demo.mjs <app folder> <name>');
  process.exit(2);
}
const cwd = resolve(app);
const out = mkdtempSync(join(tmpdir(), 'demo-'));
const run = (tool, ...args) => execFileSync(join(cwd, 'node_modules/.bin', tool), args, { cwd, stdio: ['ignore', 'ignore', 'inherit'] });

try {
  run('tsc', '--noEmit');
  run('vite', 'build', '--base', './', '--outDir', out, '--emptyOutDir', '--assetsInlineLimit', '100000000');

  const used = new Set(['index.html']);
  const read = (path) => { const file = path.replace(/^\.\//, ''); used.add(file); return readFileSync(join(out, file), 'utf8'); };
  const styles = [], scripts = [];
  let html = read('index.html')
    .replace(/\s*<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/g, (_, src) => { scripts.push(read(src).trim()); return ''; })
    .replace(/\s*<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g, (_, href) => { styles.push(read(href).trim()); return ''; });
  // The frame in the book has no margin of its own, and it is narrower than
  // some drawings, above all on a phone.
  styles.push('body{margin:1rem auto;padding:0 1rem}svg{max-width:100%;height:auto}');
  html = html
    .replace('</head>', () => `<style>${styles.join('\n')}</style></head>`)
    .replace('</body>', () => `<script type="module">${scripts.join('\n').replaceAll('</script', '<\\/script')}</script></body>`);

  const left = readdirSync(out, { recursive: true, withFileTypes: true })
    .filter((f) => f.isFile()).map((f) => join(f.parentPath, f.name).slice(out.length + 1)).filter((f) => !used.has(f));
  if (left.length) throw new Error(`the demo must be one file, but the build also wrote ${left.join(', ')}`);

  const target = fileURLToPath(new URL(`../../demos/${name}/`, import.meta.url));
  mkdirSync(target, { recursive: true });
  writeFileSync(`${target}index.html`, html);
  console.log(`${target}index.html  ${html.length} bytes`);
} finally {
  rmSync(out, { recursive: true, force: true });
}
