// Askalot Bitmap 7 Pro (names.companies.askalot.devices.bitmap7pro): the big sister of bitmap7 with a third, folded zoom camera in a round window of its own, a screen
// that bends down at both sides and a shiny frame. Opens from the front. One black board: a left column with the card reader, a bar under the cameras and an arm along
// the bottom, with the charge port soldered to it; two small boards of their own sit in the top corners. A flat aerial cable runs over the shields and between the
// cameras to the fast-radio aerial at the top. The sound box is glued in and only comes out after the board. Millimetres, seen from the front; the camera bar is seen from behind.
import { screwsOf } from '../resize.js';

const top = 0.3, cover = 2.06, L = 1.86, F = 1.76, BAR = 53.7; // L, F = height of the flat cables over the shields, BAR = middle of the camera bar
const COVER = [[-30.8, 43], [1, 42.9], [32.2, 42.4], [-32.9, -19.4], [-20.2, -39.7], [-32.2, -70.6]], PORT = [[-7.2, -72.65], [7.2, -72.65]], HOLD = [[-30.8, -75.2], [14.8, 36], [32.7, -64.5], [32.7, -72.9]];
const lid = ['screen'], open = ['screen', 'board_cover'], T = (l) => l.map((s) => ({ ...s, drive: 'TRI0' }));

export const spec = {
  id: 'bitmap7pro',
  size: { w: 76.6, h: 162.9, d: 8.9 }, corner: { r: 7.2, ramp: 0.35 }, glassIn: 3.7,
  frame: { flat: 2.4, lip: 3.8, inset: 0.75, seat: 1, shelf: 3.2, wall: 2.5, material: 'phone_frame_shiny' },
  front: { active: 2.3, curve: 1.6, cut: { w: 4.4, h: 4.4, x: 0, y: 74.5, lens: 0, r: 1.7 }, earpiece: { kind: 'edge', w: 13 } },
  back: { material: 'phone_bitmap7pro_back', curve: 1.1, split: [BAR - 10.7, BAR + 10.7] },
  camera: {
    x: 0, y: BAR, w: 76.6, h: 22.6, r: 1.6, ramp: 0, high: 2.2, soft: 1, hug: true, material: 'phone_frame_shiny', ringMaterial: 'lens_ring_dark', pills: [[-13.9, 0, 29.4, 14], [9.2, 0, 13.6, 13.6]],
    lenses: [{ name: 'main', x: -21.5, y: 0, r: 5.6, slim: true }, { name: 'ultrawide', x: -6.1, y: 0, r: 4.8, slim: true }, { name: 'tele', x: 9.2, y: 0, r: 4.2, box: [8.2, 10], rise: -0.6 }], extras: { sensor: { x: 20.3, y: 0, r: 0.9 }, flash: { x: 26.5, y: 0, r: 2.5 } },
  },
  sides: {
    buttonMaterial: 'phone_button', screws: [],
    buttons: [{ name: 'button_power', side: 'right', y: 22.9, len: 9.8, w: 2.1, z: 0.2 }, { name: 'button_volume', side: 'right', y: -1.8, len: 19.8, w: 2.1, z: 0.2 }],
    sim: { side: 'left', y: -29.8, len: 16.4, w: 2.2, z: 0.6, lift: 0.5, deep: 16.6 }, port: { w: 9.04, h: 3.26, deep: 7.2, z: 0.1 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.75, w: 11, x: [18.4] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.75, w: 11, x: [-18.4] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [-24] }],
    bands: { top: [0], left: [-67.4, -43.2, 67], bottom: [8.8], right: [-67, 43.2, 67.4] },
  },
  screenMaterial: 'phone_bitmap7pro_screen', batteryMaterial: 'phone_bitmap7pro_battery', boardMaterial: 'phone_bitmap7pro_board',
  variants: [128, 256, 512].map((gb) => ({ id: `gb${gb}`, gb, ram: { gb: 12, print: 'RIMECO LP5 12GB' }, storage: { print: gb < 512 ? `STASHA NV-${gb}G` : 'RIMECO NV-512G' } })),
  colours: { black: { back: '#303235', top: '#303235', bump: '#0b0b0d', metal: '#2d2e31', band: '#212225' }, snow: { back: '#ecebe8', top: '#ecebe8', bump: '#0b0b0d', metal: '#cbcccd', band: '#bbbcbd' }, hazel: { back: '#8d9289', top: '#8d9289', bump: '#0b0b0d', metal: '#cfb291', band: '#bfa384' } },

  inside: {
    z: { plate: [-3.35, -2.98], top: 2.85 }, plateMaterial: 'alu_inner', ribs: [[-20.6, -77.4, 14, 2, 3.2]],
    floor: [['pcb_black', [[-34.8, -50], [-18.6, -50], [-18.6, -1], [-34.8, -1]]], ['strip_white', [[-32.4, 0], [-22.6, 0], [-22.6, 27], [-32.4, 27]]], ['foam_tape', [[11, -77], [29, -77], [29, -64.4], [11, -64.4]]]],
    coil: { x: 6.6, y: -9, r: 22, film: [[-16.4, -34.4], [30.6, -34.4], [30.6, 12.4], [24, 13], [15, 20.4], [6, 22.2], [-3, 22], [-10.6, 19.2], [-10.6, 32.6], [-17.6, 32.6], [-17.6, 14]] },
    battery: { outline: [[-17.9, -57.3], [33.2, -57.3], [33.2, 32.6], [-17.9, 32.6]], r: 2, z: [-2.85, 2.3], belly: [7.6, -12], bellyR: [18, 32], guard: [7.6, -55.3, 0, 34], tape: [[7.6, -53.8, 50.4, 6]] },
    cameras: [
      { name: 'main', x: 22, y: 54.3, w: 18.6, h: 19.2, z: [-2.4, 2.1], comb: 0, face: 'foil_slate', lens: [-0.5, -0.6], lensR: 5 }, { name: 'ultrawide', x: 6.1, y: 53.6, w: 9.8, h: 11.4, z: [-2.4, 1.2], comb: 0, face: 'sticker_black', lens: [0, 0.1], lensR: 4 },
      { name: 'tele', x: -18.7, y: 54.1, w: 30.8, h: 16.8, z: [-2.4, 2.1], comb: 0, face: 'foil_slate', fold: [-9.5, -0.4, 6.2, 8] },
    ],
    cameraBars: [[-27, 63.4, 5, 2.4], [8, 62.4, 5, 5], [-30.8, 44.8, 3, 2], [32.2, 45.2, 2.6, 2.6]],
    flash: { x: -26.5, y: BAR, w: 6.6, h: 6 },
    frontCamera: { x: 0, y: 74.5, w: 8, h: 7.4, z: [-2.2], modules: [{ name: 'camera', x: 0, y: 74.5, w: 7.4, h: 6.8, z: 2.2 }] },
    speakers: [
      { slot: 'earpiece', print: 'AVM-7', label: [-12, 72, 7, 5], outline: [[-23.4, 63.6], [4.9, 63.6], [4.9, 68.6], [-5.4, 68.6], [-5.4, 77.2], [-25.6, 77.2], [-25.6, 73.2], [-29.6, 73.2], [-31.6, 71.2], [-31.6, 67.4], [-23.4, 67.4]], z: [1.72, 2.36], mouth: [-14, 77.5, 12, 1.1], deep: [[-15.6, 70.4, 18.4, 13.2, -2.5]], contacts: [[-29.4, 69], [-27.2, 69]],
        steel: { plates: [[[-21.8, 65.2], [-7, 65.2], [-7, 75.6], [-21, 75.6], [-21, 71.6], [-28.8, 71.6], [-29.8, 70.6], [-29.8, 69.1], [-21.8, 69.1]], [[-4.8, 65.2], [3.3, 65.2], [3.3, 67], [-4.8, 67]]], holes: [[-19, 72.6, 1.2, 1.2]] }, boxes: [['foam_tape', -14.6, 66.4, 6, 1.6, 2.36, 2.6], ['paper_blue', -23.6, 70.5, 2, 1.8, 2.36, 2.42]] },
      { slot: 'loudspeaker', print: 'ASP-7', label: [23, -71.6, 5, 4], outline: [[14.6, -78.2], [30.2, -78.2], [30.2, -63.4], [9, -63.4], [9, -72.6]], z: [1.66, 2.36], mouth: [18.8, -78.5, 11, 1.3], vent: [27.6, -75.6], deep: [[20.4, -70.8, 18.8, 12, -2.9]], contacts: [[13.4, -76], [27.4, -72.8]],
        steel: { plates: [[[15.2, -76.7], [28.7, -76.7], [28.7, -64.9], [10.5, -64.9], [10.5, -72]]], holes: [[12.4, -66.6, 0.9, 0.9], [14.6, -67.6, 0.9, 0.9]] }, boxes: [['paper_blue', 24.8, -67.4, 3.2, 3.2, 2.36, 2.42], ['stiffener_steel', 17.2, -68, 2, 5.4, 2.36, 2.5]] },
    ],
    motor: { print: 'MVB-12', x: -21.2, y: -70.9, w: 14, h: 7.4, z: [-2.92, 1.2] },
    portFlex: { z: top, outline: [], plates: [], mics: [], tiny: [], sockets: [], solder: { ears: 'lower_cover', earZ: 1.3, block: [10, -70.15, 2.1] } },
    buttonStrips: [{ slot: 'buttons_right', side: 'right', from: -15.6, to: 32.4, at: [22.9, 3.4, -7] }], tornCable: 'battery',
    fingers: [[-34.9, 55, 90], [34.9, 29, 90], [-34.9, -56.6, 90], [34.9, -56, 90]], pads: [[-24, -78.9, 0], [10, -79.1, 0], [26, 78.9, 0]], antennas: [],
    leads: [{ slot: 'antenna_cable', w: 5, pts: [[-24.8, -14.2, 1.7], [-26.6, -13.9, F], [-28.6, -12, F], [-29.4, -8.6, F], [-29.6, -2, F], [-29.6, 10, F], [-29.6, 22, F], [-28.6, 29, F], [-25.6, 34, F], [-20.6, 37.6, L], [-15, 38.9, L], [-6, 38.9, L], [1.6, 39.2, L], [6, 41, L], [7.9, 45, L], [7.9, 52, L], [7.9, 60, L], [7.9, 67, L], [7.9, 72.6, 1.72]], marks: [[-29.6, 8, 3, 3.4, F + 0.05]] }],
    cables: [
      { joint: 'antenna', from: 'antenna_cable', w: 4, pts: [[-24.6, -14.2, 1.7], [-23.4, -14.2, 1.45]] },
      { joint: 'screen', w: 12, pts: [[-31, -3.8, 2.9], [-28.2, -3.8, 2.78], [-25.4, -3.8, 1.8]] },
      { joint: 'battery', w: 8, pts: [[-17.3, -52.6, 1.3], [-19.8, -52.8, 1.76], [-23.4, -51.6, L], [-25.8, -48, L], [-26.4, -42, L], [-26.2, -31, L], [-25, -26, L], [-23.4, -23.6, L], [-22.7, -22.1, 1.5]] },
      { joint: 'front_camera', w: 6, material: 'flex_amber', pts: [[0, 70.9, 1], [0, 69.6, 1.2], [0, 66, 1.35], [0.2, 62.4, 1.5], [0.8, 58.6, 1.56], [2.8, 54.4, 1.56], [5.8, 50.4, 1.56], [7.4, 46.6, 1.56], [7.5, 42.6, 1.6], [7.5, 39.4, 1.56], [7.5, 37.6, 1.4]] },
      { joint: 'camera_wide', w: 6, material: 'flex_amber', pts: [[8.4, 48, 0.8], [8.4, 45.8, 1.2], [8.4, 44.3, 1.3]] }, { joint: 'camera_main', w: 10, material: 'flex_amber', pts: [[21.7, 45.2, 1.4], [21.7, 43.6, 1.6], [21.6, 42.2, 1.5]] }, { joint: 'camera_tele', w: 7, material: 'flex_amber', pts: [[-21.9, 46.2, 1.2], [-21.8, 44, 1.5]] },
      { joint: 'coil', w: 5, pts: [[-14.4, 32.2, -2.8], [-14.4, 33.2, -2.2], [-14.4, 33.3, 0], [-14.4, 33.5, 1.2], [-14.4, 34.6, 1.56], [-14.4, 38.6, 1.56], [-14.4, 40, 1.4]] },
      { joint: 'buttons_right', w: 1.8, pts: [[35.1, 30.6, 0], [34.6, 31.9, -0.9], [32.9, 32.7, -1.6], [30.3, 32.9, -1.9], [28.3, 33.5, -1.9], [27.3, 35, -1.8]] },
    ],
    covers: [
      {
        slot: 'board_cover', z: cover, material: 'alu_inner', outline: [[-33.6, -73.8], [-9.8, -73.8], [-9.8, -69.3], [7.6, -69.3], [7.6, -62.9], [-18.4, -62.9], [-18.4, 33.9], [33.9, 33.9], [33.9, 44.6], [-34.3, 44.6], [-34.3, -23], [-31.4, -23], [-31.4, -62], [-33.6, -62]],
        windows: [[-22.2, -3.6, 5.2, 16.4], [-32.3, -3.2, 2.2, 14.4], [-22.6, -33.2, 5, 7.8], [3, -66.2, 4.8, 2.6]],
        ridges: [[-26.6, 20, 14, 22], [-26.6, -50.4, 8.4, 20], [-25, -66.8, 9, 5], [-14.4, -66.4, 8, 5.4], [14, 39.2, 24, 7], [-14, 39.2, 18, 7]], foam: [[-24.6, 43.2, 6, 2], [-29.6, 37.6, 6, 2.4], [-29.6, 26.8, 6, 2.4], [28, 36.4, 6, 2.4], [27, 41.4, 6, 2.4], [-29.6, -52, 2.4, 6]],
        boxes: [['strip_white', -11.6, 41.4, 5, 2, cover + 0.14, cover + 0.18], ['contact_gold', -26, -65.4, 2.4, 2.4, cover + 0.14, cover + 0.2], ['contact_gold', -3.4, -67.2, 2.4, 2.4, cover + 0.14, cover + 0.2]],
      },
      { slot: 'middle_cover', z: 1.8, material: 'stiffener_steel', outline: [[5.6, 73], [22.8, 73], [22.8, 68.9], [30.2, 68.9], [30.2, 77.2], [5.6, 77.2]], ridges: [[10.4, 75.1, 5, 2], [19, 75.1, 5, 2]], boxes: [['stiffener_steel', 16.6, 75.2, 20.6, 2.8, -1.6, 1.82], ['tape_yellow', 16.6, 76.9, 20.6, 0.7, -1.8, 1.95], ['foil_slate', 14, 75.1, 9, 2, 1.94, 2]] },
      { slot: 'sensor_cover', z: -0.45, t: 0.75, material: 'pcb_black', outline: [[12, 65.2], [34.4, 65.2], [34.4, 74], [31.8, 76.6], [29, 76.6], [26.8, 72.4], [12, 72.4]], windows: [], // small board of its own with the nearness sensor
        boxes: [['port_insert', 17, 69, 9, 5.2, top, 1.5], ['sensor_window', 14.6, 69, 2.6, 2.6, 1.48, 1.56], ['sensor_window', 18.6, 69, 3, 2, 1.48, 1.56], ['strip_white', 17, 66, 9, 0.9, top, 0.36], ['contact_gold', 23.4, 69.4, 1.8, 1.8, top, 0.8], ['contact_gold', 32.4, 71.4, 1.3, 2.4, top, 1.3], ['nickel_can', 25.4, 67, 1.6, 1.2, top, 0.8], ['port_insert', 28, 66.6, 2.2, 1.6, top, 0.75], ['nickel_can', 31.4, 67, 1.2, 0.8, top, 0.6]] },
      { slot: 'camera_cover', z: -0.45, t: 0.75, material: 'pcb_black', outline: [[-34.6, 66.9], [-25.4, 66.9], [-25.4, 77.6], [-31, 77.6], [-32, 75.6], [-31.2, 69.7], [-34.6, 69.7]], windows: [], // small aerial board under the ear speaker
        boxes: [['contact_gold', -29, 72.6, 1.8, 3.4, top, 0.9], ['nickel_can', -26.8, 70, 1.3, 2.4, top, 0.9], ['port_insert', -29, 69.2, 2, 1.6, top, 0.75], ['contact_gold', -33.6, 68.2, 1.2, 1.8, top, 1.2], ['nickel_can', -26.6, 73.4, 0.8, 1.2, top, 0.6]] },
      { slot: 'screen_cover', z: 2.5, material: 'stiffener_steel', outline: [[-24.6, -14.4], [-19.6, -14.4], [-19.6, 8.8], [-24.6, 8.8]], ridges: [[-22.2, -3.6, 2.6, 13], [-22.2, 7, 2.6, 1.8]] },
      { slot: 'lower_cover', z: 2.46, material: 'stiffener_steel', outline: [[-9.2, -74.45], [9.2, -74.45], [9.2, -70.85], [-9.2, -70.85]], ridges: [[0, -72.65, 8.4, 2]], boxes: [['tape_yellow', 0, -72.65, 7.6, 3, 2.68, 2.72]] },
    ],
    screws: [
      ...T(COVER.map(([x, y]) => ({ id: 'cover', part: 'board_cover', x, y, mm: 5.1, z: cover + 0.15, under: 0.16 }))), ...T(PORT.map(([x, y]) => ({ id: 'lower_cover', part: 'lower_cover', x, y, mm: 5.1, z: 2.61, under: 1.35 }))),
      ...T(screwsOf('rear_camera', 1, [[-27, 64.6, 5.1], [8, 64, 5.1]])), ...T([{ id: 'earpiece', part: 'earpiece', x: -33.2, y: 71.6, mm: 3.1, z: 2 }, { id: 'middle_cover', part: 'middle_cover', x: 28.3, y: 70.4, mm: 5.1, z: 1.95, under: 0.16 }]),
      ...T([{ id: 'sensor_cover', part: 'sensor_cover', x: 31.2, y: 74.2, mm: 3.1, z: top + 0.01, under: 0.77 }, { id: 'camera_cover', part: 'camera_cover', x: -28.4, y: 75.9, mm: 3.1, z: top + 0.01, under: 0.77 }]), ...T(HOLD.map(([x, y]) => ({ id: 'board', part: 'board', x, y, mm: 3.1, z: top }))),
    ],
    screen: {
      z: 2.95, foil: 'phone_copper', sheet: [[-33.9, -77.5], [33.9, -77.5], [33.9, 77.5], [-33.9, 77.5]],
      films: [
        ['sticker_black', [[10.4, 48], [32.8, 48], [32.8, 68.6], [10.4, 68.6]]], ['strip_white', [[15, 51.6], [28.4, 51.6], [28.4, 65.6], [15, 65.6]], 0.04], ['sticker_black', [[-33, 48.4], [-3.4, 48.4], [-3.4, 65], [-33, 65]]],
        ['phone_copper', [[-32.6, -77], [32.6, -77], [32.6, -57.4], [-32.6, -57.4]], 0.08], ['flex_black', [[-32.8, -36.4], [-19.6, -36.4], [-19.6, 6], [-32.8, 6]]], ['flex_amber', [[-24.6, -11], [-20, -11], [-20, 3.6], [-24.6, 3.6]], 0.06],
        ['sticker_black', [[-7.6, -51], [12.4, -51], [12.4, -27.6], [-7.6, -27.6]], 0.03], ['phone_copper', [[-7.6, -48.4], [9.8, -48.4], [9.8, -30.2], [-7.6, -30.2]], 0.06], ['pcb_green', [[-6.6, -46.6], [8, -46.6], [8, -31.8], [-6.6, -31.8]], 0.18],
        ['flex_black', [[-20.4, -38], [-14, -38], [-7, -45], [-7, -33.6], [-14, -30], [-20.4, -27]], 0.1], ['strip_white', [[-15.6, -36], [-11.6, -36], [-11.6, -32], [-15.6, -32]], 0.12], ['shield_can', [[-33, -56], [-21.4, -56], [-21.4, -37], [-33, -37]], 0.32], ['strip_white', [[-31.6, -14.8], [-28.4, -14.8], [-28.4, -10.6], [-31.6, -10.6]], 0.05],
      ],
      driver: { x: -26.2, y: -24.6, w: 11, h: 13 }, driverChips: [[0, 2, 5.4, 6], [0, -3.8, 4, 3]], hooks: [], pads: [[-31, 71.4], [31, 73], [-31, -56.8], [-31, -70], [31, -70]], sensor: { x: 17, y: 69.6 },
    },
    order: {
      parts: {
        screen_cover: { under: lid }, lower_cover: { under: lid }, board_cover: { under: [...lid, 'screen_cover', 'lower_cover'] }, middle_cover: { under: lid }, antenna_cable: { under: [...open, 'middle_cover'], bond: ['tape', 1] }, battery: { under: open, bond: ['tape', 4] }, rear_camera: { under: [...open, 'antenna_cable'] },
        earpiece: { under: lid, bond: ['tape', 1] }, front_camera: { under: [...open, 'antenna_cable', 'earpiece'], bond: ['tape', 1] }, sensor_cover: { under: [...lid, 'middle_cover'] }, camera_cover: { under: [...lid, 'earpiece'] }, board: { under: [...open, 'battery', 'rear_camera', 'front_camera', 'antenna_cable'] }, loudspeaker: { under: ['board'], bond: ['tape', 2] },
        coil: { under: ['battery'], bond: ['tape', 2] }, buttons_right: { under: ['board'], bond: ['tape', 1] }, port: { on: 'board', under: ['board'], bond: ['solder', 6] }, vibration_motor: { under: ['board'], bond: ['tape', 1] },
      },
      joints: { battery: open, coil: [...open, 'antenna_cable'], buttons_right: ['board'], antenna: open, front_camera: [...open, 'antenna_cable'] },
    },
    simReader: { x: -25.9, y: -29.8, w: 14.6, h: 13.4, film: true },
  },

  board: {
    seed: 97, z: [top, top - 0.75],
    outline: [
      [-34.6, -76.9], [-29.2, -76.9], [-29.2, -66.3], [-13.4, -66.3], [-13.4, -76.95], [-5.9, -76.95], [-5.9, -69.55], [5.9, -69.55], [5.9, -76.95], [8.6, -76.95], [8.6, -62.6], [30.8, -62.6], [30.8, -75], [34.7, -75], [34.7, -57.8], [-18.3, -57.8], [-18.3, 34.1], [34.7, 34.1], [34.7, 44.6], [-34.7, 44.6],
    ],
    holes: [...COVER, ...PORT, ...HOLD].map(([x, y]) => ({ x, y, r: 1.05 })),
    sockets: [
      { joint: 'screen', x: -21.9, y: -3.8, n: 64, a: 90 }, { joint: 'battery', x: -22.5, y: -19.6, n: 8, W: 3, pitch: 0.5 }, { joint: 'antenna', x: -21.1, y: -14.3, n: 14, a: 90 }, { joint: 'front_camera', x: 7.5, y: 35.9, n: 40 }, { joint: 'coil', x: -14.4, y: 41.7, n: 14 }, { joint: 'camera_wide', x: 8.4, y: 41.9, n: 40 },
      { joint: 'camera_main', x: 21.5, y: 39.8, n: 54 }, { joint: 'camera_tele', x: -21.7, y: 41.8, n: 40 }, { joint: 'buttons_right', side: 'under', x: 27.3, y: 37.4, n: 16 },
    ],
    faces: {
      front: {
        density: 0.74, keep: [[-34.6, -36.9, -18.5, -22.8], [-6.4, -77, 6.6, -69], [8.6, -62.6, 30.6, -58]],
        chips: [
          { id: 'processor', x: -26.6, y: 28.4, w: 13.4, h: 13, t: 0.5, print: 'CRUNCH G2' }, { id: 'ram', slot: 'ram', x: -26.6, y: 28.4, w: 13, h: 12.6, t: 0.5, lift: 0.52 }, { id: 'storage', slot: 'storage', x: -26.6, y: 14.6, w: 13, h: 10.4, t: 0.95 },
          { id: 'side_plug', x: -6.8, y: 41.6, w: 11.6, h: 3.2, t: 1.15, finish: 'nickel_can', dot: false }, { id: 'coax', x: -27.4, y: 40.4, w: 1.8, h: 1.8, t: 0.7, finish: 'contact_gold', dot: false }, { id: 'pressure', x: 20.9, y: 35.9, w: 1.8, h: 2.2, t: 0.8, finish: 'nickel_can', dot: false }, { id: 'motion', x: 24.6, y: 35.9, w: 2.8, h: 2.6, t: 0.6, print: '6AXIS' }, { id: 'spring1', x: 29.6, y: 39.2, w: 1.3, h: 2.4, t: 0.9, finish: 'contact_gold', dot: false },
          { id: 'mic', x: -11.5, y: -74.4, w: 2.4, h: 3.6, t: 0.9, finish: 'contact_gold', dot: false }, { id: 'charge_guard', x: -11.4, y: -70.2, w: 2.2, h: 2.4, t: 0.5, print: 'PM946' }, { id: 'low_chip', x: 32.8, y: -68.8, w: 2, h: 2.4, t: 0.5, print: 'PM616' }, { id: 'spring2', x: -33.6, y: -56, w: 1.1, h: 2.2, t: 0.9, finish: 'contact_gold', dot: false }, { id: 'spring3', x: -33.7, y: -66.6, w: 1.1, h: 2.2, t: 0.9, finish: 'contact_gold', dot: false },
        ],
        coils: [{ x: 11.4, y: 36.6, w: 1.1, h: 1.6 }, { x: 16.4, y: 42.6, w: 1.6, h: 1.1 }, { x: 28.6, y: 43, w: 1.6, h: 1.1 }],
        cans: [
          { id: 'main', slot: 'board_shield', x: -26.6, y: 20.9, w: 16.2, h: 33.2, t: 1.3, outline: [[-8.1, -13.6], [2.3, -13.6], [3.4, -16.6], [8.1, -16.6], [8.1, 13.4], [6, 16.6], [-6, 16.6], [-8.1, 13.4]], tape: [0, -3.2, 16, 20.4, 'phone_copper'], pad: [2.4, -3.4, 6, 12.6, 'foil_slate', 0.14] },
          { id: 'plug_can', x: -13.6, y: 36.4, w: 7.8, h: 3.8, t: 1.05, pits: [[2.6, 0]] }, { id: 'wide_can', x: -2.6, y: 37, w: 12.6, h: 5.2, t: 1.1, outline: [[-6.3, -2.6], [6.3, -2.6], [6.3, 2.6], [-1.4, 2.6], [-2.8, 1.2], [-6.3, 1.2]], pits: [[-5, -1.6], [5, 1.6]] },
          { id: 'second', x: -29.7, y: -4.6, w: 9.8, h: 21.6, t: 1.3, outline: [[-1.8, -10.8], [4, -10.8], [4, -7.6], [4.9, -6.6], [4.9, 9], [3.4, 10.8], [-4.9, 10.8], [-4.9, -9.2], [-2.8, -9.2]], tape: [-0.4, 5, 8.6, 10, 'sticker_black'] }, { id: 'small1', x: -28.7, y: -19.4, w: 4.8, h: 5.8, t: 1.2, pits: [[1.2, 1.2]] },
          { id: 'third', x: -28, y: -42.2, w: 11.2, h: 9.6, t: 1.3, tape: [-1, -2.6, 7, 3.8, 'sticker_black'] }, { id: 'small2', x: -20.1, y: -44.6, w: 3, h: 5.4, t: 1.2, pits: [[0, -1.8]] }, { id: 'fourth', x: -26, y: -52.8, w: 14.4, h: 9.8, t: 1.3, outline: [[-4.8, -4.9], [7.2, -4.9], [7.2, 4.9], [-7.2, 4.9], [-7.2, -1], [-4.8, -1]], tape: [4, -0.8, 5, 6.6, 'sticker_black'] },
          { id: 'low1', x: -25.4, y: -62.1, w: 14.4, h: 7, t: 1.2, pits: [[-1.4, 2], [-1.4, -2]] }, { id: 'low2', x: -2.2, y: -65.6, w: 18.4, h: 5, t: 1.2, outline: [[-9.2, -2.5], [-3.4, -2.5], [-2.2, -1.2], [9.2, -1.2], [9.2, 2.5], [-9.2, 2.5]], pits: [[-8, 1.2], [8, 1.2]] },
        ],
      },
      inner: {
        density: 0.8, keep: [[-29.4, -76.9, -13, -66]],
        chips: [
          { id: 'modem', x: -26.6, y: 26.4, w: 10.4, h: 10, t: 0.75, print: 'GAB 5G-2' }, { id: 'power', slot: 'power_chip', x: -25.8, y: 5.4, w: 6.6, h: 6.4, t: 0.65, print: 'MGP110A' }, { id: 'power2', x: -30.6, y: -8, w: 5, h: 4.8, t: 0.6, print: 'PM616' }, { id: 'charge', slot: 'charge_chip', x: -24.4, y: -33.6, w: 4.8, h: 4.4, t: 0.6, print: 'PMX-G1' }, { id: 'wireless_charge', x: -30.6, y: -39, w: 4, h: 4, t: 0.6, print: 'WPR5936' },
          { id: 'sound', x: -29, y: -26, w: 3.4, h: 3.4, t: 0.6, print: 'AMP537' }, { id: 'radio', x: -18, y: 39.4, w: 4.6, h: 4.2, t: 0.6, print: 'FEM5844' }, { id: 'boot', x: -23, y: -25, w: 2.6, h: 2.2, t: 0.5, print: 'NOR80' }, { id: 'front_end', x: 18, y: -60.2, w: 4, h: 3, t: 0.6, print: 'FEM5844' }, { id: 'front_end2', x: 26, y: -60.2, w: 2.6, h: 3, t: 0.55, print: 'PM946' }, { id: 'wave', x: 19, y: 39.4, w: 4.6, h: 4, t: 0.6, print: 'WAVY W6E+' },
        ],
        coils: [...[-30.6, -28.2, -25.8, -23.4].map((x) => ({ x, y: 11, w: 1.7, h: 1.5, t: 0.72 })), ...[-30.6, -28.2, -25.8, -23.4].map((x) => ({ x, y: -0.6, w: 1.7, h: 1.5, t: 0.72 })), ...[-28, -25.6].map((x) => ({ x, y: -30, w: 1.7, h: 1.6, t: 0.72 }))],
        cans: [
          { id: 'modem_can', x: -26.6, y: 25.4, w: 15, h: 14, t: 1.2, tape: [0, 0, 12, 10, 'sticker_black'] }, { id: 'radio2', x: 7, y: 38.6, w: 9.6, h: 4.6, t: 1 }, { id: 'power_can', x: -22.8, y: -10.4, w: 7.6, h: 9.6, t: 1.2, tape: [0, 0, 5.4, 6, 'sticker_black'] },
          { id: 'low1', x: -26.4, y: -51.4, w: 13, h: 10, t: 1.2 }, { id: 'low2', x: -4, y: -64, w: 14, h: 6, t: 1.1, tape: [0, 0, 8, 3, 'sticker_black'] },
        ],
      },
    },
    wet: 'battery', wetSpots: [[-20, -10.6, 3, 1.2], [-19.8, -22.4, 2, 0.8], [7.3, -74.9, 1.2, 0.8]], short: { side: 'front', x: -19.6, y: -56 }, scrape: [-6, -60, 4, 8],
  },
};
