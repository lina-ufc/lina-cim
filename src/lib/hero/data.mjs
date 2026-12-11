// Reads the binary written by scripts/export-hero-data.py: u32 header length, JSON header, then
// the arrays in header order, each padded to 4 bytes. Typed-array views, no copies.
const TYPES = { Uint32: Uint32Array, Int32: Int32Array, Uint16: Uint16Array };

export function parseHeroData(buf) {
  const hlen = new DataView(buf).getUint32(0, true);
  const head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hlen)));
  const out = { origin: head.origin, distP95: head.distP95 };
  let off = 4 + hlen;
  for (const { name, type, length } of head.arrays) {
    const T = TYPES[type];
    out[name] = new T(buf, off, length);
    off += Math.ceil((length * T.BYTES_PER_ELEMENT) / 4) * 4;
  }
  // xy is delta-encoded per ring (first vertex absolute); decode into a new array.
  const xy = out.xy.slice();
  for (let r = 0; r < out.ringStart.length - 1; r++)
    for (let i = (out.ringStart[r] + 1) * 2; i < out.ringStart[r + 1] * 2; i++) xy[i] += xy[i - 2];
  out.xy = xy;
  return out;
}
