// Copies the Carcará component reference into the site.
// Usage: node scripts/sync-carcara.mjs [path-to-components.json]  (default ../carcara/docs/components.json)
import { copyFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.resolve(process.argv[2] ?? path.join(root, '..', 'carcara', 'docs', 'components.json'));
mkdirSync(path.join(root, 'src', 'data'), { recursive: true });
copyFileSync(src, path.join(root, 'src', 'data', 'carcara-components.json'));
// Logos live next to components.json in carcara/docs/assets.
const logos = path.join(path.dirname(src), 'assets');
mkdirSync(path.join(root, 'src', 'assets', 'carcara'), { recursive: true });
for (const f of ['logo_carcara.svg', 'logo_carcara_mono.svg'])
  copyFileSync(path.join(logos, f), path.join(root, 'src', 'assets', 'carcara', f));
