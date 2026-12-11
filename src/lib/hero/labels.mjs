// Name tags for the squares: pick which labels fit, given the squares' screen points (CSS px, x y pairs).
const CHAR = 6.8, SIZE = 11, OFF = 28; // mono 11 px glyph width, text height, leader offset up-right

// Larger squares first (outline area); names "" and "PRAÇA" are skipped; a label that is off-canvas or overlaps a kept one is dropped.
export function layoutLabels(data, pts, w, h) {
  const { sqRingStart, sqRingOwner, sqXY, squareNames } = data;
  const area = new Float64Array(squareNames.length);
  for (let r = 0; r < sqRingOwner.length; r++) {
    let a = 0;
    const s = sqRingStart[r], e = sqRingStart[r + 1];
    for (let i = s; i < e; i++) {
      const j = i + 1 < e ? i + 1 : s;
      a += sqXY[2 * i] * sqXY[2 * j + 1] - sqXY[2 * j] * sqXY[2 * i + 1];
    }
    area[sqRingOwner[r]] += Math.abs(a);
  }
  const out = [], boxes = [];
  const order = Array.from(area.keys()).sort((a, b) => area[b] - area[a]);
  for (const i of order) {
    const text = (squareNames[i] || '').split(' / ')[0].trim();
    const x = pts[2 * i], y = pts[2 * i + 1];
    if (!text || text === 'PRAÇA' || x < 0 || y < 0 || x > w || y > h) continue;
    const tx = x + OFF + 3, ty = y - OFF, tw = text.length * CHAR;
    const box = [tx, ty - SIZE, tx + tw, ty + 3];
    if (box[2] > w - 4 || box[1] < 4) continue;
    if (boxes.some((b) => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1])) continue;
    boxes.push(box);
    out.push({ x, y, lx: x + OFF, ly: y - OFF, tx, ty, text });
  }
  return out;
}
