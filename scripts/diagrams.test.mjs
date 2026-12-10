import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { renderAll, dir } from './diagram.mjs';

const { base } = JSON.parse(readFileSync(new URL('../site.json', import.meta.url), 'utf8'));

const rendered = await renderAll();
const bare = (s) => s.replace(/<defs>[\s\S]*?<\/defs>/g, '');

for (const [key, svg] of rendered) {
	const slug = key.slice(0, key.lastIndexOf('.'));
	test(`${key}: committed svg equals the render`, () => {
		const f = `${dir}/${key}.svg`;
		assert.ok(existsSync(f), `${key}.svg missing: run npm run diagram ${slug}`);
		assert.equal(readFileSync(f, 'utf8'), svg, `${key}.svg is stale: run npm run diagram ${slug}`);
	});
	test(`${key}: no literal colour or size outside <defs>`, () => {
		const s = bare(svg);
		for (const re of [/#[0-9a-f]{3,6}\b/i, /rgb\(/, /font-size=/, /stroke-width=/, /stroke-dasharray=/, /style="[^"]*(font-size|stroke-width|stroke-dasharray)/]) assert.doesNotMatch(s, re);
	});
	test(`${key}: links start with the site base`, () => {
		for (const [, h] of svg.matchAll(/\bhref="([^"]*)"/g)) assert.ok(h.startsWith(`${base}/`), `href ${h} lacks ${base}/`);
	});
}

test('ids never repeat across slugs', () => {
	const seen = new Map();
	for (const [key, svg] of rendered) {
		const slug = key.slice(0, key.lastIndexOf('.'));
		for (const [, id] of svg.matchAll(/\bid="([^"]+)"/g)) {
			assert.ok(!seen.has(id) || seen.get(id) === slug, `id ${id} in ${seen.get(id)} and ${slug}`);
			seen.set(id, slug);
		}
	}
});
