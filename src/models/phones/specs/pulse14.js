// Mango Pulse 14 (names.companies.mango.devices.pulse14): one year older than the Pulse 15 and built the same way inside. Its own: crisp flat sides,
// smooth back glass, a notch, thicker edges around the picture, the old Pip port, an older processor and memory. Views and signs as in pulse15.js.
import { resize, lengths } from '../resize.js';
import { spec as newer } from './pulse15.js';

const chip = (list, own) => list.map((c) => (own[c.id] ? { ...c, print: own[c.id] } : c));
/** Turns a 2023 body into its 2022 sister. mm = the screw lengths of the older one. */
export const older = (S, id, mm, I = S.inside, B = S.board, Y = S.size.h / 2 - 6.15) => ({
  ...S, id,
  frame: { ...S.frame, flat: 3.38, lip: 3.62, inset: 0.24 }, back: { material: `phone_${id}_back`, curve: 0.45 },
  front: { ...S.front, active: 3.45, curve: 0.45, cut: { w: 25, h: 4.7, y: Y, lens: -9.7, sensor: 3.2, r: 1.5, notch: { w: 26.8, h: 5.7, r: 3.2 } } },
  camera: { ...S.camera, w: 31, h: 32, lenses: S.camera.lenses.map((l) => ({ ...l, r: 6.7 })) },
  sides: { ...S.sides, screwMm: 6.8, port: { kind: 'pip', w: 7.7, h: 2.6, deep: 7.2 } },
  screenMaterial: `phone_${id}_screen`, batteryMaterial: `phone_${id}_battery`,
  variants: newer.variants.map((v) => ({ ...v, ram: { gb: 6, print: 'RIMECO LP4X 6GB' } })),
  colours: {
    midnight: { back: '#20262c', bump: '#1b2025', metal: '#2b3036', band: '#1e2226' }, starlight: { back: '#f3efe6', bump: '#ebe6da', metal: '#e6dfd0', band: '#d8d0bf' },
    blue: { back: '#94aec8', bump: '#86a2bd', metal: '#9fb7cc', band: '#8ba4bb' }, purple: { back: '#e3dcee', bump: '#d8cfe6', metal: '#d3cae2', band: '#c0b5d2' },
    red: { back: '#c4081f', bump: '#ad0419', metal: '#b9142a', band: '#97081b' }, yellow: { back: '#f4e27c', bump: '#ecd766', metal: '#e6d06a', band: '#d2bb52' },
  },
  inside: {
    ...I, plateHoles: I.plateHoles.map((h, i) => (i === 2 ? [0, Y, 26, 6] : h)),
    cameras: I.cameras.map((c) => (c.name === 'main' ? { ...c, print: 'MCM-12W' } : c)),
    frontCamera: { x: 0, y: Y, w: 25, h: 5, z: [-1.2], modules: [{ name: 'camera', x: -9.7, y: Y, w: 5, h: 4.6, z: 1.75 }, { name: 'sensor', x: 3.2, y: Y, w: 5, h: 4.4, z: 1.95, window: 3 }, { name: 'dots', x: 9.6, y: Y, w: 3.6, h: 4.2, z: 1.7 }] },
    cables: I.cables.map((c) => (c.joint === 'front_camera' ? { ...c, pts: [[5, Y - 1.6, 0.4], ...c.pts.slice(1)] } : c)),
    speakers: I.speakers.map((s) => (s.print ? { ...s, print: 'MSP-14' } : s)), motor: { ...I.motor, print: 'MVB-14' },
    screws: lengths(I.screws, { middle_cover: [1], rear_camera: [2.1, 2.1, 2.1], port: [1.5], ...mm }),
  },
  board: { ...B, faces: { ...B.faces, inner: { ...B.faces.inner, chips: chip(B.faces.inner.chips, { processor: 'PIT-15' }) }, radio: { ...B.faces.radio, chips: chip(B.faces.radio.chips, { modem: 'QUORK SD65M' }) } } },
});
export const spec = older(resize(newer, 71.5, 146.7).spec, 'pulse14', { earpiece: [1.4, 1.4, 1.4, 1.4, 1.1], loudspeaker: [1.4, 1.4, 1.4, 1.6], vibration_motor: [2.1, 2.1, 2.1] });
