export function groupCounts(components) {
  const n = {};
  for (const { subcategory } of components) n[subcategory] = (n[subcategory] ?? 0) + 1;
  return Object.keys(n).sort().map((subcategory) => ({ subcategory, count: n[subcategory] }));
}
