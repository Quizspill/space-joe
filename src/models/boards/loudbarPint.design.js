// Hanker Loudbar Pint boards: round main board in the base, Bluetooth module soldered on top of it, button strip behind the front pill.
// Main board space = seen from above: x = the speaker's right, y = towards the back, +z = up.
import { circle } from '../components/kit.js';
import { CAST } from '../components/footprints.js';
import { AMP8, CODEC24, SOC48, around } from './circuits.js';

// a part facing out of the round edge: deg from straight back towards +x, r = distance of its middle from the centre
const out = (ref, kind, deg, r, nets, more) => { const a = deg * Math.PI / 180; return [ref, kind, +(r * Math.sin(a)).toFixed(3), +(r * Math.cos(a)).toFixed(3), 180 - deg, nets, more]; };
const MODULE = 'VBAT VBAT GND K1 K2 K3 GND DACP DACN AMPEN MICP GND ANT GND GND CDAT CCLK CCMD CDET VDDIO AUXL AUXR GND LEDA CHG VDDIO GND GND';

// half holes along an edge, walked counter-clockwise: s = -1 lower edge (left to right), 1 upper edge (right to left)
const bites = (s) => Array.from({ length: CAST.n * 9 }, (_, q) => { const i = Math.floor(q / 9), a = (q % 9) / 8 * Math.PI; return [s * (((CAST.n - 1) / 2 - i) * CAST.pitch + CAST.r * Math.cos(a)), s * (CAST.edge - CAST.r * Math.sin(a)), 0]; });

export const design = [{
  id: 'loudbarPint', size: [58, 58], material: 'pcb_loudbar_pint', mask: 'black', t: 1.2, print: ['HK-LP MAIN V1.1', '2016-10-28'], printAt: [0.5, 0.45],
  outline: { disc: () => circle(29, 128) },
  holes: [[24, -2], [-24, -2], [13, -20.5], [-13, -20.5]].map(([x, y]) => ({ x, y, r: 1.4, screw: 'board' })),
  antenna: { side: 1, w: 0.7, p: [17.6, -8, 24.6, -8, 24.6, -9.6, 18.6, -9.6, 18.6, -11.2, 23.8, -11.2, 23.8, -12.8, 18.6, -12.8, 18.6, -14.4, 22, -14.4] },
  keepout: [[18.1, -17, 27, -7]],
  parts: [
    out('SW1', 'slide', -60, 26.25, '- BATP VBAT GND GND'),
    out('TF1', 'card', -22.5, 22.7, 'GND - CCMD VDDIO CCLK GND CDAT CDET'),
    out('J1', 'jack', 20.5, 22.45, 'GND AUXLJ AUXRJ -'),
    out('USB1', 'microusb', 44.5, 27.25, 'VBUS - - - GND'),
    out('LED1', 'led3', 63.5, 24.2, 'LEDA LEDK'), out('LED2', 'led3', 78.5, 24.2, 'LEDC CHG'),
    ['M1', 'land', 0, 1.8, 0, MODULE],
    ['CN1', 'ph2', -18.6, 3.2, 0, 'BATP GND', { opts: { material: 'connector_red' } }],
    ['CN2', 'ph2', 16.6, -0.4, 0, 'SPKP SPKN'],
    ['CN3', 'fpc6', 0, -23, 0, 'GND K1 K2 K3 GND GND'],
    ['Y2', 'watch', 4.5, -7, 90, '- -'],
    ['EC1', 'rad63l', -20.5, -9, 270, 'PVDD GND'], ['EC2', 'rad63l', -20, -15.8, 270, 'VBAT GND'],
    ['L1', 'ind6', -3.6, -12, 0, 'VBAT SW', { opts: { mark: '4R7' } }],
    ['D1', 'sma', -4.4, -17, 0, 'SW PVDD'],
    ['U5', 'sot23-6', 3.4, -12, 90, 'SW GND FB VBAT PVDD VBAT', { opts: { mark: 'FN8033' } }],
    ['U2', 'sop8', 12.6, -11.5, 90, AMP8, { opts: { mark: 'PMX892' } }],
    ['U4', 'sot23-5', 15, 9.6, 42, 'CHG GND BATP VBUS PROG', { opts: { mark: 'CG5405' } }],
    ['MIC1', 'mems', 19.4, -19.4, 45, 'MICP GND GND GND'],
    ['ANT1', 'feed', 17.6, -8, 0, 'ANT'],
    ['TP1', 'tp', -8, -24, 0, 'VBAT'], ['TP2', 'tp', -8, -21.6, 0, 'VDDIO'], ['TP3', 'tp', 8, -24, 0, 'GND'], ['TP4', 'tp', 8, -21.6, 0, 'VBUS'],
  ],
  near: around({ soc: null, amp: 'U2', charger: 'U4', boost: 'U5', aux: 'J1', extra: [['r0603', 'LED1', 'LEDA LEDK', { mark: '102' }], ['r0603', 'LED2', 'VBUS LEDC', { mark: '102' }], ['c0805', 'CN1', 'BATP GND', {}]] }),
}, {
  id: 'loudbarPintModule', size: [24, 13], material: 'pcb_loudbar_pint_module', mask: 'blue', t: 0.8, print: ['HK-BT07 V1.0'], printAt: [0.5, 0.5],
  outline: [[-12, -6.5], ...bites(-1), [12, -6.5], [12, 6.5], ...bites(1), [-12, 6.5]],
  holes: [],
  parts: [
    ['J1', 'cast', 0, 0, 0, MODULE],
    ['U1', 'lqfp48', -5.66, 0, 0, SOC48, { opts: { mark: 'BLU68X' } }],
    ['U3', 'qfn24', 5.42, -0.67, 90, CODEC24, { opts: { mark: 'TB1751' } }],
    ['Y1', 'xtal', 0.66, 3.13, 90, 'XI GND XO GND'],
  ],
  near: around({ soc: 'U1', amp: null, light: false, usb: null }).filter(([, , n], i, l) => !/^(EN|ADC)/.test(n) && l.findIndex((q) => q[2] === n) === i), // a small module leaves out what its chip has inside
}, {
  id: 'loudbarPintStrip', size: [8, 36], material: 'pcb_loudbar_pint_strip', mask: 'black', t: 1, print: ['HK-LP KEY', 'V1.0'], printAt: [0.5, 0.3],
  outline: [[-4, -18], [4, -18], [4, 18], [-4, 18]],
  holes: [{ x: 0, y: 6, r: 1.1, screw: 'strip' }, { x: 0, y: -6, r: 1.1, screw: 'strip' }],
  parts: [...[12, 0, -12].map((y, i) => [`SW${i + 1}`, 'tactlow', 0, y, 0, `K${i + 1} GND`]), ['J1', 'tail6', 0, -16.4, 0, 'GND K1 K2 K3 GND GND']],
  near: [],
}];
