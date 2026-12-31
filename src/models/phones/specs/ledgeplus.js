// Motormoth Ledge+ (names.companies.motormoth.devices.ledgeplus): first phone of its maker here. The screen runs far over both long sides,
// a tall grey pill holds the three cameras, and there is still a headphone jack at the top. Inside: a dark cover with printed aerials over
// the board, a wide yellow battery with the coil on it, and a black cable that runs round the battery like an L to the port board.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres. Measured in repair-guide photos.
import { can } from './milkyway22.js';
import { spec as base } from './smallgrain11.js';
import { screws } from './milkyway21.js';
const top = 1.1, LOW = 0.35, PORT = 0.05, F = 2.6, CX = -21;
const COVER = [[-28.7, 74], [11.1, 63.9], [31.4, 63.6], [31.4, 45.6], [27.7, 30], [30.9, 19.9], [-14.7, 15.6], [-29.4, 15.6], [-11, 29.9], [-8.6, 52.9]], FOOT = [[-31.3, -61.8], [-31, -73.6], [-6.9, -70.5], [8.3, -72.2], [29.7, -60.4], [30.8, -72.6]];
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const gold = (id, x, y, w, h, t = 1) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const open = ['back_glass', 'coil'], foot = ['back_glass', 'loudspeaker'], loose = [...open, 'loudspeaker', 'port_cable'];
const wire = (material, pts) => ({ slot: 'antenna_cable', w: 0.72, round: true, material, pts }), coax = { n: 6, W: 2, coax: true };

export const spec = {
  ...base, id: 'ledgeplus',
  size: { w: 71.4, h: 161.1, d: 9.6 }, corner: { r: 7.2, ramp: 0.1 }, glassIn: 3.7,
  frame: { flat: 2.1, lip: 3.8, inset: 0.85, seat: 1, shelf: 3.2, wall: 2.5, material: 'phone_frame_shiny' },
  front: { active: 1.65, curve: 2.5, cut: { w: 5, h: 5, x: -25.6, y: 73.9, lens: 0, r: 2 }, earpiece: { kind: 'edge', w: 12 } },
  back: { material: 'phone_ledgeplus_back', curve: 2.5 }, screenMaterial: 'phone_ledgeplus_screen', batteryMaterial: 'phone_ledgeplus_battery', boardMaterial: 'phone_ledgeplus_board',
  camera: { // tall black-rimmed pill with a grey face; a narrow black window beside it holds the range finder and the lamp
    x: CX, y: 49.6, w: 14.4, h: 39, r: 7.15, ramp: 0, high: 0.9, soft: 0.35, foot: 0.2, material: 'lens_ring_dark', ringMaterial: 'lens_ring_dark',
    pills: [[CX, 0, 13, 37.6, 6.45, 'phone_bump_glass', 0.05], [-8.9, -7.4, 4.8, 15.4, 2.35, 'lens_ring_dark', -0.86, -1.5], [-8.9, -11.8, 4, 4, 2, 'flash_lens', -0.82, -1.5]],
    lenses: [{ name: 'main', x: CX, y: 11.9, r: 6, rise: 0.5 }, { name: 'depth', x: CX, y: -2.5, r: 4.8, rise: 0.1 }, { name: 'ultrawide', x: CX, y: -13.1, r: 4.8, rise: 0.1 }],
    extras: { flash: { x: -8.9, y: -11.8, r: 1.7, flat: true } },
  },
  sides: {
    ...base.sides, buttons: [{ name: 'button_volume', side: 'right', y: 44.6, len: 17.6, w: 2 }, { name: 'button_power', side: 'right', y: 22, len: 6.4, w: 2 }],
    sim: { side: 'bottom', x: -20, len: 14.2, w: 2.3, z: 0.1, lift: 0.8 }, jack: { side: 'top', x: 17, r: 1.85, len: 11.6, w: 7.6, h: 4.7 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.65, x: [13.2, 15.8, 18.4, 21, 23.6, 26.2] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.45, x: [-10.7] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [12] }],
    bands: { top: [-22, 25], left: [-63, 63], bottom: [-8.6, 9.6], right: [-63, 63] }, bandW: 1,
  },
  variants: [{ id: 'ram12gb256', gb: 256, ram: { gb: 12, print: 'RIMECO LP5 12GB' }, storage: { print: 'STASHA NV-256G' } }],
  colours: { grey: { back: '#1b2536', bump: '#4d545e', metal: '#23272e', band: '#1c1f25' }, red: { back: '#4b1320', bump: '#51343a', metal: '#2f181d', band: '#271418' } },

  inside: {
    z: { plate: [-2.7, -2.45], top: 2.82 }, plateMaterial: 'alu_inner', tornCable: 'buttons_right',
    plateHoles: [[25.6, 73.9, 7, 6.4], [20.2, 24.8, 11.6, 4.6], [2.6, 69, 9, 7.4], [12.3, -59.4, 4, 1.6, 0.6]], ribs: [[0, -57.7, 60, 0.7, 3.4]],
    floor: [
      ['strip_white', box(-10.8, -35.6, 10, 12)], ['strip_white', box(-29.8, 19, -20.6, 28.2)], ['strip_white', box(-18.4, 19, -9.4, 28.2)], ['phone_copper', box(-7.4, -34, 7.4, 13), 0.05], ['port_insert', box(-12.8, 43, -8.8, 50.4)], ['stiffener_steel', box(-6.6, 44, -4.4, 47.4).map((p) => [...p, 0.6])],
      ['foil_slate', [[-25.4, -65.4], [-5, -65.4], [-5, -61, 0.3], [-8.6, -60.6, 0.3], [-8.6, -58.8], [-25.4, -58.8]]], ['tape_yellow', [[15, -65], [27, -65], [27, -58.6], [15, -58.6]]], ['alu_inner', box(-28.6, 54, -14, 68)], ['phone_copper', [[14.6, 40.6], [19, 40.6], [19, 44.8], [14.6, 44.8]]], ['phone_copper', [[-20.6, -40], [-16.2, -40], [-16.2, -35.8], [-20.6, -35.8]]],
    ],
    coil: {
      x: 5, y: -15.6, r: 20, bracket: { // dark cover of the board with printed aerials and a big black heat sheet; the coil hangs on it over a copper sheet
        z: 2.65, sheetZ: 3.13, plateMaterial: 'port_insert', springs: [],
        plates: [[[-32.9, 13.6], [-4.8, 13.6], [-4.8, 17.4], [32.9, 17.4], [32.9, 73], [29.4, 77.4], [-29.4, 77.4], [-32.9, 73]]],
        cuts: [[[-28, 29.2], [-14.2, 29.2], [-14.2, 51.2], [-11.2, 51.2], [-11.2, 71], [-30.6, 71], [-30.6, 51.2], [-28, 51.2]], [-8.5, 42.6, 4.4, 15.4], ...[-8, -2.1, 3.8, 9.7].map((x) => [x, 20.3, 4, 3.2]), ...[26.6, 29].flatMap((x) => [72, 74.6].map((y) => [x, y, 2, 1.8]))],
        films: [[[-3.8, 30.4], [19.4, 30.4], [19.4, 74.2], [9.4, 74.2], [9.4, 76.6], [-3.8, 76.6]]],
        labels: [
          ['stiffener_steel', [[-31.4, 22.6], [-28, 22.6], [-28, 19.9], [-14.4, 19.9], [-14.4, 21.8], [-13.2, 21.8], [-13.2, 24.6], [-2.8, 24.6], [-2.8, 25.7], [-14, 25.7], [-14, 24.7], [-27, 24.7], [-30, 27.8], [-30, 40.4], [-31.4, 40.4]].map((p) => [...p, 0.3])],
          ['stiffener_steel', [[23.6, 17.9], [29.8, 17.9], [29.8, 19.4], [32.6, 21], [32.6, 23.6], [27.6, 23.6], [25.8, 25.8], [12, 25.8], [12, 24.8], [24.6, 24.8], [26.8, 22.4], [31.2, 22.4], [31.2, 21.6], [28.6, 19.2], [23.6, 19.2]].map((p) => [...p, 0.3])],
          ['stiffener_steel', [[26.8, 37.4], [31.6, 37.4], [32, 39.6], [32.6, 40.6], [32.6, 43], [29.6, 43.4], [29.2, 47.6], [32.6, 48.2], [32.6, 57], [31.4, 57], [31.4, 49.4], [28.2, 48.4], [28.2, 42.6], [31.2, 41.6], [30.6, 38.6], [27.4, 38.6], [26.7, 39.4], [26.7, 45.8], [24.9, 45.8], [24.9, 49.8], [26.7, 49.8], [26.7, 58.8], [25.5, 58.8], [25.5, 51], [23.7, 51], [23.7, 44.7], [25.5, 44.7], [25.5, 38.6]].map((p) => [...p, 0.3])],
          ['strip_white', box(-2, 70.8, 1.2, 72.4)], ['phone_copper', box(23, 74.6, 25.2, 76.8)], ['stiffener_steel', box(23.4, 68, 24.8, 74.4)],
          ['phone_copper', [[-21.6, -46], [29, -46], [29, -43.4], [-18.4, -43.4], [-18.4, 6.2], [-14.8, 9.6], [2, 9.6], [2, 11.4], [-15.4, 11.4], [-21.6, 7]].map((p) => [...p, 0.5])],
        ],
        patches: [[32, 61.6, 1.4, 3.4], ...[62, 57, 52, 47, 41.4, 36].flatMap((y) => [[3.4, y, 3.6, 3.6], [12.4, y, 3.6, 3.6]]).slice(1), [-13.4, 34.4, 1.5, 4]],
        sheet: [[-19.4, -44], [30.6, -44], [30.6, 9.4], [-14, 9.4], [-19.4, 5.2]], paper: box(-0.6, -18.6, 9.4, -12.8), paperMaterial: 'strip_white', dots: [[5, -15.6, 19.4]],
      },
    },
    lid: { plain: true, films: [[8, 54, 26, 44, 2], [5, -16, 48, 52, 3], [0, -67, 56, 15, 2]], leads: [], hooks: [] },
    battery: {
      foil: false, outline: box(-31.2, -56.6, 31.2, 12.2), r: 2, z: [-2.43, 2.46], belly: [0, -22], bellyR: [20, 26], guard: [0, 12.8, 0, 44], tape: [],
      sheets: [['tape_yellow', box(-30.4, -56, -27.6, 11.4), 0], ['tape_yellow', box(27.6, -56, 30.4, 11.4), 0], ['tape_yellow', box(-27.2, 8.4, 27.2, 11.6), 0], ['tape_yellow', box(-27.2, -56, 27.2, -53.2), 0]], // yellow wrap folded over every edge
    },
    cameras: [
      { name: 'main', x: CX, y: 61.4, w: 18.2, h: 17.8, z: [-2.4, 2.55], comb: 0, face: 'shield_can', lensR: 7.2 }, { name: 'depth', x: CX, y: 47.1, w: 11, h: 10.2, z: [-2.1, 2.2], comb: 0, face: 'shield_can', lensR: 3.9 }, { name: 'ultrawide', x: CX, y: 36.5, w: 11.4, h: 10.6, z: [-1.5, 2.2], comb: 0, face: 'shield_can', lensR: 4 },
    ],
    cameraPlate: [{ z: 2.3, material: 'flex_black', outline: [[-10.6, 36], [-6.6, 36], [-6.6, 49.6], [-10.6, 49.6]], field: [-8.6, 41.6, 1.6, 0.8], marks: [['flash_lens', -8.9, 37.8, 3, 3, 0.3], ['flash_lens', -8.6, 47.2, 2.2, 1.8, 0.2], ['flash_lens', -8.6, 44.3, 2.2, 1.8, 0.2]] }],
    cameraBars: [],
    frontCamera: { x: 25.6, y: 73.9, w: 8, h: 7, z: [-2.1], modules: [{ name: 'camera', x: 25.6, y: 73.9, w: 6.6, h: 6.4, z: 1.7 }] },
    speakers: [
      { slot: 'earpiece', outline: box(-3.4, 63.6, 8.4, 74), z: [1.2, 2.4], mouth: [2.6, 74.6, 7, 0.7], deep: [[2.6, 69, 10.4, 8.4, -1.6]], contacts: [], window: [2.6, 69, 8.4, 7], boxes: [['flex_amber', 2.6, 63.2, 3, 1.4, 1.1, 2]], aerials: { boxes: [], rings: [], polys: [] } },
      { // the whole lower cover: plain dark plastic with a printed aerial; the speaker box hangs under its left end
        slot: 'loudspeaker', outline: [[-32.9, -72.4, 3], [-29.6, -76.8, 2], [-26, -77.6, 2], [26, -77.6, 2], [29.6, -76.8, 2], [32.9, -72.4, 3], [32.9, -58.8], [28.4, -58.8, 0.8], [28.4, -61, 0.8], [15.2, -61, 0.8], [15.2, -58.8, 0.8], [-32.9, -58.8]], z: [2.08, 2.68], mouth: [-19.8, -77.9, 15, 1.2], window: [-19.6, -68.6, 16, 11, ''], deep: [[-19.6, -68.6, 20, 14.6, -2.3]], contacts: [[-3, -67.4], [1.2, -67.4]],
        boxes: [['port_insert', 12.4, -75, 3.4, 5, 2.6, 2.78]],
        aerials: { boxes: [[-4.6, -63.2, 29.6, 1.2], [-18.8, -65, 1.2, 4.6], [-8.6, -66.7, 21, 1.2]], rings: [[2.4, -68.2], [12, -70]], polys: [[[5, -63.6], [7.8, -68.8], [11.6, -70.8], [12.6, -69.8], [10.3, -68.4], [10.3, -62.8]], [[-4, -66.4], [-2, -68.8], [2.6, -68.8], [2.6, -66.4]]] },
      },
    ],
    motor: { print: 'M50', x: -0.6, y: -63.2, w: 9.4, h: 8.8, z: [-2.43, 1.7], face: 0.88 },
    portFlex: {
      z: -0.6, mics: [], plates: [], tiny: [], sockets: [{ joint: 'port_low', x: 21.7, y: -68.2, n: 38, z: PORT }, { joint: 'aerial_low1', ...coax, x: 29.6, y: -64, z: PORT, tail: 30 }, { joint: 'aerial_low2', ...coax, x: 29.2, y: -68, z: PORT, tail: 30 }, { joint: 'aerial_low3', ...coax, x: 26, y: -72.4, z: PORT, tail: 30 }],
      board: {
        seed: 131, z: [PORT, -0.5], edge: 'pcb_black', colour: 'black', outline: [[-8.6, -76.6], [14.6, -76.6], [14.6, -74.8], [31.2, -74.8], [32.9, -72.8], [32.9, -58.4], [4.9, -58.4], [4.9, -68.2], [-8.6, -68.2]],
        holes: FOOT.slice(2).map(([x, y]) => ({ x, y, r: 0.9 })),
        faces: { front: { density: 0.8, keep: [[-5.4, -78, 5.4, -69.6]], chips: [
          { ...tin('spare_rim', 7.2, -62.8, 2.8, 8, 0.7), finish: 'nickel_can' }, { id: 'spare', x: 7.2, y: -62.8, w: 1.8, h: 6.6, t: 0.78, finish: 'port_insert', dot: false }, tin('finger_plug', 12.3, -63.4, 3.2, 4.2, 0.9), { id: 'finger_flex', x: 12.3, y: -60, w: 3.2, h: 2.4, t: 0.4, finish: 'flex_amber', dot: false },
          chip('amp', 20.4, -62.4, 6, 5, 'FEM8245', 0.6), chip('mic', 12.2, -71.2, 3.6, 3, 'AMP537', 0.9), gold('mic_spring', 12.2, -75.4, 3.4, 1.6, 0.8), chip('gate', 17.6, -72.4, 2.4, 2.4, 'PM946', 0.5), { ...tin('clip0', 12, -68.4, 3.8, 1.6, 1), finish: 'stiffener_steel' }, { ...tin('clip1', 30.6, -70.2, 1.4, 1.6, 1), finish: 'stiffener_steel' },
        ], coils: [{ x: 7.4, y: -69.4, w: 1.6, h: 1 }, { x: 15.6, y: -69.4, w: 1, h: 1.6 }, { x: 15.6, y: -71.6, w: 1, h: 1.6 }],
        cans: [can({ id: 'port_radio', t: 1.1, pits: [[-5, 2.4], [-5, -0.4], [4.6, -2]], films: [['strip_white', box(18.6, -64.8, 23.4, -59.8)]] }, box(14.6, -66, 27.2, -58.9))] } },
      },
    },
    leads: [
      { slot: 'port_cable', w: 8.8, pts: [[-20.5, 20.4, 2.14], [-20.6, 17, 2.3], [-20.8, 14, 2.55], [-21.6, 9.6, F], [-23.4, 5, F], [-24.8, 0, F], [-25, -8, F], [-25, -36, F], [-24.4, -42, F], [-21.4, -47, F], [-16, -48.6, F], [-8, -48.6, F], [6, -48.6, F], [15.2, -48.6, F], [18.45, -49.47, F], [20.7, -51.5, F], [21.6, -53.8, F], [21.7, -55.2, F - 0.02]], marks: [[-25, -20, 2.4, 9, F + 0.08], [2, -48.6, 9, 2.4, F + 0.08]] },
      wire('strip_white', [[31.6, 28.4, 1.9], [32.3, 25, 1.8], [32.4, 20, 1.6], [32.4, 8, 1.3], [32.4, -20, 1.3], [32.4, -46, 1.3], [32.4, -56, 1.2], [32.2, -59, 0.8]]),
      wire('cable_blue', [[30.6, 23.4, 1.9], [31.8, 20.4, 1.7], [32.4, 16, 0.9], [32.4, 6, 0.4], [32.4, -20, 0.4], [32.4, -48, 0.4], [32.4, -58, 0.6], [32, -64, 0.8]]),
      wire('flex_black', [[32, 31.6, 1.9], [32.7, 28, 1.2], [32.6, 20, 0.2], [32.4, 8, -0.5], [32.4, -20, -0.5], [32.4, -50, -0.5], [32.5, -58, -0.2], [32.4, -65, 0.7], [30.4, -70, 1]]),
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 17, to: 56, at: [22, 38, 51] }],
    fingers: [[31.9, 0, 90], [31.9, -40, 90]], antennas: [],
    cables: [
      { joint: 'screen', w: 11, side: [1, 0, 0], material: 'flex_black', pts: [[20.4, 25, -2.95], [20.4, 23.2, -2.5], [20.4, 21.5, -2.15], [20.4, 20.1, -1.7], [20.4, 19.2, -0.95], [20.4, 18.9, 0], [20.4, 19.2, 0.95], [20.4, 20.1, 1.65], [20.4, 21.4, 2]] },
      { joint: 'port', from: 'port_cable', w: 8.8, pts: [[-20.5, 20.6, 2.12], [-20.4, 22, 2.06]] }, { joint: 'port_low', from: 'port_cable', w: 8.8, pts: [[21.7, -55.3, F - 0.04], [21.7, -57.4, 2.3], [21.7, -59.8, 1.85], [21.7, -62.4, 1.56], [21.7, -65.8, 1.4]] },
      { joint: 'aerial_1', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[31.5, 28.6, 1.9], [31, 29.6, 1.86]] }, { joint: 'aerial_2', from: 'antenna_cable', w: 0.72, round: true, material: 'cable_blue', pts: [[30.5, 23.6, 1.9], [30.1, 24.4, 1.86]] }, { joint: 'aerial_3', from: 'antenna_cable', w: 0.72, round: true, pts: [[31.9, 31.8, 1.9], [31.6, 32.6, 1.86]] },
      { joint: 'aerial_low1', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[32.1, -59.3, 0.8], [31.2, -61.6, 0.8]] }, { joint: 'aerial_low2', from: 'antenna_cable', w: 0.72, round: true, material: 'cable_blue', pts: [[31.9, -64.2, 0.8], [30.8, -66.2, 0.8]] }, { joint: 'aerial_low3', from: 'antenna_cable', w: 0.72, round: true, pts: [[30.2, -70.3, 1], [28, -71.6, 0.85]] },
      { joint: 'battery', w: 3.4, material: 'flex_amber', pts: [[29, 9.4, 2.3], [28.9, 11.4, 2.36], [27.9, 13.6, 2.36], [25.8, 15, 2.36], [23, 15.4, 2.34], [10, 15.4, 2.3], [2, 15.6, 2.2], [-2.6, 15.9, 2.1], [-4, 16, 2.04]] },
      { joint: 'coil', w: 2.6, pts: [[-11.2, 8.6, 3.1], [-11.2, 11.4, 2.96], [-11.2, 14, 2.6], [-11.2, 16.6, 2.2], [-11.2, 18.6, 2.04]] },
      { joint: 'flash', from: 'rear_camera', w: 2.8, pts: [[-8.6, 36.2, 1.95], [-8.4, 34, 1.9], [-7.4, 31.6, 1.9], [-6.6, 29.6, 1.96], [-6.4, 28.4, 2]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-33, 33.4, 0], [-32.4, 33, 1.4], [-31.8, 31.8, 2], [-30.8, 30.4, 2.06]] },
      { joint: 'front_camera', w: 4.4, material: 'flex_amber', pts: [[26.8, 70.2, 0.6], [26.9, 68.8, 1.5], [27, 67, 2.02], [27, 65.4, 2]] },
      { joint: 'camera_main', w: 5, pts: [[-11.8, 61.8, 0], [-11, 61.8, 1.2], [-9.4, 61.8, 1.8]] }, { joint: 'camera_depth', w: 3.6, material: 'flex_amber', from: 'rear_camera', pts: [[-26.6, 47, 1.1], [-28, 46.8, 1.5], [-29.3, 45.8, 1.8], [-29.9, 43.8, 1.95], [-29.9, 41.4, 2]] }, { joint: 'camera_wide', w: 4, from: 'rear_camera', pts: [[-15.2, 34.6, 0.4], [-14.4, 34.6, 1.4], [-13.2, 34.6, 1.85]] },
    ],
    covers: [ // headphone jack: its block is part of the outside (sides.jack); here its short flex and plug
      { slot: 'sensor_cover', z: 2.38, t: 0.12, material: 'flex_black', outline: [[13.8, 63.8], [20.2, 63.8], [20.2, 72], [13.8, 72]], boxes: [['nickel_can', 17, 64.9, 5, 1.6, 1.1, 2.4, 0.2]] },
    ],
    screws: [...screws('coil', 'coil', COVER, 4.9, 2.8, { post: false }), ...screws('loudspeaker', 'loudspeaker', FOOT, 4.9, 2.69, { under: 0.7 })],
    screen: {
      z: 3, foil: 'graphite_sheet', sheet: box(-31, -58, 31, 78), driver: { x: 20.4, y: 24.8, w: 13, h: 10 }, driverChips: [[-3, 0, 5, 4], [3.4, 1, 3, 2.2]], hooks: [], pads: [[32, 13], [32, -9], [-32, -15], [-32, 21]], sensor: { x: 6, y: 76 },
      films: [['sticker_black', box(-7, -54, 7, -40)], ['sensor_window', box(-4.6, -51.6, 4.6, -42.4).map((p) => [...p, 2]), 0.02], ['flex_amber', [[-13.8, -59.6], [-10.8, -59.6], [-10.8, -48.6], [-7, -48.6], [-7, -45.6], [-13.8, -45.6]]]],
    },
    order: {
      parts: {
        coil: { under: ['back_glass'] }, port_cable: { under: [...open, 'loudspeaker'] }, antenna_cable: { under: [...open, 'loudspeaker'], bond: ['tape', 1] }, sensor_cover: { under: open, bond: ['tape', 1] }, battery: { under: loose, bond: ['tape', 4] }, earpiece: { under: open, bond: ['tape', 1] }, loudspeaker: { under: ['back_glass'] },
        vibration_motor: { under: foot, bond: ['tape', 1] }, port: { under: [...foot, 'port_cable'] }, rear_camera: { under: open, bond: ['tape', 1] }, front_camera: { under: open, bond: ['tape', 1] }, board: { under: [...open, 'port_cable', 'sensor_cover', 'rear_camera'] }, buttons_right: { under: open, bond: ['tape', 1] }, sim_reader: { on: 'port', under: ['port'], bond: ['solder', 4] },
        ram: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] }, storage: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] },
      },
      joints: { coil: ['back_glass'], screen: open, port: open, port_low: foot, aerial_1: open, aerial_2: open, aerial_3: open, aerial_low1: foot, aerial_low2: foot, aerial_low3: foot, battery: open, flash: open, buttons_right: open, front_camera: open, camera_main: open, camera_depth: open, camera_wide: open },
    },
    simReader: { x: 20, y: -67.4, w: 15.4, h: 14, a: -90, low: true, z: -0.5 },
  },

  board: { // one thick board like a comb: teeth at the top stand between the jack, the ear speaker and the cameras
    seed: 130, z: [top, LOW], colour: 'black',
    outline: [[-32.6, 13.8], [-4.8, 13.8], [-4.8, 18], [13.8, 18], [13.8, 20.4], [27, 20.4], [27, 18], [32.6, 18], [32.6, 66.4], [24, 66.4], [21.6, 65.8], [12.6, 65.8], [12.6, 76], [9.4, 76], [9.4, 62.4], [-4.8, 62.4], [-4.8, 76.8], [-29.6, 76.8], [-32.6, 73.8]],
    openings: [[[-27, 29.2], [-14.6, 29.2], [-14.6, 51.6], [-11.4, 51.6], [-11.4, 70.8], [-30.4, 70.8], [-30.4, 52.4], [-27, 52.4]]],
    holes: COVER.map(([x, y]) => ({ x, y, r: 0.85 })),
    sockets: [
      { joint: 'port', x: -20.3, y: 24.2, n: 42 }, { joint: 'battery', x: -6.6, y: 16, n: 6, W: 2.6, pitch: 0.4, a: 90 }, { joint: 'coil', x: -11.2, y: 21, n: 10 }, { joint: 'screen', x: 20.4, y: 23.6, n: 56 }, { joint: 'flash', x: -6.4, y: 26, n: 12 }, { joint: 'buttons_right', x: -29.8, y: 28.4, n: 8, W: 1.8 },
      { joint: 'front_camera', x: 27, y: 63, n: 20 }, { joint: 'camera_main', x: -7.4, y: 61.8, n: 22, a: 90 }, { joint: 'camera_depth', x: -29.9, y: 39, n: 12 }, { joint: 'camera_wide', x: -11.2, y: 34.6, n: 16, a: 90 },
      { joint: 'aerial_1', ...coax, x: 30.6, y: 32, tail: -30 }, { joint: 'aerial_2', ...coax, x: 29.6, y: 26, tail: -30 }, { joint: 'aerial_3', ...coax, x: 31.2, y: 35.4, tail: -10 },
    ],
    faces: {
      front: { // back of the board, laid out after a photo: one big shield with copper windows, three smaller ones for the radio, plugs low on the left
        density: 0.8,
        chips: [
          { ...tin('spare_rim', -21.2, 17, 9, 2.4, 0.7), finish: 'nickel_can' }, { id: 'spare', x: -21.2, y: 17, w: 7.6, h: 1.5, t: 0.78, finish: 'port_insert', dot: false }, chip('nfc', -17, 28, 3.2, 1.8, 'PM616', 0.5), { ...chip('power', 1.4, 45, 5.6, 5.6, 'SPM981 A2'), slot: 'power_chip' }, chip('power2', 9.6, 45, 5, 5, 'PMX65Q'), chip('codec', 1, 38, 4, 4, 'DSP843'), chip('charge2', 9.8, 30, 4.6, 4.6, 'SCP77 2003'), chip('wireless', 1.6, 30, 4.6, 4.6, 'WPR5936'), chip('gate', 0, 52, 3, 3, 'PM946', 0.5),
          tin('mic', 7.4, 53.6, 3.6, 4.8, 1.2), chip('tuner', 12.9, 56, 3.6, 5, 'FEM5844'), chip('front_end1', 22, 53, 7, 7, 'FEM8245', 0.8), chip('front_end2', 20, 60, 4, 4, 'FEM5844'), chip('front_end3', 23.4, 40.6, 7.4, 6.4, 'FEM8245', 0.8), chip('wifi_gate', 30.4, 56, 2, 2.4, 'PM616', 0.6), chip('radio_gate', 31, 41.6, 1.6, 2.6, 'PM946', 0.6),
          chip('line1', 18.4, 32.4, 3, 2.4, 'PM616', 0.5), chip('line2', 21.8, 31.8, 2.2, 2.6, 'PM946', 0.5), chip('line3', 18.6, 28.8, 2.6, 2.2, 'PM946', 0.5), chip('top_left', -31, 66.6, 1.6, 2.6, 'PM616', 0.5), gold('pad_left', -31.4, 69.8, 1.2, 1.8, 0.4), tin('clip0', -8.4, 57.6, 3.2, 1.4, 1), tin('clip1', -8.4, 55.8, 3.2, 1.4, 1), chip('jack_gate', 11, 68.6, 1.6, 2, 'PM616', 0.5), chip('jack_gate2', 11, 72, 1.6, 2, 'PM946', 0.5),
          tin('clip2', 30.6, 59.6, 1.8, 1.8, 0.9), tin('clip3', 30.4, 53, 1.8, 1.8, 0.9), tin('clip4', 23.8, 28, 1.8, 1.8, 0.9), tin('clip5', 21.6, 27.6, 1.4, 2.6, 0.5), gold('spring0', -24, 75, 2.4, 1.2), gold('spring1', -17, 75.2, 2.2, 1.6), gold('spring2', -9, 75, 3, 1.4), chip('light', -13, 74.4, 2.4, 2, 'AMP537', 0.5), gold('test0', -28.8, 24.6, 1, 1, 0.3), gold('test1', -26.4, 20.6, 1, 1, 0.3), gold('test2', -14.8, 19.6, 1, 1, 0.3), gold('test3', -12.6, 25.6, 1, 1, 0.3),
          { id: 'pads_flex', x: 2.4, y: 21, w: 17, h: 4, t: 0.5, finish: 'flex_amber', dot: false }, ...[-2.1, 3.8, 9.7].map((x, i) => gold(`flex_pad${i}`, x, 20.8, 3.2, 2.6, 0.56)),
        ],
        coils: [{ x: 18, y: 25.6, w: 1.4, h: 1.8 }, { x: 25.2, y: 32, w: 1.4, h: 1.8 }, { x: -24.6, y: 28, w: 1.8, h: 1.4 }],
        cans: [
          can({ id: 'supply', t: 1.35, pits: [[-6.6, 13.2], [8, 2.2], [-6, -13.6]], films: [['phone_copper', box(2.2, 42.4, 6, 46.2)], ['phone_copper', box(8.6, 32.8, 12.2, 36)], ['sticker_black', box(8.6, 36, 12.2, 38.6)], ['sticker_black', [[-4.4, 39], [-3.6, 39], [-3.4, 47.4], [-4.4, 47.4]].map((p) => [...p, 0.3])]] }, [[-2.6, 25.2], [13.4, 25.2], [14.8, 26.6], [14.8, 49.8], [4.9, 49.8], [4.9, 55], [-4.4, 55], [-4.8, 51.4], [-4.8, 31], [-2.6, 28.8]]),
          can({ id: 'small', t: 1.35, pits: [[1.6, 4], [1.6, 0.4], [-1.4, -3.6]] }, box(10, 50.7, 15.6, 61)), can({ id: 'radio', t: 1.35, pits: [[-4.6, 6.4], [-5, -6], [4.6, -6]], films: [['strip_white', box(22.6, 57.6, 24.4, 59).map((p) => [...p, 0.4])]] }, [[16.4, 47.4], [29.2, 47.4], [29.4, 50.4], [28.2, 51.8], [28.2, 60.2], [24, 60.2], [21.6, 63.2], [17, 63.2], [16.4, 62.4]]),
          can({ id: 'radio2', t: 1.35, pits: [[-4.8, 4], [5, 4], [-4.8, -3.4]] }, [[16.2, 36.2], [17.6, 34.8], [25.4, 34.8], [28, 37.4], [28.8, 38], [28.8, 45.9], [16.8, 45.9], [16.2, 45]]),
        ],
      },
      inner: { // screen side: processor with the memory on it, storage, modem and radio under two big shields
        density: 0.78,
        chips: [
          chip('processor', 4.6, 47.6, 13.4, 13.4, 'QUORK SD65G', 0.5), { ...chip('ram', 4.6, 47.6, 12.8, 12.8, undefined, 0.6), slot: 'ram', lift: 0.5 }, { id: 'storage', slot: 'storage', x: 4.2, y: 32.6, w: 13, h: 11.5, t: 0.95 }, { ...chip('charge', -20, 21.4, 4.6, 4.6, 'SCP77 2003'), slot: 'charge_chip' }, chip('modem', 21.6, 50.4, 9.6, 9.6, 'QUORK SD60M'), chip('transceiver', 21.4, 38.8, 9, 7.4, 'TRX735'), chip('transceiver2', 21.6, 29.6, 5, 5, 'TRX546'), chip('wifi', 20.4, 60.4, 6.6, 6, 'MGW1232'),
          chip('nfc', -26.6, 21.4, 4.6, 4.2, 'NFC210'), chip('sound', -13, 21.4, 3.8, 4.4, 'DSP843'), chip('sound_amp', -14.2, 16.4, 2.6, 2.4, 'AMP537', 0.5), chip('motion', -8.4, 44, 2.6, 3, '6AXIS', 0.6), chip('secure', -8.4, 38.6, 2.8, 3, 'STC1A3', 0.6), chip('rf1', 29.6, 40, 3, 4, 'FEM5844'), chip('rf2', 29.6, 50, 3, 4, 'FEM5844'), chip('camera_power', -8.4, 57.4, 3.2, 3.2, 'DPS657'), chip('top_gate', -18, 74, 3.4, 2.6, 'PM946'), chip('left_gate', -29.8, 44, 2.6, 3.4, 'PM616'), gold('button_pads', -31, 62, 1.2, 4, 0.4),
        ],
        coils: [...[-3.4, -6].map((y) => ({ x: -7.4, y: y + 34, w: 1.8, h: 1.6 })), { x: 13.2, y: 35.6, w: 2, h: 2.2 }, { x: 13.2, y: 31.6, w: 2, h: 2.2 }, { x: -23.4, y: 16.2, w: 2, h: 1.6 }, { x: 11, y: 58, w: 1.6, h: 2 }],
        cans: [
          can({ id: 'main', slot: 'board_shield', t: 1.35, pits: [[-7.6, 13.6], [7.6, -13.6]], films: [['phone_copper', box(-2.6, 41, 11.8, 54.2)], ['sticker_black', box(-1.4, 27.8, 9.8, 37.4)]] }, [[-4.8, 25], [14.9, 25], [14.9, 55.6], [-4.8, 55.6]], true),
          can({ id: 'radio', t: 1.35, pits: [[3.7, 16.6], [-2.3, -16.7]], films: [['phone_copper', box(17.6, 34.8, 25.4, 54.6)]] }, [[16, 26.2], [26, 26.2], [27.4, 32.6], [27.4, 56], [25, 63.6], [16, 63.6]], true), can({ id: 'charging', t: 1.2, pits: [[-8.6, 0], [8.6, 0]] }, box(-29.6, 18.4, -10.2, 24.2), true),
        ],
      },
    },
    wet: 'battery', wetSpots: [[-6.6, 19.4, 2, 1], [18, 27, 3, 1], [-24, 20.6, 3, 1]], short: { side: 'front', x: 19.6, y: 32.4 }, scrape: [-17, 21.4, 40, 3],
  },
};
