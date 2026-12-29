// MehDay Square Loop main board: small blue board standing in a slot under the top wall.
// Board space: x = the speaker's right, -y = towards the back plate (charge port edge), +z = into the speaker.
import { AMP20, SOC40, around } from './circuits.js';

export const design = {
  id: 'squareLoop', size: [64, 22], material: 'pcb_square_loop', mask: 'blue', t: 1.6, printAt: [0.3, 0.87], print: ['MD-SL1 MAIN V1.2', '2018.05.21'],
  outline: [[-32, -11], [32, -11], [32, 11], [-32, 11]],
  holes: [{ x: -30, y: 9.2, r: 0.6 }, { x: 30.3, y: 9.4, r: 0.6 }], // tooling holes
  antenna: { side: 1, w: 0.5, p: [-27.2, -9.6, -30.8, -9.6, -30.8, -8, -28.4, -8, -28.4, -6.4, -30.8, -6.4, -30.8, -4.8, -28.4, -4.8, -28.4, -3.2, -30.8, -3.2, -30.8, -1.6, -28.4, -1.6, -28.4, 0, -30.8, 0, -30.8, 1.6] },
  keepout: [[-32, -11, -27.6, 3]],
  parts: [
    ['U1', 'qfn40', -20.5, -0.5, 0, SOC40, { opts: { mark: 'ZT2866' } }],
    ['Y1', 'xtal', -20.5, 6.75, 0, 'XI GND XO GND'],
    ['SH1', 'shield', -4.75, -3.5, 0, ''],
    ['U3', 'sop8', -5, 7, 0, 'FCS FDO VDDIO GND FDI FCK VDDIO VDDIO', { opts: { mark: 'F25M8' } }],
    ['USB1', 'microusb', 9, -9.35, 0, 'VBUS - - - GND'],
    ['SW5', 'tactlow', -15.75, -8.75, 0, 'RST GND'],
    ['LED1', 'led0603', 17, -10, 0, 'LEDA LEDK'],
    ['CN1', 'zh2', 19.5, -5, 0, 'VBAT GND', { opts: { material: 'connector_white' } }],
    ['U2', 'tssop20', 20.5, 6, 90, AMP20, { opts: { mark: 'HX7781' } }],
    ['EC1', 'can63', 11.5, 2.5, 90, 'PVDD GND', { opts: { mark: '220' } }],
    ['EC2', 'can50', 28.25, 0.5, 90, 'PVDD GND', { opts: { mark: '100' } }],
    ['U4', 'sot23-5', 3.75, 5.5, 0, 'CHG GND VBAT VBUS PROG', { opts: { mark: 'CG5405' } }],
    ['W1', 'wire', 26, -8.5, 0, 'SPKP'], ['W2', 'wire', 29.5, -8.5, 0, 'SPKN'],
    ['TP1', 'tp', 14.5, 9.5, 0, 'VBAT'], ['TP2', 'tp', 4, 9.75, 0, 'VDDIO'], ['TP3', 'tp', 7, 9.75, 0, 'GND'], ['TP4', 'tp', 25, -4.5, 0, 'VBUS'],
    ...[-18, -6, 6, 18].map((x, i) => [`SW${i + 1}`, 'tact45', x, 0, 0, `K${i + 1} K${i + 1} GND GND`, { side: -1 }]),
    ['MIC1', 'tp', 12, 6, 0, 'MICP', { side: -1 }], ['MIC2', 'tp', 12, 8, 0, 'GND', { side: -1 }],
  ],
  near: around({ soc: 'U1', amp: 'U2', flash: 'U3', charger: 'U4', keys: 4 }),
};
