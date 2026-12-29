// Jabble Nibble 2 main boards: an L, button strip along the top and a wide part down the right side. Two board versions exist.
// Board space = device space seen from the front: x = right, y = up, +z = towards the front.
import { AMP20, AMP8, SOC40, SOC48, around } from './circuits.js';

const KEYS = [-28, -14, 0, 14, 28].map((x, i) => [`SW${i + 1}`, 'tactside', x, 28.7, 180, `K${i + 1} GND GND GND`]);
const meander = [33.6, 13, 37, 13, 37, 15, 33.8, 15, 33.8, 17, 37, 17, 37, 19, 33.8, 19, 33.8, 21, 37, 21, 37, 23, 33.8, 23, 33.8, 25, 37, 25, 37, 28.6, 34, 28.6];
const PORTS = [['USB1', 'microusb', 36.35, -3, 90, 'VBUS - - - GND'], ['J1', 'jack', 31.9, -14, 90, 'GND AUXLJ AUXRJ -']];

export const design = [{
  id: 'nibble2', size: [72, 53], material: 'pcb_nibble2', mask: 'green', t: 1.2, print: ['JB-N2 MB REV:C', '94V-0  1822'], printAt: [0.28, 0.4],
  outline: [[-34, 19], [3, 19], [3, -23], [38, -23], [38, 30], [9.6, 30], [9.6, 27.4, 1.6], [4.4, 27.4, 1.6], [4.4, 30], [-34, 30]],
  holes: [{ x: 21, y: 26, r: 1.4, screw: 'board' }],
  antenna: { side: 1, w: 0.6, p: meander }, keepout: [[33, 12, 38, 30]],
  parts: [
    ...KEYS, ...PORTS,
    ['U1', 'lqfp48', 17, 10, 0, SOC48, { opts: { mark: 'BLU68X' } }],
    ['Y1', 'xtalcan', 28, 14, 90, 'XI XO'],
    ['U3', 'sop8', 8, 2.5, 90, 'FCS FDO VDDIO GND FDI FCK VDDIO VDDIO', { opts: { mark: 'F25M8' } }],
    ['U2', 'sop8', 8, -6.5, 90, AMP8, { opts: { mark: 'PMX892' } }],
    ['EC1', 'rad63', 17.5, -5.5, 0, 'PVDD GND'],
    ['EC2', 'can50', 17, -13.5, 0, 'VBAT GND', { opts: { mark: '100' } }],
    ['U4', 'sot23-5', 26.5, -2, 90, 'CHG GND VBAT VBUS PROG', { opts: { mark: 'CG5405' } }],
    ['CN1', 'ph2', 22.4, -20, 0, 'VBAT GND', { opts: { material: 'connector_red' } }],
    ['CN2', 'zh2', -21, 21.7, 0, 'SPKP SPKN'],
    ['LED1', 'led0603', 0, 22, 0, 'LEDA LEDK'],
    ['TP1', 'tp', 14, -20.5, 0, 'VBAT'], ['TP2', 'tp', 5, -13, 0, 'VDDIO'], ['TP3', 'tp', 5, -16, 0, 'GND'], ['TP4', 'tp', 29, 3.5, 0, 'VBUS'],
  ],
  near: around({ soc: 'U1', amp: 'U2', flash: 'U3', charger: 'U4', keys: 5, aux: 'J1' }),
}, {
  id: 'nibble2b', size: [72, 53], material: 'pcb_nibble2b', mask: 'black', t: 1.2, print: ['JB-N2 V2 MAIN', '94V-0  2019'], printAt: [0.28, 0.4],
  outline: [[-34, 19], [3, 19], [3, -23], [38, -23], [38, 30], [-34, 30]],
  holes: [{ x: 7, y: 26.6, r: 1.4, screw: 'board' }],
  antenna: { side: 1, w: 0.6, p: meander }, keepout: [[33, 12, 38, 30]],
  parts: [
    ...KEYS, ...PORTS,
    ['U1', 'qfn40', 21, 11, 0, SOC40, { opts: { mark: 'ZT2866' } }],
    ['Y1', 'xtal', 21, 18.5, 0, 'XI GND XO GND'],
    ['U3', 'sop8', 8, 13, 0, 'FCS FDO VDDIO GND FDI FCK VDDIO VDDIO', { opts: { mark: 'F25M8' } }],
    ['U2', 'tssop20', 9.5, -3, 90, AMP20, { opts: { mark: 'HX7781' } }],
    ['EC1', 'can63', 20.5, -7, 0, 'PVDD GND', { opts: { mark: '220' } }],
    ['EC2', 'can50', 9, -18.5, 0, 'VBAT GND', { opts: { mark: '100' } }],
    ['U4', 'sot23-5', 28.5, 1.5, 0, 'CHG GND VBAT VBUS PROG', { opts: { mark: 'CG5405' } }],
    ['CN1', 'zh2', 19.5, -20, 0, 'VBAT GND'],
    ['CN2', 'ph2', -21, 21.8, 0, 'SPKP SPKN'],
    ['LED1', 'led0603', 0, 22, 0, 'LEDA LEDK'],
    ['TP1', 'tp', 24, -14, 0, 'VBAT'], ['TP2', 'tp', 5, 6, 0, 'VDDIO'], ['TP3', 'tp', 5, 8.2, 0, 'GND'], ['TP4', 'tp', 28, -5, 0, 'VBUS'],
  ],
  near: around({ soc: 'U1', amp: 'U2', flash: 'U3', charger: 'U4', keys: 5, aux: 'J1' }),
}];
