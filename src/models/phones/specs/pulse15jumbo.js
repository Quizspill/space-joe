// Mango Pulse 15 Jumbo (names.companies.mango.devices.pulse15jumbo): the big sister of the Pulse 15. Same main board, camera set and front parts;
// body, battery, screen, loudspeaker, motor, port strip and screw lengths are its own. Same views and signs as in pulse15.js.
import { spec as small } from './pulse15.js';

const W = 77.8, H = 160.9, DX = (W - small.size.w) / 2, DY = (H - small.size.h) / 2, I = small.inside, B = small.board;
// Cameras stay in the top left corner, the board on the right edge, everything else at its nearest edge.
const X = (x, y) => (y > 62 && Math.abs(x) < 12 ? x : y > 30 ? x + (x < 1.8 ? -DX : x > 6 ? DX : DX * ((x - 1.8) / 2.1 - 1)) : x + DX * Math.max(-1, Math.min(1, x / 8)));
const xy = ([x, y, ...rest]) => [X(x, y), y + (y > -47.5 ? DY : -DY), ...rest], up = (o) => ({ ...o, y: o.y + DY });
const onBoard = (o) => ({ ...o, x: o.x + DX, y: o.y + DY }), boardXY = ([x, y, ...rest]) => [x + DX, y + DY, ...rest];
const corner = (o) => ({ ...o, x: o.x - DX, y: o.y + DY }), cornerXY = ([x, y, ...rest]) => [x - DX, y + DY, ...rest];
const face = (f) => ({ ...f, ...(f.keep && { keep: f.keep.map(([a, b, c, d]) => [a + DX, b + DY, c + DX, d + DY]) }), ...Object.fromEntries(['chips', 'coils', 'cans'].filter((k) => f[k]).map((k) => [k, f[k].map(onBoard)])) });
const screw = (id, z, list) => list.map(([x, y, mm]) => ({ id, part: id, x, y, mm, z, drive: 'PH000' }));

export const spec = {
  ...small, id: 'pulse15jumbo', size: { w: W, h: H, d: 7.8 }, corner: { r: 11, ramp: 0.35 },
  front: { ...small.front, cut: up(small.front.cut) }, back: { material: 'phone_pulse15jumbo_back' },
  camera: { ...small.camera, x: small.camera.x - DX, y: small.camera.y + DY, lenses: small.camera.lenses.map((l) => ({ ...l, x: l.x - DX })), extras: Object.fromEntries(Object.entries(small.camera.extras).map(([k, v]) => [k, { ...v, x: v.x - DX }])) },
  sides: { ...small.sides, sim: up(small.sides.sim), buttons: small.sides.buttons.map(up), bands: { ...small.sides.bands, left: [-57 - DY, 57 + DY], right: [-57 - DY, 57 + DY] } },
  screenMaterial: 'phone_pulse15jumbo_screen', batteryMaterial: 'phone_pulse15jumbo_battery',

  inside: {
    ...I, plateHoles: [...I.plateHoles.slice(0, 2).map(boardXY), ...I.plateHoles.slice(2).map(xy)],
    lid: { films: [[-23.1, 38.1, 15, 11], [-4.1, 38.6, 9, 15], [0, -44, 58, 27, 2], [15, -66.6, 28, 12], [-18, -66.6, 22, 12]], leads: [{ w: 3.4, pts: I.lid.leads[0].pts.map((p, i, all) => (i < 1 ? cornerXY(p) : i === all.length - 1 ? p : [p[0], p[1] + DY * (p[1] - 15) / 43, p[2]])) }], hooks: I.lid.hooks.map(([x, y, a]) => [x + Math.sign(x) * DX, y, a]) },
    battery: {
      ...I.battery, outline: [[-34.1, -57.6], [17.1, -57.6], [17.1, 40.65], [-34.1, 40.65]], belly: [-8.5, -8], bellyR: [17, 34],
      strips: [[-22, -7, 11, 88, -22, 40.65, 90], [4.4, -7, 11, 88, 4.4, 40.65, 90]], guard: [-13, 42.35, 0, 26], tape: [[-22, 39.2, 14, 2.4], [4.4, 39.2, 14, 2.4], [-8.5, -56.4, 46, 2]],
    },
    cameras: I.cameras.map(corner), cameraPlate: { ...I.cameraPlate, outline: I.cameraPlate.outline.map(cornerXY), field: cornerXY(I.cameraPlate.field) }, cameraBars: I.cameraBars.map(cornerXY),
    frontCamera: { ...up(I.frontCamera), modules: I.frontCamera.modules.map(up) },
    speakers: [
      { ...I.speakers[0], outline: I.speakers[0].outline.map(boardXY), mouth: boardXY(I.speakers[0].mouth), vent: boardXY(I.speakers[0].vent) },
      { ...I.speakers[1], print: 'MSP-15J', label: [-23, -68.6, 10, 6], outline: [[-35.1, -71, 3], [-29, -77.1, 3], [-10.2, -77.1], [-10.2, -68.2], [19.4, -68.2], [19.4, -61], [-35.1, -61]], mouth: [-15.2, -77.2, 10.4, 1.1], vent: [4, -64.6], contacts: [[-11.8, -73], [-11.8, -71]] },
    ],
    motor: { ...I.motor, print: 'MVB-15J', x: 26.7, y: -50, w: 14.6, h: 14 }, flash: corner(I.flash), simReader: onBoard(I.simReader),
    portFlex: {
      z: -1.78, outline: [[-9.4, -76.4], [30.6, -76.4], [30.6, -69.8], [25.4, -69.8], [25.4, -59.4], [21, -59.4], [21, -69.8], [-9.4, -69.8]], plates: [[0, -72.25, 10.4, 4.2], [16.6, -73, 10, 5]], mics: [[15.6, -73], [24.6, -73]],
      tiny: [[22, -67.6, 90], [22.8, -67.6, 90], [23.6, -67.6, 90], [24.4, -67.6, 90], [27.8, -71.6, 90], [28.6, -71.6, 90], [27.8, -73.6, 90], [28.6, -73.6, 90]], sockets: [{ joint: 'vibration_motor', x: 23.2, y: -63, n: 8, z: -1.62 }],
    },
    buttonStrips: I.buttonStrips.map((s) => ({ ...s, from: s.from + DY, to: s.to + DY, at: s.at.map((y) => y + DY) })),
    fingers: I.fingers.map(([x, y, a]) => (a ? [x - DX, y, a] : [x + Math.sign(x) * DX, y + Math.sign(y) * DY, a])), antennas: I.antennas.map(([x, y, ...r]) => [x + DX, y + Math.sign(y) * DY, ...r]),
    cables: I.cables.map((c) => ({
      ...c, pts: { // the ones that end somewhere else than on the small phone
        port: [[27.6, -71.6, -1.56], [29.2, -67.6, -1.5], [29.6, -60, -1.46], [29.6, -43, -1.4], [29.4, -42, -0.6], [29, -40.8, 1.2], [28.2, -39, 2.36], [25.9, -31, 2.42], [25.7, -22, 2.36], [25.7, -19, 1.9]],
        coil: [[14, 9, 2.4], [20.4, 17, 2.4], [22.1, 23, 2.25], [22.1, 25.35, 1.9]], vibration_motor: [[23.2, -56.6, -0.9], [23.2, -60.4, -0.76]],
      }[c.joint] ?? c.pts.map(['earpiece', 'buttons_left', 'light_sensor'].includes(c.joint) ? boardXY : xy),
    })),
    covers: I.covers.map((c) => ({ ...c, outline: c.outline.map(boardXY), ...(c.ridges && { ridges: c.ridges.map(boardXY) }), ...(c.foam && { foam: c.foam.map(boardXY) }) })),
    screws: [
      ...I.screws.filter((s) => !['loudspeaker', 'vibration_motor', 'port'].includes(s.id)).map((s) => ({ ...(s.id === 'rear_camera' ? { ...corner(s), mm: 2.2 } : onBoard(s)), ...(s.id === 'earpiece' && { mm: 1.6 }) })),
      ...screw('loudspeaker', 0.9, [[-31, -59.4, 2], [12, -59.4, 2], [-34.2, -74, 1.6], [-8.6, -69, 1.6]]), ...screw('vibration_motor', 0.9, [[20.2, -41.4, 1.4], [33.4, -41.4, 1.9], [19.3, -58.4, 1.9], [33.4, -58.4, 2.1]]),
      ...I.screws.filter((s) => s.id === 'port').map((s) => ({ ...s, y: s.y - DY })),
    ],
    screen: {
      ...I.screen, sheet: I.screen.sheet.map(xy), driver: { ...I.screen.driver, y: I.screen.driver.y - DY }, hooks: I.screen.hooks.map(([x, y, a]) => [x + Math.sign(x) * DX, y, a]), pads: I.screen.pads.map(([x, y]) => [x + Math.sign(x) * DX, y + Math.sign(y) * (Math.abs(y) > 50 ? DY : 0)]), sensor: { x: I.screen.sensor.x - DX, y: I.screen.sensor.y + DY },
    },
  },

  board: {
    ...B, outline: B.outline.map(boardXY), holes: B.holes.map(onBoard), sockets: B.sockets.map(onBoard), faces: Object.fromEntries(Object.entries(B.faces).map(([k, f]) => [k, face(f)])),
    wetSpots: B.wetSpots.map(boardXY), short: onBoard(B.short), scrape: boardXY(B.scrape),
  },
};
