// Mango Pulse 15 Nectar Jumbo (names.companies.mango.devices.pulse15nectarjumbo): the big sister of the Pulse 15 Nectar.
// Like the real pair, the two share one main board and most small parts. Body, battery, screen, camera set and screw lengths are its own.
import { spec as small } from './pulse15nectar.js';

/** Grows a phone that opens from the front into its big sister. mm = the big one's own screw lengths, in the order of the small phone's list; bend = where the lower parts end and how long the change is. */
export function jumbo(small, id, W, H, mm, bend = [-47, 13]) {
  const DX = (W - small.size.w) / 2, DY = (H - small.size.h) / 2, unit = (t) => Math.max(0, Math.min(1, t)) * 2 - 1;
  // Parts keep their distance to the nearest edge; in between, cables stretch.
  const X = (x) => x + DX * unit((x + 5) / 10), Y = (y) => y + DY * unit((y - bend[0]) / bend[1]);
  const xy = ([x, y, ...rest]) => [X(x), Y(y), ...rest], down = ([x, y, ...rest]) => [x, y - DY, ...rest];
  const onBoard = (o) => ({ ...o, x: o.x - DX, y: o.y + DY }), boardXY = ([x, y, ...rest]) => [x - DX, y + DY, ...rest];
  const I = small.inside, B = small.board;
  const corner = (o) => ({ ...o, x: o.x + DX, y: o.y + DY }), cornerXY = ([x, y, ...rest]) => [x + DX, y + DY, ...rest]; // the camera island keeps its place in the corner
  const count = {};
  const face = (f) => ({ ...f, ...(f.keep && { keep: f.keep.map(([a, b, c, d]) => [a - DX, b + DY, c - DX, d + DY]) }), ...Object.fromEntries(['chips', 'coils', 'cans'].filter((k) => f[k]).map((k) => [k, f[k].map(onBoard)])) });

  return {
    ...small, id, size: { ...small.size, w: W, h: H }, corner: { r: 11, ramp: 0.35 },
    front: { ...small.front, cut: { ...small.front.cut, y: small.front.cut.y + DY } }, back: { ...small.back, material: `phone_${id}_back` },
    camera: { ...small.camera, x: small.camera.x - DX, y: small.camera.y + DY, lenses: small.camera.lenses.map((l) => ({ ...l, x: l.x - DX })), extras: Object.fromEntries(Object.entries(small.camera.extras).map(([k, v]) => [k, { ...v, x: v.x - DX }])) },
    sides: {
      ...small.sides, sim: { ...small.sides.sim, y: small.sides.sim.y + DY },
      buttons: small.sides.buttons.map((b) => ({ ...b, y: b.y + DY })), bands: { ...small.sides.bands, left: [-57 - DY, 57 + DY], right: [-57 - DY, 57 + DY] },
    },
    screenMaterial: `phone_${id}_screen`, batteryMaterial: `phone_${id}_battery`,

    inside: {
      ...I, coil: { x: 0, y: -2, r: 21 },
      battery: { // a wider and much longer cell with a taller foot
        ...I.battery, outline: [[-33.6, -53.45], [33, -53.45], [33, 34.45], [-6, 34.45], [-6, -18.5], [-33.6, -18.5]], belly: [14, -8], bellyR: [15, 34],
        strips: [[4, -14, 7, 74, 4, -53.45, -90], [25.4, -14, 7, 74, 25.4, -53.45, -90], [14.7, -6, 7, 74, 14.7, 34.45, 90]], guard: [-7.8, -4.5, 90, 26], tape: [[13.5, 33, 35, 2.4], [13.5, -52, 36, 2.4]],
      },
      cameras: I.cameras.map(corner),
      cameraBars: I.cameraBars.map(cornerXY), ...(I.depthSensor && { depthSensor: corner(I.depthSensor) }),
      frontCamera: { ...I.frontCamera, y: I.frontCamera.y + DY, modules: I.frontCamera.modules.map((m) => ({ ...m, y: m.y + DY })) },
      speakers: I.speakers.map((s) => ({ ...s, outline: s.outline.map(xy), mouth: xy(s.mouth), vent: xy(s.vent), contacts: s.contacts.map(xy), ...(s.label && { label: xy(s.label) }) })),
      motor: { ...I.motor, x: X(I.motor.x), y: Y(I.motor.y) }, flash: corner(I.flash), simReader: onBoard(I.simReader),
      portFlex: { ...I.portFlex, ...Object.fromEntries(['outline', 'plates', 'mics', 'tiny'].map((k) => [k, I.portFlex[k].map(down)])), sockets: I.portFlex.sockets.map((s) => ({ ...s, y: s.y - DY })) },
      buttonStrips: I.buttonStrips.map((s) => ({ ...s, from: s.from + DY, to: s.to + DY, at: s.at.map((y) => y + DY) })),
      fingers: I.fingers.map(xy), pads: I.pads.map(xy), antennas: I.antennas.map(xy),
      cables: I.cables.map((c) => ({ ...c, pts: c.pts.map((p, i, l) => (c.joint === 'front_camera' && p[1] > 60 ? [p[0], p[1] + DY, p[2]] : c.joint === 'vibration_motor' && i === l.length - 1 ? down(p) : xy(p))) })),
      covers: I.covers.map((c, i, l, to = c.slot === 'camera_cover' ? cornerXY : boardXY) => ({ ...c, outline: c.outline.map(to), ridges: c.ridges.map(to), foam: c.foam.map(to) })),
      screws: I.screws.map((s) => {
        const n = count[s.id] = (count[s.id] ?? -1) + 1;
        if (s.id === 'camera_cover') return corner(s);
        return { ...s, x: s.id === 'port' ? s.x : s.id.endsWith('cover') ? s.x - DX : s.id === 'rear_camera' ? s.x + DX : X(s.x), y: Y(s.y), mm: mm[s.id]?.[n] ?? s.mm };
      }),
      screen: {
        ...I.screen, sheet: I.screen.sheet.map(xy), driver: { ...I.screen.driver, x: 14, y: I.screen.driver.y + DY }, hooks: I.screen.hooks.map(xy), pads: I.screen.pads.map(xy), sensor: { x: X(I.screen.sensor.x), y: Y(I.screen.sensor.y) },
      },
    },

    board: {
      ...B, outline: B.outline.map(boardXY), holes: B.holes.map(onBoard), sockets: B.sockets.map(onBoard), faces: Object.fromEntries(Object.entries(B.faces).map(([k, f]) => [k, face(f)])),
      wetSpots: B.wetSpots.map(boardXY), short: onBoard(B.short), scrape: boardXY(B.scrape),
    },
  };
}
// lengths measured on the real one
const big = jumbo(small, 'pulse15nectarjumbo', 76.7, 159.9, { rear_camera: [3.2, 3.7, 2.8], cover: [1.5, 1.5, 1.5, 1.5, 2.1, 1.5], earpiece: [1.8, 2.4], loudspeaker: [2.1, 2.9, 2.1, 2.1], vibration_motor: [2.9, 2.9] });
export const spec = {
  ...big, sides: { ...big.sides, screwMm: 7.2 }, variants: small.variants.slice(1),
  inside: { ...big.inside, cameras: big.inside.cameras.map((c) => (c.name === 'tele' ? { ...c, cut: 0.9, w: 18.4, print: 'MCM-12P' } : c)) }, // folded long-reach camera: a wide block with a prism inside
};
