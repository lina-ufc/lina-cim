import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

export const MAX_LAG_DAYS = 30;

export function listPages(localeDir) {
  return fs
    .readdirSync(localeDir, { recursive: true })
    .filter((f) => /\.mdx?$/.test(f))
    .map((f) => f.split(path.sep).join('/'))
    .sort();
}

export function compareLocales({ pt, en, dates, maxLagDays }) {
  const enSet = new Set(en);
  const ptSet = new Set(pt);
  const lagging = [];
  for (const page of pt.filter((p) => enSet.has(p))) {
    const d = dates.get(page);
    if (d?.pt != null && d?.en != null && d.pt - d.en > maxLagDays * 86400) {
      lagging.push({ page, days: Math.floor((d.pt - d.en) / 86400) });
    }
  }
  return {
    missingInEn: pt.filter((p) => !enSet.has(p)),
    missingInPt: en.filter((p) => !ptSet.has(p)),
    lagging,
  };
}

function gitDate(file) {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%ct', '--', file], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return out ? Number(out) : null;
  } catch {
    return null;
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = 'src/content/docs';
  const pt = listPages(`${root}/pt-br`);
  const en = listPages(`${root}/en`);
  const dates = new Map(
    pt.map((p) => [p, { pt: gitDate(`${root}/pt-br/${p}`), en: gitDate(`${root}/en/${p}`) }]),
  );
  const r = compareLocales({ pt, en, dates, maxLagDays: MAX_LAG_DAYS });
  r.missingInEn.forEach((p) => console.error(`missing in en: ${p}`));
  r.missingInPt.forEach((p) => console.error(`missing in pt-br: ${p}`));
  r.lagging.forEach(({ page, days }) =>
    console.warn(`warning: en/${page} is ${days} days older than pt-br`),
  );
  if (r.missingInEn.length || r.missingInPt.length) process.exit(1);
  if (!r.lagging.length) console.log(`locales in sync: ${pt.length} pages`);
}
