// Askalot Bitmap 9 Pro (names.companies.askalot.devices.bitmap9pro): body, port board, long cables and battery of the Bitmap 9; three cameras in one light metal holder that is screwed down with the coil, and a main board that runs all around them.
// The lamp and the heat sensor sit on the back glass: a flat cable ties it to the main board. Both sides of the board are measured from flattened photos. Views and signs as in bitmap9.js. Millimetres.
import { can } from './milkyway22.js';
import { screws } from './milkyway21.js';
import { spec as base } from './bitmap9.js';

const F = 2.72, BAR = 52.3, top = 0.35, B = base.inside;
const gold = (id, x, y, w, h, t = 0.9) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const lid = ['back_glass'], open = [...lid, 'coil', 'board_cover'], low = [...open, 'lower_cover'], lead = [...low, 'port_cable'], head = [...lid, 'camera_cover'], cover = (slot) => B.covers.find((c) => c.slot === slot);
const FRONT = B.portFlex.board.faces.front;

export const spec = {
  ...base, id: 'bitmap9pro',
  frame: { ...base.frame, material: 'phone_frame_shiny' }, back: { material: 'phone_bitmap9pro_back', curve: 0.8 },
  camera: {
    ...base.camera, y: BAR, pills: [[-8.8, 0, 45.4, 18.8]],
    lenses: [{ name: 'main', x: -23.2, y: 0, r: 6, slim: true }, { name: 'ultrawide', x: -7, y: 0, r: 5.8, slim: true }, { name: 'tele', x: 6.1, y: 0, r: 4, box: [7.4, 9.4], rise: -0.6 }], extras: { flash: { x: 21.6, y: 4.3, r: 2.5 }, sensor: { x: 21.6, y: -4.3, r: 2.3 } },
  },
    screenMaterial: 'phone_bitmap9pro_screen', batteryMaterial: 'phone_bitmap9pro_battery', boardMaterial: 'phone_bitmap9pro_board',
  variants: [128, 256, 512, 1024].map((gb) => ({ id: gb < 1000 ? `gb${gb}` : 'tb1', gb, ram: { gb: 16, print: 'RIMECO LP5X 16GB' }, storage: { print: gb < 1000 ? `${gb === 512 ? 'RIMECO' : 'STASHA'} NV-${gb}G` : 'STASHA NV-1T' } })),
  colours: Object.fromEntries(Object.entries({ // back glass, metal, aerial lines
    black: ['#34363a', '#3b3d42', '#2a2c30'], porcelain: ['#e9e4da', '#d8cdb9', '#bfb5a2'], hazel: ['#9a9f9c', '#8d928f', '#7a7f7c'], rose: ['#ecc9c6', '#dcab9f', '#c4958a'],
  }).map(([k, [back, metal, band]]) => [k, { back, bump: '#0b0b0d', metal, band }])),

  inside: {
    ...B,
    plateHoles: [[0, 67, 9.4, 11.4], [-23.3, 52, 16.4, 16], [-11.4, -61.4, 7.4, 10.4]], floor: [['alu_inner', [[-28, -44], [22, -44], [22, 12], [-28, 12]]], ['foil_slate', [[-16, 23], [-2, 23], [-2, 36.6], [-16, 36.6]]], ['graphite_sheet', [[2, 22], [30, 22], [30, 36], [2, 36]]]],
    flash: { x: 21.6, y: BAR, w: 8.2, h: 15, eyes: [[0, 4.3, 2], [0, -4.3, 1.8]] },
    coil: {
      ...B.coil, bracket: {
        ...B.coil.bracket, plateMaterial: 'shield_can',
        plates: [
          [[-30.9, 38.4], [20.8, 38.4], [25.7, 39.4], [25.7, 43.6], [21.2, 43.4], [4.6, 43.4], [3.8, 43.9], [-9, 43.9], [-13.2, 43.4], [-14, 42.4], [-30.9, 42.4]],
          [[-30.9, 18.6], [-26.7, 18.6], [-26.7, 38.4], [-30.9, 38.4]],
        ],
        films: [[[-19.8, 38.6], [-13.8, 38.6], [-13.8, 41.8], [-19.8, 41.8]], [[-8.6, 38.6], [-5.9, 38.6], [-5.9, 43.3], [-8.6, 43.3]], [[4.2, 38.6], [8.4, 38.6], [8.4, 42.8], [4.2, 42.8]], [[13.4, 38.6], [20.2, 38.6], [20.2, 42.8], [13.4, 42.8]], [[-30.4, 23.4], [-26.8, 23.4], [-26.8, 26], [-30.4, 26]]],
        labels: [['foil_slate', [[-25.4, 40], [-21.4, 40], [-21.4, 41.8], [-25.4, 41.8]]], ['foil_slate', [[-3.9, 40.6], [-1.6, 40.6], [-1.6, 42.4], [-3.9, 42.4]]]],
        sheet: [[-29.8, -32], [26.6, -32], [29.9, -28], [29.9, 24.7], [20.4, 24.7], [20.4, 40.4], [-23.2, 40.4], [-23.2, 23], [-26.4, 21.4], [-26.4, 18], [-31, 15.4], [-31, 2]], dots: [], tag: undefined,
        labelled: undefined,
      },
    },
    lid: { plain: true, films: [[2, -12, 58, 60, 3], [8, -61, 40, 14, 2], [-23, 36, 8, 6, 1]], leads: [], hooks: [] },
    cameras: [
      { name: 'main', x: -23.3, y: 52, w: 15.4, h: 15, z: [-2.6, 1.8], comb: 0, face: 'sticker_black', lens: [0, 0.2], lensR: 6.6 }, { name: 'ultrawide', x: -6.9, y: 52, w: 13, h: 13.4, z: [-2.4, 1.7], comb: 0, face: 'sticker_black', lens: [0.1, 0.1], lensR: 6.4 },
      { name: 'tele', x: 14.8, y: 52, w: 27.2, h: 14.2, z: [-2.45, 1.8], comb: 0, face: 'sticker_black', fold: [-8.7, 0.2, 7.6, 11] },
    ],
    cameraPlate: [{ // light metal holder around all three, with ears under the coil screws
      square: true, z: 2.25, material: 'alu_inner', field: [31, 45.4, 1.4, 3],
      outline: [[-32.6, 44], [-30.6, 42.6], [-30.2, 39], [-26, 39], [-25.6, 42.6], [-13.6, 43], [-12.9, 40.3], [-9.5, 40.3], [-8.7, 43.2], [-1, 43.2], [0.1, 40.6], [3.3, 40.6], [4.7, 43.3], [21.4, 43], [22.3, 40.2], [25.5, 40.2], [26.3, 42.6], [32.4, 42.6], [32.4, 47.4], [29.8, 50], [29.8, 52], [32.4, 54.4], [32.4, 57.2], [29.6, 60.4], [25.4, 60.4], [25.2, 63.4], [21.7, 63.4], [21.5, 60.5], [-13, 60.6], [-14.2, 61.5], [-32.6, 61.5]],
      marks: [['port_insert', -16.2, 46.1, 8.4, 3.6, 0.35], ['contact_gold', -18.4, 46.4, 0.9, 1.1, 0.4], ['foil_slate', -16.2, 46.2, 1.9, 2, 0.4], ['contact_gold', -14.1, 46.4, 0.7, 0.8, 0.4], ['port_insert', -11, 45.1, 3.4, 1.6, 0.3], ['port_insert', -15.4, 53, 2.6, 9, 0.14], ['port_insert', -15.8, 57.4, 4.8, 5.4, 0.2], ['strip_white', -16, 57.4, 2, 3, 0.24], ['foil_slate', 14.8, 60, 3, 1, 0.12],
        ...[0, 1, 2].flatMap((i) => [0, 1].map((j) => ['strip_white', -16.6 + i * 0.9, 48.8 + j * 0.8, 0.5, 0.6, 0.3])), ['nickel_can', -32, 52, 0.6, 7.6, 0.12]],
    }],
    waves: [{ slot: 'wave_top', x: 16.6, y: 71, w: 23, h: 4.8, z: [1.35, 2.5], flat: true, material: 'pcb_black' }],
    speakers: [
      { ...B.speakers[0], outline: [[-6, 62.4], [-6, 73.6], [-20.4, 73.6], [-20.4, 69], [-18.2, 66], [-18.2, 62.4]], mouth: [-13, 73.8, 12, 1], deep: [[-12.4, 68.4, 11, 9, -2.4]], contacts: [[-16.6, 65]], boxes: [['cable_blue', -9.2, 65.8, 3.6, 3.6, 2.09, 2.16, 1.7], ['strip_white', -14.4, 68, 4.8, 4.6, 2.09, 2.12], ['strip_white', -12.8, 72, 8, 1.3, 2.09, 2.11]] },
      B.speakers[1],
    ],
    motor: { ...B.motor, pads: [[-2.6, 6]] },
    portFlex: { ...B.portFlex, board: { ...B.portFlex.board, seed: 210, outline: B.portFlex.board.outline.map(([x, y]) => [x, y === -54.4 && x < -8 ? -53.5 : y === -55.4 ? -53.5 : y]), faces: { ...B.portFlex.board.faces, front: { ...FRONT, chips: [...FRONT.chips, tin('rail', -21, -54.6, 12, 1.2, 0.8)] } } } },
    leads: [{ ...B.leads[0], pts: [[-10.6, 23, 1.6], [-10.6, 20.6, 1.7], [-10.6, 17.8, 1.9], [-10.6, 14.6, F], [-10.6, 12.6, F]], sheets: [[F, [[-25.4, 14.2], [-31.2, 9.6], [-31.2, -48], [-30, -52.6], [-16.6, -52.6], [-16.4, -49.8], [-12.2, -49.8], [-12, -52.6], [4.6, -52.6], [5.2, -50.2], [12.2, -43.4], [12.2, 8], [6, 14.2]]]] }, { ...B.leads[1], pts: [[25.3, 17.2, 1.6], [25.5, 15.6, 2.1], [26, 13.4, F], ...B.leads[1].pts.slice(3)] }],
    cables: [
      ...B.cables.filter((c) => ['port_low', 'port_usb', 'antenna_low', 'screen'].includes(c.joint)),
      { joint: 'port', from: 'port_cable', w: 12.4, pts: [[-18.6, 19.4, 1.75], [-18.6, 21, 1.55]] }, { joint: 'port_2', from: 'port_cable', w: 12.4, pts: [[-3, 21.4, 1.65], [-3, 23, 1.55]] }, { joint: 'battery', w: 6, pts: [[8, 15.4, 1.3], [7.9, 17.4, 1.6], [7.7, 20.2, 1.65], [7.6, 22.4, 1.55]] },
      { joint: 'antenna', from: 'antenna_cable', w: 4.4, pts: [[25.3, 17, 1.6], [25.3, 18.8, 1.5]] },
      { joint: 'front_camera', w: 7, pts: [[4.3, 64.6, 0.8], [5.8, 64.5, 1.2], [8.6, 64.4, 1.25], [12.2, 64.3, 1.3]] }, { joint: 'wave_top', from: 'wave_top', w: 5, pts: [[25.4, 69, 1.5], [25.8, 67, 1.6], [27.2, 64.6, 1.6], [28.4, 63, 1.45]] },
      { joint: 'flash', from: 'back_glass', w: 4.6, material: 'flex_black', pts: [[16.4, 51, 2.95], [16.3, 47, 2.9], [16.3, 44.6, 2.5], [16.3, 43.2, 1.9], [16.3, 42, 1.4]] }, { joint: 'camera_depth', from: 'rear_camera', w: 5.6, material: 'flex_black', pts: [[-16.4, 44.6, 2.35], [-16.4, 43.2, 2.3], [-16.4, 41.8, 1.4]] },
      { joint: 'camera_main', w: 7, pts: [[-22, 46, -2.1], [-22, 40, -2.1], [-23.2, 35, -2.05], [-26, 32.4, -1.95], [-27.4, 31.9, -1.7]] }, { joint: 'camera_wide', w: 8, pts: [[-4.4, 46.4, -1.9], [-4.4, 43.8, -1.85], [-4.4, 42, -1.7]] }, { joint: 'camera_tele', w: 8, pts: [[17.5, 46.4, -1.9], [17.5, 43.4, -1.85], [17.5, 41.7, -1.7]] },
    ],
    covers: [
      { slot: 'board_cover', z: 2.3, material: 'stiffener_steel', outline: [[-30.9, 18.4], [-26.6, 17.8], [15.4, 17.8], [16, 18.6], [28, 18.6], [28.6, 22.6], [32.1, 23], [32.1, 25.8], [22.6, 25.8], [21.8, 26.5], [-20.4, 26.3], [-21.8, 22.5], [-30.9, 22.5]], boxes: [['sticker_black', 0.6, 25.3, 41, 2, 2.44, 2.5], ['sticker_black', -5.6, 18.9, 41, 1.8, 2.44, 2.5]], ridges: [[-17.6, 21, 11, 1.6], [1, 23, 20, 1.6], [29, 24.4, 5, 1.6]] },
      { slot: 'camera_cover', z: 2.95, material: 'stiffener_steel', outline: [[-4.6, 62], [6.6, 61.8], [20.6, 61.7], [21.2, 59.9], [26, 59.9], [27, 61.2], [32, 61.2], [32, 65.4], [28.4, 69], [5.2, 69], [5.2, 72.6], [-4.6, 72.6]], boxes: [['sticker_black', 0.2, 67.6, 7, 7.6, 3.09, 3.15], ['sticker_black', 17.6, 65.7, 20, 5, 3.09, 3.15]], ridges: [[29, 63.4, 3.6, 1.8]] },
      { slot: 'screen_cover', side: 'screen', z: -2.6, material: 'stiffener_steel', outline: [[-13.6, -65.8], [-8.2, -65.8], [-8.2, -57], [-13.6, -57]], ridges: [] },
      { ...cover('lower_cover'), ridges: [[-23.2, -59.4, 13, 1.6], [-3.2, -59.4, 13, 1.6]] }, cover('middle_cover'), cover('sensor_cover'),
    ],
    screws: [
      ...[[-28.1, 40.4], [-11.2, 41.7], [23.9, 41.6], [-28.6, 20.8]].flatMap((p) => screws('coil', 'coil', [p], 5.4, 2.77, { post: false })), ...screws('coil', 'coil', [[10.8, 41.1]], 2.3, 2.77, { post: false }), ...screws('board_cover', 'board_cover', [[20.3, 21.1]], 5.4, 2.45, { post: false }), ...screws('board_cover', 'board_cover', [[14, 23.3]], 2.3, 2.45, { post: false }),
      ...screws('camera_cover', 'camera_cover', [[23.5, 61.7]], 5.4, 3.1, { post: false }), ...screws('wave_top', 'wave_top', [[7.3, 65.9]], 4.3, 1.4, { post: false }), ...B.screws.filter((s) => ['middle_cover', 'antenna_cable', 'port'].includes(s.part)), ...screws('lower_cover', 'lower_cover', [[12.2, -55.4], [-7.2, -67.9]], 4.3, 2.47, { post: false }),
    ],
    screen: {
      ...B.screen, films: [
        ['sticker_black', [[-29, -15], [28, -15], [28, 24], [31, 26], [31, 60], [-10, 60], [-10, 34], [-29, 31]]], ['graphite_sheet', [[-28, 40], [-13, 40], [-13, 55], [-28, 55]], 0.05], ['foil_slate', [[28.4, 29], [31.6, 29], [31.6, 58], [28.4, 58]], 0.13], ['strip_white', [[-4, 61], [4, 61], [4, 66], [-4, 66]], 0.03],
        ['flex_amber', [[-26, -27], [-15, -27], [-13, -22], [-15, -14], [-26, -14], [-28, -20]], 0.12], ['sticker_black', [[-9, -28], [1, -28], [1, -16.4], [-9, -16.4]], 0.08], ['strip_white', [[-20, -39], [15, -39], [15, -30.6], [-20, -30.6]], 0.06], ['flex_amber', [[-22, -46], [-16, -46], [-16, -40.4], [-22, -40.4]], 0.06], ['phone_copper', [[-31, -71], [31, -71], [31, -59], [-31, -59]], 0.08],
        ['strip_white', [[4, -60], [10, -60], [10, -54], [4, -54]], 0.12], ['foil_slate', [[-4, -60], [3, -60], [3, -54], [-4, -54]], 0.1],
      ],
    },
    order: {
      parts: {
        ...B.order.parts, coil: { under: lid }, board_cover: { under: [...lid, 'coil'] }, camera_cover: { under: lid }, screen_cover: { under: [] }, wave_top: { under: head }, front_camera: { under: head, bond: ['tape', 1] }, board: { under: [...open, 'camera_cover', 'wave_top', 'port_cable', 'antenna_cable', 'middle_cover'] },
        earpiece: { under: [...open, 'camera_cover', 'middle_cover', 'sensor_cover', 'board'], bond: ['tape', 1] },
      },
      joints: { port: open, port_2: open, antenna: open, battery: open, front_camera: head, port_low: low, port_usb: low, antenna_low: low, flash: [], wave_top: head, camera_depth: [...lid, 'coil'], camera_main: ['board'], camera_wide: ['board'], camera_tele: ['board'], screen: ['screen_cover'] },
    },
  },

  board: {
    seed: 110, z: [top, top - 0.7],
    outline: [
      [-32.2, 16.6], [-26, 16.6], [-23.2, 20.6], [15.2, 20.8], [16.6, 17], [32.5, 17], [32.5, 45], [32.2, 64.4], [30.7, 69], [27.6, 72.2], [25.6, 72.2], [24.4, 71.2], [21.4, 71.2], [20.4, 70], [6.2, 70], [6.2, 68], [8.6, 67.9], [9.4, 66.8], [9.4, 65], [8.4, 63.9], [5.7, 63.8], [5.7, 59.3], [28.2, 59.3], [28.2, 43.8], [16, 44.2], [10, 44.8], [0, 44.8], [-13, 44.8], [-15.4, 42.9], [-32.9, 42.9], [-32.9, 39.6], [-32.2, 38.4],
    ],
    holes: [[-28.6, 20.8, 1.05], [-28.1, 40.4, 1.1], [-11.2, 41.7, 1.05], [1.7, 42.2, 1.05], [23.9, 41.6, 0.9], [23.5, 61.7, 1], [20.3, 21.1, 1.05], [17.4, 19.4, 0.6]].map(([x, y, r]) => ({ x, y, r })),
    sockets: [
      { joint: 'port', x: -18.6, y: 22.6, n: 66 }, { joint: 'port_2', x: -3, y: 24.4, n: 66 }, { joint: 'battery', x: 7.6, y: 24.3, n: 8, W: 1.8, pitch: 0.45 }, { joint: 'antenna', x: 25.2, y: 20.7, n: 14 }, { joint: 'front_camera', x: 15.6, y: 64.3, n: 34 }, { joint: 'wave_top', x: 30.2, y: 62.6, n: 10, a: 90, W: 2 }, { joint: 'flash', x: 16.3, y: 40.8, n: 14 }, { joint: 'camera_depth', x: -16.4, y: 40.2, n: 16 },
      { joint: 'camera_main', side: 'under', x: -28.7, y: 31.9, n: 36, a: 90 }, { joint: 'camera_wide', side: 'under', x: -4.4, y: 40.7, n: 34 }, { joint: 'camera_tele', side: 'under', x: 17.5, y: 40.4, n: 34 },
    ],
    faces: {
      front: {
        density: 0.74, keep: [[-32, 16.8, -26, 23.4], [18, 17.2, 22.6, 23]],
        chips: [
          { ...chip('power', -18.6, 32, 6.4, 6.2, 'MGP112A'), slot: 'power_chip' }, chip('power2', 2.4, 32.4, 6.4, 6.2, 'MGP112A'), chip('modem_power', 16.4, 33.2, 6, 6, 'PM946', 0.6), chip('sound', 5.8, 39.6, 2.2, 2, 'DSP843', 0.5), chip('lamp', 9.4, 30, 2, 2, 'PM616', 0.5), { ...chip('charge', -9, 33, 4.6, 4.4, 'PMX-G1'), slot: 'charge_chip' },
          chip('front_end', 27.8, 32.8, 6, 5.4, 'TRX735', 0.7), chip('front_end2', 27.6, 25.2, 5.8, 2.6, 'FEM5844', 0.6), chip('track', 27.2, 38.3, 2.4, 1.6, 'PM616', 0.5), chip('radio_front', 12.3, 61.4, 3, 1.4, 'PM946', 0.5),
          tin('pressure', -6.7, 41.6, 1.9, 1.9, 0.8), tin('gyro', 29.6, 21.4, 2, 1.4, 0.8), tin('gyro2', 29.6, 18.8, 2.2, 2, 0.8), { id: 'code', x: -3.3, y: 41, w: 2.2, h: 2.2, t: 0.06, finish: 'phone_copper', dot: false, balls: false }, { id: 'patch', x: -29.6, y: 36.4, w: 3, h: 2.8, t: 0.5, finish: 'sticker_black', dot: false, balls: false }, { id: 'patch2', x: 21, y: 68.6, w: 2.2, h: 1.8, t: 0.06, finish: 'phone_copper', dot: false, balls: false },
          ...Array.from({ length: 7 }, (_, i) => gold(`coil_spring${i}`, -29.6, 24.6 + i * 1.4, 2.3, 0.85, 1)), gold('coax0', 29.4, 66.6, 1.7, 1.7, 0.7), gold('coax1', 30.6, 51, 1.7, 1.7, 0.7), gold('coax2', 27.4, 41.2, 1.7, 1.7, 0.7), gold('coax3', 20.9, 40.6, 1.3, 1.3, 0.6), gold('coax4', 7.4, 61.7, 1.6, 1.3, 0.7), gold('spring0', 23.4, 29.2, 0.9, 1.8), gold('spring1', 31, 41.2, 0.7, 1.4, 0.6), gold('rail0', 31.3, 59, 0.8, 1.2, 0.6), gold('rail1', 30, 59, 0.8, 1.2, 0.6),
        ],
        coils: [{ x: 11.4, y: 67.2, w: 1.2, h: 1.5 }, { x: 20.6, y: 62.6, w: 1, h: 1.8 }],
        cans: [
          can({ id: 'main', t: 1.3, pits: [[23.2, 3.9], [-22.6, 4]], tape: [-4.4, -1.4, 35, 8.4, 'sticker_black'] }, [[-26.2, 25.4], [-20, 25.4], [-18.4, 26.9], [-11.4, 27], [-9.6, 27.7], [22.2, 27.8], [22.2, 38.6], [10, 38.8], [8.5, 40.2], [8, 42], [5.4, 42.1], [2.9, 39.3], [-10.2, 39.1], [-12.4, 37.6], [-21.6, 37.5], [-23.2, 38.6], [-26.2, 38.7]]),
          can({ id: 'front_end', t: 1.2, pits: [[3.2, 2.6], [3, -2.8]] }, [[24.7, 28.9], [31.7, 28.9], [31.7, 36], [23.2, 36], [23.2, 31.2], [24.7, 30.4]]), can({ id: 'front_end2', t: 1.15, pits: [[2.4, -1.2]] }, [[23.2, 23.7], [31.7, 23.7], [31.7, 28], [27.2, 28], [25.8, 26.8], [23.2, 26.8]]),
          { id: 'track', x: 27.2, y: 38.3, w: 3.7, h: 2.4, t: 1.05 }, { id: 'corner', x: 12.3, y: 61.4, w: 4.6, h: 2.4, t: 1.05 }, { id: 'foot', x: 10.8, y: 41.1, w: 3.6, h: 2.8, t: 1.3 },
        ],
      },
      inner: { // screen side: processor and storage under two shields that can be lifted off with hot air
        density: 0.76,
        chips: [
          { id: 'processor', x: -9.8, y: 30, w: 13.6, h: 13.4, t: 0.4, print: 'CRUNCH G4' }, { id: 'ram', slot: 'ram', x: -9.8, y: 30, w: 13, h: 12.6, t: 0.45, lift: 0.42 }, { id: 'storage', slot: 'storage', x: 9, y: 26.2, w: 8.2, h: 8.6, t: 0.9 }, chip('cpu_power', -20.4, 32.4, 3.4, 3.6, 'PM946'), chip('guard', -19.8, 25, 3.2, 3, 'MGS742', 0.55),
          chip('modem', 8.4, 37.6, 7.6, 8, 'GAB 5G-4', 0.75), chip('radio', 19.6, 25.6, 6.4, 5, 'TRX546', 0.6), chip('radio2', 17.8, 32.4, 4.6, 3.6, 'FEM8245'), chip('radio3', 18.2, 36.7, 3.6, 1.2, 'PM616', 0.45), chip('front_end', 26, 33.4, 5, 4.6, 'FEM5844'), chip('front_end2', 28.6, 24.4, 4.2, 5, 'FEM8245'), chip('wifi', 18.8, 65.2, 7, 6.8, 'WAVY W6E+', 0.7),
          chip('near', 26.4, 66.4, 1.7, 1.9, 'PM616', 0.5), chip('touch', -22.6, 40.7, 1.6, 1.5, 'PM946', 0.5), chip('uwb', 30.4, 62.8, 1.5, 1.6, 'PM616', 0.5), tin('sand', 25, 38.7, 2.6, 2.4, 0.9), tin('sand2', 28.4, 38.7, 2.6, 2.4, 0.9), tin('inductor', 10.9, 67.6, 3.2, 3, 1),
          { id: 'near_light', x: 10.6, y: 61.5, w: 6.6, h: 3, t: 1.1, finish: 'sensor_window', dot: false }, { id: 'near_hood', x: 7.4, y: 61.5, w: 0.4, h: 3, t: 1.3, finish: 'port_insert', dot: false, balls: false }, ...[[-29.7, 25.2], [-26.9, 25.2]].map(([x, y], i) => gold(`key_spring${i}`, x, y, 1.7, 0.9, 1)),
          gold('spring0', -30.8, 38.4, 0.9, 2.4), gold('spring1', 28.2, 69.4, 1.8, 1.4), gold('spring2', 28.4, 63.4, 1.2, 2.2), gold('spring3', 31, 57, 0.8, 2.8), gold('spring4', 31.2, 47.4, 0.8, 2.8), gold('spring5', 30.8, 37, 0.9, 2), gold('coax0', -14.6, 41.2, 1.7, 1.7, 0.7), gold('coax1', 30.6, 40.6, 1.7, 1.7, 0.7),
        ],
        coils: [[-1.4, 24.6], [-1.4, 27.4], [-1.4, 30.2], [-1.4, 33]].map(([x, y]) => ({ x, y, w: 1.5, h: 1.7, t: 0.72 })),
        cans: [
          can({ id: 'shield', slot: 'board_shield', t: 1.3, tape: [-0.6, -0.3, 22, 15.4, 'sticker_black', 0.05], pad: [-1.8, 0, 14.4, 11.6, 'foil_slate', 0.12], pits: [[12.6, 7]] }, [[-21.4, 21.7], [2, 21.7], [3, 22.8], [3, 30.8], [1.4, 32.8], [1.4, 37.2], [0.2, 38.4], [-14.8, 38.6], [-25, 38.6], [-26.2, 35.6], [-26.2, 29.4], [-25.2, 27.7], [-23.2, 26.4], [-23.2, 23.6]], true),
          can({ id: 'store', slot: 'board_shield', nr: 2, t: 1.25, pits: [[-3.4, -4], [-3.4, 4]] }, [[4, 21.7], [13.8, 21.7], [13.8, 32], [5.6, 32], [4, 30.4]], true),
          can({ id: 'modem', t: 1.25, pits: [[-4.4, -3.6]] }, [[4.6, 32.7], [13.2, 32.9], [13.2, 42.9], [3.8, 42.9], [3.8, 40], [2.4, 38.2], [2.4, 34.6]], true), can({ id: 'radio', t: 1.2, pits: [[3.8, -2.3]] }, [[14.7, 21.7], [17.6, 21.7], [18.8, 22.9], [22, 22.9], [23.2, 21.4], [24.4, 21.4], [24.4, 29], [14.7, 29]], true),
          { id: 'radio2', x: 17.8, y: 32.5, w: 6.4, h: 5, t: 1.15, pits: [[-2.2, -1.6]] }, { id: 'radio3', x: 18.3, y: 36.7, w: 5.4, h: 2.4, t: 1.05, pits: [[-1.9, 0]] },
          can({ id: 'front_end', t: 1.2, tape: [-1.7, 1, 4.4, 11.6, 'sticker_black'], pits: [[3.6, 7.1]] }, [[21.9, 30], [25.3, 29.8], [25.3, 20.3], [31.4, 20.3], [31.4, 30.4], [29.5, 32.8], [29.5, 37], [21.9, 37]], true),
          can({ id: 'wifi', t: 1.2, tape: [0.2, -1.3, 8.6, 4.8, 'sticker_black'], pits: [[4.6, 2.9]] }, [[14.4, 60.7], [21, 60.7], [21.2, 62.6], [22.6, 63.9], [24.8, 64], [24.8, 70], [21.6, 69.9], [20.4, 68.9], [12.9, 68.9], [12.9, 65.6], [14.4, 64]], true),
        ],
      },
    },
    wet: 'battery', wetSpots: [[-18.6, 25, 6, 0.3], [31.4, 38.6, 0.5, 2], [11.4, 24.6, 1, 1]], short: { side: 'front', x: 11.4, y: 25.6 }, scrape: [-6, 22, 6, 9],
  },
};
