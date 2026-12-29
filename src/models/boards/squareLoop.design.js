// MehDay Square Loop main board: small blue board standing in a slot under the top wall. The switches, light, microphone and
// charge port look up at the wall; the rest hangs underneath. Fits the slot and mounts of src/models/speakers/squareLoop.parts.js.
// Board space: x = the speaker's right, y = towards the back plate, +z = up at the top wall.
import { AMP8, SOC40, around } from './circuits.js';

export const design = {
  id: 'squareLoop', size: [52.4, 18], material: 'pcb_square_loop', mask: 'blue', t: 1, printAt: [0.24, 0.12], print: ['MD-SL1 MAIN V1.2', '2018.05.21'],
  outline: [[-26.2, -9], [26.2, -9], [26.2, 9], [-26.2, 9]],
  holes: [{ x: -24.4, y: 7.4, r: 0.6 }, { x: 24.4, y: 7.4, r: 0.6 }], // tooling holes
  antenna: { side: 1, w: 0.5, p: [14, -3, 14, -7.6, 15.6, -7.6, 15.6, -3.4, 17.2, -3.4, 17.2, -7.6, 18.8, -7.6, 18.8, -3.4, 20.4, -3.4, 20.4, -7.6, 22, -7.6, 22, -3.4, 23.6, -3.4, 23.6, -7.6] },
  keepout: [[14.6, -9, 26.2, -2.4]],
  parts: [
    ['USB1', 'microusbv', -18.2, 2, 0, 'VBUS - - - GND'],
    ...[-3.6, 4.3, 12.2, 20.1].map((x, i) => [`SW${i + 1}`, 'tactlow', x, 2, 0, `K${i + 1} GND`, { opts: { H: 1.6 } }]),
    ['LED1', 'led0805', -10.2, 0.2, 0, 'LEDA LEDK'],
    ['MIC1', 'mems', -10.2, 4.6, 0, 'MICP GND GND GND'],
    ['U3', 'sop8', 2, -5, 0, 'FCS FDO VDDIO GND FDI FCK VDDIO VDDIO', { opts: { mark: 'F25M8' } }],
    ['SW5', 'tactlow', -19, -6.6, 0, 'RST GND', { opts: { H: 1.6 } }],
    ['U1', 'qfn40', 5, 0, 0, SOC40, { side: -1, opts: { mark: 'ZT2866' } }],
    ['Y1', 'xtal', 12, 0, 90, 'XI GND XO GND', { side: -1 }],
    ['CN1', 'zh2', 10, 6.4, 0, 'VBAT GND', { side: -1, opts: { material: 'connector_white' } }],
    ['W1', 'wire', -4.4, -7.2, 0, 'SPKP', { side: -1 }], ['W2', 'wire', -7.4, -7.2, 0, 'SPKN', { side: -1 }],
    ['U2', 'sop8', -8.5, -1.5, 0, AMP8, { side: -1, opts: { mark: 'PMX892' } }],
    ['EC1', 'can63', -17.5, -4.6, 90, 'PVDD GND', { side: -1, opts: { mark: '220' } }],
    ['EC2', 'can50', 18.5, 4.5, 90, 'VBAT GND', { side: -1, opts: { mark: '100' } }],
    ['U4', 'sot23-5', -10.5, 6, 0, 'CHG GND VBAT VBUS PROG', { side: -1, opts: { mark: 'CG5405' } }],
    ['TP1', 'tp', 24.4, 4.5, 0, 'VBAT', { side: -1 }], ['TP2', 'tp', 24.4, 2, 0, 'VDDIO', { side: -1 }], ['TP3', 'tp', 24.4, -0.6, 0, 'GND', { side: -1 }], ['TP4', 'tp', -24.6, 4, 0, 'VBUS', { side: -1 }],
  ],
  near: around({ soc: 'U1', amp: 'U2', flash: 'U3', charger: 'U4', keys: 4 }),
};
