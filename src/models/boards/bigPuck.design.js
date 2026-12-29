// MehDay Big Puck main board: a blue ring around the magnet of the driver. Port, switches and lights look outward at the wall,
// the battery and microphone plugs hang underneath. Fits the posts and mounts of src/models/speakers/bigPuck.parts.js.
// Board space = seen from above: x = the speaker's right, y = towards the back, +z = up.
import { poly } from '../components/kit.js';
import { AMP8, SOC40, around } from './circuits.js';

const RAD = Math.PI / 180, R = 38.5, HOLE = 20;
// a part facing out of the round edge: deg from +x towards the back, r = distance of its middle from the centre
const out = (ref, kind, deg, r, nets, more) => [ref, kind, +(r * Math.cos(deg * RAD)).toFixed(3), +(r * Math.sin(deg * RAD)).toFixed(3), deg + 90, nets, more];
// disc with four open slots for the tall screw posts of the driver plate
function ring() {
  const o = [], r = 3.5, c = 34.6, half = Math.asin(r / R), slots = [58, 122, 238, 302];
  slots.forEach((d, i) => {
    const a = d * RAD, from = a + half, next = (slots[i + 1] ?? slots[0] + 360) * RAD - half, n = Math.ceil((next - from) / 0.06);
    for (let k = 0; k <= 16; k++) { const q = a - Math.PI / 2 - Math.PI * k / 16; o.push([c * Math.cos(a) + r * Math.cos(q), c * Math.sin(a) + r * Math.sin(q)]); }
    for (let k = 0; k <= n; k++) { const q = from + (next - from) * k / n; o.push([R * Math.cos(q), R * Math.sin(q)]); }
  });
  return poly(o);
}

export const design = {
  id: 'bigPuck', size: [77, 77], material: 'pcb_big_puck', mask: 'blue', t: 1.2, print: ['MD-BP1 MAIN V1.3', '2020.03.12'], printAt: [0.33, 0.17],
  outline: { disc: ring },
  holes: [{ x: 0, y: 0, r: HOLE, keep: 1 }, ...[45, 135, 225, 315].map((d) => ({ x: 34 * Math.cos(d * RAD), y: 34 * Math.sin(d * RAD), r: 1.35, keep: 3.1, screw: 'board' }))],
  antenna: { side: 1, w: 0.7, p: [-26, 9, -26, 16, -27.6, 16, -27.6, 9.8, -29.2, 9.8, -29.2, 16, -30.8, 16, -30.8, 9.8, -32.4, 9.8, -32.4, 16] },
  // antenna field, and the large hole in strips
  keepout: [[-33.4, 9.4, -25.4, 17], ...Array.from({ length: 24 }, (_, i) => { const h = 2 * HOLE / 24, y = -HOLE + i * h, w = Math.sqrt(Math.max(0, (HOLE + 0.3) ** 2 - Math.min(Math.abs(y), Math.abs(y + h)) ** 2)); return [-w, y, w, y + h]; })],
  parts: [
    out('USB1', 'microusb', 0, 36.05, 'VBUS - - - GND'),
    out('SW1', 'tactside', 78.5, 36, 'K1 GND - -'), out('SW2', 'tactside', 101.5, 36, 'K2 GND - -'),
    out('SW3', 'tactside', 253.2, 36, 'K3 GND - -'), out('SW4', 'tactside', 270, 36, 'K4 GND - -'), out('SW5', 'tactside', 286.8, 36, 'K5 GND - -'),
    ['LED1', 'led0805', 36.4 * Math.cos(278.3 * RAD), 36.4 * Math.sin(278.3 * RAD), 278.3, 'LEDA LEDK'],
    ['LED2', 'led0805', 36.4 * Math.cos(261.7 * RAD), 36.4 * Math.sin(261.7 * RAD), 261.7, 'LEDC CHG'],
    ['CN1', 'ph2', -23.5, 12.5, 0, 'VBAT GND', { side: -1 }], ['CN3', 'ph2', -23.5, -12.5, 0, 'MICP GND', { side: -1 }],
    ['CN2', 'ph2', 13, -23, 0, 'SPKP SPKN'],
    ['U1', 'qfn40', -27.8, -1, 0, SOC40, { opts: { mark: 'ZT2866' } }],
    ['Y1', 'xtal', -33.6, 3, 90, 'XI GND XO GND'],
    ['U3', 'sop8', -28.6, -11, 0, 'FCS FDO VDDIO GND FDI FCK VDDIO VDDIO', { opts: { mark: 'F25M8' } }],
    ['ANT1', 'feed', -26, 9, 0, 'ANT'],
    ['U2', 'sop8', 22.2, -14.5, 90, AMP8, { opts: { mark: 'PMX892' } }],
    ['EC1', 'can63', 30.2, -9.4, 0, 'PVDD GND', { opts: { mark: '220' } }], ['EC2', 'can63', 0, 26.4, 0, 'VBAT GND', { opts: { mark: '220' } }],
    ['L1', 'ind6', 26, 10, 0, 'VBAT SW', { opts: { mark: '4R7' } }], ['D1', 'sma', 32.4, 11, 90, 'SW PVDD'],
    ['U5', 'sot23-6', 24, 16.6, 0, 'SW GND FB VBAT PVDD VBAT', { opts: { mark: 'FN8033' } }],
    ['U4', 'sot23-5', 13.6, 24.6, 0, 'CHG GND VBAT VBUS PROG', { opts: { mark: 'CG5405' } }],
    ['TP1', 'tp', -8, 24.5, 0, 'VBAT'], ['TP2', 'tp', -10.6, 24.5, 0, 'VDDIO'], ['TP3', 'tp', -8, 27.1, 0, 'GND'], ['TP4', 'tp', -10.6, 27.1, 0, 'VBUS'],
  ],
  near: around({ soc: 'U1', amp: 'U2', flash: 'U3', charger: 'U4', boost: 'U5', keys: 5, extra: [['r0603', 'LED2', 'VBUS LEDC', { mark: '102' }]] }),
};
