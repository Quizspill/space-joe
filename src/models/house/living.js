// Living room and hallway furniture. Millimetres; zero on the floor at the back (wall side), middle of the width; +z = the front.
import { circle } from '../geometry.js';
import { FLAT, bend, box, curve, face01, place, plate, random, sheet, soft, solid, tube, turn } from '../props/kit.js';
import { books, cushion, post, shade } from '../props/furniture.js';

const stand = (m, x = 0, y = 0, z = 0) => m.setBasis([x, y, z], ...FLAT);

/** Upholstered sofa (or armchair with seats = 1): base, arms, back, loose seat and back cushions with piping, throw pillow. */
export function sofa(seats = 3, seatW = 580) {
  const arm = 190, inner = seats * seatW, W = inner + 2 * arm, D = 900, parts = [];
  parts.push(solid('frame', 'fabric_sofa', (m) => {
    soft(m, [inner + 40, 210, D - 90], 24, 110, undefined, [0, 205, D / 2 - 10]);
    for (const s of [-1, 1]) soft(m, [arm, 500, D - 40], 78, 60, ([x, y, z]) => { const roll = Math.max(0, (y - 60) / 190); return [x * (1 + 0.1 * roll) + s * 14 * roll, y - 8 * roll * (z / D + 0.5), z + (z > 0 ? 8 * Math.sin((y + 250) * 0.006) : 0)]; }, [s * (inner / 2 + arm / 2), 350, D / 2 + 5]);
    soft(m, [inner + 60, 640, 210], 70, 90, ([x, y, z]) => [x, y + 10 * Math.cos(x * 2.6 / W), z - (y + 320) * 0.13], [0, 500, 170]);
  }));
  const seat = cushion('seat_1', 'fabric_sofa', [seatW - 8, 160, 610], { swell: [4, 22, 10], wrinkle: 5 }), back = cushion('back_1', 'fabric_sofa', [seatW - 12, 190, 430], { swell: [6, 34, 8], wrinkle: 7 });
  for (let i = 0; i < seats; i++) {
    const x = (i - (seats - 1) / 2) * seatW / 1000;
    parts.push({ ...seat, name: `seat_${i + 1}`, position: [x, 0.395, 0.565] }, { ...back, name: `back_${i + 1}`, position: [x, 0.665, 0.305], rotation: [Math.PI / 2 - 0.22, 0, 0] });
  }
  parts.push(solid('feet', 'wood_walnut', (m) => { for (const x of [-1, 1]) for (const z of [70, D - 80]) { stand(m, x * (W / 2 - 80), 0, z); turn(m, [[0, 0], [17, 0, 1], [28, 60, 10], [30, 105], [0, 105]], 20); } }));
  return parts;
}
export const pillow = (name, material = 'fabric_towel') => cushion(name, material, [430, 90, 430], { swell: [-14, 48, -14], wrinkle: 6, step: 40 });

/** Coffee table with a lower shelf, 1100 x 550 x 430. */
export const coffeeTable = () => [solid('top', 'wood_walnut', (m) => { stand(m); m.slab(plate(-550, 550, -275, 275, 26, 6), 402, 430, 6); }), solid('frame', 'wood_walnut', (m) => {
  for (const x of [-1, 1]) for (const z of [-1, 1]) post(m, x * 490, z * 215, [[0, 0], [14, 0, 2], [22, 402], [0, 402]], 20, [-x * 0.05, -z * 0.05]);
  for (const s of [-1, 1]) { box(m, [-480, 480], [342, 402], [s * 218 - 9, s * 218 + 9], 2); box(m, s > 0 ? [470, 488] : [-488, -470], [342, 402], [-210, 210], 2, { grain: 'z' }); }
  for (let i = -4; i <= 4; i++) box(m, [-498, 498], [150, 164], [i * 46 - 19, i * 46 + 19], 3, { vo: i * 60 });
  for (const x of [-440, 440]) box(m, [x - 14, x + 14], [134, 150], [-215, 215], 2, { grain: 'z' });
})];
/** Magazines and the TV remote on the coffee table. */
export const magazines = () => [solid('magazines', 'print_art', (m) => { const r = random(9); for (let i = 0; i < 4; i++) { const a = (r() - 0.5) * 0.7; m.setBasis([r() * 20, i * 6.2 + 0.3, r() * 14], [Math.cos(a), 0, Math.sin(a)], [Math.sin(a), 0, -Math.cos(a)], [0, 1, 0]); m.slab(plate(-105, 105, -140, 140, 2, 2), 0, 5.6, 1, { seg: 1, uv: face01(212, 282, 0, 0, [i % 2, i >> 1, 2, 2]) }); } })];
export const remote = () => [solid('remote', 'plastic_black', (m) => { stand(m); m.slab(plate(-22, 22, -85, 85, 12, 5), 0, 17, 5); }), solid('remote_keys', 'plastic_white', (m) => { for (let r = 0; r < 7; r++) for (let c = -1; c <= 1; c++) { stand(m, c * 12, 16.4, -58 + r * 15); m.slab(circle(r === 0 && c === 1 ? 4.6 : 3.8, 12), 0, 1.8, 0.6, { seg: 1 }); } })];

/** Low TV bench, 1300 x 420 x 480, one open bay and two doors. */
export const tvBench = () => [solid('body', 'wood_walnut', (m) => {
  box(m, [-660, 660], [456, 480], [0, 420], 3); box(m, [-650, 650], [90, 112], [5, 410], 2); for (const x of [-650, -240, 218, 628]) box(m, [x, x + 22], [112, 456], [5, 410], 2, { grain: 'y' }); box(m, [-630, 630], [112, 456], [5, 14], 1); box(m, [-218, 218], [280, 298], [14, 400], 2);
  for (const s of [-1, 1]) for (const z of [60, 360]) post(m, s * 590, z, [[0, 0], [11, 0, 1], [18, 90], [0, 90]], 18, [-s * 0.12, z > 200 ? -0.1 : 0.1]);
}), solid('doors', 'wood_walnut', (m) => { for (const s of [-1, 1]) box(m, s > 0 ? [242, 648] : [-648, -242], [96, 452], [410, 428], 3, { uo: 500 * s }); }), solid('handles', 'brass_worn', (m) => { for (const s of [-1, 1]) tube(m, bend([[s * 270, 230, 428], [s * 270, 230, 452], [s * 270, 330, 452], [s * 270, 330, 428]], 8, 4), 4.5, { n: 10 }); })];
/** Flat 43 inch TV on two feet, standing on y = 0. */
export const tv = () => [solid('tv_body', 'plastic_black', (m) => { m.slab(plate(-482, 482, 62, 622, 7, 4), -14, 14, 3); m.slab(plate(-330, 330, 110, 440, 30, 5), -48, -13, 12); for (const s of [-1, 1]) { tube(m, bend([[s * 300, 68, -6], [s * 325, 6, -6], [s * 330, 5, 120]], 14, 5), 6, { n: 10 }); tube(m, [[s * 325, 6, -6], [s * 330, 5, -118]], 6, { n: 10 }); } }),
  solid('tv_screen', 'screen_off', (m) => m.slab(plate(-474, 474, 82, 614, 2, 2), 13, 14.6, 0.5, { seg: 1, uv: face01(948, 532, 0, 348) })), solid('tv_light', 'led_display', (m) => { m.setBasis([430, 72, 13.6]); m.slab(plate(-3, 3, -1.5, 1.5, 1.4, 2), 0, 1.2, 0.3, { seg: 1, uv: face01(6, 3, 0, 0, [1, 1, 2, 2]) }); })];

/** Bookcase 800 wide with books, 1500 high. */
export function bookcase() {
  const w = 400, parts = [solid('body', 'wood_walnut', (m) => {
    for (const x of [-w, w - 20]) box(m, [x, x + 20], [0, 1500], [0, 280], 2, { grain: 'y' }); box(m, [-w - 8, w + 8], [1500, 1524], [0, 290], 4); box(m, [-w + 20, w - 20], [0, 60], [240, 262], 2); box(m, [-w + 20, w - 20], [60, 1500], [0, 6], 0.5, { grain: 'y' });
    for (const y of [60, 420, 760, 1080, 1360]) if (y < 1300) box(m, [-w + 20, w - 20], [y, y + 20], [6, 270], 2);
  })];
  [[80, 700, 21, -375], [440, 420, 22, -375], [780, 560, 23, -190], [1100, 330, 24, -375]].forEach(([y, len, seed, x], i) => parts.push(...place([books(`books_${i + 1}`, len, seed, { high: 270, depth: 175 })], { at: [x / 1000, y / 1000, 0.225] })));
  return parts;
}
/** Floor lamp with a cloth shade, 1550 high. glow part = the bulb. */
export const floorLamp = () => [solid('pole', 'brass_worn', (m) => { stand(m); turn(m, [[0, 0], [135, 0, 2], [138, 12, 5], [110, 26, 12], [22, 34, 10], [10, 60, 6], [10, 1240], [18, 1246, 3], [18, 1262, 3], [0, 1262]], 40); }), { ...shade('shade', 210, 160, 270), position: [0, 1.25, 0] },
  solid('ring', 'brass_worn', (m) => { for (let i = 0; i < 3; i++) { const a = i * 2.094; tube(m, [[0, 1300, 0], [185 * Math.cos(a), 1300, 185 * Math.sin(a)]], 1.6, { n: 6 }); } }), solid('glow', 'lamp_glow', (m) => { stand(m, 0, 1262, 0); turn(m, [[0, 0], [14, 0], [16, 24, 10], [31, 62, 26], [22, 94, 22], [0, 100]], 24, { seg: 6 }); })];

/** Leafy pot plant (rubber plant), about 1000 high. */
export function plant(seed = 6, height = 1000) {
  const r = random(seed);
  const stems = [0, 1, 2].map((i) => { const a = i * 2.1 + r(), q = 60 + r() * 90; return curve([[20 * Math.cos(a), 250, 20 * Math.sin(a)], [q * 0.4 * Math.cos(a), 480, q * 0.4 * Math.sin(a)], [q * Math.cos(a), height * (0.8 + 0.2 * r()), q * Math.sin(a)]], 8); });
  return [solid('pot', 'porcelain', (m) => { stand(m); turn(m, [[0, 0], [105, 0, 4], [140, 235, 10], [150, 240, 3], [150, 268, 5], [138, 268, 3], [130, 236], [0, 236]], 48); }), solid('soil', 'bark', (m) => { stand(m); turn(m, [[0, 200], [134, 230], [132, 244, 4], [60, 250, 60], [0, 246]], 28); }),
    solid('stems', 'bark', (m) => { for (const s of stems) tube(m, s, (t) => 7 - 3 * t, { n: 8 }); }),
    solid('leaves', 'leaves', (m) => { for (const s of stems) for (let k = 3; k < s.length; k++) for (let j = 0; j < 2; j++) {
      const a = k * 2.4 + j * 3.1 + r(), L = 150 + 90 * r(), w = L * 0.42, o = s[k], lift = 0.7 - 0.5 * r();
      sheet(m, (v, u) => { const x = (u - 0.5) * w * Math.sin(Math.PI * Math.min(1, 0.04 + v * 0.95)) ** 0.75, d = 22 + v * L, y = d * lift - 0.0032 * d * d + Math.abs(x) * 0.35; return [o[0] + d * Math.cos(a) - x * Math.sin(a), o[1] + y, o[2] + d * Math.sin(a) + x * Math.cos(a)]; }, 8, 4, 1, { uv: (v, u) => [u, v] });
    } })];
}
/** Flat rug with a bound edge and fringes on its short sides. */
export const rug = (w, d, fringe = true) => [solid('rug', 'rug_woven', (m) => { stand(m); m.slab(plate(-w / 2, w / 2, -d / 2, d / 2, 6, 3), 0, 9, 3, { uv: face01(w, d) }); }), ...(fringe ? [solid('rug_fringe', 'fabric_sheet', (m) => { const r = random(2); for (const s of [-1, 1]) for (let z = -d / 2 + 8; z < d / 2; z += 13) tube(m, [[s * (w / 2 - 2), 5, z], [s * (w / 2 + 18), 4, z + (r() - 0.5) * 5], [s * (w / 2 + 44), 2.4, z + (r() - 0.5) * 12]], (t) => 2.4 - t, { n: 4 }); })] : [])];
export const doormat = () => [solid('mat', 'mat_coir', (m) => { stand(m); m.slab(plate(-340, 340, -210, 210, 8, 3), 0, 14, 4); })];

/** Row of coat hooks on a board, wall space, zero in the middle. */
export const coatHooks = (n = 4) => [solid('board', 'wood_oak', (m) => m.slab(plate(-n * 75, n * 75, -45, 45, 6), 0, 18, 4)), solid('hooks', 'brass_worn', (m) => { for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 140; m.setBasis([x, 0, 18]); m.slab(plate(-11, 11, -32, 32, 10), 0, 3, 1); m.setBasis(); tube(m, bend([[x, 14, 20], [x, 22, 70], [x, 62, 88]], 18, 5), (t) => 5 + 3 * Math.max(0, t - 0.8) * 5, { n: 10 }); tube(m, bend([[x, -12, 20], [x, -26, 48], [x, 4, 58]], 12, 5), 4.5, { n: 10 }); } })];
/** Rain jacket hanging by its loop: sloping shoulders, sleeves set into them, zip, collar, pockets, hem. Zero at the hook. */
export function jacket() {
  const W = [[0, 58], [0.03, 66], [0.07, 104], [0.13, 168], [0.2, 192], [0.45, 200], [0.8, 212], [1, 216]], D = [[0, 40], [0.05, 48], [0.2, 74], [0.6, 80], [1, 86]];
  const at = (rows, t) => { const i = Math.max(1, rows.findIndex(([k]) => k >= t)), [a, p] = rows[i - 1], [b, q] = rows[i], k = (t - a) / (b - a), s = k * k * (3 - 2 * k); return p + (q - p) * s; };
  const skin = (g, t) => { const f = 1 + t * (0.05 * Math.sin(g * 9 + 1) + 0.035 * Math.sin(g * 17 + 5 * t)) + 0.012 * Math.sin(t * 40 + g * 3), c = Math.cos(g), q = Math.sin(g); return [at(W, t) * Math.sign(q) * Math.abs(q) ** 0.85 * f, -20 - t * 740 - 10 * t * Math.sin(g * 5), 92 + at(D, t) * Math.sign(c) * Math.abs(c) ** 0.8 * f]; };
  return [solid('jacket', 'fabric_bedding', (m) => {
    sheet(m, (u, v) => skin((u * 2 - 1) * Math.PI * 0.995, 1 - v), 80, 40, 3, { size: [900, 740] });
    for (const s of [-1, 1]) tube(m, curve([[s * 118, -112, 92], [s * 176, -165, 92], [s * 222, -270, 96], [s * 240, -430, 104], [s * 236, -600, 116], [s * 232, -668, 122]], 9), (t) => 62 - 20 * t + 2.5 * Math.sin(t * 46) * (0.3 + t), { n: 22, squash: 0.85 });
    tube(m, Array.from({ length: 26 }, (_, i) => { const a = (i / 25 - 0.5) * 5.6; return [66 * Math.sin(a), -22 - 14 * Math.cos(a), 92 + 50 * Math.cos(a)]; }), 15, { n: 12 });
    for (const s of [-1, 1]) { const g = s * 0.62, [x, y, z] = skin(g, 0.66); m.setBasis([x, y, z + 1], [0.97, 0, -s * 0.243], [0, 1, 0], [s * 0.243, 0, 0.97]); m.slab(plate(-52, 52, -26, 26, 7), 0, 6, 3); } // pocket flaps
  }), solid('jacket_zip', 'steel_dark', (m) => { const line = Array.from({ length: 26 }, (_, i) => { const p = skin(0, 0.04 + i / 26 * 0.95); return [p[0], p[1], p[2] + 2]; }); tube(m, line, 3.4, { n: 6 }); box(m, [-4, 4], [-118, -88], [skin(0, 0.12)[2] + 3, skin(0, 0.12)[2] + 7], 1); }),
  solid('jacket_cuffs', 'rubber_black', (m) => { for (const s of [-1, 1]) tube(m, [[s * 232, -650, 121], [s * 231, -690, 124]], 44, { n: 22, squash: 0.85, cap: 'flat' }); tube(m, bend([[-12, -10, 48], [-10, 12, 62], [10, 12, 62], [12, -10, 48]], 8, 4), 2.5, { n: 8 }); })];
}
export const thermostat = () => [solid('thermostat', 'plastic_white', (m) => { turn(m, [[0, 0], [44, 0], [44, 10, 3], [36, 24, 4], [0, 25]], 44); }), solid('thermostat_ring', 'brass_worn', (m) => turn(m, [[37, 20], [40, 20], [40, 27, 2], [31, 29, 2], [31, 24], [37, 20]], 44))];
export const smokeAlarm = () => [solid('smoke_alarm', 'plastic_white', (m) => { m.setBasis([0, 0, 0], [1, 0, 0], [0, 0, 1], [0, -1, 0]); turn(m, [[0, 0], [66, 0], [68, 12, 4], [56, 32, 10], [30, 36, 4], [28, 33], [0, 33]], 40); for (let i = 0; i < 24; i++) { const a = i / 24 * 6.2832, c = Math.cos(a), s = Math.sin(a); m.setBasis([c * 48, -30, s * 48], [c, 0, s], [-s, 0, c], [0, -1, 0]); box(m, [-10, 9], [-1.4, 1.4], [-3, 6], 0.8); } })];
/** Floor register: a slotted heating vent, zero on the floor. */
export const vent = () => [solid('vent', 'steel_dark', (m) => { stand(m); for (const s of [-1, 1]) { box(m, [-160, 160], s > 0 ? [52, 64] : [-64, -52], [0, 5], 2); box(m, s > 0 ? [148, 160] : [-160, -148], [-54, 54], [0, 5], 2); } for (let i = 0; i < 19; i++) box(m, [-146 + i * 16 - 2, -146 + i * 16 + 2], [-53, 53], [0.4, 4], 0.7); box(m, [-150, 150], [-4, 4], [0.4, 4.2], 0.7); m.slab(plate(-150, 150, -54, 54, 2, 2), 0, 0.5, 0.1, { seg: 1 }); })];
/** Narrow hall table with one drawer, 800 x 270 x 780. */
export const hallTable = () => [solid('top', 'wood_oak', (m) => { stand(m); m.slab(plate(-400, 400, -270, 0, 8, 3), 756, 780, 6); }), solid('frame', 'wood_oak', (m) => {
  for (const x of [-1, 1]) for (const z of [30, 235]) post(m, x * 365, z, [[0, 0], [10, 0, 2], [13, 60, 20], [19, 520, 40], [15, 560, 6], [20, 590, 6], [20, 756], [0, 756]], 20);
  box(m, [-350, 350], [650, 756], [20, 36], 2); for (const s of [-1, 1]) box(m, s > 0 ? [357, 373] : [-373, -357], [650, 756], [36, 230], 2, { grain: 'z' }); box(m, [-350, 350], [655, 750], [228, 246], 5, { vo: 200 });
}), solid('knobs', 'brass_worn', (m) => { for (const x of [-180, 180]) { m.setBasis([x, 702, 246]); turn(m, [[0, 0], [8, 0], [6, 9, 4], [14, 17, 5], [13, 25, 6], [0, 27]], 20); } })];
/** Round wall mirror, zero in the middle of the back. */
export const roundMirror = (r = 260) => [solid('mirror_frame', 'wood_walnut', (m) => turn(m, [[r - 34, 1], [r, 1], [r, 18, 5], [r - 14, 24, 6], [r - 34, 11, 2], [r - 34, 1]], 72)), solid('mirror_glass', 'mirror_glass', (m) => turn(m, [[0, 2], [r - 30, 2], [r - 30, 9], [0, 9]], 72))];
/** Bowl with keys on the hall table. */
export const keyBowl = () => [solid('key_bowl', 'porcelain', (m) => { stand(m); turn(m, [[0, 0], [38, 0, 2], [40, 6, 3], [88, 40, 24], [85, 42, 1], [36, 12, 20], [0, 10]], 40, { seg: 5 }); }), solid('keys', 'brass_worn', (m) => { for (let i = 0; i < 3; i++) { const a = i * 0.9 - 0.7, c = Math.cos(a), s = Math.sin(a); m.setBasis([6 * c, 14 + i * 3, 6 * s], [c, 0, s], [s, 0, -c], [0, 1, 0]); m.slab(circle(10, 20), 0, 2, 0.5, { seg: 1 }); box(m, [8, 38], [-3, 3], [0, 2], 0.6); for (let k = 0; k < 3; k++) box(m, [22 + k * 5, 25 + k * 5], [2, 5 + (k % 2) * 1.5], [0, 2], 0.4); } m.setBasis(); tube(m, Array.from({ length: 22 }, (_, k) => [14 * Math.cos(k / 11 * Math.PI) - 8, 24 + 3 * Math.sin(k / 11 * Math.PI), 14 * Math.sin(k / 11 * Math.PI)]), 0.9, { n: 6, closed: true }); })];
/** One trainer (sports shoe), 290 long, toe towards +z. mirror = left shoe. */
export const shoe = (name, left) => { const q = left ? -1 : 1, plan = (z) => (38 + 10 * Math.sin(Math.max(0, z + 40) * 0.0135)) * Math.sqrt(Math.max(0, 1 - Math.max(0, (Math.abs(z) - 84) / 61) ** 2)), bow = (z) => q * 9 * Math.sin((z + 145) * 0.0108 * 2);
  return [solid(`${name}_sole`, 'plastic_white', (m) => { sheet(m, (u, v) => { const z = (0.5 - v) * 288, x = (u - 0.5) * 2 * Math.max(4, plan(z) + 3); return [x + bow(z), 15 + Math.max(0, z - 90) * 0.18, z]; }, 10, 26, 15, { size: [100, 290] }); }),
    solid(name, 'fabric_curtain', (m) => { sheet(m, (u, v) => { const z = (0.5 - v) * 280, a = (u * 2 - 1), w = Math.max(3, plan(z)), H = z > 20 ? 74 - (z - 20) * 0.36 : 74 + Math.min(18, (20 - z) * 0.4), open = z < 18 ? 0.42 : 0, k = open + (1 - open) * Math.abs(a), ang = (1 - k) * Math.PI / 2; return [Math.sign(a) * w * Math.cos(ang) ** 0.7 + bow(z), 14 + H * Math.sin(ang) ** 0.75 * Math.min(1, (145 - Math.abs(z)) / 26 + 0.12), z]; }, 25, 28, 3, { size: [220, 290] }); }),
    solid(`${name}_collar`, 'fabric_curtain', (m) => tube(m, Array.from({ length: 28 }, (_, i) => { const a = i / 14 * Math.PI, z = -56 + 66 * Math.cos(a); return [31 * Math.sin(a) + bow(z), 94 + 0.00125 * (z + 40) ** 2 * (z < -40 ? 1.6 : -1), z]; }), 7, { n: 10, closed: true })),
    solid(`${name}_inside`, 'plastic_black', (m) => { stand(m, bow(-56), 92.5, -56); m.slab(circle(1, 28).map((p) => ({ x: 30 * p.x, y: 64 * p.y, nx: p.x, ny: p.y })), 0, 1.5, 0.3, { seg: 1 }); }),
    solid(`${name}_laces`, 'paper_white', (m) => { for (let i = 0; i < 5; i++) { const z = 24 + i * 13, y = 91 - (z - 20) * 0.36; tube(m, [[-20 + bow(z), y - 8, z], [bow(z), y + 1, z + 3], [20 + bow(z), y - 8, z]], 2.2, { n: 6 }); } })]; };
