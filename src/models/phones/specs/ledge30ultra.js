// Motormoth Ledge 30 Ultra (names.companies.motormoth.devices.ledge30ultra): thin phone with glass curved at both sides and a stepped camera plate, one huge
// lens above two small ones on a black glass strip. Inside: a dark cover that carries the coil sheet and the lamp; a black battery with two plugs over a copper
// heat plate and one S-shaped cable; a second board beside the main one on a very short cable; a small port board and a small card reader board.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres. Measured in shop photos of the frame, back, cover, boards and cables.
import { can } from './milkyway22.js';
import { spec as base } from './ledge30pro.js';
import { spec as curved } from './smallgrain13pro.js';
import { upwards } from './ledge20pro.js';
import { screws } from './milkyway21.js';
const top = 0.7, LOW = -0.02, PORT = 0.05, U = -2.06, CX = -17;
const COVER = [[-29.1, 75.6], [-6.5, 75.5], [17.1, 71], [30.5, 72.2], [31.2, 55.5], [-29.4, 51.7], [-7.8, 53], [-29.8, 30.3], [7.5, 30], [30.3, 30.5]], FOOT = [[-10.8, -69.5], [8.2, -73.2], [24.9, -60.5], [29, -60.5], [29.2, -75]], EARS = [[-32.2, -60.6], [-11.8, -60.2]];
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], tight = (o, r = 0.3) => o.map((p) => [p[0], p[1], r]);
const gold = (id, x, y, w, h, t = 0.9) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const lid = ['back_glass'], open = ['back_glass', 'coil'], foot = ['back_glass', 'lower_cover'], loose = [...open, 'lower_cover'], floor = [...loose, 'battery'];
const wire = (material, pts) => ({ slot: 'antenna_cable', w: 0.72, round: true, material, pts }), coax = { n: 6, W: 2, coax: true };

export const spec = {
  ...base, id: 'ledge30ultra',
  size: { w: 73.5, h: 161.76, d: 8.39 }, corner: { r: 6.6, ramp: 0.2 }, glassIn: 3.39,
  frame: { ...curved.frame, material: 'phone_frame' },
  front: { ...curved.front, cut: { w: 4, h: 4, x: 0, y: 72.2, lens: 0, r: 1.8 } },
  back: { material: 'phone_ledge30ultra_back', curve: 2.6 }, screenMaterial: 'phone_ledge30ultra_screen', batteryMaterial: 'phone_ledge30ultra_battery', boardMaterial: 'phone_ledge30ultra_board',
  camera: { // three steps: metal plate, a second metal step with a black glass strip along its foot, the ring of the big lens; lamp and writing on the low step
    x: CX, y: 56.7, w: 30.4, h: 35.2, r: 4.6, ramp: 0.1, high: 0.7, soft: 0.3, foot: 0.2, material: 'phone_plate', ringMaterial: 'phone_plate',
    pills: [[CX - 3, 0, 24.2, 34, 4.4, 'phone_plate', 0.7], [CX - 3, -10.2, 24.1, 13.5, [[12.05, -6.75, 4.3], [12.05, 6.75, 0.5], [-12.05, 6.75, 0.5], [-12.05, -6.75, 4.3]], 'lens_ring_dark', 0.73], [CX + 12.4, 6.4, 2, 10.6, 1, 'flash_lens', 0.05]],
    strokesMaterial: 'lens_ring', strokes: upwards(CX + 11.5, -14.4, '200MP|='),
    lenses: [{ name: 'main', x: CX - 2.6, y: 4.8, r: 8.7, rise: 1.5 }, { name: 'tele', x: CX - 9, y: -10.6, r: 4.5, rise: 0.74, eye: 2.4 }, { name: 'ultrawide', x: CX + 3, y: -10.6, r: 4.6, rise: 0.74 }],
    extras: { flash: { x: CX + 12.4, y: 9, r: 0.8, also: [-5.2], flat: true }, mic: { x: CX + 12.4, y: -0.6, r: 0.45 } },
  },
  sides: {
    ...base.sides, buttons: [{ name: 'button_volume', side: 'right', y: 41.5, len: 17.4, w: 1.8 }, { name: 'button_power', side: 'right', y: 23.6, len: 8.6, w: 1.8 }],
    sim: { side: 'bottom', x: -17.2, len: 13.4, w: 2, z: 0.1, lift: 0.8 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.7, w: 6, x: [16.2, 23] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.45, x: [9.4] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [-22] }],
    bands: { top: [-16.5, 19.6], left: [-63, 63], bottom: [-25.6, 27.2], right: [-63, 63] }, bandW: 1,
  },
  variants: [[8, 128], [12, 256], [12, 512]].map(([r, gb], i) => ({ id: `ram${r}gb${gb}`, gb, ram: { gb: r, print: r === 8 ? 'MOLTEN LP5 8GB' : 'RIMECO LP5 12GB' }, storage: { print: gb === 512 ? 'RIMECO NV-512G' : `STASHA NV-${gb}G` }, priceTimes: [1, 1.08, 1.16][i] })),
  colours: { grey: { back: '#34353a', bump: '#34353a', metal: '#4a4b52', band: '#37383d' }, white: { back: '#eef0f0', bump: '#dfe2e3', metal: '#ccd0d2', band: '#aab0b3' } },

  inside: {
    z: { plate: [-2.44, -2.2], top: 2.5 }, plateMaterial: 'phone_plate', tornCable: 'buttons_right',
    plateHoles: [[0, 72.2, 6.2, 5.8], [22.4, 31.6, 11.6, 4.6], [10.2, 71.4, 8.2, 6.8]], ribs: [[0, 22.9, 62, 0.4, 1.2], [0, -57.4, 60, 0.4, 2]],
    floor: [ // soft pad with a gold window under the big camera, blue glue under the small ones, grey foam blocks, copper heat plate and the glue of the cable
      ['foil_slate', tight(box(-28.2, 52.8, -10.6, 69.6), 0.6)], ['contact_gold', tight(box(-24, 56, -14, 61.8), 0.8), 0.05], ['cable_blue', box(-30.4, 40.2, -20.2, 50)], ['cable_blue', box(-19, 39.4, -7.4, 50.4)], ['phone_copper', tight(box(5.2, 41.6, 16.8, 53.8), 0.8)], ['foam_tape', box(-4, 61.4, 3, 64)], ['foam_tape', box(-6.4, 55.6, -1.6, 60.4)], ['foam_tape', tight(box(8.6, 57.2, 10.8, 62.6))],
      ['foam_tape', tight(box(-6, 36.4, -3.8, 41.4))], ['port_insert', tight(box(-5.2, 49, -2.8, 54.2))], ['port_insert', tight(box(18.8, 43.4, 21, 48.6))], ['foil_slate', box(18, 51.2, 23, 56)], ['strip_white', box(22, 58.4, 28, 65.2)], ['foil_slate', box(24.8, 54.2, 28, 57)], ['foil_slate', box(24.8, 49.2, 28, 52)], ['foil_slate', tight(box(-0.8, 39.2, 2, 54.8))],
      ['phone_copper', tight(box(-18.8, -15.8, 9.6, 21), 0.8)], ['strip_white', [[-19.2, -17], [-19.2, -23.6, 3], [-9, -34.6, 1], [-9, -54.6], [14.4, -54.6], [14.4, -20.8, 3], [10.6, -17]]], ['foil_slate', box(-26, -67, -13, -59.4)], ['foam_tape', box(-24.6, -71.6, -15.6, -68.4)], ['cable_blue', box(23.8, -72.8, 32.4, -65)],
    ],
    coil: {
      x: 0, y: -13, r: 25, bracket: { // dark cover of the board; the coil lies in a long black sheet that hangs from it over the battery
        z: 2.22, sheetZ: 2.92, plateMaterial: 'port_insert', springs: [],
        plates: [[[-33.2, 23.6], [33.2, 23.6], [33.2, 73.6], [29.6, 77.6], [-29.6, 77.6], [-33.2, 73.6]]],
        cuts: [[-19.4, 61.4, 17, 17], [-25.4, 45.3, 10.2, 10], [-13, 45.1, 11.8, 11.6], [[13, 46.8], [29, 46.8], [29, 55], [26.8, 55], [26.8, 64.2], [13, 64.2]]],
        films: [[[-6, 26.4], [4.8, 26.4], [4.8, 32.4], [10, 33], [10, 66.2], [2.4, 66.2], [2.4, 57], [-5, 57], [-5, 41], [-6, 40]]],
        labels: [
          ['stiffener_steel', box(13, 38.4, 29.4, 45.8)], ['port_insert', box(15, 40.2, 23.6, 43.4)], ['stiffener_steel', box(-27.6, 71.6, -10, 74)], ['stiffener_steel', box(3.6, 73, 13, 76.6)], ['stiffener_steel', tight([[20.4, 69.4], [27.6, 69.4], [27.6, 74.6], [22.6, 74.6], [22.6, 72], [20.4, 72]])],
          ['stiffener_steel', tight([[-32.6, 32.6], [-31.4, 32.6], [-31.4, 49.6], [-32.6, 49.6]])], ['stiffener_steel', tight([[31, 36.6], [32.6, 36.6], [32.6, 53], [31, 53]])], ['strip_white', box(-25.2, 34, -21.6, 37.2)], ['stiffener_steel', box(-19, 25.2, -8.6, 28)], ['stiffener_steel', box(12, 25.2, 26, 27.4)],
          ['flex_black', [[-8.6, 71.6], [-8.6, 57.4], [-3.2, 57.4], [-3.2, 67.8], [2.6, 67.8], [2.6, 72], [-3.2, 72]]], ['strip_white', tight(box(-7.4, 58.6, -4.4, 70.4), 1.4)], ['contact_gold', tight(box(-1.8, 68.6, -0.2, 71.2))], ['contact_gold', tight(box(0.3, 68.6, 1.9, 71.2))],
        ],
        patches: [], sheet: [[-30.4, -55.4], [30.4, -55.4], [30.4, 20.4], [5, 20.4], [5, 22.8], [-6, 22.8], [-6, 20.4], [-30.4, 20.4]], paper: box(-5, -16.4, 5, -9.6), paperMaterial: 'sticker_black', dots: [], rings: [[0, -13, 25.6, 0.9], [0, -13, 9.4, 0.8]],
      },
    },
    lid: { plain: true, films: [[14, 54, 28, 34, 2], [0, -15, 53, 78, 2], [0, -67, 56, 14, 2]], leads: [], hooks: [], boxes: [20, 4, -12, -28, -44].flatMap((y) => [-19, -6.4, 6.4, 19].map((x) => ['port_insert', x, y, 5.6, 5.6, 3.06, 3.13, 2.75])) },
    battery: {
      foil: false, outline: box(-31, -56, 31, 21.6), r: 2, z: [-1.9, 2.2], belly: [0, -16], bellyR: [19, 27], guard: [0, 22, 0, 44], tape: [], sheets: [['tape_black', box(-30, 16.8, 30, 21), 0], ['tape_black', box(-30, -55.4, 30, -51.8), 0]],
    },
    cameras: [
      { name: 'main', x: -19.4, y: 61.3, w: 16.6, h: 16.6, z: [-2, 2.3], comb: 0, face: 'tape_red', lensR: 7 }, { name: 'tele', x: -25.4, y: 45.3, w: 9.8, h: 9.6, z: [-1.9, 2.1], comb: 0, face: 'cable_blue', lensR: 3.8 }, { name: 'ultrawide', x: -13, y: 45.1, w: 11.4, h: 11.2, z: [-1.9, 2.1], comb: 0, face: 'tape_red', lensR: 4.6 },
    ],
    cameraPlate: [['tape_red', -19.4, 61.3, 8.2, 2.42, 6.2], ['cable_blue', -25.4, 45.3, 4.7, 2.2, 3.5], ['tape_red', -13, 45.1, 5.5, 2.2, 4.25]].map(([material, x, y, r, z, f]) => ({ z, material, outline: box(x - r, y - r, x + r, y + r), field: [x + f, y + f, 0.8, 0.8] })), // coloured rims round the lenses
    cameraBars: [],
    frontCamera: { x: 0, y: 72.2, w: 7.6, h: 6.8, z: [-1.75], modules: [{ name: 'camera', x: 0, y: 72.2, w: 6.4, h: 6, z: 1.6 }] },
    speakers: [
      { slot: 'earpiece', outline: box(5, 65.2, 15.4, 76.4), z: [0.7, 1.9], mouth: [6, 77.2, 7, 0.7], deep: [[10.2, 71, 9.4, 9.4, -1.7]], contacts: [], window: [10.2, 71, 7.8, 8], boxes: [['flex_amber', 9.2, 65.5, 6, 0.5, 1.88, 1.94]], aerials: { boxes: [], rings: [], polys: [] } },
      { slot: 'loudspeaker', outline: [[-33.6, -72.4, 3], [-30.4, -76.8, 3], [-13.4, -76.8, 1], [-13.4, -63.8, 1], [-9.8, -63.8, 1], [-9.8, -58.6, 1], [-33.6, -58.6, 1]], z: [1, 1.75], mouth: [-21.2, -77.4, 13, 1], window: [-22.6, -69.6, 13.6, 11.6], deep: [[-23.4, -69.4, 18.4, 13, -2]], contacts: [], boxes: [['tape_red', -28.2, -60.8, 2.4, 2.4, 1.66, 1.78], ['foam_tape', -16.2, -60.8, 2.4, 2.4, 1.66, 1.78]], aerials: { boxes: [], rings: [], polys: [] } },
    ],
    motor: { print: 'M50', x: 28.5, y: -68.8, w: 8, h: 7.6, z: [-2.1, 0.9], face: 0.8 },
    side: { // second board: transmitters under one shield, joined to the main board by a very short cable
      sockets: [{ joint: 'side_up', x: 24, y: 45.8, n: 40, z: top }],
      board: {
        seed: 163, z: [top, LOW], edge: 'pcb_black', colour: 'black', outline: [[18.7, 43.4], [29.4, 43.4], [29.4, 57.6], [32.8, 59], [32.8, 66], [30.4, 66], [30.4, 68.6], [18.7, 68.6]], holes: [],
        faces: { front: { density: 0.8, chips: [
          chip('side_radio', 23.6, 61, 6, 6, 'TRX735'), chip('side_amp', 23.6, 54, 5, 4, 'FEM8245'), gold('side_spring0', 31.6, 64, 1.2, 1.8, 0.8), gold('side_spring1', 31.6, 61.2, 1.2, 1.4, 0.8), gold('test0', 19.8, 48.8, 1, 1, 0.3), gold('test1', 28.2, 48.8, 1, 1, 0.3), { id: 'side_code', x: 24, y: 48.9, w: 3.6, h: 1.9, t: 0.3, finish: 'foil_slate', dot: false },
        ], coils: [], cans: [can({ id: 'side_shield', t: 1.35, pits: [[-3, 6], [2.6, -5.6]], films: [] }, [[19.4, 50.6], [28.7, 50.6], [28.7, 60], [29.8, 61], [29.8, 68], [19.4, 68]])] } },
      },
    },
    portFlex: { // board with the card reader, right of the port
      z: -0.6, mics: [], plates: [], tiny: [], split: true, sockets: [{ joint: 'sim_low', x: 11, y: -61.6, n: 24, z: PORT }, { joint: 'aerial_low1', ...coax, x: 18.6, y: -61.4, z: PORT, tail: 30 }],
      board: {
        seed: 161, z: [PORT, -0.45], edge: 'pcb_black', colour: 'black', outline: [[10.4, -76.6], [23.6, -76.6], [23.6, -64.4], [27, -63], [27, -58.6], [7.9, -58.6], [7.9, -66.4], [10.4, -68]], holes: [{ x: 24.9, y: -60.5, r: 0.9 }],
        faces: { front: { density: 0.8, chips: [
          chip('reader_guard', 13.4, -66, 2.4, 2.4, 'PM946', 0.5), chip('tuner', 13.4, -70, 2.4, 2.4, 'DPS657', 0.5), tin('clip0', 17.6, -66.6, 1.4, 2.6, 0.9), tin('clip1', 21.6, -60.6, 1.2, 1.8, 0.9), { id: 'code', x: 20.2, y: -71.4, w: 4.2, h: 3.4, t: 0.3, finish: 'foil_slate', dot: false }, gold('test0', 17, -70, 1.2, 1.2, 0.3), chip('line', 21.4, -66.6, 2, 1.6, 'PM616', 0.5),
        ], coils: [{ x: 13.2, y: -73.4, w: 1.4, h: 1 }], cans: [] } },
      },
      piece: { // board with the port and a tin microphone
        sockets: [{ joint: 'port_low', x: 0.8, y: -61.6, n: 30, z: PORT }, { joint: 'speaker', x: -7.7, y: -62.6, n: 12, a: 90, z: PORT }, { joint: 'aerial_low2', ...coax, x: 3.4, y: -66.4, z: PORT, tail: -30 }],
        board: {
          seed: 162, z: [PORT, -0.45], edge: 'pcb_black', colour: 'black', outline: [[-9.4, -76.6], [6, -76.6], [6, -67.6], [7.4, -66.6], [7.4, -59], [-9.4, -59]], holes: [{ x: 6, y: -60.4, r: 0.6 }],
          faces: { front: { density: 0.8, keep: [[-5.4, -78, 5.4, -70.6]], chips: [
            chip('port_guard', -4.6, -67.4, 2.4, 2.4, 'SCP77 2003', 0.5), tin('mic', -7.6, -73.8, 2.4, 2.2, 1), { id: 'mic_hole', x: -7.6, y: -73.8, w: 0.5, h: 0.5, t: 1.04, finish: 'port_insert', dot: false }, tin('clip0', -7.8, -70.2, 2, 1.2, 0.9), tin('clip1', 0, -68.6, 2.2, 1.2, 0.9), gold('test0', -4.4, -60, 1, 1, 0.3), chip('port_switch', -1.2, -65.6, 1.8, 1.8, 'PM946', 0.5),
          ], coils: [{ x: -7.8, y: -67.4, w: 1, h: 1.4 }], cans: [] } },
        },
      },
    },
    leads: [
      { slot: 'port_cable', w: 11.4, pts: [[-2, 28.4, 1.5], [-2, 27.4, 1.35], [-2, 26.7, 0.5], [-2, 26.2, -0.7], [-2, 25.4, -1.7], [-2, 24, U + 0.06], [-2, 22, U], [-2, 10, U], [-2, -22, U], [-1.2, -27, U], [1.4, -32, U], [3.4, -36, U], [4, -41, U], [4, -49, U]], marks: [[-2, 8, 7, 4, U + 0.05, 'MAIN \u25b2'], [4, -44, 7, 4, U + 0.05, 'SUB \u25bc']] },
      { slot: 'port_cable', w: 5.6, pts: [[1.2, -45, U], [1.1, -50, U], [0.9, -54.6, U], [0.8, -57, -1.9], [0.8, -57.6, -1.1], [0.8, -57.9, -0.2], [0.8, -58.3, 0.7], [0.8, -58.9, 0.93]] },
      { slot: 'port_cable', w: 5.2, pts: [[7, -44, U], [7.6, -48, U], [9.8, -52, U], [10.9, -54.6, U], [11, -57, -1.9], [11, -57.6, -1.1], [11, -57.9, -0.2], [11, -58.3, 0.7], [11, -58.9, 0.93]] },
      { slot: 'screen_cable', w: 8.4, pts: [[24, 44, 1.56], [24, 43.5, 1.64], [24, 42.6, 1.64], [24, 42, 1.56]] },
      wire('strip_white', [[31.8, 35.6, 1.4], [32.4, 33.6, 1.3], [32.7, 29, 1.2], [32.4, 20, 1.2], [32.3, 0, 1.2], [32.3, -40, 1.2], [32.3, -54, 1.2], [31, -57.4, 1.2], [26, -57.9, 1.2], [20, -57.9, 1.2], [16.6, -59.4, 1.2], [15, -63, 1.2], [12, -66.8, 1.15], [8.6, -67.6, 1.1], [6.2, -67.3, 1.05]]),
      wire('flex_black', [[31.7, 39.6, 1.4], [32.7, 37, 0.9], [32.8, 31, 0.2], [32.4, 20, 0], [32.3, 0, 0], [32.3, -40, 0], [32.3, -53, 0], [31, -56.8, 0.3], [27, -57.7, 0.5], [22.6, -58, 0.7], [20.6, -59.4, 0.95]]),
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 18, to: 51, at: [23.6, 36, 46.4] }],
    fingers: [[33.1, 4, 90], [33.1, -34, 90], [-32.4, 68.6, -90], [-32.4, 57.4, -90]], antennas: [],
    cables: [
      { joint: 'screen', w: 10.4, side: [1, 0, 0], material: 'flex_black', pts: [[22.4, 32, -2.6], [22.4, 30.4, -2.3], [22.4, 28.9, -1.95], [22.4, 27.5, -1.5], [22.4, 26.7, -0.9], [22.4, 26.4, -0.1], [22.4, 26.7, 0.7], [22.4, 27.5, 1.35], [22.4, 28.9, 1.54], [22.4, 33.4, 1.54]] },
      { joint: 'port', from: 'port_cable', w: 9, pts: [[-2, 28.5, 1.5], [-2, 29.2, 1.54]] }, { joint: 'port_low', from: 'port_cable', w: 5.6, pts: [[0.8, -59.1, 0.93], [0.8, -59.9, 0.9]] }, { joint: 'sim_low', from: 'port_cable', w: 5.2, pts: [[11, -59.1, 0.93], [11, -59.9, 0.9]] },
      { joint: 'side_up', from: 'screen_cable', w: 8.4, pts: [[24, 44.1, 1.56], [24, 44.6, 1.54]] }, { joint: 'side_down', from: 'screen_cable', w: 8.4, pts: [[24, 41.9, 1.56], [24, 41.4, 1.54]] },
      { joint: 'speaker', from: 'loudspeaker', w: 2.6, material: 'flex_amber', pts: [[-10, -62.6, 1.3], [-9.6, -62.6, 1.1], [-9, -62.6, 0.92]] },
      { joint: 'light_sensor', from: 'sensor_cover', w: 2.6, material: 'flex_black', pts: [[-8.6, 68.9, 1.5], [-7.2, 67.4, 1.56], [-5.8, 66.4, 1.54]] },
      { joint: 'aerial_1', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[31.7, 35.8, 1.4], [31.3, 36.6, 1.44]] }, { joint: 'aerial_2', from: 'antenna_cable', w: 0.72, round: true, pts: [[31.6, 39.8, 1.4], [31.3, 40.4, 1.44]] },
      { joint: 'aerial_low1', from: 'antenna_cable', w: 0.72, round: true, pts: [[20.4, -59.6, 0.95], [19.7, -60.4, 0.85]] }, { joint: 'aerial_low2', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[6, -67.3, 1.05], [4.7, -67, 0.87]] },
      { joint: 'battery', w: 4.4, material: 'flex_black', pts: [[-20, 19.4, 2.26], [-20, 22, 2.22], [-20, 24.6, 1.9], [-20, 27, 1.6], [-20, 29.2, 1.52]] }, { joint: 'battery_2', from: 'battery', w: 4.4, material: 'flex_black', pts: [[12.7, 19.4, 2.26], [12.7, 22, 2.22], [12.7, 24.6, 1.9], [12.7, 27, 1.6], [12.7, 29.2, 1.52]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-33.2, 38, 0], [-32.8, 37.6, 1.1], [-32.2, 36.8, 1.52], [-31.6, 36, 1.54]] },
      { joint: 'front_camera', w: 4.4, material: 'flex_black', pts: [[1.6, 68.6, 0.2], [1.7, 68.1, 1.1], [1.7, 67.2, 1.5], [1.7, 65.6, 1.54]] },
      { joint: 'camera_main', w: 6, material: 'flex_black', pts: [[-10.9, 60.4, 0], [-10.4, 60.4, 0.9], [-9.4, 60.4, 1.48]] }, { joint: 'camera_tele', w: 4.6, material: 'flex_black', pts: [[-25.2, 40.3, 0], [-25.2, 39.6, 0.9], [-25.2, 38.4, 1.5]] }, { joint: 'camera_wide', w: 5, material: 'flex_black', pts: [[-12.8, 39.3, 0], [-12.8, 38.9, 0.9], [-12.8, 38.2, 1.5]] },
    ],
    covers: [
      { slot: 'sensor_cover', z: 1.4, t: 0.14, film: true, material: 'flex_black', outline: [[-21.4, 73.6], [-16.4, 73.6], [-16.4, 71.6], [-13.6, 71.6], [-9.6, 68], [-7.8, 69.8], [-12.4, 73.6], [-15.6, 73.6], [-15.6, 77.2], [-21.4, 77.2]].map((p) => [...p, 0.3]), windows: [], sheets: [['nickel_can', box(-20.8, 74.2, -16.4, 76.8), 1.54, 1.72]] }, // light sensor and microphone at the top edge
      { slot: 'lower_cover', z: 1.85, t: 0.3, material: 'port_insert', outline: [[-12.8, -76.6, 1], [30.4, -76.6, 2.4], [33.6, -72.4, 3], [33.6, -58.4, 1], [-9.2, -58.4, 1], [-9.2, -65, 0.6], [-12.8, -65, 0.8]], windows: [], print: 'UMF20', label: [20, -60.6, 4, 2],
        aerials: { boxes: [[17.4, -75.4, 11, 2]], rings: [[17.4, -71.6], [-1.4, -68.4]], polys: [[[-7.4, -73.6], [4.8, -73.6], [4.8, -68], [-2.6, -68], [-2.6, -64.4], [-7.4, -64.4]], [[12, -74.4], [13.4, -76.2], [18, -71.4], [16.6, -70.2]]] }, boxes: [['sticker_black', 1.2, -61.2, 6.4, 4, 2.14, 2.2]] },
    ],
    screws: [...screws('coil', 'coil', COVER, 4.2, 2.37, { post: false }), ...screws('lower_cover', 'lower_cover', FOOT, 4, 2.16, { under: 0.7, post: false }), ...screws('loudspeaker', 'loudspeaker', EARS, 3.4, 1.76, { under: 0.7, post: false })],
    screen: { ...base.inside.screen, z: 2.69, driver: { x: 22.4, y: 31.8, w: 13, h: 10 }, sheet: box(-31.6, -57, 31.6, 77.4), sensor: { x: 6, y: 76.4 } },
    order: {
      parts: {
        coil: { under: lid }, lower_cover: { under: lid }, sensor_cover: { under: open, bond: ['tape', 1] }, port_cable: { under: floor, bond: ['tape', 1] }, screen_cable: { under: open }, antenna_cable: { under: loose, bond: ['tape', 1] }, battery: { under: loose, bond: ['tape', 4] }, earpiece: { under: open, bond: ['tape', 1] }, loudspeaker: { under: foot },
        vibration_motor: { under: foot, bond: ['tape', 1] }, port: { under: foot }, port_board: { under: foot }, rear_camera: { under: open, bond: ['tape', 1] }, front_camera: { under: open, bond: ['tape', 1] }, board: { under: open }, radio_board: { under: open, bond: ['tape', 1] }, buttons_right: { under: open, bond: ['tape', 1] }, sim_reader: { on: 'port_board', under: ['port_board'], bond: ['solder', 4] },
        ram: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] }, storage: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] },
      },
      joints: { screen: open, port: open, port_low: foot, sim_low: foot, side_up: open, side_down: open, speaker: foot, light_sensor: open, aerial_1: open, aerial_2: open, aerial_low1: foot, aerial_low2: foot, battery: open, battery_2: open, buttons_right: open, front_camera: open, camera_main: open, camera_tele: open, camera_wide: open },
    },
    simReader: { x: 17, y: -68, w: 14.4, h: 12.6, a: -90, low: true, z: -0.45 },
  },

  board: { // L-shaped main board right of the cameras; its edge follows the frame, its parts are laid out by us
    seed: 160, z: [top, LOW], colour: 'black',
    outline: [[-32.8, 28.2], [32.4, 28.2], [32.4, 41.4], [31, 42.6], [17.9, 42.6], [17.9, 63], [4.4, 63], [4.4, 67.8], [-9.6, 67.8], [-9.6, 51.4], [-6.4, 50.6], [-6.4, 38.6], [-32.8, 38.6]],
    openings: [], holes: [COVER[6], ...COVER.slice(7)].map(([x, y]) => ({ x, y, r: 0.85 })),
    sockets: [
      { joint: 'port', x: -2, y: 31, n: 40 }, { joint: 'battery', x: -20, y: 31, n: 8, W: 2.8, pitch: 0.5 }, { joint: 'battery_2', x: 12.7, y: 31, n: 8, W: 2.8, pitch: 0.5 }, { joint: 'screen', x: 22.4, y: 35.4, n: 44 }, { joint: 'side_down', x: 24, y: 40.2, n: 40 }, { joint: 'buttons_right', x: -30.6, y: 34.4, n: 6, W: 1.6 }, { joint: 'light_sensor', x: -4.2, y: 66, n: 12 },
      { joint: 'front_camera', x: 1.7, y: 63.4, n: 20 }, { joint: 'camera_main', x: -7.5, y: 60.4, n: 36, a: 90 }, { joint: 'camera_tele', x: -25.2, y: 36.2, n: 18 }, { joint: 'camera_wide', x: -12.8, y: 36, n: 26 }, { joint: 'aerial_1', ...coax, x: 30.6, y: 37.6, tail: -30 }, { joint: 'aerial_2', ...coax, x: 30.4, y: 41.1, tail: -30 },
    ],
    faces: {
      front: {
        density: 0.8,
        chips: [
          { ...chip('power', 0, 54, 5.6, 5.6, 'SPM981 A2'), slot: 'power_chip' }, chip('power2', 10, 54.6, 5, 5, 'PMX65Q'), chip('codec', 0, 45.4, 4, 4, 'DSP843'), chip('charge2', 10, 46, 4.6, 4.6, 'SCP77 2003'), chip('charge3', 0, 38, 4, 3.4, 'WPR5936'), chip('gate', 10, 38, 3, 3, 'PM946', 0.5),
          chip('left_gate', -18.6, 36.2, 2.4, 2.4, 'PM946', 0.5), chip('left_gate2', -26.4, 31.4, 3, 3, 'PM616', 0.5), chip('nfc', -13.4, 31.2, 3.6, 3.6, 'NFC210', 0.6), chip('wifi_gate', 17.6, 32, 2, 2, 'PM616', 0.5), chip('line', 27, 31.2, 2, 2, 'PM946', 0.5), gold('spring0', -9.4, 31, 1.2, 2.4, 0.9), gold('spring1', 28.8, 35, 1.2, 2, 0.9), gold('spring2', -7.6, 66.4, 2, 1.4, 0.9), gold('coil_pad0', 14.2, 62.2, 1.7, 0.9, 0.3),
          tin('clip0', -22, 34.6, 0.9, 1.8, 0.8), tin('clip1', 16.6, 36.6, 0.9, 1.8, 0.8), ...[[-30.8, 37.4], [-28.6, 37.4], [-16.4, 31], [-23.4, 29.4], [5, 32.8], [9.6, 32.6], [-8.4, 55.8]].map(([x, y], i) => gold(`test${i}`, x, y, 1.1, 1.1, 0.3)),
        ],
        coils: [{ x: -28, y: 34, w: 1.2, h: 1.6 }, { x: -16, y: 34, w: 1.2, h: 1.6 }, { x: 16.6, y: 29.6, w: 1.6, h: 1.2 }],
        cans: [can({ id: 'supply', t: 1.35, pits: [[-8, 11], [8.6, 11], [8.6, -11], [-8, -11]], films: [['phone_copper', box(-3, 50, 5, 58)], ['sticker_black', box(5.4, 36.6, 14, 44)]] }, [[-5.2, 34.4], [15.4, 34.4], [15.4, 38.6], [17.2, 39.4], [17.2, 61.4], [6, 61.4], [5, 60.6], [-5.2, 60.6]])],
      },
      inner: { // screen side: processor with the memory on it over the copper pad of the frame, storage beside it
        density: 0.78,
        chips: [
          chip('processor', 10.4, 47.6, 13, 13, 'QUORK SD8G1', 0.5), { ...chip('ram', 10.4, 47.6, 12, 12, undefined, 0.6), slot: 'ram', lift: 0.5 }, { id: 'storage', slot: 'storage', x: 3.4, y: 34, w: 13, h: 9.6, t: 0.95 }, { ...chip('charge', -14.4, 33.4, 4.6, 4.6, 'SCP77 2003'), slot: 'charge_chip' }, chip('transceiver', -1.6, 52, 6, 7, 'TRX546'), chip('wifi', 9.6, 58.8, 5, 3.6, 'MGW1232'),
          chip('sound', -26.6, 34, 3.8, 3.4, 'DSP843'), chip('sound_amp', -21.4, 31.6, 2.6, 2.4, 'AMP537', 0.5), chip('secure', -21.2, 35.4, 2.6, 2.6, 'STC1A3', 0.6), chip('camera_power', -7.4, 63.4, 2.4, 3, 'DPS657'), chip('motion', 1.4, 65, 2.6, 2.6, '6AXIS', 0.6), chip('low_gate', 14, 32, 2.6, 2.6, 'PM616'), chip('low_gate2', 30.6, 35.4, 2, 3, 'PM946', 0.5),
        ],
        coils: [{ x: -9.4, y: 35, w: 1.8, h: 1.6 }, { x: -9.4, y: 31.4, w: 1.8, h: 1.6 }, { x: -4.4, y: 44.4, w: 1.6, h: 2 }, { x: -3.2, y: 65, w: 1.6, h: 2 }],
        cans: [can({ id: 'main', slot: 'board_shield', t: 1.35, pits: [[-7.8, 8.6], [7.8, -5]], films: [['phone_copper', box(5, 42, 16, 53.4)]] }, [[-3.6, 41.2], [17.4, 41.2], [17.4, 62.4], [5, 62.4], [5, 61], [-5, 61], [-5, 47.4], [-3.6, 47]], true)],
      },
    },
    wet: 'battery', wetSpots: [[-14, 30, 2, 1], [6, 31, 2, 1], [27, 34, 1.4, 1]], short: { side: 'front', x: -18.6, y: 32 }, scrape: [-22, 29, 30, 2],
  },
};
