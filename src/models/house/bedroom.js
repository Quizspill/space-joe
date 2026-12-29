// Joe's bedroom. Millimetres; zero on the floor at the wall, middle of the width; +z = into the room.
import { FLAT, box, face01, plate, puff, random, sheet, soft, solid, taper, tube, turn } from '../props/kit.js';
import { cushion, post, shade } from '../props/furniture.js';
import { RAISED, panelSlab } from '../props/building.js';

const stand = (m, x = 0, y = 0, z = 0) => m.setBasis([x, y, z], ...FLAT);
export const BED = { w: 1370, l: 1900, top: 590 };

/** Double bed, headboard at the wall: oak frame, box spring, mattress, sheet, two pillows, duvet folded back at Joe's side. */
export function bed() {
  const { w, l, top } = BED, h = w / 2, z0 = 70, parts = [];
  parts.push(solid('bed_frame', 'wood_oak', (m) => {
    for (const s of [-1, 1]) { post(m, s * (h + 38), 35, [[0, 0], [24, 0, 2], [32, 60, 10], [32, 900, 4], [40, 912, 4], [28, 926, 5], [38, 965, 28], [0, 996]], 28); post(m, s * (h + 38), z0 + l + 35, [[0, 0], [24, 0, 2], [32, 60, 10], [32, 480, 4], [40, 492, 4], [28, 506, 5], [38, 545, 28], [0, 576]], 28); box(m, s > 0 ? [h + 18, h + 42] : [-h - 42, -h - 18], [180, 340], [60, z0 + l + 20], 5, { grain: 'z' }); }
    for (const [y0, y1, z, t] of [[780, 880, 35, 30], [480, 560, 35, 26], [180, 340, z0 + l + 35, 26], [400, 470, z0 + l + 35, 28]]) box(m, [-h - 20, h + 20], [y0, y1], [z - t / 2, z + t / 2], 6);
    for (let i = -5; i <= 5; i++) post(m, i * 112, 35, [[0, 550], [9, 550], [15, 665, 40], [9, 790], [0, 790]], 14);
  }));
  parts.push(solid('box_spring', 'fabric_curtain', (m) => soft(m, [w, 190, l], 30, 160, undefined, [0, 290, z0 + l / 2])));
  parts.push(solid('mattress', 'fabric_sheet', (m) => soft(m, [w, 205, l], 48, 90, puff([h, 102, l / 2], [4, 7, 4], 2), [0, 480, z0 + l / 2])));
  const p = cushion('pillow_1', 'fabric_sheet', [640, 130, 420], { swell: [-14, 42, -14], wrinkle: 9, step: 42, pipe: false });
  parts.push({ ...p, position: [-0.33, 0.655, 0.32], rotation: [0.16, 0, 0] }, { ...p, name: 'pillow_2', position: [0.34, 0.66, 0.31], rotation: [0.2, 0.09, 0] });
  // duvet: lies over the mattress, hangs down the sides and the foot in soft folds; its head edge is turned back
  const W = w + 520, z1 = z0 + l + 14, len = 1560;
  parts.push(solid('duvet', 'fabric_bedding', (m) => sheet(m, (u, v) => {
    const a = (u - 0.5) * W, edge = h + 6, over = Math.max(0, Math.abs(a) - edge), s = Math.sign(a), d = v * len, z = z1 - d; // v = 0 at the foot
    const bump = 14 * Math.sin(a * 0.0061 + z * 0.004) * Math.sin(z * 0.0052 + 1) + 7 * Math.sin(a * 0.017 - z * 0.009) + 5 * Math.sin(z * 0.023 + a * 0.004), round = Math.min(1, over / 60);
    const fold = over ? Math.min(1, over / 150) * (13 * Math.sin(z * 0.021 + s) + 8 * Math.sin(z * 0.043)) : 0;
    const head = Math.max(0, (d - (len - 300)) / 300), foot = Math.max(0, 1 - d / 90);
    const y = top + 32 + bump * (1 - round) - (over < 60 ? 60 * (1 - Math.sqrt(1 - (over / 60) ** 2)) : 60 + (over - 60)) + 26 * Math.sin(Math.min(1, head * 1.2) * Math.PI) - 34 * foot * foot;
    return [s * Math.min(Math.abs(a), edge) + s * 40 * Math.sin(round * Math.PI / 2) + s * fold, Math.max(y, 262 + 18 * Math.sin(z * 0.011)), z + 10 * Math.sin(a * 0.01) * v];
  }, 72, 60, 24, { size: [W, len] })));
  parts.push(solid('duvet_fold', 'fabric_sheet', (m) => sheet(m, (u, v) => { const a = (u - 0.5) * (w + 60), t = v * Math.PI, z = z1 - len + 40 + 190 * (1 - v) + 10 * Math.sin(a * 0.01); return [a, top + 52 + 22 * Math.sin(Math.min(1, v * 1.1) * Math.PI / 2 + 0.4) + 9 * Math.sin(a * 0.0075 + 2) + 5 * Math.sin(a * 0.02 + z * 0.02) - 26 * v * v * Math.abs(Math.cos(t * 0.2)) - Math.max(0, Math.abs(a) - h + 40) ** 2 * 0.008, z]; }, 48, 12, 12, { size: [w, 230] })));
  return parts;
}
/** Nightstand with one drawer and an open shelf, 450 x 380 x 560. */
export const nightstand = () => [solid('body', 'wood_oak', (m) => { box(m, [-235, 235], [536, 560], [0, 390], 5); for (const x of [-220, 200]) box(m, [x, x + 20], [120, 536], [4, 376], 2, { grain: 'y' }); box(m, [-200, 200], [150, 168], [4, 370], 2); box(m, [-200, 200], [360, 376], [4, 370], 2); box(m, [-200, 200], [150, 536], [4, 12], 1); for (const s of [-1, 1]) for (const z of [26, 354]) post(m, s * 208, z, [[0, 0], [11, 0, 2], [17, 122], [0, 122]], 18); }), solid('drawer', 'wood_oak', (m) => { m.setBasis([0, 455, 372]); box(m, [-197, 197], [-74, 74], [-12, 8], 5); }), solid('knob', 'brass_worn', (m) => { m.setBasis([0, 455, 380]); turn(m, [[0, 0], [8, 0], [6, 9, 4], [15, 17, 5], [13, 26, 6], [0, 28]], 22); })];
export const tableLamp = () => [solid('base', 'porcelain', (m) => { stand(m); turn(m, [[0, 0], [62, 0, 3], [62, 10, 4], [36, 22, 8], [72, 90, 60], [44, 180, 40], [16, 214, 10], [14, 232, 2], [0, 232]], 44, { seg: 7 }); }), solid('neck', 'brass_worn', (m) => { stand(m); turn(m, [[0, 230], [16, 230], [16, 236, 2], [7, 240], [7, 268], [15, 270, 2], [15, 296, 2], [0, 296]], 20); for (let i = 0; i < 3; i++) { m.setBasis(); const a = i * 2.094; tube(m, [[0, 405, 0], [88 * Math.cos(a), 405, 88 * Math.sin(a)]], 1.5, { n: 5 }); } }), { ...shade('shade', 150, 95, 200), position: [0, 0.225, 0] }, solid('glow', 'lamp_glow', (m) => { stand(m, 0, 296, 0); turn(m, [[0, 0], [13, 0], [15, 20, 10], [29, 56, 24], [20, 86, 20], [0, 92]], 24, { seg: 6 }); })];
export const alarmClock = () => [solid('alarm', 'plastic_black', (m) => { m.setBasis([0, 32, 0]); m.slab(plate(-75, 75, -32, 32, 9, 4), -38, 38, 6); stand(m, 0, 63, 0); m.slab(plate(-32, 32, -9, 9, 5), 0, 5, 2); }), solid('alarm_time', 'led_display', (m) => { m.setBasis([0, 32, 38]); m.slab(plate(-56, 56, -19, 19, 2, 2), -0.5, 1, 0.3, { seg: 1, uv: face01(112, 38, 0, 0, [1, 0, 2, 2]) }); })];
/** Chest of drawers, 900 x 460 x 850, three wide drawers and two small ones. */
export function dresser() {
  const cells = [[-430, 430, 90, 308], [-430, 430, 320, 538], [-430, -5, 550, 770], [5, 430, 550, 770]];
  return [solid('body', 'wood_oak', (m) => { box(m, [-450, 450], [70, 790], [0, 440], 3, { grain: 'y' }); box(m, [-468, 468], [790, 816], [0, 468], 7); box(m, [-456, 456], [40, 84], [0, 448], 5); for (const s of [-1, 1]) for (const z of [40, 405]) { stand(m, s * 410, 0, z); turn(m, [[0, 0], [22, 0, 2], [34, 26, 14], [26, 44, 4], [0, 44]], 22); m.setBasis(); } }), solid('drawers', 'wood_oak', (m) => { cells.forEach(([a, b, c, d], i) => box(m, [a, b], [c, d], [430, 456], 7, { uo: 700 * i, vo: 130 * i })); }),
    solid('knobs', 'brass_worn', (m) => { for (const [a, b, c, d] of cells) for (const t of b - a > 500 ? [0.2, 0.8] : [0.5]) { m.setBasis([a + (b - a) * t, (c + d) / 2, 456]); turn(m, [[0, 0], [9, 0], [7, 10, 4], [17, 19, 6], [15, 29, 7], [0, 31]], 22); } })];
}
/** Small refractor telescope on a wooden tripod, 1350 high: Joe has always looked up. */
export function telescope() {
  const c = Math.cos(0.55), s = Math.sin(0.55), H = 1120;
  return [solid('scope_tube', 'enamel_white', (m) => { m.setBasis([0, H + 60, 0], [1, 0, 0], [0, c, -s], [0, s, c]); turn(m, [[0, -300], [34, -300], [36, -292, 3], [36, 330], [44, 334, 2], [44, 440, 3], [40, 440, 1], [40, 345], [0, 345]], 40); }),
    solid('scope_metal', 'plastic_black', (m) => { m.setBasis([0, H + 60, 0], [1, 0, 0], [0, c, -s], [0, s, c]); turn(m, [[0, -420], [16, -420], [17, -392, 2], [22, -390, 2], [22, -352, 2], [28, -350, 2], [30, -302, 3], [38, -300, 2], [38, -280], [0, -280]], 32); for (const z of [-70, 60]) turn(m, [[36, z], [41, z, 1.5], [41, z + 18, 1.5], [36, z + 18], [36, z]], 40); tube(m, [[0, 58, -230], [0, 58, -70]], 9, { n: 16, cap: 'flat' }); for (const z of [-210, -95]) tube(m, [[0, 34, z], [0, 60, z]], 4, { n: 8 }); box(m, [-14, 14], [-62, -38], [-66, 74], 4); m.setBasis([0, 0, 0]); stand(m, 0, H - 110, 0); turn(m, [[0, 0], [46, 0, 4], [46, 34, 5], [24, 48, 6], [20, 118, 4], [0, 120]], 28); m.setBasis(); tube(m, [[18, H + 6, 0], [70, H - 6, -40], [130, H - 60, -150]], 5, { n: 10 }); tube(m, [[128, H - 58, -146], [142, H - 74, -190]], 9, { n: 12 }); }),
    solid('scope_legs', 'wood_oak', (m) => { for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5, dx = Math.cos(a), dz = Math.sin(a); for (const q of [-13, 13]) tube(m, [[dx * 34 - dz * q, H - 92, dz * 34 + dx * q], [dx * 260 - dz * q, 420, dz * 260 + dx * q]], 9, { n: 8, squash: 1.3 }); tube(m, [[dx * 215, 540, dz * 215], [dx * 415, 14, dz * 415]], 10, { n: 10 }); } }),
    solid('scope_feet', 'rubber_black', (m) => { for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5; stand(m, Math.cos(a) * 417, 0, Math.sin(a) * 417); turn(m, [[0, 0], [15, 0, 2], [13, 26, 4], [0, 28]], 16); } })];
}
/** Model rocket on its stand, 420 high. */
export const rocket = () => [solid('rocket_body', 'plastic_white', (m) => { stand(m); turn(m, [[0, 46], [13, 46], [19, 58, 2], [19, 290], [0, 290]], 36); }), solid('rocket_nose', 'plastic_red', (m) => { stand(m); turn(m, [[0, 289], [19.5, 289], [19.5, 300, 12], [13, 350, 60], [4, 388, 10], [0, 392]], 36, { seg: 8 }); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.785, c = Math.cos(a), s = Math.sin(a); m.setBasis([0, 0, 0], [c, 0, s], [0, 1, 0], [-s, 0, c]); m.slab([[18, 150], [18, 60], [58, 34], [58, 72]].map(([x, y], k, all) => { const n = all.length, p = all[(k + n - 1) % n], q = all[(k + 1) % n], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return { x, y, nx: (q[1] - p[1]) / l, ny: (p[0] - q[0]) / l }; }), -1.4, 1.4, 0.4, { seg: 1 }); } }), solid('rocket_stand', 'plastic_black', (m) => { stand(m); turn(m, [[0, 0], [46, 0, 2], [46, 8, 3], [6, 12, 4], [4, 50, 2], [0, 50]], 32); })];
export const laundryBasket = () => [solid('basket', 'plastic_white', (m) => { stand(m); taper(m, plate(-250, 250, -180, 180, 90, 8), [[0.8, 0], [0.82, 6], [0.95, 270], [1, 274], [1.01, 296], [0.98, 300], [0.93, 290], [0.8, 16], [0.4, 12]]); }), solid('laundry', 'fabric_towel', (m) => { const r = random(8); for (let i = 0; i < 4; i++) { const a = i * 1.7 + r(); soft(m, [230 + 60 * r(), 90, 190], 42, 45, ([x, y, z]) => [x + 12 * Math.sin(z * 0.05 + i), y + 16 * Math.sin(x * 0.045 + i) * Math.cos(z * 0.05) + 8 * Math.sin(x * 0.11), z + 10 * Math.sin(x * 0.04)], [90 * Math.cos(a), 215 + i * 22, 60 * Math.sin(a)]); } })];
/** Built-in wardrobe front in wall space: two sliding panel doors in a frame, w x h. */
export const closet = (w = 1200, h = 2032) => [solid('closet_frame', 'trim_paint', (m) => {
  for (const s of [-1, 1]) box(m, s > 0 ? [w / 2, w / 2 + 70] : [-w / 2 - 70, -w / 2], [0, h + 70], [0, 62], 4, { grain: 'y' });
  box(m, [-w / 2, w / 2], [h, h + 70], [0, 62], 4); box(m, [-w / 2, w / 2], [h - 45, h], [50, 58], 1.5); box(m, [-w / 2, w / 2], [0, 6], [4, 58], 2);
}), solid('closet_doors', 'trim_paint', (m) => { const W = w / 2 + 25; for (const s of [-1, 1]) { m.setBasis([s * (w / 2 - W / 2), 8, s > 0 ? 15 : 38]); panelSlab(m, -W / 2, W / 2, 0, h - 16, 20, [[-W / 2 + 90, W / 2 - 90, 120, 860], [-W / 2 + 90, W / 2 - 90, 980, h - 140]], RAISED, { back: false }); } }),
solid('closet_pulls', 'brass_worn', (m) => { for (const s of [-1, 1]) { m.setBasis([s * (w / 2 - 55), 960, s > 0 ? 25 : 48]); turn(m, [[0, 0.3], [18, 0.3], [27, 0.3], [27, 3, 1.5], [22, 3, 1], [18, 1, 1], [0, 1]], 32); } })];
