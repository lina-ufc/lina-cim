// Vendors LInA tokens, fonts and the logo from a design-system checkout.
// Usage: node scripts/sync-lina.mjs [path-to-lina-design-system]  (default ../lina-design-system)
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.resolve(process.argv[2] ?? path.join(root, '..', 'lina-design-system'));
const lina = path.join(root, 'src', 'styles', 'lina');

const copy = (from, toDir) => {
	mkdirSync(toDir, { recursive: true });
	copyFileSync(path.join(src, from), path.join(toDir, path.basename(from)));
};

for (const t of ['colors', 'typography', 'spacing', 'radius', 'elevation', 'motion']) {
	copy(`tokens/${t}.css`, lina);
}
for (const f of [
	'Outfit-Light.ttf',
	'Outfit-Regular.ttf',
	'Outfit-Medium.ttf',
	'Outfit-ExtraBold.ttf',
	'JetBrainsMono-Regular.ttf',
	'OFL.txt',
	'OFL-JetBrainsMono.txt',
]) {
	copy(`assets/fonts/${f}`, path.join(lina, 'fonts'));
}
copy('assets/logos/sand/lina-horizontal-ferro.svg', path.join(root, 'src', 'assets'));

const rev = execFileSync('git', ['-C', src, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim();
writeFileSync(path.join(lina, 'SOURCE'), `lina-design-system ${rev}\n`);
