// Mango Pulse 12 Nectar (names.companies.mango.devices.pulse12nectar): the top model of its year. As in the real pair it shares body size, main board, battery and small parts with the Pulse 12;
// steel frame, matte back, three rear cameras with depth sensor, more memory and the cover over the cameras are its own.
import { spec as base } from './pulse12.js';

const I = base.inside, PH = 'PH000';
export const spec = {
  ...base, id: 'pulse12nectar', frame: { ...base.frame, material: 'phone_button' }, back: { material: 'phone_pulse12nectar_back' },
  camera: {
    x: -17.5, y: 54.2, w: 30.4, h: 31.4, r: 8.6, high: 1.4, material: 'phone_bump_glass',
    lenses: [{ name: 'main', x: -23.7, y: -8.2, r: 6.3 }, { name: 'tele', x: -23.7, y: 7.4, r: 6.3 }, { name: 'ultrawide', x: -10.2, y: -0.7, r: 6.3 }],
    extras: { flash: { x: -10.4, y: 10.1, r: 2.7 }, sensor: { x: -10.2, y: -11.2, r: 2.8 }, mic: { x: -5.6, y: -8.2, r: 0.4 } },
  },
  screenMaterial: 'phone_pulse12nectar_screen',
  variants: ['STASHA NV-128G', 'STASHA NV-256G', 'RIMECO NV-512G'].map((print, i) => ({ id: `gb${128 << i}`, gb: 128 << i, storage: { print }, ram: { gb: 6, print: 'RIMECO LP4X 6GB' } })),
  colours: {
    graphite: { back: '#55534e', bump: '#454440', metal: '#5e5c57', band: '#3e3d3a' }, silver: { back: '#eceded', bump: '#dcdedd', metal: '#e6e6e4', band: '#cbccc9' },
    gold: { back: '#f4e4cb', bump: '#e6d2b2', metal: '#eecb94', band: '#d4b680' }, oceanblue: { back: '#2f4a5a', bump: '#263e4c', metal: '#3a5668', band: '#263b48' },
  },
  inside: {
    ...I,
    cameras: [
      { name: 'main', x: 23.7, y: 46, w: 14.2, h: 15, z: [-2.55, 1.7], comb: 10, lens: [0, 0], lensR: 5.2 }, { name: 'tele', x: 23.7, y: 61, w: 10.8, h: 9.8, z: [-2.55, 1.5], comb: 0, lens: [0, 0.6], lensR: 4 },
      { name: 'ultrawide', x: 10.2, y: 53.5, w: 10.8, h: 11, z: [-2.55, 1.2], comb: 0, lens: [0, 0], lensR: 3.7 },
    ],
    cameraBars: [[16, 55, 3, 5]], flash: { x: 10.4, y: 61.4, w: 5.4, h: 4 }, depthSensor: { x: 10.2, y: 43, w: 6, h: 7 },
    cables: I.cables.map((c) => ({ ...c, pts: { camera_wide: [[5.2, 54.8, 0.2], [2, 54.4, 0.3], [-1, 52.8, 0.5], [-2.2, 49.6, 0.9]] }[c.joint] ?? c.pts })),
    covers: I.covers.map((c) => (c.slot !== 'camera_cover' ? c : { ...c, outline: [[3.4, 36.7], [30.8, 36.7], [30.8, 60], [29.4, 63], [29.4, 68.4], [17.2, 68.4], [17.2, 61.2], [3.4, 61.2]], ridges: [[23, 47, 11, 16]], foam: [[21, 46, 10, 6], [23, 61, 7, 5], [10, 53, 6, 6]] })),
    screws: [...I.screws.filter((s) => s.id !== 'camera_cover'), ...[[4.9, 59.7, 1.6, 'TRI0'], [15, 46.6, 1.6, 'TRI0'], [5, 38.4, 1.6, 'TRI0'], [18.8, 67, 1.4, PH]].map(([x, y, mm, drive]) => ({ id: 'camera_cover', part: 'camera_cover', x, y, mm, z: 2.1, under: 0.15, drive }))],
  },
};
