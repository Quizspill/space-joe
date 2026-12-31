// Motormoth Ledge 50 Ultra (names.companies.motormoth.devices.ledge50ultra): soft leather-like or wooden back; a glossy camera plate that fills its top left corner with
// two big round lenses side by side and the oblong window of the folded zoom below. Inside: dark cover with the coil sheet; a wide folded zoom camera under the big one;
// white battery with yellow ends over a large copper heat plate; an S-shaped screen cable under the battery; one port board with a steel can and spring contacts, a card reader
// board beside it. Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back). Millimetres. Measured in shop photos of the frame, backs, port board, battery and loudspeaker.
import { can } from './milkyway22.js';
import { spec as base } from './ledge40pro.js';
import { upwards } from './ledge20pro.js';
import { screws } from './milkyway21.js';
const I = base.inside, top = 0.7, LOW = -0.02, PORT = 0.05, U = -2.16;
const COVER = [[-27.8, 74.6], [-7.5, 73.4], [29.3, 72.6], [-29.1, 49], [29.2, 61.2], [5.4, 61.4], [0.7, 47.2], [31.2, 40.8], [-29.5, 25.4], [3.1, 25.4], [29.7, 25.2]], FOOT = [[-11, -69.6], [-8.2, -71.8], [8.3, -71.8], [14, -60.6], [14, -64.4], [31.3, -72.4]], EARS = [[-31.1, -64.4], [-31.2, -72.2]];
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], tight = (o, r = 0.3) => o.map((p) => [p[0], p[1], r]);
const gold = (id, x, y, w, h, t = 0.9) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const spring = (id, x, y) => [tin(id, x, y, 1.3, 2.2, 0.7), gold(`${id}_tip`, x, y + 0.5, 0.6, 0.7, 1.1)]; // small steel clip with a gold tip
const open = ['back_glass', 'coil'], foot = ['back_glass', 'lower_cover'], loose = [...open, 'lower_cover'], floor = [...loose, 'battery'], coax = { n: 6, W: 2, coax: true };
const low = (x, y) => [[x, y + 5.4, U], [x, y + 3.4, -2], [x, y + 2.6, -1.2], [x, y + 2.2, -0.2], [x, y + 1.6, 0.7], [x, y + 0.9, 0.93]];

export const spec = {
  ...base, id: 'ledge50ultra',
  size: { w: 72.4, h: 161.1, d: 8.59 }, front: { ...base.front, cut: { ...base.front.cut, y: 73.8 } },
  back: { material: 'phone_ledge50ultra_back', curve: 3 }, screenMaterial: 'phone_ledge50ultra_screen', batteryMaterial: 'phone_ledge50ultra_battery', boardMaterial: 'phone_ledge50ultra_board',
  camera: {
    x: -11.4, y: 53.8, w: 43.4, h: 47.4, r: 7, ramp: 0.3, high: 1.5, soft: 1.3, foot: 1.2, material: 'phone_bump_glass', ringMaterial: 'lens_ring_dark',
    pills: [[-20.3, -1.6, 4.4, 1.8, 0.9, 'sensor_window', 0.04], [4.6, -13.6, 2.6, 8, 1.3, 'flash_lens', 0.05]], strokesMaterial: 'lens_ring', strokes: upwards(-3.6, -17.2, '50MP|='),
    lenses: [{ name: 'main', x: -20.3, y: 9.5, r: 7.5, rise: 0.9, eye: 4.8 }, { name: 'ultrawide', x: -0.8, y: 9.4, r: 7.5, rise: 0.9, eye: 4 }, { name: 'tele', x: -20.4, y: -13.4, r: 8, box: [13.4, 16.6], corner: 6.4, rise: 0.5 }],
    extras: { flash: { x: 4.6, y: -11.4, r: 1, also: [-4.4], flat: true }, mic: { x: -0.6, y: -1.8, r: 0.4 } },
  },
  sides: {
    ...base.sides, buttons: [{ name: 'button_volume', side: 'right', y: 35.6, len: 17, w: 1.8 }, { name: 'button_power', side: 'right', y: 11.8, len: 9, w: 1.8 }],
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.7, w: 4.6, x: [16.4, 23] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.45, x: [-11.8] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [-10] }],
    bands: { top: [-21.8, 21.5], left: [-36, 51.4], bottom: [-7, 7], right: [-36, 51.4] },
  },
  variants: [[12, 512], [16, 1024]].map(([r, gb], i) => ({ id: `ram${r}gb${gb}`, gb, ram: { gb: r, print: `RIMECO LP5X ${r}GB` }, storage: { print: i ? 'RIMECO NV-1T' : 'RIMECO NV-512G' }, priceTimes: 1 + i * 0.1 })),
  colours: {
    grey: { back: '#2c2e30', bump: '#17181a', metal: '#35373a', band: '#2a2c2e' }, peach: { back: '#e8a273', bump: '#e09a6c', metal: '#d99a78', band: '#c98a68', swap: { lens_ring: ['lens_ring', '#7a5238'] } },
    wood: { back: '#ffffff', bump: '#ffffff', metal: '#c2b9a0', band: '#a59d86', swap: { phone_ledge50ultra_back: ['phone_ledge50ultra_back_two', '#ffffff'], phone_bump_glass: ['wood_pick', '#f4efe6'], lens_ring: ['lens_ring', '#6b5f4c'] } },
  },

  inside: {
    ...I, plateMaterial: 'alu_inner',
    plateHoles: [[-0.4, 73.8, 6.4, 5.8], [-18, -36.2, 17.6, 4.4], [-10.9, -65.2, 2.8, 4], [11.4, 76.8, 8.2, 2]], ribs: [[0, 22.7, 62, 0.4, 1.2], [0, -57.6, 60, 0.4, 2]],
    floor: [ // milled fields, copper heat plate that shows under the zoom camera, the processor and the battery, grey foam blocks, blue pulling tabs
      ['stiffener_steel', box(-26.8, 53, -12, 68.4)], ['phone_copper', tight(box(-26.2, 32.4, -1.4, 46.6), 0.8)], ['phone_copper', tight(box(10, 36.2, 23.4, 51), 0.8)], ['foam_tape', box(9.2, 58.8, 27, 62.4)], ['foam_tape', tight(box(3.4, 45.6, 6, 50.8))], ['foam_tape', tight(box(24, 51, 26.6, 56.2))], ['foam_tape', tight(box(26, 36.6, 29, 42))], ['foam_tape', tight(box(-6.6, 24, -1.8, 26.4))], ['foam_tape', tight(box(6.8, 24, 11.4, 26.4))],
      ['cable_blue', box(8.4, 27, 15.2, 34)], ['strip_white', box(9.2, 27.8, 14.4, 33.2), 0.04], ['strip_white', box(-4, 55, 0.4, 59)], ['foil_slate', tight(box(1, 34.4, 6, 38.4))], ['foam_tape', box(-10, 60.6, -7, 63.6)],
      ['phone_copper', tight([[-7.2, -25.6], [-0.6, -25.6], [0.6, -26.8], [8.6, -26.8], [11, -29.6], [11, -43], [20.6, -43], [20.6, 19.8], [-20.4, 19.8], [-20.4, 15], [-13.6, 6.8], [-13.6, -17.6]], 0.6)], ['cable_blue', [[-19.4, -24], [-14.6, -19.4], [-14.6, 6.4], [-18.8, 11.4], [-18.8, 4], [-20, 2.6], [-23.8, 2.6], [-23.8, -13], [-19.4, -14.4]].map((p) => [...p, 0.8])],
      ['stiffener_steel', box(-1, -53.8, 9.4, -30.2)], ['stiffener_steel', box(12.8, -54.2, 20.4, -48.2)], ['cable_blue', box(24, 16, 28, 20.6)], ['stiffener_steel', box(-23.8, -68.4, -14.6, -59.4)], ['foam_tape', box(-25.6, -73.6, -13, -70)], ['foam_tape', box(-5, -74.2, 5, -70.4)], ['stiffener_steel', box(15.6, -69.6, 24.4, -60)],
    ],
    coil: {
      x: 0, y: -10, r: 26.4, bracket: {
        ...I.coil.bracket, plates: [[[-32.8, 22.8], [32.8, 22.8], [32.8, 72.8], [29.2, 76.8], [-29.2, 76.8], [-32.8, 72.8]]],
        cuts: [[-20.3, 63.3, 16.6, 16.8], [-1, 63.4, 9.8, 10.2], [-13.9, 39.6, 25.6, 14.4], [-20.3, 52.2, 6, 2.8], [30.4, 53.6, 2.4, 6]],
        films: [[[6, 24.2], [20, 24.2], [20, 28.4], [28.6, 28.4], [28.6, 44], [26, 47], [26, 57], [21.6, 59.4], [8.4, 59.4], [6, 56.6]]],
        labels: [
          ['strip_white', box(9.6, 64.4, 16.6, 71)], ['stiffener_steel', tight([[13, 74.6], [27, 74.6], [27, 70], [31.2, 69.2], [31.2, 70.6], [28.4, 71.2], [28.4, 75.9], [13, 75.9]], 0.2)], ['stiffener_steel', tight([[19, 62.6], [25.6, 62.6], [25.6, 68], [22, 68], [22, 71.4], [19, 71.4]])], ['stiffener_steel', tight([[-32, 28.6], [-30.8, 28.6], [-30.8, 45], [-32, 45]])],
          ['port_insert', box(-10.6, 49, -5.4, 56.6)], ['stiffener_steel', box(-25, 24.2, -17, 26.6)], ['strip_white', box(-14.6, 27.4, -10.4, 31)], ['sticker_black', box(-5.6, 27.6, 0.6, 31.2)], ['foil_slate', box(-22, 73.6, -12.4, 75.9)],
        ],
        sheet: [[-31.4, -55.6], [31.4, -55.6], [31.4, 18], [29.6, 18.8], [29.6, 22.2], [-25, 22.2], [-25, 18.8], [-31.4, 18]], paper: box(-3.4, -13.4, 3.4, -6.6), rings: [[0, -10, 27, 0.9], [0, -10, 10.6, 0.8]],
      },
    },
    lid: { plain: true, films: [[14, 0, 40, 130, 2], [-20, -28, 22, 90, 2]], leads: [], hooks: [], boxes: [['strip_white', -20, -61, 6, 6, 3.04, 3.08, 0.4], ['foam_tape', 14, 38, 16, 18, 3.04, 3.2, 0.8]] },
    battery: {
      ...I.battery, outline: box(-31.8, -56, 31.8, 21.4), guard: [0, 21.8, 0, 46], sheets: [['sticker_black', box(-28, 17.8, 27, 20.8), 0], ['tape_yellow', box(-29, 14, 28, 17.4), 0], ['tape_yellow', box(-31, -55.4, 31, -50.2), 0]],
    },
    cameras: [
      { name: 'main', x: -20.3, y: 63.3, w: 15.6, h: 15.4, z: [-2.1, 2.6], comb: 0, lensR: 6.2 }, { name: 'ultrawide', x: -1, y: 63.2, w: 9.2, h: 9.4, z: [-1.6, 2.5], comb: 0, lensR: 3.8 }, { name: 'tele', x: -13.9, y: 39.6, w: 24.4, h: 13.2, z: [-2, 2.4], comb: 0, face: 'sticker_black', fold: [-6.4, 0.6, 9.6, 10.6] },
    ],
    cameraPlate: [[-20.3, 63.3, 7.6, 2.7, 5.75], [-1, 63.2, 4.5, 2.6, 3.4]].map(([x, y, r, z, f]) => ({ z, material: 'tape_red', outline: box(x - r, y - r, x + r, y + r), field: [x + f, y + f, 0.8, 0.8] })),
    frontCamera: { x: -0.4, y: 73.8, w: 8.4, h: 7.2, z: [-1.85], modules: [{ name: 'camera', x: -0.4, y: 73.8, w: 7, h: 6.4, z: 1.6 }] },
    speakers: [
      { slot: 'earpiece', outline: box(5.6, 64.4, 23, 76.4), z: [0.5, 1.9], mouth: [11.4, 77.6, 8, 0.7], deep: [[14.3, 70.4, 15.8, 10.6, -1.85]], contacts: [], window: [14.3, 70.4, 13.4, 8.4], boxes: [['cable_blue', 19.6, 73, 3.4, 3, 1.92, 1.97], ['flex_amber', 22, 67, 1.6, 2, 1.88, 1.94]], aerials: { boxes: [], rings: [], polys: [] } },
      { slot: 'loudspeaker', outline: [[-33, -72.4, 3], [-30, -76.6, 3], [-13.4, -76.6, 1], [-13.4, -57.9, 1], [-33, -57.9, 1]], z: [1, 1.8], mouth: [-19.8, -77.2, 13, 1], window: [-21, -66.8, 12.4, 12], deep: [[-22, -66.6, 16.6, 14, -2.1]], contacts: [], boxes: [['tape_red', -15.4, -74.6, 3, 2.6, 1.7, 1.82], ['sticker_black', -17.6, -60, 3.4, 2.4, 1.7, 1.82], ['flex_amber', -14.4, -61.4, 1.6, 2.6, 1.7, 1.84]], aerials: { boxes: [], rings: [], polys: [] } },
    ],
    motor: { print: 'M50', x: 28.2, y: 66.6, w: 6.4, h: 7.2, z: [-2.2, 0.9], face: 0.7 },
    portFlex: {
      ...I.portFlex,
      piece: { // wide board with the port: steel can and three spring contacts at the top right, more springs around the port, microphone
        sockets: [{ joint: 'port_low', x: 7.8, y: -60.4, n: 22, z: PORT }, { joint: 'finger', x: -5.2, y: -65.6, n: 10, a: 90, z: PORT }],
        board: {
          seed: 182, z: [PORT, -0.45], edge: 'pcb_black', colour: 'black', outline: [[-12.6, -76.4], [13.6, -76.4], [13.6, -67.8], [12, -66.6], [12, -58.6], [3.6, -58.6], [3.6, -63.4], [-7, -63.4], [-7, -67.6], [-12.6, -67.6]], holes: [[-11, -69.6, 0.7], [-8.2, -71.8, 0.7], [8.3, -71.8, 0.7]].map(([x, y, r]) => ({ x, y, r })),
          faces: { front: { density: 0.8, keep: [[-5.4, -78, 5.4, -70.4]], chips: [
            tin('port_shield', 7.8, -66, 7, 5.4, 1.3), { id: 'shield_hole', x: 9.6, y: -64.8, w: 0.9, h: 0.9, t: 1.34, finish: 'port_insert', dot: false }, chip('port_guard', 1.2, -66, 2.4, 2.6, 'SCP77 2003', 0.6), tin('mic', -10.8, -74.4, 2.8, 2.6, 1), { id: 'mic_hole', x: -10.8, y: -74.4, w: 0.5, h: 0.5, t: 1.04, finish: 'port_insert', dot: false },
            ...spring('clip0', -7.2, -75), ...spring('clip1', 11.4, -74.8), ...spring('clip2', 0.4, -64.8), chip('port_switch', 11.6, -70, 1.8, 1.8, 'PM946', 0.5), { id: 'code', x: -2, y: -68.6, w: 1.6, h: 1.6, t: 0.3, finish: 'foil_slate', dot: false },
          ], coils: [{ x: -2.4, y: -65.2, w: 1.2, h: 1 }], cans: [] } },
        },
      },
    },
    leads: [
      { slot: 'port_cable', w: 11, pts: [[13, 24.6, 1.5], [13, 24, 1.35], [13, 23.5, 0.5], [13, 23.1, -0.7], [13, 22.6, -1.8], [13, 21.6, U + 0.06], [13, 20, U], [13, 10, U], [13, -36, U], [13, -44, U]], marks: [[13, 4, 7, 4, U + 0.05, 'MAIN \u25b2'], [13, -38, 7, 4, U + 0.05, 'SUB \u25bc']] },
      { slot: 'port_cable', w: 5.2, pts: [[10.2, -40, U], [10, -44, U], [8.2, -48.4, U], [7.8, -51, U], ...low(7.8, -57.8).slice(1)] }, { slot: 'port_cable', w: 4.8, pts: [[16, -38, U], [16.6, -42, U], [19.6, -46.6, U], [20.3, -50, U], [20.3, -53, U], ...low(20.3, -58.2).slice(1)] },
      { slot: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[31.4, 44.6, 1.4], [32.4, 38, 1.3], [32.8, 30, 1.2], [32.9, 20, 1.2], [32.9, 0, 1.2], [32.9, -40, 1.2], [32.9, -54, 1.2], [31.8, -56.8, 1.3], [28.6, -58.4, 1.3], [27.8, -61, 1.3], [27.2, -64, 1.2], [26.4, -65, 1.1]] },
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 4, to: 47, at: [11.8, 30, 41] }],
    fingers: [[32.7, 4, 90], [32.7, -34, 90], [-32, 64, -90], [-32, 59, -90]],
    cables: [
      { joint: 'screen', w: 10.4, material: 'flex_black', pts: [[-14.3, -42, -2.72], [-14.3, -38.6, -2.7], [-14.3, -37, -2.5], [-14.3, -35.4, U - 0.02], [-14.3, -33, U], [-14.3, -28, U], [-12.6, -23.6, U], [-9.6, -20, U], [-8.4, -16, U], [-8.4, 0, U], [-9.4, 4.6, U], [-12.4, 9, U], [-14.1, 13, U], [-14.3, 17, U], [-14.3, 21, U], [-14.3, 22.2, U + 0.1], [-14.3, 22.9, -1.6], [-14.3, 23.2, -0.5], [-14.3, 23.4, 0.7], [-14.3, 24, 1.4], [-14.3, 24.8, 1.54]] },
      { joint: 'finger', from: 'screen', w: 3, material: 'flex_black', pts: [[-16, -65.2, -2.72], [-13, -65.2, -2.72], [-11.6, -65.2, -2.5], [-10.9, -65.2, -1.7], [-10.6, -65.2, -0.6], [-10, -65.2, 0.3], [-9, -65.2, 0.8], [-7.8, -65.2, 0.93], [-6.8, -65.2, 0.9]] },
      { joint: 'port', from: 'port_cable', w: 9, pts: [[13, 24.7, 1.5], [13, 25.3, 1.54]] }, ...[['port_low', 7.8, -57.8], ['sim_low', 20.3, -58.2]].map(([joint, x, y]) => ({ joint, from: 'port_cable', w: 5, pts: [[x, y + 0.8, 0.93], [x, y - 0.4, 0.9]] })),
      { joint: 'aerial_1', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[31.3, 44.8, 1.4], [30.9, 45.8, 1.44]] }, { joint: 'aerial_low1', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[26.2, -65.1, 1.1], [25.4, -65.6, 0.87]] },
      ...[['battery', -23.4], ['battery_2', 22.6]].map(([joint, x], i) => ({ joint, ...(i && { from: 'battery' }), w: 4.4, material: 'flex_amber', pts: [[x, 19.4, 2.3], [x, 21.6, 2.24], [x, 23, 1.9], [x, 24.4, 1.6], [x, 25.8, 1.52]] })),
      { joint: 'light_sensor', from: 'sensor_cover', w: 2.6, material: 'flex_black', pts: [[-8.6, 65.2, 0.9], [-8.6, 64.4, 1.3], [-8.6, 63.4, 1.54]] }, { joint: 'buttons_right', w: 1.8, pts: [[-32.8, 32, 0], [-32.4, 31.6, 1.1], [-31.8, 31, 1.52], [-31.2, 30.4, 1.54]] },
      { joint: 'front_camera', w: 3.8, material: 'flex_black', pts: [[-3.4, 70, -1.7], [-3.4, 69, -1.86], [-3.4, 64, -1.86], [-3.4, 58.4, -1.86], [-3.4, 57.9, -1.4], [-3.4, 57.6, -0.4], [-3.4, 57.3, 0.7], [-3.4, 56.6, 1.4], [-3.4, 55.6, 1.54]] }, { joint: 'camera_wide', w: 4, material: 'flex_black', pts: [[1.4, 58.6, 0], [1.4, 58, 0.9], [1.4, 57, 1.48], [1.4, 55.6, 1.54]] },
      { joint: 'camera_main', w: 4.4, material: 'flex_black', pts: [[-12.6, 58.1, 0], [-12.1, 58.1, 0.9], [-11, 58.1, 1.48]] }, { joint: 'camera_tele', w: 5, material: 'flex_black', pts: [[-1.8, 37, 0], [-1.3, 37, 0.9], [-0.2, 37, 1.48]] },
    ],
    covers: [
      { slot: 'sensor_cover', z: 0.86, t: 0.14, film: true, material: 'flex_black', outline: tight(box(-10.8, 65, -5.6, 72.2), 0.6), windows: [], sheets: [['strip_white', tight(box(-10.2, 69.2, -6.2, 71.6)), 1, 1.3], ['strip_white', tight(box(-10.2, 65.6, -6.2, 67.8)), 1, 1.3]] },
      { ...I.covers[1], outline: [[-12.8, -76.6, 1], [30.2, -76.6, 2.4], [33, -72.4, 3], [33, -58.2, 1], [-3.4, -58.2, 1], [-3.4, -62.8, 0.6], [-12.8, -62.8, 0.8]] },
    ],
    screws: [...screws('coil', 'coil', COVER, 4.2, 2.48, { post: false }), ...screws('lower_cover', 'lower_cover', FOOT, 4, 2.16, { under: 0.7, post: false }), ...screws('loudspeaker', 'loudspeaker', EARS, 3.4, 1.81, { under: 0.7, post: false })],
    screen: { ...I.screen, driver: { x: -14.3, y: -42.4, w: 13, h: 9 }, sheet: box(-31, -57, 31, 76.8), sensor: { x: -8, y: 76 } },
    order: { ...I.order, joints: { screen: open, finger: foot, port: open, port_low: foot, sim_low: foot, light_sensor: open, aerial_1: open, aerial_low1: foot, battery: open, battery_2: open, buttons_right: open, front_camera: open, camera_main: open, camera_tele: open, camera_wide: open } },
  },

  board: { // main board right of and below the cameras; its edge follows the frame, its parts are laid out by us
    seed: 180, z: [top, LOW], colour: 'black',
    outline: [[-32.4, 23.2], [32.4, 23.2], [32.4, 62.8], [4, 62.8], [4, 57], [-6.4, 57], [-6.4, 63.9], [-11.7, 63.9], [-11.7, 47.1], [-0.9, 47.1], [-0.9, 31.9], [-32.4, 31.9]],
    openings: [], holes: COVER.slice(4).map(([x, y]) => ({ x, y, r: 0.85 })),
    sockets: [
      { joint: 'screen', x: -14.3, y: 27, n: 36 }, { joint: 'port', x: 13, y: 27.4, n: 40 }, ...[['battery', -23.4], ['battery_2', 22.6]].map(([joint, x]) => ({ joint, x, y: 27.6, n: 8, W: 2.6, pitch: 0.5 })), { joint: 'buttons_right', x: -30.4, y: 28.8, n: 6, W: 1.6 }, { joint: 'light_sensor', x: -8.8, y: 61.8, n: 10 },
      { joint: 'front_camera', x: -3.7, y: 53.6, n: 16 }, { joint: 'camera_wide', x: 1.8, y: 53.6, n: 18 }, { joint: 'camera_main', x: -9.1, y: 57.6, n: 18, a: 90 }, { joint: 'camera_tele', x: 1.8, y: 37, n: 22, a: 90 }, { joint: 'aerial_1', ...coax, x: 30.6, y: 46.6, tail: -30 },
    ],
    faces: {
      front: {
        density: 0.8,
        chips: [
          { ...chip('power', 11.4, 49, 5.6, 5.6, 'SPM981 A2'), slot: 'power_chip' }, chip('power2', 20.4, 49, 5, 5, 'PMX65Q'), chip('codec', 11.4, 39.4, 4, 4, 'DSP843'), chip('charge2', 18.4, 39.4, 4.6, 4.6, 'SCP77 2003'), chip('charge3', 24.4, 39.6, 4, 4.6, 'WPR5936'), chip('front_amp', 12, 58.8, 4.4, 3.6, 'FEM8245'), chip('front_amp2', 20.4, 58.8, 4, 3.4, 'FEM5844'),
          chip('left_gate', -19, 24.8, 1.6, 1.6, 'PM946', 0.5), chip('nfc', -4, 28, 3.6, 3.6, 'NFC210', 0.6), chip('left_gate3', -8.6, 50.4, 3, 3, 'DPS657', 0.5), chip('gate', 1.8, 42.6, 2.4, 2.4, 'PM616', 0.5), chip('line', 27.4, 57.4, 2.4, 2.4, 'PM946', 0.5), gold('spring0', -8, 28, 1.2, 2.4, 0.9), gold('spring1', 30.4, 52, 1.4, 2, 0.9), gold('spring2', 29.8, 34, 1.2, 2, 0.9), gold('spring3', 7, 58, 1.4, 2.4, 0.9),
          tin('clip0', -27, 28, 0.9, 1.8, 0.8), ...[[-20, 30.6], [-6, 30.8], [2.4, 29], [6.4, 30.6], [16, 61.4], [28.6, 30], [-4.6, 49]].map(([x, y], i) => gold(`test${i}`, x, y, 1.1, 1.1, 0.3)),
        ],
        coils: [{ x: 5, y: 47.6, w: 1.6, h: 2 }, { x: 18.6, y: 32.4, w: 1.6, h: 1.2 }, { x: 24.6, y: 58.6, w: 1.6, h: 2 }],
        cans: [can({ id: 'supply', t: 1.35, pits: [[-9.4, 8.6], [9.4, 8.6], [9.4, -8.6], [-9.4, -8.6]], films: [['phone_copper', box(8, 46, 16, 53)], ['sticker_black', box(15, 36.6, 24, 43)]] }, [[6.8, 34.4], [27.8, 34.4], [27.8, 54.6], [6.8, 54.6]])],
      },
      inner: { // screen side: processor with the memory on it over the copper window of the frame, storage beside it
        density: 0.78,
        chips: [
          chip('processor', 14.6, 45, 13, 13, 'QUORK SD8SG3', 0.5), { ...chip('ram', 14.6, 45, 12, 12, undefined, 0.6), slot: 'ram', lift: 0.5 }, { id: 'storage', slot: 'storage', x: 12.6, y: 30.8, w: 13, h: 9.6, t: 0.95 }, { ...chip('charge', 24.4, 30.4, 4.6, 4.6, 'SCP77 2003'), slot: 'charge_chip' }, chip('transceiver', 17.4, 58.4, 6, 6, 'TRX735'), chip('wifi', 25, 58, 4.6, 5, 'MGW1232'), chip('amp', 9.4, 58.4, 4.6, 4.4, 'FEM8245'), chip('amp2', 28.6, 50, 4, 5, 'FEM5844'),
          chip('sound', -23.6, 27.4, 3.8, 3.4, 'DSP843'), chip('sound_amp', -17, 27.6, 2.6, 2.4, 'AMP537', 0.5), chip('secure', -4, 28, 2.6, 2.6, 'STC1A3', 0.6), chip('camera_power', -8.6, 60, 2.6, 3, 'DPS657'), chip('camera_gate', -3.6, 52, 3, 3, 'PM616', 0.5), chip('motion', 2.2, 53.6, 2.6, 2.6, '6AXIS', 0.6), chip('gate', 2.6, 37.6, 2.6, 3, 'PM946', 0.5), chip('left_gate', -11, 27.6, 3, 3, 'PM946', 0.5), chip('gate4', 28.6, 43.4, 2.4, 3, 'PM616', 0.5),
        ],
        coils: [{ x: 2.6, y: 42.4, w: 1.8, h: 1.6 }, { x: 3, y: 33, w: 1.8, h: 1.6 }, { x: -8.6, y: 52, w: 1.6, h: 2 }, { x: 28.6, y: 37.4, w: 2, h: 1.6 }],
        cans: [can({ id: 'main', slot: 'board_shield', t: 1.35, pits: [[-8.8, 7.4], [8.8, 7.4], [8.8, -7.4], [-8.8, -7.4]], films: [['phone_copper', box(10, 41, 20, 50)]] }, [[5, 36.9], [25.6, 36.9], [25.6, 53.9], [5, 53.9]], true)],
      },
    },
    wet: 'battery', wetSpots: [[-26, 26, 2, 1], [8, 27, 2, 1], [28, 34, 1.4, 1]], short: { side: 'front', x: 26, y: 30.6 }, scrape: [-28, 27, 28, 2],
  },
};
