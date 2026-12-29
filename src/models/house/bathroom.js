// Bathroom. Millimetres; zero on the floor at the wall, middle of the width; +z = into the room.
import { circle, offset } from '../geometry.js';
import { FLAT, bend, box, curve, fillet, mitre, plate, profile, random, rect, sheet, solid, taper, tube, turn } from '../props/kit.js';
import { RAISED, panelSlab } from '../props/building.js';

const stand = (m, x = 0, y = 0, z = 0) => m.setBasis([x, y, z], ...FLAT);

/** Turns a solid into a bowl you look into. Its lid stays out: it would close the opening. */
function insideOut(m, draw) {
  const i0 = m.i.length, n0 = m.n.length; draw();
  const z = (v) => m.p[3 * v + 1], top = Math.max(...m.i.slice(i0).map(z)), tris = m.i.splice(i0);
  for (let f = 0; f < tris.length; f += 3) { const [a, b, c] = tris.slice(f, f + 3); if (Math.min(z(a), z(b), z(c)) < top - 1e-6) m.i.push(a, c, b); }
  for (let q = n0; q < m.n.length; q++) m.n[q] = -m.n[q];
}

/** Enamelled alcove tub, L long, 760 deep, 400 high. Tap end on +x. */
export function tub(L = 1520) {
  const D = 760, well = fillet([[-L / 2 + 190, -D + 85, 130], [L / 2 - 95, -D + 85, 110], [L / 2 - 95, -70, 110], [-L / 2 + 190, -70, 130]], { seg: 10 }); // outline plane: x, -z
  return [solid('tub', 'enamel_white', (m) => {
    stand(m); const o = plate(-L / 2, L / 2, -D, 0, 14, 4);
    m.loft(o, profile([[-6, 0], [-6, 360], [0, 366, 4], [0, 394, 12], [-12, 402, 4]], { seg: 4 })).cap(offset(o, -12), [offset(well, 12)], 402).cap(offset(o, -6), [], 0, false);
    m.loft(well, profile([[12, 402], [0, 402, 12], [-4, 380]], { seg: 4 })); // rolled rim, then the bowl
  }), solid('tub_bowl', 'enamel_white', (m) => {
    m.setBasis([47.5, 0, 377.5], ...FLAT); const o = offset(well, -4).map((p) => ({ ...p, x: p.x - 47.5, y: p.y + 377.5 }));
    const rows = [[1, 381], [0.985, 330], [0.96, 200], [0.93, 110], [0.88, 74], [0.8, 58], [0.6, 52], [0.3, 50]];
    insideOut(m, () => taper(m, o, [...rows].reverse()));
  }), solid('tub_fittings', 'steel_polished', (m) => {
    m.setBasis([L / 2 - 104, 270, D / 2], [0, 0, 1], [0, 1, 0], [-1, 0, 0]); turn(m, [[0, 0], [36, 0], [36, 4, 2], [28, 8, 3], [0, 8]], 32); // overflow
    stand(m, L / 2 - 260, 49, D / 2); turn(m, [[0, 0], [36, 0], [36, 4, 2], [28, 5, 2], [22, 2], [0, 2]], 32);
    m.setBasis([L / 2, 0, D / 2], [0, 0, 1], [0, 1, 0], [-1, 0, 0]); // on the end wall
    const flange = (y, r) => { const b = m.b; m.setBasis([L / 2, y, D / 2], [0, 0, 1], [0, 1, 0], [-1, 0, 0]); turn(m, [[0, 0], [r, 0], [r, 4, 2], [r * 0.5, 12, 5], [0, 12]], 32); m.b = b; };
    flange(560, 34); flange(800, 78); flange(1980, 30); m.setBasis();
    tube(m, bend([[L / 2, 560, D / 2], [L / 2 - 130, 560, D / 2], [L / 2 - 138, 522, D / 2]], 26, 6), 19, { n: 18, cap: 'flat' });
    tube(m, [[L / 2, 800, D / 2], [L / 2 - 52, 800, D / 2]], 20, { n: 18 }); tube(m, [[L / 2 - 44, 800, D / 2], [L / 2 - 52, 764, D / 2], [L / 2 - 58, 710, D / 2]], (t) => 9 - 3 * t, { n: 12 });
    tube(m, bend([[L / 2, 1980, D / 2], [L / 2 - 90, 1985, D / 2], [L / 2 - 150, 1930, D / 2]], 40, 6), 10, { n: 14 }); m.setBasis([L / 2 - 146, 1934, D / 2], [0, 0, 1], [-0.6, 0.8, 0], [-0.8, -0.6, 0]); turn(m, [[0, 0], [14, 0], [16, 24, 6], [40, 52, 10], [41, 62, 2], [0, 62]], 32);
  })];
}
/** Shower curtain on its rail over a tub L long; bunched at the far end. */
export const showerCurtain = (L = 1700) => [solid('shower_rail', 'steel_polished', (m) => { tube(m, [[-L / 2, 1990, 0], [L / 2, 1990, 0]], 12.5, { n: 18, cap: 'flat' }); for (const s of [-1, 1]) { if (s > 0) m.setBasis([L / 2, 1990, 0], [0, 0, 1], [0, 1, 0], [-1, 0, 0]); else m.setBasis([-L / 2, 1990, 0], [0, 0, -1], [0, 1, 0], [1, 0, 0]); turn(m, [[0, 0], [30, 0], [30, 5, 2], [16, 14, 4], [0, 14]], 28); } for (let i = 0; i < 10; i++) tube(m.setBasis(), Array.from({ length: 14 }, (_, k) => [-L / 2 + 50 + i * 62, 1978 + 27 * Math.cos(k / 7 * Math.PI), 27 * 0.8 * Math.sin(k / 7 * Math.PI)]), 1.6, { n: 6, closed: true }); }),
  solid('shower_curtain', 'fabric_sheet', (m) => sheet(m, (u, v) => { const d = 1 - v; return [-L / 2 + 30 + u * 600 * (1 + 0.1 * d), 1955 - d * 1740, 30 * (0.6 + 0.6 * d) * (0.75 + 0.25 * Math.sin(u * 23)) * Math.sin(u * 10 * 2 * Math.PI + d * (1 + Math.sin(u * 31)) + 0.7 * Math.sin(u * 13)) + 6 * Math.sin(u * 7 + d * 4) + 22 * d]; }, 110, 14, 1.2, { size: [1700, 1740] }))];

/** Two-piece toilet, 700 deep, seat 400 high. */
export function toilet() {
  const oval = (a, b, n = 48) => Array.from({ length: n }, (_, i) => { const w = i / n * 2 * Math.PI, x = a * Math.cos(w), s = Math.sin(w), y = (s < 0 ? b : b * 0.72) * s, l = Math.hypot(x / a / a, y / b / b); return { x, y, nx: x / a / a / l, ny: y / b / b / l }; });
  const bowl = oval(180, 262), c = [0, 440]; // outline y points to the wall
  const rim = (m, y) => m.setBasis([c[0], y, c[1]], ...FLAT);
  return [solid('toilet_bowl', 'porcelain', (m) => {
    rim(m, 0); taper(m, bowl, [[0.66, 0], [0.68, 8], [0.6, 40], [0.56, 120], [0.62, 200], [0.82, 290], [0.97, 350], [1, 372], [1, 384], [0.985, 391], [0.84, 392], [0.8, 384], [0.78, 350], [0.62, 280], [0.4, 225], [0.2, 214]]);
    m.setBasis(); box(m, [-105, 105], [170, 380], [20, 300], 30); m.setBasis([0, 0, 130], ...FLAT); taper(m, plate(-95, 95, -110, 110, 45, 6), [[1, 0], [1, 6], [0.86, 40], [0.84, 250], [0.9, 300]]);
  }), solid('toilet_tank', 'porcelain', (m) => { stand(m, 0, 0, 108); taper(m, plate(-215, 215, -92, 92, 34, 6), [[0.86, 384], [0.9, 392], [0.97, 560], [1, 730]]); taper(m, plate(-224, 224, -100, 100, 36, 6), [[0.98, 731], [1, 734], [1, 754], [0.985, 764], [0.94, 768], [0.5, 770]]); }),
  solid('toilet_seat', 'plastic_white', (m) => { rim(m, 0); taper(m, bowl.map((p) => ({ ...p, x: p.x * 1.03, y: p.y * 1.02 })), [[0.98, 394], [1, 397], [1, 409], [0.985, 414], [0.6, 416]]); taper(m, bowl.map((p) => ({ ...p, x: p.x * 1.02, y: p.y * 1.01 })), [[0.98, 418], [1, 421], [1, 429], [0.97, 435], [0.8, 440], [0.4, 443]]); m.setBasis(); for (const s of [-1, 1]) tube(m, [[s * 50, 420, 240], [s * 90, 420, 240]], 12, { n: 14 }); }),
  solid('toilet_lever', 'steel_polished', (m) => { m.setBasis([-150, 690, 198]); turn(m, [[0, 0], [15, 0], [13, 12, 3], [0, 13]], 24); m.setBasis(); tube(m, [[-150, 690, 214], [-120, 686, 220], [-78, 676, 220]], (t) => 6 + 2.5 * t, { n: 12 }); }),
  solid('toilet_supply', 'steel_polished', (m) => { tube(m, curve([[-150, 392, 100], [-162, 300, 70], [-200, 200, 60], [-190, 160, 60]], 6), 5, { n: 10 }); tube(m, [[-190, 165, 0], [-190, 165, 66]], 8, { n: 12 }); m.setBasis([-190, 165, 66]); turn(m, [[0, 0], [16, 0], [19, 6, 3], [16, 14, 3], [0, 14]], 20); })];
}
export const toiletRoll = () => [solid('roll_holder', 'steel_polished', (m) => { for (const s of [-1, 1]) { m.setBasis([s * 78, 0, 0]); turn(m, [[0, 0], [20, 0], [20, 5, 2], [9, 14, 5], [8, 60, 4], [0, 62]], 24); } m.setBasis(); tube(m, [[-78, 0, 52], [78, 0, 52]], 8, { n: 14 }); }), solid('toilet_roll', 'paper_white', (m) => { m.setBasis([-52, -10, 52], [0, 0, -1], [0, 1, 0], [1, 0, 0]); turn(m, [[19, 0], [55, 0, 2], [55, 104, 2], [19, 104], [19, 0]], 40); m.setBasis(); sheet(m, (u, v) => [(v - 0.5) * 102, -10 - 130 * (1 - u), 52 + 55.6 + 3 * Math.sin((1 - u) * 3)], 6, 1, 0.4, { size: [130, 102] }); })];

/** Vanity cabinet with an oval basin and tap, 600 x 480 x 850. */
export function vanity() {
  const w = 300, basin = circle(1, 48).map((p) => { const x = 215 * p.x, y = 150 * p.y, l = Math.hypot(p.x / 215, p.y / 150); return { x, y, nx: p.x / 215 / l, ny: p.y / 150 / l }; }), C = [0, 255];
  return [solid('vanity_body', 'trim_paint', (m) => { box(m, [-w, w], [90, 640], [0, 455], 2, { grain: 'y' }); for (const s of [-1, 1]) box(m, s > 0 ? [w - 16, w] : [-w, 16 - w], [640, 812], [0, 455], 2, { grain: 'y' }); box(m, [-w, w], [640, 812], [437, 455], 2); }), solid('vanity_kick', 'plastic_black', (m) => box(m, [-w + 4, w - 4], [0, 91], [0, 400], 1)),
    solid('vanity_doors', 'trim_paint', (m) => { m.setBasis([0, 0, 464]); for (const s of [-1, 1]) panelSlab(m, s > 0 ? 3 : -w + 12, s > 0 ? w - 12 : -3, 104, 796, 18, [s > 0 ? [55, w - 64, 156, 744] : [-w + 64, -55, 156, 744]], RAISED.map(([d, z, f]) => [d * 0.75, z * 0.7, f]), { back: false, e: 3 }); }),
    solid('vanity_knobs', 'brass_worn', (m) => { for (const s of [-1, 1]) { m.setBasis([s * 30, 700, 473]); turn(m, [[0, 0], [8, 0], [6, 9, 4], [14, 17, 5], [13, 25, 6], [0, 27]], 20); } }),
    solid('vanity_top', 'porcelain', (m) => {
      stand(m, C[0], 812, C[1]); const o = plate(-w - 8, w + 8, -225, 255, 12, 4), D = -150; // basin moulded into the top
      m.loft(o, profile([[-2, 0], [0, 0, 2], [0, 34, 8], [-8, 34]])).cap(offset(o, -8), [offset(basin, 14)], 34); m.loft(basin, profile([[14, 34], [0, 34, 14], [-10, 0]], { seg: 5 }));
      insideOut(m, () => taper(m, offset(basin, -10), [[0.3, D + 12], [0.5, D + 16], [0.72, D + 34], [0.88, D + 68], [0.96, D + 108], [1, 0]]));
      m.setBasis(); box(m, [-w - 8, w + 8], [844, 930], [0, 18], 6);
    }),
    solid('vanity_tap', 'steel_polished', (m) => { stand(m, 0, 846, 62); m.slab(plate(-80, 80, -24, 24, 23, 6), 0, 8, 3); turn(m, [[0, 8], [22, 8], [18, 50, 6], [0, 56]], 24); m.setBasis(); tube(m, bend([[0, 880, 62], [0, 920, 100], [0, 910, 178], [0, 890, 182]], 24, 6), 11, { n: 16, cap: 'flat' }); for (const s of [-1, 1]) { stand(m, s * 55, 854, 62); turn(m, [[0, 0], [17, 0], [15, 20, 4], [21, 30, 5], [19, 44, 6], [0, 47]], 24); } stand(m, 0, 674, 255); turn(m, [[0, 0], [26, 0], [26, 4, 2], [0, 5]], 24); })];
}
/** Wall cabinet with two panelled doors, 560 x 700, 120 deep, zero in the middle of its back. */
export const wallCabinet = () => [solid('bath_cabinet', 'trim_paint', (m) => { box(m, [-280, 280], [-350, 350], [0, 104], 3); mitre(m.setBasis([0, 0, 104]), rect(-280, 280, -350, 350), profile([[-34, 0], [0, 0], [0, 16, 4], [-26, 18, 4], [-34, 10, 2]], { closed: true })); }), solid('bath_cabinet_doors', 'trim_paint', (m) => { for (const x of [-123.5, 123.5]) { m.setBasis(); box(m, [x - 121.5, x + 121.5], [-314, 314], [105, 113], 1); mitre(m.setBasis([x, 0, 112]), rect(-121.5, 121.5, -314, 314), profile([[-46, 0], [0, 0], [0, 11, 2], [-38, 11, 2], [-46, 3, 2]], { closed: true })); } }), solid('bath_cabinet_knobs', 'steel_polished', (m) => { for (const x of [-20, 20]) { m.setBasis([x, -210, 123]); turn(m, [[0, 0], [8, 0], [6, 8, 4], [13, 16, 5], [12, 23, 6], [0, 25]], 24); } })];
/** Wall lamp bar over the cabinet with three glass globes. */
export const mirrorLight = () => [solid('mirror_light', 'steel_polished', (m) => { m.slab(plate(-230, 230, -45, 45, 12, 5), 0, 24, 8); for (const x of [-150, 0, 150]) { m.setBasis([x, 0, 24]); turn(m, [[0, 0], [30, 0], [26, 24, 6], [0, 24]], 24); } }), solid('mirror_light_glow', 'lamp_glow', (m) => { for (const x of [-150, 0, 150]) { m.setBasis([x, 0, 44]); turn(m, [[0, 0], [22, 0, 4], [44, 40, 40], [30, 82, 34], [0, 88]], 28, { seg: 8 }); } })];
export const towelBar = () => [solid('towel_bar', 'steel_polished', (m) => { for (const s of [-1, 1]) { m.setBasis([s * 290, 0, 0]); turn(m, [[0, 0], [24, 0], [24, 5, 2], [10, 14, 5], [9, 66, 5], [0, 68]], 24); } m.setBasis(); tube(m, [[-292, 0, 58], [292, 0, 58]], 8, { n: 14 }); }), solid('towel', 'fabric_towel', (m) => { const r = 14, half = Math.PI * r, L = 1000, W = 420; sheet(m, (u, v) => { const x = (v - 0.5) * W, s = u * (L + half), front = 560, w = 6 * Math.sin(x * 0.035 + s * 0.004); if (s < front) return [x, -(front - s), 58 + r + 2 + w * (1 - s / front)]; if (s < front + half) { const a = (s - front) / r; return [x, r * Math.sin(a), 58 + (r + 2) * Math.cos(a)]; } return [x, -(s - front - half), 58 - r - 2 + w * 0.4]; }, 60, 16, 7, { size: [L, W] }); })];
export const bathMat = () => [solid('bath_mat', 'fabric_towel', (m) => { const r = random(5), n = Array.from({ length: 6 }, () => r() * 6); sheet(m, (u, v) => { const e = Math.min(u, 1 - u, v * 0.6, (1 - v) * 0.6) * 20; return [(u - 0.5) * 760, 3 + 9 * Math.min(1, e) + 1.6 * Math.sin(u * 60 + n[0]) * Math.sin(v * 38 + n[1]), (0.5 - v) * 480]; }, 60, 38, 4, { size: [760, 480] }); })];
export const shampoo = () => [['soap_green', 0, 190, 30], ['plastic_white', 78, 160, 26], ['plastic_orange', 148, 215, 28]].map(([material, x, h, r], i) => solid(`bottle_${i + 1}`, material, (m) => { stand(m, x, 0, 0); taper(m, plate(-r, r, -r * 0.62, r * 0.62, r * 0.55, 5), [[0.95, 0], [1, 4], [1, h * 0.7], [0.9, h * 0.8], [0.5, h * 0.86], [0.5, h * 0.875], [0.55, h * 0.885], [0.55, h - 3], [0.48, h]]); }));
export const toothMug = () => [solid('tooth_mug', 'porcelain', (m) => { stand(m); turn(m, [[0, 0], [33, 0, 3], [37, 92, 2], [33, 92, 2], [30, 6, 4], [0, 6]], 32); }), solid('toothbrush', 'plastic_red', (m) => tube(m, [[-20, 8, 0], [0, 90, 6], [26, 180, 12]], 3.4, { n: 8, squash: 1.4 })), solid('toothbrush_head', 'fabric_sheet', (m) => { m.setBasis([22, 160, 14], [0.96, -0.28, 0], [0.28, 0.96, 0], [0, 0, 1]); box(m, [-5, 5], [0, 24], [0, 11], 1); })];
