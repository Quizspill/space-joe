// Mango Pulse 18 Nectar (names.companies.mango.devices.pulse18nectar): the body of the Pulse 17 Nectar with a shorter camera cut-out in the screen, a camera set
// that reaches into the top left corner, a newer processor and a battery tray over the full width with two windows for the plugs. Views and signs as in pulse17nectar.js.
import { spec as older } from './pulse17nectar.js';
import { screwsOf } from '../resize.js';

const I = older.inside, B = older.board, F = B.faces, base = I.screws.find((s) => s.id === 'battery'), H = 67;
const TRAY = [ // x, y, length
  [3.5, 37.9, 5.7], [-28.6, 24, 3.5], [27.6, 23.8, 3.5], ...[[32.3, 54.8], [32.3, 8.6], [32.3, 0.3], [32.3, -35.6], [32.3, -47.8], [-32.3, 50], [-32.3, 2], [-32.3, -2.6], [-32.3, -23.8], [-32.3, -44.4]].map((p) => [...p, 3.7]),
];
const move = { secure: { x: -20.6, y: 36.6 }, wireless: { x: -28.9, y: 27.7 }, nfc: { x: -24.9, y: 26.4 } }, chip = (c) => ({ ...c, ...(c.id === 'processor' && { print: 'PIT-20N' }) });
const swap = (list, change) => list.map((c) => (change[c.joint] ? { ...c, ...change[c.joint] } : c)), plug = 18.8;

export const spec = {
  ...older, id: 'pulse18nectar', back: { ...older.back, material: 'phone_pulse18nectar_back' }, front: { ...older.front, cut: { w: 15.8, h: 6.2, y: H, lens: 4.9, sensor: -3.4, r: 1.6 } },
  screenMaterial: 'phone_pulse18nectar_screen', batteryMaterial: 'phone_pulse18nectar_battery', boardMaterial: 'phone_pulse18nectar_board',
  variants: [...older.variants, { ...older.variants[0], id: 'gb2048', gb: 2048, storage: { print: 'STASHA NV-2T' } }],
  colours: {
    black: { back: '#303133', bump: '#252628', metal: '#3a3b3e', band: '#4a4b4e' }, silver: older.colours.silver,
    glacier: { back: '#9db2cd', bump: '#a3b6ce', metal: '#a9bbd3', band: '#90a4bf' }, burgundy: { back: '#4a1d28', bump: '#4e202a', metal: '#652c38', band: '#7a3d4a' },
  },

  inside: {
    ...I,
    battery: {
      ...I.battery, guard: [15.6, 10.4, 0, 14], tape: [[-10, 10.8, 34, 2]],
      tray: {
        ...I.battery.tray, windows: [[-24, 18.7, 14.7, 7.6], [17.4, 20.5, 9, 5.8]], ridges: [[2, 57, 24, 5], [-1, 31, 24, 9], [22, 41, 14, 16]],
        outline: [[-15.2, -56.4], [33, -56.4], [33, 60], [28, 65.6], [16.6, 65.6], [13, 61.6], [-17, 61.6], [-22, 55], [-33, 55], [-33, -46.2], [-15.2, -46.2]],
      },
    },
    frontCamera: { // camera and sensor in the middle, on an arm to the left the lamp that throws the dots
      x: -8.6, y: 66.5, w: 39, h: 5, z: [-2.45],
      modules: [{ name: 'camera', x: 5.1, y: 66.5, w: 10.8, h: 8.4, z: 2 }, { name: 'sensor', x: -4.9, y: 66.5, w: 7.8, h: 8.2, z: 2.1, window: 3 }, { name: 'dots', x: -24, y: 66.7, w: 8, h: 8, z: 1.9, window: 2.4 }],
    },
    speakers: [{ ...I.speakers[0], outline: [[-27, 46], [-13.6, 46], [-13.6, 49.6], [-9.6, 49.6], [-9.6, 61], [-27, 61]], mouth: [-14, 61.4, 4.4, 0.9], vent: [-20, 55] }, { ...I.speakers[1], print: 'MSP-18N' }],
    motor: { ...I.motor, print: 'MVB-18N' },
    cables: swap(I.cables, {
      screen: { w: 4, pts: [[-6, 8.6, 2.6], [-14, 8.7, 2.58], [-20.4, 9.6, 2.56], [-24.2, 12.2, 2.4], [-25.2, 15, 1.5]] }, light_sensor: { pts: [[-28.5, 64, 2.65], [-28.4, 40, 2.62], [-24, 27, 2.5], [-21.4, 23.6, 2.1], [-21.2, 21.4, 1.4]] },
      battery: { pts: [[15.6, 11.4, 1.6], [15.6, 15, 1.7], [15.6, 18.8, 1.4]] }, buttons_right: { pts: [[33.1, 12, 0.1], [32.4, 13.4, 0.8], [29, 16, 1], [25, 17, 1.2], [23.7, 18.6, 1.3]] },
      port: { w: 3, pts: [[-11, -66.6, -2.32], [-16, -60, -2.4], [-22, -44, -2.47], [-27, -10, -2.47], [-29.2, 10, -2.47], [-29.4, 12.8, -2.2], [-29.4, 13.6, -0.5], [-29.4, 13.8, 0.9], [-29.4, 15.6, 1.3]] },
      front_camera: { pts: [[-10.4, 63.4, 0.2], [-11, 62, 1], [-11.6, 61, 1.66], [-14, 52, 1.68], [-17.4, 45.4, 1.66], [-19.4, 43, 1.4]] },
    }),
    covers: [
      { ...I.covers[0], outline: [[-31.2, 15.3], [-16.7, 15.3], [-16.7, 22.3], [-31.2, 22.3]], ridges: [[-25.2, 18.8, 7, 4.6]], foam: [[-25.2, 18.8, 1.6, 5], [-29.4, 18.8, 1.4, 5]] },
      { ...I.covers[1], outline: [[13.4, 18.6], [21.4, 18.6], [21.4, 22.6], [13.4, 22.6]], ridges: [], foam: [[15.6, 20.6, 2.4, 1.4]] }, I.covers[2],
    ],
    screws: [
      ...TRAY.map(([x, y, mm]) => ({ ...base, x, y, mm })), ...I.screws.filter((s) => s.id !== 'battery' && s.id !== 'earpiece').map((s) => ({ ...s, ...({ board_cover: { x: -18, y: 18.8, mm: 1.2 }, lower_cover: { x: 19.6, y: 20.6, mm: 1.2 }, coil_cover: { mm: 1.2 } })[s.id] })),
      ...screwsOf('earpiece', 0.8, [[-28.2, 57.6, 2.2], [-28.2, 50, 2.2], [-12, 47.7, 2.2]]),
    ],
  },

  board: {
    ...B, seed: 41, holes: [...TRAY.slice(0, 3).map(([x, y]) => ({ x, y, r: 1.15 })), { x: -18, y: 18.8, r: 1.2 }, { x: 19.6, y: 20.6, r: 1.2 }, ...B.holes.filter((h) => h.r === 0.75)],
    sockets: swap(B.sockets, { port: { x: -29.4, y: plug, a: 90 }, screen: { x: -25.2, y: plug, a: 90 }, light_sensor: { x: -21.2, y: plug, a: 90 }, battery: { x: 15.6, y: 20.6 }, buttons_right: { x: 23.8, y: 20.4 } }),
    faces: {
      front: { ...F.front, chips: F.front.chips.map((c) => ({ ...chip(c), ...move[c.id] })), coils: F.front.coils.map((c) => ({ ...c, x: c.x - 9 })), cans: F.front.cans.map(chip) },
      inner: { ...F.inner, chips: F.inner.chips.map((c) => ({ ...chip(c), ...({ codec: { x: -22.6 }, boot: { x: -27.4 }, buck: { x: 15.6 }, sensor_power: { x: 10.6 } })[c.id] })) },
      radio: F.radio,
    },
    wetSpots: [[-25.2, 23.6, 5, 1], [15.6, 23.4, 3, 0.8], [-22, 33.6, 6, 1.6]], scrape: [-20.6, 32, 4, 7],
  },
};
