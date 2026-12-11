// Stage windows in seconds. Each stage eases 0 -> 1 between its start and end.
export const STAGES = {
  footprints: { start: 0, end: 1.5 },
  rise: { start: 1.2, end: 4.0 },
  squares: { start: 3.8, end: 4.8 },
  links: { start: 4.6, end: 6.8 },
  colour: { start: 6.4, end: 8.6 },
  fade: { start: 8.6, end: 9.6 }, // squares and links fade out
};

export const TOTAL = 9.6;

const clamp01 = (x) => Math.min(Math.max(x, 0), 1);
const easeInOutCubic = (p) => (p < 0.5 ? 4 * p * p * p : 1 - ((-2 * p + 2) ** 3) / 2);

export function stageValues(t) {
  const out = {};
  for (const [name, { start, end }] of Object.entries(STAGES)) {
    out[name] = easeInOutCubic(clamp01((t - start) / (end - start)));
  }
  return out;
}
