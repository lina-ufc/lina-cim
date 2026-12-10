// Pointy-top regular hexagon, the server glyph, as an SVG points string.
// The .dg-server class adds a 6-unit round stroke, so the drawn radius is r + 3.
export const hex = (cx, cy, r) =>
	[0, 1, 2, 3, 4, 5]
		.map((i) => {
			const t = ((i * 60 - 90) * Math.PI) / 180;
			return `${+(cx + r * Math.cos(t)).toFixed(1)},${+(cy + r * Math.sin(t)).toFixed(1)}`;
		})
		.join(' ');

// ---- Connectors (design system §4.1) --------------------------------------------------------
// A node is { kind: 'rect', x, y, w, h } | { kind: 'circle', cx, cy, r } | { kind: 'hex', cx, cy, r }.
// port(node, side, offset) returns the point where a line meets the node, already pulled back by
// GAP so the arrow tip never touches the outline, plus the outward normal (nx, ny) of that side.
export const GAP = 4;
const HEX_STROKE = 3; // .dg-server draws a 6-unit round stroke: drawn radius is r + 3.

export function port(n, side, offset = 0) {
	const N = { N: [0, -1], S: [0, 1], E: [1, 0], W: [-1, 0] }[side];
	if (!N) throw new Error(`port: unknown side ${side}`);
	const [nx, ny] = N;
	if (n.kind === 'rect') {
		const cx = n.x + n.w / 2, cy = n.y + n.h / 2;
		if (side === 'N' || side === 'S') {
			if (Math.abs(offset) > n.w / 2 - 8) throw new Error('port: offset reaches a corner');
			return { x: cx + offset, y: (side === 'N' ? n.y : n.y + n.h) + ny * GAP, nx, ny };
		}
		if (Math.abs(offset) > n.h / 2 - 8) throw new Error('port: offset reaches a corner');
		return { x: (side === 'W' ? n.x : n.x + n.w) + nx * GAP, y: cy + offset, nx, ny };
	}
	if (offset) throw new Error('port: circles and hexagons take compass ports only');
	if (n.kind === 'circle') return { x: n.cx + nx * (n.r + GAP), y: n.cy + ny * (n.r + GAP), nx, ny };
	// Pointy-top hexagon: E/W meet the vertical flat sides; N/S meet the vertices on the symmetry axis.
	const R = n.r + HEX_STROKE;
	const d = side === 'E' || side === 'W' ? R * Math.cos(Math.PI / 6) : R;
	return { x: n.cx + nx * (d + GAP), y: n.cy + ny * (d + GAP), nx, ny };
}

const f = (v) => +v.toFixed(1);

// Polyline with rounded corners (radius clipped to half of each segment).
function rounded(pts, r) {
	let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
	for (let i = 1; i < pts.length - 1; i++) {
		const [px, py] = pts[i - 1], [x, y] = pts[i], [qx, qy] = pts[i + 1];
		const l1 = Math.hypot(x - px, y - py), l2 = Math.hypot(qx - x, qy - y);
		const k = Math.min(r, l1 / 2, l2 / 2);
		const a = [x - ((x - px) / l1) * k, y - ((y - py) / l1) * k];
		const b = [x + ((qx - x) / l2) * k, y + ((qy - y) / l2) * k];
		d += ` L${f(a[0])},${f(a[1])} Q${f(x)},${f(y)} ${f(b[0])},${f(b[1])}`;
	}
	const [ex, ey] = pts[pts.length - 1];
	return `${d} L${f(ex)},${f(ey)}`;
}

// link(a, b, opts): path from port a to port b that leaves a along a's normal and arrives at b
// along -b's normal, so both ends are perpendicular to their nodes.
//   style 'elbow' (default): orthogonal route with 8-unit rounded corners; `via` sets the x (or y)
//   of the middle run when both normals are parallel.
//   style 's': cubic S-curve whose control points lie on the two normals.
// Every route keeps a straight lead of at least LEAD units at each end, where the arrowhead sits.
export const LEAD = 16;
export function link(a, b, { style = 'elbow', via, r = 8 } = {}) {
	if (style === 's') {
		const dist = Math.hypot(b.x - a.x, b.y - a.y);
		const k = Math.max(LEAD * 1.5, dist * 0.45);
		return `M${f(a.x)},${f(a.y)} C${f(a.x + a.nx * k)},${f(a.y + a.ny * k)} ${f(b.x + b.nx * k)},${f(b.y + b.ny * k)} ${f(b.x)},${f(b.y)}`;
	}
	const A = [a.x, a.y], B = [b.x, b.y];
	const horizA = a.nx !== 0, horizB = b.nx !== 0;
	let pts;
	if (horizA && horizB) {
		if (Math.abs(a.y - b.y) < 0.5) pts = [A, B];
		else { const m = via ?? (a.x + b.x) / 2; pts = [A, [m, a.y], [m, b.y], B]; }
	} else if (!horizA && !horizB) {
		if (Math.abs(a.x - b.x) < 0.5) pts = [A, B];
		else { const m = via ?? (a.y + b.y) / 2; pts = [A, [a.x, m], [b.x, m], B]; }
	} else if (horizA) pts = [A, [b.x, a.y], B];
	else pts = [A, [a.x, b.y], B];
	// Check the leads: the first and last segments must be straight runs of at least LEAD units.
	const first = Math.hypot(pts[1][0] - A[0], pts[1][1] - A[1]);
	const last = Math.hypot(B[0] - pts.at(-2)[0], B[1] - pts.at(-2)[1]);
	if (pts.length > 2 && (first < LEAD || last < LEAD)) throw new Error(`link: lead shorter than ${LEAD} units`);
	return rounded(pts, r);
}
