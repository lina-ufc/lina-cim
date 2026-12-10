// Renders src/diagrams/<slug>.mjs to <slug>.<locale>.svg. Usage: npm run diagram [slug]
import { readdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL, fileURLToPath } from 'node:url';

export const dir = fileURLToPath(new URL('../src/diagrams', import.meta.url));
const locales = ['pt-br', 'en'];

export async function renderAll(only) {
	const out = new Map();
	for (const f of readdirSync(dir).filter((f) => f.endsWith('.mjs')).sort()) {
		const slug = f.slice(0, -4);
		if (only && slug !== only) continue;
		const { draw } = await import(pathToFileURL(`${dir}/${f}`).href);
		for (const l of locales) out.set(`${slug}.${l}`, draw(l) + '\n');
	}
	return out;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
	const rendered = await renderAll(process.argv[2]);
	if (!rendered.size) throw new Error(`no figure${process.argv[2] ? ` named ${process.argv[2]}` : ''} in src/diagrams`);
	for (const [key, svg] of rendered) writeFileSync(`${dir}/${key}.svg`, svg);
	console.log(`rendered ${[...rendered.keys()].join(', ')}`);
}
