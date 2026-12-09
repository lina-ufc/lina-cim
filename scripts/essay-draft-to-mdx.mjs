// Convert a Carcará essay draft (plan 11 drafts/carcara-essay/*.pt.md) into its site MDX page.
// Usage: node scripts/essay-draft-to-mdx.mjs <draft.md> <chapter-slug> <out.mdx> [--hidden]
// Draft conventions: `> nota:` blocks -> <Note>, `::: painel` blocks -> <Panel>, `## Publicação` -> <Publication>.
// `[fonte: ...]` markers and the HTML comment are review-only and dropped.
import { readFileSync, writeFileSync } from 'node:fs';

const [draftPath, slug, outPath, flag] = process.argv.slice(2);
const src = readFileSync(draftPath, 'utf8');
const title = src.match(/^title: "\d+ · (.+)"$/m)[1];
let body = src.replace(/^---[\s\S]*?---\n/, '').replace(/<!--[\s\S]*?-->\n/, '');
const lede = body.match(/^\*\*([\s\S]+?)\*\*$/m)[1].replace(/\s*\n\s*/g, ' ');
body = body.slice(body.indexOf(`**${body.match(/^\*\*([\s\S]+?)\*\*$/m)[1]}**`)).replace(/^\*\*[\s\S]+?\*\*\n/, '');
body = body.replace(/\s*\[fonte:[^\]]*\]/g, '');

// Notes: consecutive `> ` lines starting with `> nota:`; drop notes left empty.
body = body.replace(/^> nota:([^\n]*(?:\n> [^\n]*)*)/gm, (_, rest) => {
	const text = rest.replace(/\n> /g, ' ').trim();
	return text ? `<Note>\n\n${text}\n\n</Note>` : '';
});
// Panels.
const attr = (s) => s.replace(/"/g, '&quot;');
body = body.replace(/^::: painel\n([\s\S]*?)\n:::$/gm, (_, block) => {
	const fields = {};
	let key;
	for (const line of block.split('\n')) {
		const m = line.match(/^(eyebrow|título|texto|diagrama): (.*)$/);
		if (m) fields[(key = m[1])] = m[2];
		else if (key) fields[key] += ' ' + line.trim();
	}
	const field = (k) => (fields[k] || '').trim();
	return `<Panel eyebrow="${attr(field('eyebrow'))}" title="${attr(field('título'))}" alt="${attr(field('diagrama'))}">\n\n${field('texto')}\n\n</Panel>`;
});
// Publication.
body = body.replace(/^## Publicação\n\n([\s\S]*)$/m, (_, list) => `<Publication>\n\n${list.trim()}\n\n</Publication>\n`);
body = body.replace(/\n{3,}/g, '\n\n').trim();

const up = '../../../../../../components/essay/';
const out = `---
title: ${title}
template: splash
pagination: false
${flag === '--hidden' ? 'sidebar:\n  hidden: true\n' : ''}---

import Essay from '${up}Essay.astro';
import Note from '${up}Note.astro';
import Panel from '${up}Panel.astro';
import Publication from '${up}Publication.astro';

<Essay chapter="${slug}" lede="${attr(lede)}">

${body}

</Essay>
`;
writeFileSync(outPath, out);
