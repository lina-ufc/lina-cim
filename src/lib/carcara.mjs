export function groupCounts(components) {
  const n = {};
  for (const { subcategory } of components) n[subcategory] = (n[subcategory] ?? 0) + 1;
  return Object.keys(n).sort().map((subcategory) => ({ subcategory, count: n[subcategory] }));
}

export function groupBySubcategory(components) {
  const by = {};
  for (const c of components) (by[c.subcategory] ??= []).push(c);
  return Object.keys(by).sort().map((subcategory) => ({
    subcategory,
    items: by[subcategory].sort((a, b) => a.exposure - b.exposure || a.name.localeCompare(b.name)),
  }));
}

export const iconDataUri = (svg) => `data:image/svg+xml,${encodeURIComponent(svg)}`;

export const componentSlug = (id) =>
  id.replace(/^CRC_/, '')
    .replace(/([A-Z]{2,})to(?=[A-Z])/, '$1-to') // WKTto -> WKT-to
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .toLowerCase();

// Picks pt for pt-br, en otherwise; falls back to the other language when empty.
export function componentView(c, locale) {
  const [a, b] = locale === 'pt-br' ? ['pt', 'en'] : ['en', 'pt'];
  const pick = (d) => d?.[a] || d?.[b] || '';
  return {
    name: c.name,
    nickname: c.nickname,
    subcategory: c.subcategory,
    description: pick(c.description),
    inputs: (c.inputs ?? []).map((p) => ({ ...p, description: pick(p.description) })),
    outputs: (c.outputs ?? []).map((p) => ({ ...p, description: pick(p.description) })),
    modules: c.modules ?? [],
    version: c.componentVersion,
  };
}
