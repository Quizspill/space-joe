// Bluetooth speakers: shells, cloth, drivers, labels, dirt and damage. Meanings: reports/stage-3-audio-a.md and MATERIALS in src/models/speakers/kit-b.js.
// Tinted ids stay near white: the device colour comes from each part's `tint`.
import { noise, fbm, scratches, fill, orm, normalTex, paint, smooth } from './tex.js';
import { FINE, FONT, moulded, paleplastic, deepplastic, rubber, metal, rusted, cloth, paper, foam, lumps, hazy, platedMetal, weave, pulp } from './surfaces.js';
import { crusts } from './boards.js';
import { names } from '../data/names.js';

const { jabble, mehday } = names.companies;

// Powder-coated steel, tinted. holes: punched pattern of the far version, 1.4 mm holes at (0, 0) and (2, 1) mm of a 4 x 2 mm cell.
function coated() {
  const m = moulded();
  return { baseColor: [0.86, 0.86, 0.86, 1], baseColorMap: m.light, metallic: 0, roughness: 0.62, ormMap: m.ormMap, normalMap: m.normalMap, normalScale: FINE * 1.4 };
}
function punched() {
  const W = 128, H = 64, mm = 32, hole = (x, y) => { let d = 9; for (const [a, b] of [[0, 0], [2, 1], [4, 0], [0, 2], [4, 2]]) d = Math.min(d, Math.hypot(x / mm - a, y / mm - b)); return 1 - smooth(0.64, 0.74, d); };
  const height = new Float32Array(W * H).map((_, i) => -hole(i % W, (i / W) | 0) * 5), n = noise(128, 128, 401);
  return {
    baseColor: [0.86, 0.86, 0.86, 1], metallic: 0, roughness: 0.62, uvScale: [16, 32], normalScale: 0.6,
    baseColorMap: fill(W, H, 'srgb', 'repeat', (i, x, y, c) => { c[0] = c[1] = c[2] = (248 + n[i] * 4) * (1 - hole(x, y) * 0.93); }),
    ormMap: orm(W, H, 'repeat', (i, x, y, c) => { const k = hole(x, y); c[0] = 1 - k * 0.85; c[1] = 0.8 + n[i] * 0.05 + k * 0.2; c[2] = 0; }),
    normalMap: normalTex(height, W, H, 0.6),
  };
}

// Side-by-side turns of lacquered wire, 0.2 mm apart along V. 128 px = 3.2 mm.
function winding() {
  const S = 128, n = noise(S, 20, 411), turn = (y) => Math.sqrt(1 - ((y & 7) / 4 - 0.875) ** 2 * 0.98);
  return {
    baseColor: [0.72, 0.25, 0.09, 1], metallic: 1, roughness: 0.42, uvScale: [20, 20], normalScale: 0.8,
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const t = 150 + 95 * turn(y) + n[i] * 8; c[0] = t; c[1] = t - 4; c[2] = t - 8; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 0.5 + 0.5 * turn(y); c[1] = 0.8 + n[i] * 0.08; c[2] = 1; }),
    normalMap: normalTex(new Float32Array(S * S).map((_, i) => turn(i >> 7) * 3.2), S, S, 0.8),
  };
}

// Cone burnt from the middle. Its UVs are flat with the middle at (0, 0), so the scorch sits round the corner of the tile.
function scorched() {
  const S = 512, p = pulp(), cloud = fbm(S, 9, 5, 421), r = (x, y) => Math.hypot(Math.min(x, S - x), Math.min(y, S - y)) / 8; // mm from the middle
  const burn = (i, x, y) => smooth(17, 5, r(x, y) + cloud[i] * 7);
  return {
    baseColor: [1, 1, 1, 1], metallic: 0, roughness: 1, normalScale: 0.6,
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const b = burn(i, x, y), ring = smooth(0, 0.35, b) * smooth(1, 0.5, b), f = (p.baseColorMap.data[((y & 255) * 256 + (x & 255)) * 4] - 226) * 0.35; c[0] = 38 + ring * 34 - b * 24 + f; c[1] = 37 + ring * 13 - b * 24 + f; c[2] = 37 + ring * 4 - b * 25 + f; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.92 + cloud[i] * 0.05; c[2] = 0; }),
    normalMap: normalTex(cloud.map((v, i) => v * 3 * burn(i, i & 511, i >> 9) + v * 0.4), S, S, 0.7),
  };
}

// Printed labels, UV 0..1. draw(c) works in mm on `paperCol`; rub 0..1 = how faded the rubbed patches are.
function label(W, H, w, h, paperCol, rub, draw, roughness = 0.55) {
  const px = paint(W, H, w, h, (c) => { c.fillStyle = paperCol; c.fillRect(0, 0, w, h); draw(c); });
  const blank = paint(4, 4, 1, 1, (c) => { c.fillStyle = paperCol; c.fillRect(0, 0, 1, 1); }), S = 256, wear = fbm(S, 7, 5, 431), hair = scratches(S, 60, 80, 434), fine = noise(S, S, 435), dirt = fbm(S, 3, 3, 436);
  const at = (x, y) => ((y / H * S) | 0) * S + ((x / W * S) | 0), gone = (i) => Math.min(1, rub * smooth(0.1, 0.5, wear[i]) + hair[i] * 0.4);
  return {
    baseColor: [1, 1, 1, 1], metallic: 0, roughness,
    baseColorMap: fill(W, H, 'srgb', 'clamp', (i, x, y, c) => { const j = at(x, y), g = gone(j), d = smooth(-0.1, 0.8, dirt[j]) * 9; for (let k = 0; k < 3; k++) c[k] = px[i * 4 + k] * (1 - g) + blank[k] * g + fine[j] * 2 + hair[j] * 14 - (blank[0] > 90 ? d : -d); }),
    ormMap: orm(S, S, 'clamp', (i, x, y, c) => { c[0] = 1; c[1] = 0.78 + fine[i] * 0.04 + smooth(0, 0.8, dirt[i]) * 0.14 + hair[i] * 0.1; c[2] = 0; }),
  };
}
const text = (c, t, x, y, cap, weight = 600, max) => { c.font = `${weight} ${cap / 0.72}px ${FONT}`; c.fillText(t, x, y, max); };
const bin = (c, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); c.lineWidth = 0.1; c.strokeRect(-0.3, -0.35, 0.6, 0.75); c.strokeRect(-0.4, -0.48, 0.8, 0.12); c.beginPath(); c.moveTo(-0.55, -0.6); c.lineTo(0.55, 0.6); c.moveTo(0.55, -0.6); c.lineTo(-0.55, 0.6); c.stroke(); c.restore(); }; // do not put in the bin

const jbn2 = jabble.devices.nibble2, sl1 = mehday.devices.squareLoop, bp1 = mehday.devices.bigPuck;
const ratingNibble = () => label(1024, 512, 32, 13, '#17181a', 0.42, (c) => {
  c.fillStyle = c.strokeStyle = '#b9bab8'; text(c, jbn2.name, 1.6, 3, 1.35, 700); text(c, `Model ${jbn2.modelNumber}`, 1.6, 5.2, 0.95); text(c, 'Input 5 V ⎓ 1 A'.replace('⎓', 'DC'), 1.6, 7, 0.95); text(c, 'Speaker 4 ohm 3 W   Li-Po 3.7 V 730 mAh', 1.6, 8.8, 0.85, 500, 28); text(c, 'S/N 1822-004417   Do not open. You will anyway.', 1.6, 11.2, 0.8, 500, 28.8); bin(c, 28.6, 3.8, 3);
});
const ratingLoop = () => label(1024, 512, 34, 15, '#d9d7cf', 0.3, (c) => {
  c.fillStyle = c.strokeStyle = '#1c1d20'; c.fillRect(0, 0, 34, 3.4); c.fillStyle = '#e6e4dc'; text(c, mehday.name.toUpperCase(), 1.4, 2.5, 1.7, 800); c.fillStyle = '#1c1d20'; text(c, `${sl1.short} Bluetooth Speaker`, 1.4, 5.7, 1.1, 700, 24); text(c, `Model ${sl1.modelNumber}`, 1.4, 7.7, 0.95); text(c, 'Input DC 5 V 500 mA   Output 3 W', 1.4, 9.5, 0.9, 500, 24); text(c, 'Battery Li-Po 3.7 V 800 mAh', 1.4, 11.3, 0.9, 500, 24); text(c, 'Keep dry. Contains one small battery and big dreams.', 1.4, 13.6, 0.75, 500, 31); bin(c, 30.2, 7.8, 3.6);
}, 0.62);
const ratingPuck = () => label(1024, 1024, 44, 44, '#1b1c1e', 0.2, (c) => {
  c.fillStyle = c.strokeStyle = '#b4b5b3'; c.textAlign = 'center'; c.lineWidth = 0.2; c.beginPath(); c.arc(22, 22, 20.4, 0, 7); c.stroke();
  text(c, mehday.name.toUpperCase(), 22, 13, 2.8, 800); text(c, `${bp1.short} Bluetooth Speaker`, 22, 17.6, 1.5, 700); text(c, `Model ${bp1.modelNumber}`, 22, 21, 1.25); text(c, 'Input DC 5 V 1 A', 22, 24, 1.15, 500); text(c, 'Speaker 4 ohm 5 W   Li-Po 3.7 V 2000 mAh', 22, 26.6, 1.05, 500, 34); text(c, 'Bluetooth 5.0   Made somewhere far away', 22, 29.2, 1.05, 500, 32); bin(c, 22, 34.8, 5);
});
const badge = () => ({ ...label(512, 256, 17, 6, '#d8451c', 0.12, (c) => { c.fillStyle = '#f4f1ea'; c.textAlign = 'center'; text(c, jabble.name.toUpperCase(), 8.5, 4.35, 2.7, 900, 14.4); }, 0.36), clearcoat: 0.6, clearcoatRoughness: 0.12 });
const driverLabel = () => label(512, 512, 18, 18, '#d6d5cf', 0, (c) => { c.fillStyle = c.strokeStyle = '#26272b'; c.textAlign = 'center'; c.lineWidth = 0.25; c.beginPath(); c.arc(9, 9, 8, 0, 7); c.stroke(); text(c, '4 ohm 3 W', 9, 8.6, 1.9, 700); text(c, 'FULL RANGE', 9, 5.4, 0.95); text(c, '2018 05', 9, 11.8, 1.1, 500); text(c, 'QC PASS', 9, 14, 0.9, 700); });

const magnet = () => deepplastic([0.045, 0.045, 0.048], 0.92, 2);
const cone = () => paper([0.02, 0.02, 0.021], 0.95);
const zinc = () => ({ ...platedMetal([0.6, 0.57, 0.46], [0.5, 0.5, 0.49], 441), roughness: 0.5 });
const lint = lumps.bind(null, [92, 96, 108], [150, 150, 156], 451, 260);
const soft = (relief) => ({ ...rubber([0.45, 0.45, 0.45], 0.92, relief), baseColor: [0.92, 0.92, 0.92, 1], baseColorMap: moulded().light });

export const SPEAKERS = {
  // shells
  matte_abs: () => paleplastic([0.9, 0.9, 0.9], 0.68, 1.3), abs_shell: () => paleplastic([0.9, 0.9, 0.9], 0.62), black_abs: () => deepplastic([0.016, 0.016, 0.017], 0.62),
  metal_look_abs: () => ({ ...paleplastic([0.95, 0.95, 0.95], 0.5, 0.7), metallic: 1, ormMap: orm(256, 256, 'repeat', ((n, m) => (i, x, y, c) => { c[0] = 1; c[1] = 0.82 + n[i] * 0.12; c[2] = 0.45 + 0.5 * smooth(0.5, 0.95, m[i]); })(noise(256, 256, 461), noise(256, 256, 462))) }), // metal flakes in the paint
  soft_rubber: () => soft(1), silicone_band: () => soft(0.7), rubber_black: () => rubber([0.016, 0.016, 0.017], 0.95),
  speaker_grille_steel: coated, speaker_grille_steel_far: punched, speaker_grille_fabric: () => cloth([0.9, 0.9, 0.9], 1.7),
  webbing: () => cloth([0.022, 0.022, 0.024], 2.5, 0.85), thread_nylon: () => paleplastic([0.5, 0.5, 0.5], 0.5), speaker_cloth: () => cloth([0.016, 0.016, 0.017], 4, 1, 0.8),
  crack_dark: () => paper([0.006, 0.006, 0.006], 1),
  // drivers
  paper_cone: cone, speaker_cone_paper: cone, speaker_cone_scorched: scorched, paper_gasket: () => paper([0.2, 0.12, 0.06]), gasket_paper: () => paper([0.022, 0.022, 0.023]),
  foam_surround: () => foam([0.035, 0.035, 0.037]), foam_black: () => foam([0.026, 0.026, 0.028]), speaker_surround_rubber: () => rubber([0.017, 0.017, 0.018], 0.7),
  basket_steel: () => metal([0.5, 0.5, 0.5], 0.62), speaker_basket_steel: zinc, zinc_steel: zinc, corroded_steel: rusted, ferrite: magnet, magnet_ferrite: magnet,
  kapton_former: () => ({ ...paleplastic([0.55, 0.2, 0.025], 0.34, 0.3) }), copper_winding: winding, coil_copper: winding, spider_cloth: () => cloth([0.62, 0.38, 0.12], 2.5, 0.85), spider_fabric: () => cloth([0.5, 0.33, 0.16], 2.5, 0.85),
  phenolic_board: () => paper([0.24, 0.1, 0.035], 0.6, 0.5), tinned_terminal: () => metal([0.66, 0.65, 0.62], 0.45), solder_joint: () => metal([0.66, 0.655, 0.63], 0.32, 0.5),
  tinsel_lead: () => ({ ...weave(), baseColor: [0.86, 0.42, 0.24, 1], metallic: 1, roughness: 0.5, ormMap: metal([1, 1, 1], 1).ormMap, normalScale: 1, uvScale: [32, 32] }),
  // screws, glue, dirt, damage
  screw_black: () => ({ ...metal([0.035, 0.035, 0.037], 0.55) }), screw_rusted: rusted, screw_steel_rusted: rusted,
  adhesive_tape: () => paleplastic([0.74, 0.73, 0.68], 0.75, 0.6), light_pipe: () => hazy([0.7, 0.72, 0.72], 0.5, 0.85), clear_glue: () => hazy([0.62, 0.63, 0.6], 0.35, 0.55), glue_hot: () => hazy([0.68, 0.67, 0.6], 0.45, 0.75),
  old_glue: () => hazy([0.5, 0.3, 0.07], 0.6, 0.8), glue_residue: () => hazy([0.45, 0.32, 0.12], 0.9, 0.6), sticky_grime: () => hazy([0.09, 0.035, 0.01], 0.35, 0.8),
  lint, lint_dirt: () => lumps([84, 72, 58], [142, 128, 110], 455, 200), corroded_contact: () => crusts.green(), corrosion_crust: () => crusts.green(),
  // print
  label_jabble_badge: badge, label_jabble_jbn2: ratingNibble, label_mehday_sl1: ratingLoop, label_driver_4r3w: driverLabel, speaker_label: ratingPuck,
};
