// Mango Pulse 14 Nectar (names.companies.mango.devices.pulse14nectar): one year older than the Pulse 15 Nectar and built the same way inside. Its own: a polished steel
// frame with crisp flat sides, wider edges around the picture, a silent switch, the old Pip port, older chips and screw lengths. Views and signs as in pulse15nectar.js.
import { lengths } from '../resize.js';
import { spec as newer } from './pulse15nectar.js';

const chip = (list, own) => list.map((c) => (own[c.id] ? { ...c, print: own[c.id] } : c)), I = newer.inside, B = newer.board;
export const spec = {
  ...newer, id: 'pulse14nectar', size: { w: 71.5, h: 147.5, d: 7.9 },
  frame: { ...newer.frame, flat: 3.43, lip: 3.67, inset: 0.24, material: 'phone_button' }, back: { material: 'phone_pulse14nectar_back' }, front: { ...newer.front, active: 3.2 },
  sides: { ...newer.sides, screwMm: 6.8, port: { kind: 'pip', w: 7.7, h: 2.6, deep: 7.2 }, buttons: newer.sides.buttons.map((b) => (b.name === 'button_action' ? { ...b, name: 'button_silent', kind: 'switch', len: 6 } : b)) },
  screenMaterial: 'phone_pulse14nectar_screen', batteryMaterial: 'phone_pulse14nectar_battery', boardMaterial: newer.boardMaterial,
  variants: newer.variants.map((v) => ({ ...v, ram: { gb: 6, print: 'RIMECO LP5 6GB' } })),
  colours: {
    black: { back: '#363432', bump: '#292725', metal: '#4d4a47', band: '#2f2d2b' }, silver: { back: '#f1f1ef', bump: '#e3e3e0', metal: '#e9e8e5', band: '#cfcfcb' },
    gold: { back: '#f3e5c6', bump: '#e6d4ae', metal: '#f0d6a4', band: '#d9c294' }, plum: { back: '#443b4d', bump: '#362f3f', metal: '#675b73', band: '#40384a' },
  },
  inside: {
    ...I, speakers: I.speakers.map((s) => (s.print ? { ...s, print: 'MSP-14N' } : s)), motor: { ...I.motor, print: 'MVB-14N' },
    screws: lengths(I.screws, { cover: [1.6, 1.3, 1.6, 1.3, 1.3, 1.3], rear_camera: [1.5, 1.7, 1.5], earpiece: [1.6, 1.6], loudspeaker: [1.5, 1.5, 1.5, 1.5], vibration_motor: [1.8, 2.1] }),
  },
  board: { ...B, faces: { ...B.faces, inner: { ...B.faces.inner, chips: chip(B.faces.inner.chips, { processor: 'PIT-16' }) }, radio: { ...B.faces.radio, chips: chip(B.faces.radio.chips, { modem: 'QUORK SD65M' }) } } },
};
