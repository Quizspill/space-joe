// Fits the insides of a phone that opens from the back into a sister body of another size: cameras stay in the top left corner, the board and its covers
// on the right edge at the top, everything else at its nearest edge; cables stretch in between. Signs and views as in specs/pulse15.js. Millimetres.
export function resize(small, W, H) {
  const DX = (W - small.size.w) / 2, DY = (H - small.size.h) / 2, I = small.inside, B = small.board, [S0, S1] = I.split ?? [1.8, 6]; // split: where the camera side ends and the board side starts
  const X = (x, y) => (y > 62 && Math.abs(x) < 12 ? x : y > 30 ? x + (x < S0 ? -DX : x > S1 ? DX : DX * ((x - S0) / (S1 - S0) * 2 - 1)) : x + DX * Math.max(-1, Math.min(1, x / 8)));
  const xy = ([x, y, ...rest]) => [X(x, y), y + (y > -47.5 ? DY : -DY), ...rest], up = (o) => ({ ...o, y: o.y + DY }), edge = ([x, y, ...rest]) => [x + Math.sign(x) * DX, y + Math.sign(y) * DY, ...rest];
  const onBoard = (o) => ({ ...o, x: o.x + DX, y: o.y + DY }), boardXY = ([x, y, ...rest]) => [x + DX, y + DY, ...rest];
  const corner = (o) => ({ ...o, x: o.x - DX, y: o.y + DY }), cornerXY = ([x, y, ...rest]) => [x - DX, y + DY, ...rest], low = (y) => y - DY;
  const face = (f) => ({ ...f, ...(f.keep && { keep: f.keep.map(([a, b, c, d]) => [a + DX, b + DY, c + DX, d + DY]) }), ...Object.fromEntries(['chips', 'coils', 'cans'].filter((k) => f[k]).map((k) => [k, f[k].map(onBoard)])) });
  const lead = (p, i, all) => (i < 1 ? cornerXY(p) : i === all.length - 1 ? p : [p[0], p[1] + DY * (p[1] - 15) / 43, p[2]]), bands = small.sides.bands, long = [bands.left[0] - DY, bands.left[1] + DY];
  const cable = (c) => c.pts.map((p, i, all) => (c.joint === 'coil' && !i ? p : c.joint === 'vibration_motor' ? [X(p[0], p[1]), p[1] - DY, p[2]] : ['earpiece', 'buttons_left', 'light_sensor'].includes(c.joint) ? boardXY(p) : xy(p)));
  const spec = {
    ...small, size: { ...small.size, w: W, h: H }, front: { ...small.front, cut: up(small.front.cut) },
    camera: { ...small.camera, x: small.camera.x - DX, y: small.camera.y + DY, lenses: small.camera.lenses.map((l) => ({ ...l, x: l.x - DX })), extras: Object.fromEntries(Object.entries(small.camera.extras).map(([k, v]) => [k, { ...v, x: v.x - DX }])) },
    sides: { ...small.sides, sim: small.sides.sim && up(small.sides.sim), buttons: small.sides.buttons.map(up), bands: { ...bands, left: long, right: long } },
    inside: {
      ...I, plateHoles: [...I.plateHoles.slice(0, 2).map(boardXY), ...I.plateHoles.slice(2).map(xy)],
      lid: { films: I.lid.films.map(xy), leads: I.lid.leads.map((l) => ({ ...l, pts: l.pts.map(lead) })), hooks: I.lid.hooks.map(([x, y, a]) => [x + Math.sign(x) * DX, y, a]) },
      battery: {
        ...I.battery, outline: I.battery.outline.map(edge), strips: I.battery.strips.map(([x, y, w, h, u, v, a]) => [x, y, w, h + 2 * DY, u, v + DY, a]),
        guard: [I.battery.guard[0], I.battery.guard[1] + DY, ...I.battery.guard.slice(2)], tape: I.battery.tape.map(([x, y, ...r]) => [x, y + Math.sign(y) * DY, ...r]),
      },
      cameras: I.cameras.map(corner), cameraPlate: { ...I.cameraPlate, outline: I.cameraPlate.outline.map(cornerXY), field: cornerXY(I.cameraPlate.field) }, cameraBars: I.cameraBars.map(cornerXY),
      frontCamera: { ...up(I.frontCamera), modules: I.frontCamera.modules.map(up) },
      speakers: I.speakers.map((s) => ({ ...s, outline: s.outline.map(s.slot === 'earpiece' ? boardXY : xy), mouth: s.slot === 'earpiece' ? boardXY(s.mouth) : [s.mouth[0], low(s.mouth[1]), ...s.mouth.slice(2)], vent: s.slot === 'earpiece' ? boardXY(s.vent) : xy(s.vent), contacts: s.contacts.map(xy), ...(s.label && { label: xy(s.label) }) })),
      motor: { ...I.motor, x: I.motor.x + DX, y: low(I.motor.y) }, flash: corner(I.flash), simReader: I.simReader && onBoard(I.simReader), depthSensor: I.depthSensor && corner(I.depthSensor),
      portFlex: { ...I.portFlex, ...Object.fromEntries(['outline', 'plates', 'mics', 'tiny'].map((k) => [k, I.portFlex[k].map(([x, y, ...r]) => [X(x, y), low(y), ...r])])), sockets: I.portFlex.sockets.map((s) => ({ ...s, x: X(s.x, s.y), y: low(s.y) })) },
      buttonStrips: I.buttonStrips.map((s) => ({ ...s, from: s.from + DY, to: s.to + DY, at: s.at.map((y) => y + DY) })),
      fingers: I.fingers.map(([x, y, a]) => (a ? [x + Math.sign(x) * DX, y, a] : edge([x, y, a]))), antennas: I.antennas.map(edge), cables: I.cables.map((c) => ({ ...c, pts: cable(c) })),
      covers: I.covers.map((c) => ({ ...c, outline: c.outline.map(boardXY), ...(c.ridges && { ridges: c.ridges.map(boardXY) }), ...(c.foam && { foam: c.foam.map(boardXY) }) })),
      screws: I.screws.map((s) => (s.id === 'rear_camera' ? corner(s) : s.id === 'port' ? { ...s, y: low(s.y) } : ['loudspeaker', 'vibration_motor'].includes(s.id) ? { ...s, x: s.x + Math.sign(s.x) * DX, y: low(s.y) } : onBoard(s))),
      screen: {
        ...I.screen, sheet: I.screen.sheet.map(edge), driver: { ...I.screen.driver, y: low(I.screen.driver.y) }, hooks: I.screen.hooks.map(([x, y, a]) => [x + Math.sign(x) * DX, y, a]),
        pads: I.screen.pads.map(([x, y]) => [x + Math.sign(x) * DX, y + Math.sign(y) * (Math.abs(y) > 50 ? DY : 0)]), sensor: { x: I.screen.sensor.x - DX, y: I.screen.sensor.y + DY },
      },
    },
    board: {
      ...B, outline: B.outline.map(boardXY), holes: B.holes.map(onBoard), sockets: B.sockets.map(onBoard), faces: Object.fromEntries(Object.entries(B.faces).map(([k, f]) => [k, face(f)])),
      wetSpots: B.wetSpots.map(boardXY), short: onBoard(B.short), scrape: boardXY(B.scrape),
    },
  };
  return { spec, cables: (own) => spec.inside.cables.map((c) => ({ ...c, pts: own[c.joint] ?? c.pts })) };
}
/** Screws of one part in its own lengths: list = [[x, y, mm], ...]; or only new lengths, in the order of the sister phone's list. */
export const screwsOf = (id, z, list) => list.map(([x, y, mm]) => ({ id, part: id, x, y, mm, z, drive: 'PH000' }));
export const lengths = (screws, mm) => { const n = {}; return screws.map((s) => ({ ...s, mm: mm[s.id]?.[n[s.id] = (n[s.id] ?? -1) + 1] ?? s.mm })); };
