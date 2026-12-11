// Stage windows in seconds. Each stage eases 0 -> 1 between its start and end.
export const STAGES = {
  outlines: { start: 0, end: 1.0 },
  labels: { start: 0.8, end: 2.0 },
  dots: { start: 1.8, end: 2.6 },
  footprints: { start: 2.4, end: 3.6 },
  links: { start: 3.4, end: 5.2 },
  colour: { start: 5.0, end: 6.8 },
  fade: { start: 7.0, end: 8.0 }, // dots, links and labels fade out; the outlines stay
  rise: { start: 7.0, end: 9.6 },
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

// The steps named in the hero's phase list, in order (fade runs with the rise and is not named).
export const PHASES = ['outlines', 'labels', 'dots', 'footprints', 'links', 'colour', 'rise'];

// Index in PHASES of the latest step that has started at time t.
export const phaseAt = (t) => PHASES.findLastIndex((k) => t >= STAGES[k].start);
