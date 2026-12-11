import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { N8AOPass } from 'n8ao';

// Stop 0 (magenta) = nearest square, last stop (teal) = farthest; same order as the static render.
export const RAMP = ['#d40e4d', '#d64a34', '#dd6c25', '#e39c0d', '#c0a519', '#7e9d40', '#3a9572', '#067780'];

const M = 0.1; // decimetres to metres
// Oblique orthographic camera, north up, seen from the south at ELEVATION degrees above the horizon.
// Desktop framing, fractions of the data rectangle: the view is spanX / zoom wide, its left edge is x of the way east, and
// the ground point on the screen line `line` of the way down is y of the way south. Near that line is the coast, just
// under the title's buttons: the sea above it keeps the title clear while the city fills the rest.
const VIEW = { zoom: 2, x: 0.02, y: 0.46, line: 0.45 };
const ELEVATION = (50 * Math.PI) / 180;
const INK = '#1f1a17';


// Data (x east, y north, dm) maps to scene (x, -z) in metres; ring b spans vertices ringStart[b]..ringStart[b+1].

export function buildingGeometry(data) {
  const { xy, height, dist, distP95, ringStart } = data;
  // Worst case per ring of n vertices: roof 3(n-2) + walls 6n vertices.
  const cap = 9 * (xy.length / 2);
  const pos = new Float32Array(cap * 3), nor = new Float32Array(cap * 3);
  const aH = new Float32Array(cap), aD = new Float32Array(cap);
  let c = 0;
  const push = (x, y, z, nx, ny, nz, h, d) => {
    pos.set([x, y, z], c * 3); nor.set([nx, ny, nz], c * 3); aH[c] = h; aD[c] = d; c++;
  };
  for (let b = 0; b + 1 < ringStart.length; b++) {
    const s = ringStart[b], n = ringStart[b + 1] - s;
    if (n < 3) continue;
    const h = height[b] * M, d = Math.min(dist[b] / distP95, 1);
    const X = (i) => xy[2 * (s + (i % n))] * M, Z = (i) => -xy[2 * (s + (i % n)) + 1] * M;
    const contour = Array.from({ length: n }, (_, i) => new THREE.Vector2(X(i), -Z(i)));
    for (let [i, j, k] of THREE.ShapeUtils.triangulateShape(contour, [])) {
      // earcut winding is not guaranteed: force counter-clockwise seen from above
      const a = contour[i], p = contour[j], q = contour[k];
      if ((p.x - a.x) * (q.y - a.y) - (p.y - a.y) * (q.x - a.x) < 0) [j, k] = [k, j];
      for (const v of [i, j, k]) push(X(v), 1, Z(v), 0, 1, 0, h, d);
    }
    for (let i = 0; i < n; i++) {
      const [ax, az, bx, bz] = [X(i), Z(i), X(i + 1), Z(i + 1)];
      // outward normal of a counter-clockwise ring seen from above
      const len = Math.hypot(bx - ax, bz - az) || 1, nx = -(bz - az) / len, nz = (bx - ax) / len;
      for (const [x, y, z] of [[ax, 0, az], [bx, 0, bz], [bx, 1, bz], [ax, 0, az], [bx, 1, bz], [ax, 1, az]])
        push(x, y, z, nx, 0, nz, h, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos.slice(0, c * 3), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor.slice(0, c * 3), 3));
  g.setAttribute('aHeight', new THREE.BufferAttribute(aH.slice(0, c), 1));
  g.setAttribute('aDist', new THREE.BufferAttribute(aD.slice(0, c), 1));
  return g;
}

const RAMP_GLSL = `
uniform vec3 uRamp[8];
vec3 ramp(float t) {
  float f = clamp(t, 0.0, 1.0) * 7.0;
  int i = int(min(floor(f), 6.0));
  return mix(uRamp[i], uRamp[i + 1], f - float(i));
}`;

export function createHero(canvas, data, background) {
  const gl = canvas.getContext('webgl2');
  if (!gl) throw new Error('WebGL2 unavailable');

  const { ringStart, xy, squareXY, nearest, height, sqRingStart, sqXY } = data;
  const renderer = new THREE.WebGLRenderer({ canvas, context: gl });
  renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio || 1, 1.5));
  renderer.shadowMap.enabled = true;
  // r187 removed PCFSoftShadowMap; PCFShadowMap is the soft filter now.
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(background);

  // Extent in metres.
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (let i = 0; i < xy.length; i += 2) {
    const x = xy[i] * M, z = -xy[i + 1] * M;
    minX = Math.min(minX, x); maxX = Math.max(maxX, x); minZ = Math.min(minZ, z); maxZ = Math.max(maxZ, z);
  }
  const cx = (minX + maxX) / 2, cz = (minZ + maxZ) / 2;
  const spanX = maxX - minX, spanZ = maxZ - minZ, R = Math.hypot(spanX, spanZ) / 2 + 100;

  // Lights.
  const sun = new THREE.DirectionalLight('#fff4e6', 2.4);
  // Low sun from the north-west (40 degrees up): shadows fall to the lower right and carry the depth of the plan view.
  const SUN = (40 * Math.PI) / 180, L = 1.5 * R;
  sun.position.set(cx - L * Math.cos(SUN) * Math.SQRT1_2, L * Math.sin(SUN), cz - L * Math.cos(SUN) * Math.SQRT1_2);
  sun.target.position.set(cx, 0, cz);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  Object.assign(sun.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: 1, far: 4 * R });
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 1;
  scene.add(sun, sun.target, new THREE.HemisphereLight('#ffffff', '#c9b9a6', 1.1));

  // Ground: shadow only, so the page background shows through unchanged.
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(spanX + 2 * R, spanZ + 2 * R).rotateX(-Math.PI / 2),
    new THREE.ShadowMaterial({ opacity: 0.22 }),
  );
  ground.position.set(cx, 0, cz);
  ground.receiveShadow = true;
  ground.userData.treatAsOpaque = true; // shadow-only mesh: N8AO must still give it contact AO
  scene.add(ground);

  // Square outlines: ink lines plus a hatch on the ground (screen-space diagonals, 2 px every 6 px, crisp at any zoom).
  const ol = [], fill = [];
  for (let r = 0; r + 1 < sqRingStart.length; r++) {
    const s0 = sqRingStart[r], n = sqRingStart[r + 1] - s0;
    const pt = (i) => [sqXY[2 * (s0 + (i % n))] * M, -sqXY[2 * (s0 + (i % n)) + 1] * M];
    for (let i = 0; i < n; i++) ol.push(pt(i)[0], 0.12, pt(i)[1], pt(i + 1)[0], 0.12, pt(i + 1)[1]);
    const contour = Array.from({ length: n }, (_, i) => new THREE.Vector2(pt(i)[0], -pt(i)[1]));
    for (const tri of THREE.ShapeUtils.triangulateShape(contour, [])) for (const i of tri) fill.push(pt(i)[0], 0.08, pt(i)[1]);
  }
  const geom = (a) => new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(a, 3));
  const outlineLines = new THREE.LineSegments(geom(ol), new THREE.LineBasicMaterial({ color: INK, transparent: true, opacity: 0, depthWrite: false }));
  const uHatch = { value: 0 };
  const outlineFill = new THREE.Mesh(geom(fill), new THREE.ShaderMaterial({
    uniforms: { uHatch, uColor: { value: new THREE.Color(INK) } },
    vertexShader: 'void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform vec3 uColor; uniform float uHatch;
      void main() { if (mod(gl_FragCoord.x + gl_FragCoord.y, 6.0) >= 2.0) discard; gl_FragColor = vec4(uColor, uHatch); }`,
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
  }));
  scene.add(outlineLines, outlineFill);

  // Footprints.
  const fp = [];
  for (let b = 0; b + 1 < ringStart.length; b++) {
    const s = ringStart[b], n = ringStart[b + 1] - s;
    for (let i = 0; i < n && n >= 3; i++) {
      const p = s + i, q = s + ((i + 1) % n);
      fp.push(xy[2 * p] * M, 0.15, -xy[2 * p + 1] * M, xy[2 * q] * M, 0.15, -xy[2 * q + 1] * M);
    }
  }
  const footprints = new THREE.LineSegments(
    new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(fp, 3)),
    new THREE.LineBasicMaterial({ color: INK, transparent: true, opacity: 0, depthWrite: false }),
  );
  scene.add(footprints);

  // Buildings: one mesh, height and colour driven by two uniforms; the depth material shares uRise.
  const uRise = { value: 0 }, uColour = { value: 0 }, uRamp = { value: RAMP.map((c) => new THREE.Color(c)) };
  const heightGlsl = (s) => s
    .replace('#include <common>', '#include <common>\nattribute float aHeight;\nattribute float aDist;\nuniform float uRise;\nvarying float vDist;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.y = transformed.y * aHeight * uRise + 0.1;\nvDist = aDist;');
  const material = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, metalness: 0 });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, { uRise, uColour, uRamp });
    shader.vertexShader = heightGlsl(shader.vertexShader);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nuniform float uColour;\nvarying float vDist;${RAMP_GLSL}`)
      .replace('vec4 diffuseColor = vec4( diffuse, opacity );',
        'vec4 diffuseColor = vec4( diffuse, opacity );\ndiffuseColor.rgb = mix(vec3(1.0), ramp(vDist), uColour);');
  };
  const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  depth.onBeforeCompile = (shader) => {
    shader.uniforms.uRise = uRise;
    shader.vertexShader = heightGlsl(shader.vertexShader);
  };
  const buildings = new THREE.Mesh(buildingGeometry(data), material);
  buildings.customDepthMaterial = depth;
  buildings.castShadow = buildings.receiveShadow = true;
  buildings.frustumCulled = false; // the shader moves vertices well above the bounding box
  buildings.visible = false; // shown with the footprints, flat until the rise
  scene.add(buildings);

  // Squares.
  const sq = new Float32Array(squareXY.length * 1.5);
  for (let i = 0; i < squareXY.length / 2; i++) sq.set([squareXY[2 * i] * M, 0.3, -squareXY[2 * i + 1] * M], 3 * i);
  const squares = new THREE.Points(
    new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(sq, 3)),
    new THREE.PointsMaterial({ color: INK, size: 0, sizeAttenuation: false, transparent: true, opacity: 0, depthTest: false, depthWrite: false }),
  );
  squares.material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <clipping_planes_fragment>',
      '#include <clipping_planes_fragment>\nif (length(gl_PointCoord - 0.5) > 0.5) discard;');
  };
  squares.frustumCulled = false;
  scene.add(squares);

  // Links: square to the mean of the building's vertices (at roof height); aT picks the moving end.
  const nB = nearest.length, lp = new Float32Array(nB * 6), le = new Float32Array(nB * 6), lt = new Float32Array(nB * 2);
  for (let b = 0; b < nB; b++) {
    const s = ringStart[b], n = ringStart[b + 1] - s;
    let mx = 0, mz = 0;
    for (let i = s; i < s + n; i++) { mx += xy[2 * i]; mz += xy[2 * i + 1]; }
    const end = [(mx / n) * M, height[b] * M, -(mz / n) * M], sqi = nearest[b];
    const start = [squareXY[2 * sqi] * M, 0.3, -squareXY[2 * sqi + 1] * M];
    lp.set(start, 6 * b); lp.set(start, 6 * b + 3); le.set(end, 6 * b); le.set(end, 6 * b + 3); lt[2 * b + 1] = 1;
  }
  const uLinks = { value: 0 }, uAlpha = { value: 1 };
  const links = new THREE.LineSegments(
    new THREE.BufferGeometry()
      .setAttribute('position', new THREE.BufferAttribute(lp, 3))
      .setAttribute('aEnd', new THREE.BufferAttribute(le, 3))
      .setAttribute('aT', new THREE.BufferAttribute(lt, 1)),
    new THREE.ShaderMaterial({
      uniforms: { uLinks, uAlpha, uRise, uColor: { value: new THREE.Color(INK) } },
      // The building end follows the roof: it sits on the ground until the rise.
      vertexShader: `attribute vec3 aEnd; attribute float aT; uniform float uLinks; uniform float uRise;
        void main() {
          vec3 e = vec3(aEnd.x, aEnd.y * uRise + 0.1, aEnd.z);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(mix(position, e, aT * uLinks), 1.0);
        }`,
      fragmentShader: 'uniform vec3 uColor; uniform float uAlpha; void main() { gl_FragColor = vec4(uColor, 0.5 * uAlpha); }',
      transparent: true,
      depthTest: false, // links stay visible over roofs
      depthWrite: false,
    }),
  );
  links.frustumCulled = false;
  scene.add(links);

  // Desktop: VIEW. Narrow screens: cover fit, as large as the data bbox allows, centred.
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 1);
  const D = 4000, sinE = Math.sin(ELEVATION), cosE = Math.cos(ELEVATION);
  camera.aspect = 1;
  const fit = () => {
    const narrow = globalThis.matchMedia?.('(max-width: 860px)').matches;
    const hw = (narrow ? Math.min(spanX, spanZ * sinE * camera.aspect) : spanX / VIEW.zoom) / 2, hh = hw / camera.aspect;
    // Ground point at the screen centre; the VIEW line sits (line - 0.5) of the height below it.
    const mx = narrow ? cx : minX + VIEW.x * spanX + hw, mz = narrow ? cz : minZ + VIEW.y * spanZ - ((VIEW.line - 0.5) * 2 * hh) / sinE;
    Object.assign(camera, { left: -hw, right: hw, top: hh, bottom: -hh, near: 1, far: 2 * D });
    camera.position.set(mx, sinE * D, mz + cosE * D);
    camera.lookAt(mx, 0, mz);
    camera.updateProjectionMatrix();
  };

  const composer = new EffectComposer(renderer);
  const ao = new N8AOPass(scene, camera, 1, 1);
  // World-unit radius for metre-scale blocks: dark bases and narrow streets, full resolution.
  ao.configuration.aoRadius = 25;
  ao.configuration.distanceFalloff = 1;
  ao.configuration.intensity = 5;
  ao.configuration.denoiseRadius = 12;
  ao.configuration.halfRes = false;
  ao.configuration.gammaCorrection = false; // OutputPass does the colour-space conversion
  composer.addPass(ao);
  const outPass = new OutputPass();
  composer.addPass(outPass);

  const render = () => composer.render();
  const resize = () => {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    camera.aspect = w / h;
    fit();
    render();
  };
  // CSS px (x, y per square point) relative to the canvas, for the HTML name tags.
  const squareScreen = () => {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1, out = new Float32Array(squareXY.length), p = new THREE.Vector3();
    camera.updateMatrixWorld();
    for (let i = 0; i < out.length / 2; i++) {
      p.set(sq[3 * i], sq[3 * i + 1], sq[3 * i + 2]).project(camera);
      out[2 * i] = ((p.x + 1) / 2) * w; out[2 * i + 1] = ((1 - p.y) / 2) * h;
    }
    return out;
  };
  const update = (v) => {
    outlineLines.material.opacity = 0.9 * v.outlines;
    uHatch.value = 0.55 * v.outlines;
    footprints.material.opacity = 0.85 * v.footprints;
    buildings.visible = v.footprints > 0;
    uRise.value = v.rise;
    const keep = 1 - v.fade; // dots, links and labels fade out before the rise
    squares.material.opacity = v.dots * keep;
    squares.material.size = 8 * v.dots * keep; // CSS px (three multiplies by the pixel ratio)
    uLinks.value = v.links;
    uAlpha.value = keep;
    uColour.value = v.colour;
    render();
  };
  const dispose = () => {
    scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); });
    depth.dispose();
    sun.shadow.dispose();
    // N8AOPass has no dispose of its own (Pass.dispose is a no-op): free its targets, quads and textures.
    for (const v of Object.values(ao)) if (typeof v?.dispose === 'function') v.dispose();
    outPass.dispose();
    composer.dispose();
    renderer.dispose();
  };

  resize();
  update({ outlines: 0, footprints: 0, dots: 0, links: 0, colour: 0, fade: 0, rise: 0 });
  return { update, resize, dispose, squareScreen };
}
