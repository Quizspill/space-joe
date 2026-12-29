// node src/models/tools/charger.check.mjs
import assert from 'node:assert/strict';
import { checkModel, near, size } from './check-model.mjs';
import { buildCharger, buildUsbPlug, usbCablePoints, buildUsbCable } from './charger.js';
import { CHARGER, USB, USB_CABLE, PLUG_FOR } from './charger.parts.js';
import { bluetoothSpeakers } from '../../data/devices/bluetooth-speakers.js';

const c = checkModel(buildCharger(), { unit: ['charger_print'] });
near(size(c.boxes.charger_body), CHARGER.size, 0.05, 'brick');
for (const [kind, u] of Object.entries(USB)) {
  const p = checkModel(buildUsbPlug(kind));
  near([p.total.lo[1], p.total.hi[1]], [-u.shellMm, u.cable.point[1] * 1000], 0.05, `${kind} length`);
  near([size(p.boxes[`usb_${kind}_shell`])[0]], [u.shellSize[0]], 0.05, `${kind} shell width`);
}
for (const s of Object.values(bluetoothSpeakers)) if (s.chargePort) assert(USB[PLUG_FOR[s.chargePort]], `no plug for ${s.chargePort}`);
const ends = { from: [0, 0.007, 0.03], fromDir: [0, 0, 1], to: [0.25, 0.004, 0.1], toDir: [0, 0, 1] };
let line = usbCablePoints(ends, { floor: 0 });
for (let i = 0; i < 40; i++) { ends.to[0] -= 0.002; ends.to[1] += 0.002; line = usbCablePoints(ends, { floor: 0, previous: line }); }
const length = line.slice(1).reduce((s, p, i) => s + Math.hypot(...p.map((v, k) => v - line[i][k])), 0) * 1000;
assert(Math.abs(length - USB_CABLE.lengthMm) < USB_CABLE.lengthMm * 0.03, `cable length ${length}`); assert(line.every((p) => p[1] > 0.001));
checkModel(buildUsbCable(line)); checkModel(buildUsbCable(line, true));
console.log('OK');
