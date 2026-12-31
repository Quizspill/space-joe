// Mango Pulse 17 Nectar Jumbo (names.companies.mango.devices.pulse17nectarjumbo): the big sister of the Pulse 17 Nectar.
// Same body plan, cameras and chips; body, screen, battery tray and screw lengths are its own.
import { spec as small } from './pulse17nectar.js';

const sx = 35.35; export const edge = (rows) => rows.map(([s, y]) => [s * sx, y]);
/** Grows a phone with this metal body into its big sister. rim: the short tray screws along the sides; mm: the first screw lengths of a kind; own: what else differs. */
export function grow(small, id, { rim, mm, ridges, prints: [speakerPrint, motorPrint] }) {
  const W = 78, H = 163.4, DX = (W - small.size.w) / 2, DY = (H - small.size.h) / 2, clamp = (v) => Math.max(-1, Math.min(1, v));
  // Cameras keep to the right edge, the board to the left one (its arm grows), the port stays in the middle; heights stretch along the battery.
  const X = (x, y) => x + DX * (y < -46 ? clamp(x / 9) * (Math.abs(x) < 7.5 ? 0 : 1) : x > 13 || (y > 43.5 && x > -8.5) ? 1 : -1), Y = (y) => y + DY * clamp((y + 17) / 27);
  const xy = ([x, y, ...rest]) => [X(x, y), Y(y), ...rest], all = (l) => l.map(xy), at = (o) => ({ ...o, x: X(o.x, o.y), y: Y(o.y) }), right = (o) => ({ ...o, x: o.x + DX, y: o.y + DY });
  const I = small.inside, B = small.board, C = small.camera, S = small.sides, [w0, h0] = [2 * DX, 2 * DY];
  const onBoard = (o) => ({ ...o, x: X(o.x, 30), y: o.y + DY }), isRim = (s) => s.id === 'battery' && Math.abs(s.x) > 32;
  const EDGE = rim.map(([x, y]) => ({ ...I.screws.find(isRim), x, y, mm: 3.7 }));
  const count = {}, long = I.frontCamera.w > 30; // long: with an arm to the left corner
  const face = (f) => ({ ...f, ...(f.keep && { keep: f.keep.map(([a, b, c, d]) => [a - DX, b + DY, c - DX, d + DY]) }), ...Object.fromEntries(['chips', 'coils', 'cans'].filter((k) => f[k]).map((k) => [k, f[k].map(onBoard)])) });

  return {
    ...small, id, size: { w: W, h: H, d: 8.8 },
    front: { ...small.front, cut: { ...small.front.cut, y: small.front.cut.y + DY } }, back: { material: `phone_${id}_back`, pane: { ...small.back.pane, w: small.back.pane.w + w0, h: small.back.pane.h + h0 } },
    camera: { ...C, y: C.y + DY, w: C.w + w0, lenses: C.lenses.map((l) => ({ ...l, x: l.x - DX })), extras: Object.fromEntries(Object.entries(C.extras).map(([k, v]) => [k, { ...v, x: v.x + DX }])) },
    sides: { ...S, buttons: S.buttons.map((b) => ({ ...b, y: b.y + DY })), bands: { ...S.bands, left: [-58 - DY, 58 + DY], right: [-58 - DY, 58 + DY] } },
    screenMaterial: `phone_${id}_screen`, batteryMaterial: `phone_${id}_battery`, boardMaterial: `phone_${id}_board`,

    inside: {
      ...I, coil: { x: 0, y: 5, r: 21 }, plateHoles: I.plateHoles.map(xy), backMarks: [[0, 5, 46, 46, 23], [-1, -38, 5, 14], [20, -68.7, 5, 7]],
      battery: { ...I.battery, outline: all(I.battery.outline), bellyR: [22, 32], guard: xy(I.battery.guard), tape: [[6, 17.5, 44, 2]], tray: { ...I.battery.tray, outline: all(I.battery.tray.outline), ridges, ...(I.battery.tray.windows && { windows: all(I.battery.tray.windows) }) } },
      cameras: I.cameras.map(right), cameraBars: I.cameraBars.map(([x, y, ...q]) => [x + DX, y + DY, ...q]), depthSensor: at(I.depthSensor), flash: at(I.flash),
      frontCamera: { ...I.frontCamera, ...(long && { x: I.frontCamera.x - DX / 2, w: I.frontCamera.w + DX }), y: I.frontCamera.y + DY, modules: I.frontCamera.modules.map((m) => ({ ...m, x: m.x < -15 ? m.x - DX : m.x, y: m.y + DY })) },
      speakers: I.speakers.map((s) => ({ ...s, outline: all(s.outline), mouth: s.slot === 'loudspeaker' ? [s.mouth[0], Y(s.mouth[1]), 11, 1.1] : xy(s.mouth), vent: xy(s.vent), contacts: all(s.contacts), ...(s.label && { print: speakerPrint, label: xy(s.label) }) })),
      motor: { ...at(I.motor), print: motorPrint }, portFlex: { ...I.portFlex, ...Object.fromEntries(['outline', 'plates', 'mics', 'tiny'].map((k) => [k, all(I.portFlex[k])])), sockets: I.portFlex.sockets.map(at) },
      buttonStrips: I.buttonStrips.map((s) => ({ ...s, from: s.from + DY, to: s.to + DY, at: s.at.map((y) => y + DY) })), fingers: all(I.fingers), antennas: all(I.antennas),
      cables: I.cables.map((c) => ({ ...c, pts: c.joint === 'camera_main' ? [[-1, 51.1, 0.6], [-3.6, 48.6, 1], [-6.2, 46.4, 1.25]] : c.joint === 'front_camera' ? c.pts.map((p, i) => (i < 2 ? [p[0], p[1] + DY, p[2]] : xy(p))) : all(c.pts) })),
      covers: I.covers.map((c) => ({ ...c, outline: all(c.outline), ridges: all(c.ridges ?? []), foam: all(c.foam ?? []) })),
      screws: [...I.screws.filter((s) => !isRim(s)), ...EDGE].map((s) => { const n = (count[s.id] = (count[s.id] ?? -1) + 1); return { ...(EDGE.includes(s) ? s : s.id === 'rear_camera' ? right(s) : at(s)), mm: mm[s.id]?.[n] ?? s.mm }; }),
      screen: { ...I.screen, sheet: [[-30, -69], [31, -69], [31, 65], [-30, 65]], driver: { ...I.screen.driver, x: 14, y: I.screen.driver.y + DY }, hooks: all(I.screen.hooks), pads: all(I.screen.pads), sensor: at(I.screen.sensor) },
    },

    board: { ...B, outline: B.outline.map(([x, y]) => [X(x, 30), y + DY]), holes: B.holes.map(onBoard), sockets: B.sockets.map(onBoard), faces: Object.fromEntries(Object.entries(B.faces).map(([k, f]) => [k, face(f)])), wetSpots: B.wetSpots.map(([x, y, ...q]) => [X(x, 30), y + DY, ...q]), short: onBoard(B.short), scrape: [B.scrape[0] - DX, B.scrape[1] + DY, 4, 7] },
  };
}
const big = grow(small, 'pulse17nectarjumbo', {
  rim: edge([[1, 57.6], [1, 14.6], [1, -3.8], [1, -42], [1, -54], [-1, 7.9], [-1, 0.3], [-1, -4.2], [-1, -31.2], [-1, -41.5], [-1, -51]]), ridges: [[4, 63.7, 24, 5], [-3, 33.7, 24, 9], [24.6, 45.7, 14, 16]],
  mm: { battery: [7.5, 5.9, 3.5, 2.4], board_cover: [1.2], lower_cover: [1.2], earpiece: [2.4, 2.4, 2.1] }, prints: ['MSP-17NJ', 'MVB-17NJ'],
});
export const spec = { ...big, variants: [...small.variants, { ...small.variants[0], id: 'gb2048', gb: 2048, storage: { print: 'STASHA NV-2T' } }] };
