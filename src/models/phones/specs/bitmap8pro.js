// Askalot Bitmap 8 Pro (names.companies.askalot.devices.bitmap8pro): the big sister of bitmap8 with a flat screen, a shiny frame and one long glass pill over three lenses; the folded zoom
// camera lies on its side in the top left. Opens from the front. One black board, both sides measured from photos: a left column with the card reader, a bar under the cameras, an arm along
// the bottom and the charge port soldered on; the nearness sensor sits on a small board of its own. The flat aerial cable lies on top of the metal cover and comes off first.
// Millimetres, seen from the front; the camera bar is seen from behind.
import { screwsOf } from '../resize.js';

const top = 0.3, cover = 2.06, L = 1.84, F = 2.36, BAR = 54; // L = height of flat cables over the shields, F = of the aerial cable over the cover, BAR = middle of the camera bar
const COVER = [[-29.5, 40.6], [5.1, 37.4], [14.2, 40.6], [32.2, 37.4], [-33.8, -29.3], [-20.3, -48.1], [-33.8, -68]], PORT = [[-7.2, -72.05], [7.2, -72.05]], HOLD = [[10.6, 37.6]];
const lid = ['screen'], open = ['screen', 'board_cover'], T = (l) => l.map((s) => ({ ...s, drive: 'TRI0' }));

export const spec = {
  id: 'bitmap8pro',
  size: { w: 76.5, h: 162.6, d: 8.8 }, corner: { r: 9, ramp: 0.35 }, glassIn: 3.6,
  frame: { flat: 2.4, lip: 3.75, inset: 0.75, seat: 1, shelf: 3.1, wall: 2.5, material: 'phone_frame_shiny' },
  front: { active: 2.2, curve: 1, cut: { w: 4.4, h: 4.4, x: 0, y: 74.6, lens: 0, r: 1.7 }, earpiece: { kind: 'edge', w: 14 } },
  back: { material: 'phone_bitmap8pro_back', curve: 1.2, split: [BAR - 10.7, BAR + 10.7] },
  camera: {
    x: 0, y: BAR, w: 76.5, h: 22.6, r: 1.8, ramp: 0, high: 2.2, soft: 1.1, hug: true, material: 'phone_frame_shiny', ringMaterial: 'lens_ring_dark', pills: [[-6.8, 0, 47.4, 15.4]],
    lenses: [{ name: 'main', x: -22.6, y: 0, r: 6.2, slim: true }, { name: 'ultrawide', x: -4.8, y: 0, r: 5.6, slim: true }, { name: 'tele', x: 8.8, y: 0, r: 4.2, box: [8.6, 10], rise: -0.6 }], extras: { sensor: { x: 26.6, y: -4.4, r: 2.8 }, flash: { x: 26.6, y: 4.4, r: 2.8 } },
  },
  sides: {
    buttonMaterial: 'phone_button', screws: [],
    buttons: [{ name: 'button_power', side: 'right', y: 24.2, len: 9.8, w: 2.1, z: 0.2 }, { name: 'button_volume', side: 'right', y: 1.1, len: 19.8, w: 2.1, z: 0.2 }],
    sim: { side: 'left', y: -39.2, len: 16.4, w: 2.2, z: 0.6, lift: 0.5, deep: 16.6 }, port: { w: 9.04, h: 3.26, deep: 7.2, z: 0.1 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.75, w: 11, x: [18.6] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.75, w: 11, x: [-18.6] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [24.6] }],
    bands: { top: [0], left: [-66.6, -42.1, 66.4], bottom: [7.6], right: [-66.4, 42.1, 66.6] },
  },
  screenMaterial: 'phone_bitmap8pro_screen', batteryMaterial: 'phone_bitmap8pro_battery', boardMaterial: 'phone_bitmap8pro_board',
  variants: [128, 256, 512, 1024].map((gb) => ({ id: `gb${gb}`, gb, ram: { gb: 12, print: 'RIMECO LP5X 12GB' }, storage: { print: gb < 512 ? `STASHA NV-${gb}G` : gb < 1024 ? 'RIMECO NV-512G' : 'RIMECO NV-1T' } })),
  colours: { black: { back: '#2f3134', top: '#2f3134', bump: '#0b0b0d', metal: '#2d2f33', band: '#222427' }, porcelain: { back: '#ece4d6', top: '#ece4d6', bump: '#0b0b0d', metal: '#d3c6b4', band: '#c4b7a5' }, bay: { back: '#a5c6e3', top: '#a5c6e3', bump: '#0b0b0d', metal: '#a4b9cb', band: '#94aabd' }, mint: { back: '#d0e6d8', top: '#d0e6d8', bump: '#0b0b0d', metal: '#b4c9bc', band: '#a5bbad' } },

  inside: {
    z: { plate: [-3.3, -2.95], top: 2.75 }, plateMaterial: 'port_insert', ribs: [[-20, -77.2, 13, 2, 3.2]],
    floor: [['foil_slate', [[-34, 45.4], [-16, 45.4], [-16, 63], [-34, 63]]], ['strip_white', [[8, -52], [30, -52], [30, -45], [8, -45]]], ['paper_blue', [[11, -76], [29, -76], [29, -64.4], [11, -64.4]]], ['phone_copper', [[-34, 0], [-20.6, 0], [-20.6, 27], [-34, 27]]]],
    coil: { x: 7.4, y: -8, r: 21, film: [[-17, -40], [32.4, -40], [32.4, 18], [24, 22.4], [-9, 22.4], [-17, 17]] },
    battery: { outline: [[-17.8, -57.2], [33.4, -57.2], [33.4, 34], [-17.8, 34]], r: 2, z: [-2.85, 2.25], belly: [7.8, -10], bellyR: [18, 32], guard: [7.8, -55.2, 0, 34], tape: [[7.8, -53.6, 50.6, 6.4], [7.8, -18.8, 50.8, 13.8, 'sticker_black']] },
    cameras: [
      { name: 'main', x: 22.6, y: 54.6, w: 18.2, h: 19, z: [-2.35, 2], comb: 0, face: 'foil_slate', lens: [0, -0.6], lensR: 5.4 }, { name: 'ultrawide', x: 5.2, y: 54.4, w: 13.8, h: 16.2, z: [-2.35, 1.7], comb: 0, face: 'foil_slate', lens: [0.4, -0.4], lensR: 4.6 },
      { name: 'tele', x: -18.6, y: 53.9, w: 28.6, h: 17.2, z: [-2.35, 1.7], comb: 0, face: 'foil_slate', fold: [-9.8, 0.1, 6.4, 8.2] },
    ],
    cameraBars: [[-26.5, 64, 5.4, 2.4], [32.2, 64.6, 2.6, 2.6], [-29.4, 44.6, 4, 2], [14, 44.4, 4, 2]],
    flash: { x: -26.6, y: BAR + 4.4, w: 6.6, h: 6 },
    frontCamera: { x: 0, y: 74.6, w: 8.4, h: 7.4, z: [-2.2], modules: [{ name: 'camera', x: 0, y: 74.6, w: 7.8, h: 6.8, z: 2.2 }] },
    speakers: [
      { slot: 'earpiece', print: 'AVM-8', label: [14, 71.6, 6, 5], outline: [[6.2, 65.4], [8.2, 63.4], [11.6, 63.4], [14, 65.8], [20, 65.8], [22.8, 68.6], [31.4, 68.6], [32.6, 70], [32.6, 74.2], [30, 76.8], [6.2, 76.8]], z: [1.66, 2.36], mouth: [13.6, 77.1, 14, 1.1], deep: [[13.4, 71.4, 13.4, 10.6, -2.5]], contacts: [[23, 75.6], [30, 70.6]],
        steel: { plates: [[[7.8, 65.6], [10.8, 65.6], [13.2, 67.2], [20, 67.2], [20, 75.4], [7.8, 75.4]], [[21.6, 70], [30.4, 70], [31.2, 71], [31.2, 73.6], [29.4, 75.4], [21.6, 75.4]]], holes: [[18.6, 74.4, 1, 1]] }, boxes: [['paper_blue', 23.4, 72.4, 3.2, 3.2, 2.36, 2.42], ['contact_gold', 28, 73, 1, 3.6, 2.36, 2.5]] },
      { slot: 'loudspeaker', print: 'ASP-8', label: [25.6, -73.6, 5, 4], outline: [[9.2, -77.9], [29.8, -77.9], [31, -76.6], [31, -68.6], [30, -62.9], [5.2, -62.9], [5.2, -68.2], [9.2, -69.4]], z: [1.66, 2.36], mouth: [18.6, -78.2, 11, 1.3], vent: [28.8, -65], deep: [[20, -70, 18.6, 12.6, -2.85]], contacts: [[10.4, -76.6], [29.8, -71]],
        steel: { plates: [[[10.6, -76.4], [29.4, -76.4], [29.4, -67.6], [27, -66.6], [27, -64.4], [10.6, -64.4]]], holes: [[12.4, -74.8, 1, 1]] }, boxes: [['paper_blue', 23.4, -66.6, 3.2, 3.2, 2.36, 2.42], ['stiffener_steel', 14.6, -67.4, 3, 5.6, 2.36, 2.5], ['contact_gold', 14.6, -67.4, 1, 3.4, 2.5, 2.6], ['strip_white', 18.4, -74.8, 4, 0.8, 2.36, 2.4]] },
    ],
    motor: { print: 'MVB-12', x: -24, y: -71, w: 14, h: 7.6, z: [-2.9, 1.2] },
    portFlex: { z: top, outline: [], plates: [], mics: [], tiny: [], sockets: [], solder: { ears: 'lower_cover', earZ: 1.3, block: [10, -69.95, 2.1] } },
    buttonStrips: [{ slot: 'buttons_right', side: 'right', from: -13, to: 31.4, at: [24.2, 6.4, -4.2] }], tornCable: 'battery',
    fingers: [[-34.8, 55, 90], [34.8, 14, 90], [-34.8, -56, 90], [34.8, -56, 90]], pads: [[-25, 78.4, 0], [26, 78.4, 0], [-26, -77.9, 0]], antennas: [],
    leads: [{ slot: 'antenna_cable', w: 5, pts: [[-24.4, -23.6, 1.6], [-25.5, -23.5, 2.1], [-27, -22.6, F], [-28.6, -19.8, F], [-29, -14, F], [-29, -4, F], [-28.8, 6, F], [-27.4, 14, F], [-24.6, 22, F], [-22.4, 30, F], [-21.5, 38, F], [-21.6, 46, F], [-22.6, 54, F], [-24.4, 61, F], [-25.8, 66, F], [-26, 70.4, 2.06]], marks: [[-29, -4, 3.4, 5, F + 0.05], [-21.5, 40, 3.4, 5, F + 0.05]] }],
    cables: [
      { joint: 'antenna', from: 'antenna_cable', w: 4, pts: [[-24.4, -23.6, 1.6], [-23.4, -23.6, 1.45]] },
      { joint: 'screen', w: 12, pts: [[-30.6, -13, 2.8], [-27.8, -13, 2.74], [-25, -13, 1.8]] },
      { joint: 'battery', w: 7, pts: [[-17.2, -52, 1.3], [-19.4, -52.1, 1.76], [-22.6, -51, L], [-24.8, -48.4, L], [-25.4, -44, L], [-25, -39, L], [-24, -35, L], [-22.9, -32.4, L], [-22.4, -30.9, 1.5]] },
      { joint: 'front_camera', w: 7.4, material: 'flex_amber', pts: [[0, 71, 1.1], [0, 69.8, 1.6], [0.2, 66.4, 1.84], [0, 62, 1.84], [-1, 57.4, 1.84], [-2.6, 52.6, 1.84], [-4.2, 48, 1.84], [-5.1, 44.4, 1.8], [-5.3, 41.8, 1.62], [-5.3, 40.3, 1.4]] },
      { joint: 'camera_wide', w: 8, material: 'flex_amber', pts: [[5, 46.6, 1.1], [5, 44.8, 1.3], [5, 43.4, 1.4]] }, { joint: 'camera_main', w: 10.4, material: 'flex_amber', pts: [[24, 45.4, 1.3], [24, 43.4, 1.5], [23.9, 42, 1.4]] }, { joint: 'camera_tele', w: 8, material: 'flex_amber', pts: [[-23.4, 45.6, 1.1], [-23.4, 43.4, 1.5], [-23.4, 40, 1.56], [-23.4, 37.8, 1.4]] },
      { joint: 'coil', w: 4, pts: [[-16.6, -13, -2.75], [-18.4, -13, -2.7], [-21, -13, -2.4], [-25, -13, -2.3], [-29, -13, -2.2], [-31.4, -13, -1.9]] },
      { joint: 'buttons_right', w: 1.8, pts: [[35.1, 30, 0], [34.7, 31.4, -0.9], [33.2, 33.4, -1.6], [30.6, 34.8, -1.9], [27, 35.4, -1.9], [23.8, 36, -1.9], [22.4, 37.2, -1.8]] },
    ],
    covers: [
      {
        slot: 'board_cover', z: cover, material: 'alu_inner', outline: [[-35.2, -70.4], [-31, -75], [-6.4, -75], [-6.4, -62.4], [-18.2, -62.4], [-18.2, 35.8], [34.6, 35.8], [34.6, 43.8], [31, 43.8], [28.8, 41.8], [19.4, 41.8], [17.4, 43.8], [-33.8, 43.8], [-33.8, 33.4], [-35.2, 32], [-35.2, -31.4], [-32.4, -35], [-32.4, -60], [-35.2, -64]],
        windows: [[-23.4, -15.8, 8.2, 21.4], [-32.4, -13, 2.6, 14], [-26.4, -42.4, 8.8, 9], [-23.3, 30.6, 2.6, 2.6], [-23.3, -61.9, 2.6, 2.6]],
        ridges: [[-26.6, 14, 12.6, 22], [-28.2, 0, 9, 6], [-25, -55, 11, 6.4], [-15, -68.6, 12, 8], [-22, 40.6, 10, 4.4], [-2, 40.6, 10, 4.4], [23, 38.8, 12, 3]], foam: [[-31.2, 28, 2.4, 6], [-31.2, -58.8, 2.4, 5], [-28.6, -66.4, 4, 2.4]],
        boxes: [['sticker_black', -28.6, 0, 7.2, 2.2, cover + 0.14, cover + 0.2], ['strip_white', -20.6, -67.4, 4.8, 2, cover + 0.14, cover + 0.18], ['contact_gold', -30.8, 33.6, 1, 3.6, cover + 0.14, cover + 0.3], ['contact_gold', -31, -57.2, 1, 3.6, cover + 0.14, cover + 0.3], ['contact_gold', -11, -74, 3.6, 1, cover + 0.14, cover + 0.3]],
      },
      { slot: 'middle_cover', z: 1.9, material: 'alu_inner', outline: [[-34.7, 66.8], [-29.6, 66.8], [-29.6, 70.8], [-9.4, 70.8], [-9.4, 67.4], [-5.6, 67.4], [-5.6, 75.6], [-34.7, 75.6]], ridges: [[-23, 73.2, 5, 2.6], [-13, 73.2, 6, 2.6]],
        boxes: [['stiffener_steel', -17.4, 74.4, 22, 2, -1.5, 1.92], ['tape_yellow', -17.4, 76.6, 23, 0.7, -1.7, 2.1], ['contact_gold', -29.4, 73.4, 3.4, 1, 2.04, 2.18], ['contact_gold', -9, 73.4, 3.4, 1, 2.04, 2.18], ['foil_slate', -18.2, 73.4, 1.6, 2.4, 2.04, 2.14]] },
      { slot: 'sensor_cover', z: -0.45, t: 0.75, material: 'pcb_black', outline: [[-30.4, 63.9], [-6, 63.9], [-6, 70.4], [-29.6, 70.4]], windows: [], // small board of its own with the nearness sensor
        boxes: [['port_insert', -14.6, 67.8, 4.4, 3.6, top, 1.4], ['sensor_window', -15.6, 67.8, 1.4, 2.2, 1.38, 1.46], ['sensor_window', -13.6, 67.8, 1.4, 2.2, 1.38, 1.46], ['port_insert', -10.6, 67.6, 3.2, 5, top, 1.6], ['sensor_window', -10.6, 67.6, 1.4, 3, 1.58, 1.64], ['phone_copper', -18.4, 65.4, 2, 1.6, top, 0.34], ['contact_gold', -22.4, 68.6, 1, 1, top, 0.34], ['contact_gold', -21.4, 67, 1, 1, top, 0.34], ['contact_gold', -20.6, 65.6, 1, 1, top, 0.34], ['nickel_can', -22.6, 64.8, 1.6, 0.8, top, 0.6], ['contact_gold', -29.2, 65, 0.9, 0.9, top, 0.34]] },
      { slot: 'screen_cover', z: 2.42, material: 'stiffener_steel', outline: [[-24.2, -24.2], [-18.9, -24.2], [-18.9, -2.2], [-24.2, -2.2]], ridges: [[-21.5, -13.6, 1.6, 14], [-21.5, -4.2, 2.6, 1.8]], foam: [[-21.5, -13.4, 3, 12]] },
      { slot: 'lower_cover', z: 2.46, material: 'stiffener_steel', outline: [[-9, -73.85], [9, -73.85], [9, -70.25], [-9, -70.25]], ridges: [[0, -72.05, 8.4, 2]] },
    ],
    screws: [
      ...T(COVER.map(([x, y]) => ({ id: 'cover', part: 'board_cover', x, y, mm: 5, z: cover + 0.15, under: 0.16 }))), ...T(PORT.map(([x, y]) => ({ id: 'lower_cover', part: 'lower_cover', x, y, mm: 5, z: 2.61, under: 1.35 }))), ...T([{ id: 'loudspeaker', part: 'loudspeaker', x: 33, y: -66.5, mm: 5, z: 2.1 }]),
      ...T(screwsOf('rear_camera', 1.6, [[-26.5, 65.7, 3.5], [32.2, 66, 5]])), ...T([{ id: 'earpiece', part: 'earpiece', x: 4.8, y: 63.9, mm: 3.5, z: 2.1 }, { id: 'middle_cover', part: 'middle_cover', x: -31.2, y: 71.6, mm: 5, z: 2.05, under: 0.16 }, { id: 'middle_cover', part: 'middle_cover', x: -7.5, y: 69.2, mm: 5, z: 2.05, under: 0.16 }]),
      ...T([{ id: 'sensor_cover', part: 'sensor_cover', x: -18.2, y: 68.6, mm: 3.5, z: top + 0.01, under: 0.77 }]), ...T(HOLD.map(([x, y]) => ({ id: 'board', part: 'board', x, y, mm: 3.5, z: top }))),
    ],
    screen: {
      z: 2.86, foil: 'phone_copper', sheet: [[-33.9, -77.3], [33.9, -77.3], [33.9, 77.3], [-33.9, 77.3]],
      films: [
        ['sticker_black', [[14, 52], [33, 52], [33, 71], [14, 71]]], ['strip_white', [[17, 55], [29.6, 55], [29.6, 65.6], [17, 65.6]], 0.04], ['strip_white', [[-31.6, 34], [-22.6, 34], [-22.6, 66], [-31.6, 66]]], ['strip_white', [[22.6, -12], [32.6, -12], [32.6, 22], [22.6, 22]]], ['flex_black', [[-33.4, -47], [-19, -47], [-19, 5.6], [-33.4, 5.6]]], ['flex_amber', [[-33, -19.4], [-28.6, -19.4], [-28.6, -6.4], [-33, -6.4]], 0.06],
        ['phone_copper', [[-32, -76], [31.6, -76], [31.6, -50], [-32, -50]], 0.09], ['graphite_sheet', [[-7.4, -43.4], [10.6, -43.4], [10.6, -26.6], [-7.4, -26.6]], 0.2], ['flex_black', [[-6.4, -59.4], [1.8, -59.4], [1.8, -43], [-6.4, -43]], 0.16], ['flex_black', [[-19.6, -58.6], [-6.8, -58.6], [-6.8, -53.4], [-19.6, -53.4]], 0.16], ['strip_white', [[-4.8, -49.4], [0.4, -49.4], [0.4, -44.4], [-4.8, -44.4]], 0.2],
        ['shield_can', [[-32.4, -49], [-19.4, -49], [-19.4, -43.4], [-24, -41], [-24, -32], [-32.4, -32]], 0.36], ['nickel_can', [[-18.4, -58], [-14.6, -58], [-14.6, -54], [-18.4, -54]], 0.2], ['strip_white', [[-27, 0], [-20.6, 0], [-20.6, 4.4], [-27, 4.4]], 0.05],
      ],
      driver: { x: -24.6, y: -25.6, w: 10, h: 9 }, driverChips: [[0, 1.6, 5, 4], [0, -2.6, 3.8, 2.4]], hooks: [], pads: [[-31, 71.4], [31, 74], [-31, -56], [31, -70]], sensor: { x: -12, y: 67.6 },
    },
    order: {
      parts: {
        screen_cover: { under: lid }, lower_cover: { under: lid }, antenna_cable: { under: lid, bond: ['tape', 3] }, board_cover: { under: [...lid, 'screen_cover', 'lower_cover', 'antenna_cable'] }, loudspeaker: { under: [...lid, 'lower_cover'] }, battery: { under: open, bond: ['tape', 4] }, front_camera: { under: open, bond: ['tape', 1] }, rear_camera: { under: [...open, 'front_camera'] },
        middle_cover: { under: lid }, sensor_cover: { under: [...open, 'middle_cover', 'rear_camera'] }, earpiece: { under: lid }, board: { under: [...open, 'battery', 'rear_camera', 'loudspeaker'] }, coil: { under: ['battery', 'board'], bond: ['tape', 2] }, buttons_right: { under: ['board'], bond: ['tape', 1] },
        port: { on: 'board', under: ['board'], bond: ['solder', 6] }, vibration_motor: { under: ['board'], bond: ['tape', 1] },
      },
      joints: { battery: open, coil: ['board'], buttons_right: ['board'], antenna: lid },
    },
    simReader: { x: -26, y: -39.2, w: 14.8, h: 12.6, film: true },
  },

  board: {
    seed: 103, z: [top, top - 0.75],
    outline: [
      [-35.3, -75.6], [-32, -75.6], [-32, -66], [-16.3, -66], [-16.3, -74], [-11.6, -78.2], [-5.9, -78.2], [-5.9, -69.35], [5.9, -69.35], [5.9, -77.4], [8.7, -77.4], [8.7, -61.8], [30, -61.8], [30, -76.2], [32.4, -76.2], [34.4, -72], [34.4, -57.8], [-18.2, -57.8], [-18.2, 35.4], [34, 35.4], [34, 44.2], [-34.6, 44.2], [-34.6, 33], [-35.6, 32],
      [-35.6, -31.6], [-33.6, -33.6], [-35.4, -36], [-35.4, -53], [-35.3, -56],
    ],
    holes: [...COVER, ...PORT, [33, -66.5], ...HOLD].map(([x, y]) => ({ x, y, r: 1.05 })),
    sockets: [
      { joint: 'screen', x: -21.5, y: -13, n: 64, a: 90 }, { joint: 'antenna', x: -21.5, y: -23.6, n: 14, a: 90 }, { joint: 'battery', x: -22.3, y: -28.5, n: 8, W: 3, pitch: 0.5 }, { joint: 'front_camera', x: -5.3, y: 38.4, n: 40 }, { joint: 'camera_wide', x: 5, y: 41.2, n: 40 }, { joint: 'camera_main', x: 23.8, y: 39.6, n: 54 }, { joint: 'camera_tele', x: -23.4, y: 35.9, n: 40 },
      { joint: 'coil', side: 'under', x: -33.6, y: -13, n: 10, a: 90 }, { joint: 'buttons_right', side: 'under', x: 22.4, y: 39.4, n: 16 },
    ],
    faces: {
      front: {
        density: 0.76, keep: [[-35.4, -46, -18.4, -32.4], [-6.4, -78.2, 6.6, -69], [8.6, -61.8, 30, -58]],
        chips: [
          { id: 'processor', x: -26.6, y: 3.8, w: 13.6, h: 13, t: 0.5, print: 'CRUNCH G3' }, { id: 'ram', slot: 'ram', x: -26.6, y: 3.8, w: 13.2, h: 12.6, t: 0.5, lift: 0.52 }, { id: 'storage', slot: 'storage', x: -26.6, y: 16.8, w: 13, h: 10.4, t: 0.95 },
          { id: 'side_plug', x: -20.6, y: 41.4, w: 6.4, h: 2.4, t: 1.1, finish: 'nickel_can', dot: false }, { id: 'range_plug', x: -14.2, y: 40.6, w: 2.8, h: 4, t: 1.1, finish: 'nickel_can', dot: false }, { id: 'range_chip', x: -9.4, y: 42.3, w: 3, h: 2.6, t: 0.6, print: 'WAVY W6E+' }, { id: 'pressure', x: -1.4, y: 42.4, w: 2, h: 2, t: 0.8, finish: 'nickel_can', dot: false },
          { id: 'coax', x: -32.4, y: 37, w: 1.8, h: 1.8, t: 0.7, finish: 'contact_gold', dot: false }, { id: 'spring1', x: -33.6, y: 42.6, w: 1.1, h: 2.2, t: 0.9, finish: 'contact_gold', dot: false }, { id: 'spring2', x: -33.4, y: -56.4, w: 1.1, h: 2, t: 0.9, finish: 'contact_gold', dot: false }, { id: 'spring3', x: 6.6, y: -63.6, w: 1.2, h: 2.4, t: 0.9, finish: 'contact_gold', dot: false }, { id: 'spring4', x: -14.6, y: -69.6, w: 1.6, h: 1.2, t: 0.9, finish: 'contact_gold', dot: false },
          { id: 'mic', x: -12.4, y: -74.4, w: 2.4, h: 3.6, t: 0.9, finish: 'contact_gold', dot: false }, { id: 'low_chip', x: 32.4, y: -72, w: 1.8, h: 2, t: 0.5, print: 'PM616' }, { id: 'low_chip2', x: -33.6, y: -72, w: 1.6, h: 2, t: 0.5, print: 'PM616' }, { id: 'low_foil', x: 25.2, y: -59.8, w: 4.8, h: 3.4, t: 0.5, finish: 'sticker_black', dot: false },
        ],
        coils: [{ x: 28, y: 37, w: 1.6, h: 1.1 }, { x: 18, y: 37, w: 1.6, h: 1.1 }, { x: 2.6, y: -67.6, w: 1.6, h: 1 }, { x: -2, y: -67.6, w: 1.6, h: 1 }],
        cans: [
          { id: 'radio', x: -26.2, y: 31.6, w: 15.6, h: 7.4, t: 1.2, outline: [[-7.8, -3.7], [7.8, -3.7], [7.8, 0.9], [-3.2, 0.9], [-3.2, 3.7], [-7.8, 3.7]], pits: [[-2.8, 0], [-2.8, -1.6], [3.4, 0], [3.4, -1.6]] },
          { id: 'main', slot: 'board_shield', x: -26.6, y: 11.6, w: 16, h: 32.2, t: 1.3, outline: [[-8, -14], [2.4, -14], [3.8, -16.1], [8, -16.1], [8, 11.8], [6.6, 16.1], [-5.2, 16.1], [-8, 13]], tape: [0.4, -1.6, 15, 24.6, 'sticker_black'], pad: [0.4, -2.8, 11.2, 13.8, 'foil_slate', 0.16] },
          { id: 'second', x: -30, y: -14.2, w: 10.2, h: 21.6, t: 1.3, outline: [[-2.4, -10.8], [3.6, -10.8], [5.1, -9.2], [5.1, 9.4], [3.6, 10.8], [-5.1, 10.8], [-5.1, -9.2], [-2.4, -9.2]], tape: [-0.2, 7.4, 5.8, 5.8, 'phone_copper'], pits: [[1, -9.6]] }, { id: 'small1', x: -28.8, y: -28.8, w: 5.4, h: 5.8, t: 1.2, pits: [[-1, 1.8], [1.8, -1.8]] },
          { id: 'third', x: -27.8, y: -50.4, w: 12, h: 8.6, t: 1.3, outline: [[-6, -4.3], [3.6, -4.3], [3.6, 0.2], [6, 0.2], [6, 4.3], [-6, 4.3]], pits: [[-4.6, 3.2], [-4.6, -3.2]] }, { id: 'fourth', x: -24, y: -57.8, w: 15.4, h: 15.4, t: 1.3, outline: [[-7.7, -7.7], [7.7, -7.7], [7.7, -0.4], [5.6, 1.4], [5.6, 7.7], [1.8, 7.7], [1.8, 2.6], [-7.7, 2.6]], pits: [[3.8, 5.8], [1, 0.2], [1, -5.6], [-5.6, 0.2]] },
          { id: 'low2', x: -5, y: -65.4, w: 17.4, h: 6.6, t: 1.2, outline: [[-8.7, -3.3], [-5, -3.3], [-1.2, 0], [8.7, 0], [8.7, 3.3], [-8.7, 3.3]], pits: [[-7.2, -1.8], [1, 1], [7.2, 1.2]] },
        ],
      },
      inner: {
        density: 0.8, keep: [[-32.2, -78.2, -16.2, -65.8]],
        chips: [
          { id: 'modem', x: -25.6, y: 19.4, w: 10.4, h: 10, t: 0.75, print: 'GAB 5G-3' }, { id: 'power2', x: -26, y: 6.4, w: 7, h: 6.6, t: 0.65, print: 'PM946' }, { id: 'power', slot: 'power_chip', x: -24.8, y: -7, w: 6.6, h: 6.4, t: 0.65, print: 'MGP111A' }, { id: 'charge', slot: 'charge_chip', x: -23.4, y: -20, w: 4.8, h: 4.4, t: 0.6, print: 'PMX-G1' }, { id: 'wireless_charge', x: -26, y: -28, w: 4, h: 4, t: 0.6, print: 'WPR5936' },
          { id: 'finger_plug', x: -25, y: 33.6, w: 9, h: 7, t: 1, finish: 'port_insert', dot: false }, { id: 'boot', x: -28.6, y: -16.8, w: 2.6, h: 3.4, t: 0.6, print: 'NOR80' }, { id: 'sound', x: -29.6, y: -42, w: 3.4, h: 3.4, t: 0.6, print: 'AMP537' }, { id: 'radio1', x: -26, y: -46, w: 4.6, h: 4.2, t: 0.6, print: 'FEM5844' }, { id: 'front_end', x: -26, y: -58, w: 4.6, h: 4.2, t: 0.6, print: 'FEM5844' }, { id: 'front_end2', x: -8, y: -62, w: 4, h: 3, t: 0.6, print: 'FEM5844' },
          { id: 'filter1', x: -20, y: -51.4, w: 1.8, h: 2.2, t: 0.7, finish: 'nickel_can', dot: false }, { id: 'filter2', x: -14.2, y: -68.2, w: 2, h: 2, t: 0.7, finish: 'nickel_can', dot: false }, { id: 'motor_chip', x: -13.6, y: -71.8, w: 2, h: 2.4, t: 0.5, print: 'PM616' }, { id: 'aux', x: -3, y: 40, w: 4.6, h: 3.4, t: 0.6, print: 'PM946' },
        ],
        coils: [...[19.4, 21.4, 23.4, 25.4].map((x) => ({ x, y: 42.4, w: 1.4, h: 1, t: 0.7 })), ...[-33.6, -31.4].map((x) => ({ x, y: 22, w: 1.1, h: 1.6, t: 0.7 }))],
        cans: [
          { id: 'inner_main', x: -27, y: 6.8, w: 15.2, h: 43, t: 1.3, outline: [[-2.8, -21.5], [7.6, -21.5], [7.6, 21.5], [-5.4, 21.5], [-5.4, 8.4], [-7.6, 8.4], [-7.6, -15.2], [-2.8, -15.2]], tape: [1.6, 0.6, 9.6, 34.6, 'sticker_black'], pits: [[5.6, -19.8]] },
          { id: 'power_can', x: -27, y: -24.4, w: 14.8, h: 18, t: 1.2, outline: [[-4.4, -9], [4.6, -9], [7.4, -6.2], [7.4, 9], [0.4, 9], [0.4, 4.4], [-7.4, 4.4], [-7.4, -3], [-4.4, -3]], pits: [[5.8, 7.4], [4, -6.8], [-6, -1.8]] }, { id: 'inner_small', x: -25, y: -35.2, w: 5.4, h: 3, t: 1.1, pits: [[-1.8, 0.6]] },
          { id: 'radio_can', x: -28.4, y: -45.6, w: 12.8, h: 17.4, t: 1.2, outline: [[-6.4, -8.7], [-2, -8.7], [-2, -4.6], [4.4, -4.6], [6.4, 2.4], [6.4, 8.7], [-6.4, 8.7]], pits: [[-5, 7.4], [3.4, -3.4]] }, { id: 'low_a', x: -25.6, y: -59, w: 14, h: 13.6, t: 1.2, outline: [[-4.2, -6.8], [7, -6.8], [7, 5], [2.6, 5], [2.6, 6.8], [-4.2, 6.8], [-4.2, 1], [-7, 1], [-7, -4]], pits: [[1.4, 3.8], [1.4, -0.4], [5.6, -5.4]] },
          { id: 'low_b', x: -6.2, y: -62.8, w: 23.4, h: 9, t: 1.2, outline: [[-11.7, -3.4], [1.4, -3.4], [2.8, -4.5], [11.7, -4.5], [11.7, 2.4], [8, 2.4], [8, 4.5], [-11.7, 4.5]], pits: [[-8, -2], [0, 2], [0, -2], [10, -3.2]] }, { id: 'low_c', x: 15.8, y: -59.8, w: 14.6, h: 2.8, t: 1, pits: [[-5.6, 0], [5.6, 0]] },
          { id: 'top_can', x: -6.8, y: 40, w: 22, h: 6.6, t: 1.1, outline: [[-11, -3.3], [7, -3.3], [8.4, -1], [11, -0.6], [11, 2], [9.6, 3.3], [-11, 3.3]], tape: [-8, 0, 4.8, 5.8, 'sticker_black'], pits: [[-3.6, 2], [5.6, -2.2]] }, { id: 'top_small', x: -22.6, y: 40.6, w: 6, h: 3.8, t: 1, pits: [[1.6, 0.8]] },
        ],
      },
    },
    wet: 'battery', wetSpots: [[-19.6, -20, 1.6, 1.2], [-19.4, -31, 1.4, 0.8], [7.2, -75, 1.2, 0.8]], short: { side: 'front', x: -20.6, y: -48.8 }, scrape: [-14, -60, 4, 6],
  },
};
