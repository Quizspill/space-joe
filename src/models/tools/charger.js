// Phone charger brick, USB plugs and cable. Data: charger.parts.js
import { Mesh, roundRect, move, circle, offset } from '../geometry.js';
import { BASIS, at, rounded, solid, lathe, tube, relaxCable, smoothLine } from './shapes.js';
import { CHARGER, USB, USB_CABLE } from './charger.parts.js';

const mm = (p) => p.map((v) => v * 1000);
const DOWN = BASIS.down; // plugs: local x = X, local y = +Z, local z = -Y (the way the plug goes in)

export function buildCharger() {
  const [W, H, D] = CHARGER.size, [, sy] = mm(CHARGER.socket.point), hole = move(roundRect(12.6, 5.1, 0.5, 4), 0, sy), e = 0.35;
  const body = solid(new Mesh(), roundRect(W, H, 6, 14, 0.3), [[-0.8, 0], [0, 0, 0.7], [0, 5.6, 0.25], [-0.35, 5.8, 0.15], [-0.35, 6.3, 0.15], [0, 6.5, 0.25], [-0.5, D, 2.6], [-3.2, D]], { holes: [offset(hole, e)], round: 7 });
  body.setBasis([0, 0, D]).pocket(hole, e, 13);
  // inside the socket: folded steel lining, plastic tongue on the lower half, four gold contacts on its upper side
  const lining = new Mesh().setBasis([0, 0, D - 12.8]), o = move(roundRect(12.55, 5.05, 0.5, 4), 0, sy);
  const wall = rounded([[-0.3, 0], [0, 0], [0, 12.2], [-0.3, 12.2]], { closed: true }); wall.push(wall[0]);
  lining.loft(o, { pts: wall.map((p) => ({ d: p.x, z: p.y, nd: p.nx, nz: p.ny })) });
  const tongue = new Mesh().setBasis([0, sy - 0.95, D - 12.9]).slab(roundRect(10.6, 1.7, 0.2, 2), 0, 11.4, 0.2);
  const pins = new Mesh();
  for (const x of [-3.5, -1, 1, 3.5]) pins.setBasis([x, sy - 0.05, D - 6.4], [1, 0, 0], [0, 0, -1], [0, 1, 0]).slab(roundRect(1.1, 7.6, 0.2, 2), -0.1, 0.09, 0.05);
  const prongs = new Mesh();
  for (const x of [-6.35, 6.35]) prongs.setBasis([x, 6, 0], [0, 1, 0], [0, 0, 1], [1, 0, 0]).slab(move(roundRect(6.35, 18.4, 1.2, 8), 0, -7.8), -0.75, 0.75, 0.25, { holes: [move(circle(1.6, 24), 0, -13.4)] });
  const print = new Mesh().setBasis(...at(BASIS.back, [0, -10.5, 0])).slab(roundRect(22, 13, 0.4, 4), -0.1, 0.03, 0.01, { seg: 1, uv: (x, y) => [x / 22 + 0.5, y / 13 + 0.5] });
  return { name: 'Phone charger', parts: [body.setBasis().part('charger_body', 'pc_white'), lining.setBasis().part('charger_socket', 'usb_shell'), tongue.setBasis().part('charger_tongue', 'usb_tongue'), pins.setBasis().part('charger_contacts', 'contact_gold'), prongs.setBasis().part('charger_prongs', 'brass_nickel'), print.setBasis().part('charger_print', 'charger_print')] };
}

const MICRO = [[-3.425, 0.9, 0.3], [-3.425, -0.1, 0.45], [-2.65, -0.9, 0.4], [2.65, -0.9, 0.4], [3.425, -0.1, 0.45], [3.425, 0.9, 0.3]];
const SHELL = {
  a: { outline: () => roundRect(12, 4.5, 0.45, 6), wall: 0.3, seam: true },
  micro: { outline: () => rounded(MICRO, { closed: true, seg: 6 }), wall: 0.22 },
  c: { outline: () => roundRect(8.25, 2.4, 1.18, 12), wall: 0.3 },
};
export function buildUsbPlug(kind) {
  const u = USB[kind], s = SHELL[kind], L = u?.shellMm;
  if (!u) throw new Error(`unknown USB plug ${kind}`);
  const [bw, bt, bl] = u.bodyMm, o = s.outline(), w = s.wall, parts = [];
  // hollow steel shell, open at the mouth
  const shell = new Mesh().setBasis(...DOWN), prof = rounded([[-w, -0.8], [0, -0.8], [0, L, w * 0.45], [-w, L, w * 0.45]], { closed: true, seg: 4 }); prof.push(prof[0]);
  shell.loft(o, { pts: prof.map((p) => ({ d: p.x, z: p.y, nd: p.nx, nz: p.ny })) });
  const inner = new Mesh().setBasis(...DOWN), gold = new Mesh(), face = offset(o, -w - 0.02);
  if (kind === 'a') { // tongue fills the lower half (towards -Z), contacts on top of it; two square windows as dark recess plates
    inner.slab(move(roundRect(11.3, 1.95, 0.15, 2), 0, -0.92), -0.7, L - 0.5, 0.15);
    for (const [x, l] of [[-3.5, 8.4], [-1, 7.4], [1, 7.4], [3.5, 8.4]]) gold.setBasis([x, -L + 0.9 + l / 2, 0.05], [1, 0, 0], [0, 1, 0], [0, 0, 1]).slab(roundRect(1.2, l, 0.2, 2), -0.1, 0.07, 0.04);
    for (const side of [1, -1]) for (const x of [-2.9, 2.9]) inner.setBasis([x, -6.6, side * 2.25], [side, 0, 0], [0, 1, 0], [0, 0, side]).slab(roundRect(2.4, 2.5, 0.2, 2), -0.1, 0.015, 0.005, { seg: 1 });
  } else {
    inner.slab(face, -0.7, kind === 'micro' ? 1.2 : 1.0, 0.03);
    if (kind === 'micro') {
      inner.slab(move(roundRect(4.6, 0.42, 0.12, 2), 0, -0.4), 1, L - 0.6, 0.1);
      for (let i = 0; i < 5; i++) gold.setBasis([(i - 2) * 0.65, -L + 2.7, -0.19], [1, 0, 0], [0, 1, 0], [0, 0, 1]).slab(roundRect(0.34, 3.6, 0.08, 2), -0.05, 0.08, 0.03);
      for (const x of [-2, 2]) shell.setBasis([x, -3.3, 0.88], [1, 0, 0], [0, 0, 1], [0, -1, 0]).slab(rounded([[-0.4, -0.15, 0.05], [0.4, -0.15, 0.05], [0.3, 0.42, 0.12], [-0.3, 0.42, 0.12]], { closed: true, seg: 3 }), -0.55, 0.55, 0.03); // the two latch hooks, on the wide side like the windows of the socket
    } else for (const side of [1, -1]) {
      inner.slab(move(roundRect(6.6, 0.34, 0.1, 2), 0, side * 0.72), 0.8, L - 0.5, 0.08);
      for (let i = 0; i < 12; i++) gold.setBasis([(i - 5.5) * 0.5, -L + 2.9, side * 0.56], [-side, 0, 0], [0, 1, 0], [0, 0, -side]).slab(roundRect(0.26, 4, 0.06, 2), -0.05, 0.08, 0.03);
    }
  }
  if (s.seam) shell.setBasis([0, -L / 2 + 0.5, -2.25], [-1, 0, 0], [0, 1, 0], [0, 0, -1]).slab(roundRect(0.24, L - 2, 0.05, 2), -0.1, 0.05, 0.02, { seg: 1 });
  parts.push(shell.setBasis().part(`usb_${kind}_shell`, 'usb_shell'), inner.setBasis().part(`usb_${kind}_insert`, 'usb_tongue'), gold.setBasis().part(`usb_${kind}_contacts`, 'contact_gold'));
  // moulded grip with a thumb rest, then a ribbed strain relief
  const body = solid(new Mesh().setBasis(...BASIS.up), roundRect(bw, bt, Math.min(bw, bt) * 0.36, 12, 0.3), [[-0.6, 0], [0, 0, 0.6], [0, bl * 0.3, 8], [-0.45, bl * 0.55, 8], [0, bl * 0.8, 8], [-0.1, bl - 0.2, 1.3], [-1.6, bl]], { round: 6 });
  const end = mm(u.cable.point)[1], relief = [[0, bl - 1], [2.75, bl - 1], [2.75, bl + 0.6, 0.3]], n = 4, step = (end - bl - 1) / n;
  for (let i = 0; i < n; i++) { const y = bl + 0.8 + i * step, r = 2.7 - i * 0.16; relief.push([r - 0.55, y, 0.12], [r - 0.55, y + step * 0.35, 0.12], [r, y + step * 0.45, 0.2], [r - 0.05, y + step * 0.98, 0.2]); }
  lathe(body.setBasis(...BASIS.up), [...relief, [USB_CABLE.radiusMm, end], [0, end]], { seg: 36, round: 3 });
  parts.push(body.setBasis().part(`usb_${kind}_body`, 'pc_white'));
  return { name: `${u.name} plug`, parts };
}

// Cable between two plugs, scene points in METRES. Same use as leadPoints and buildLead in multimeter.js: pass the last
// points back as `previous` while an end is being carried.
export const usbCablePoints = (ends, { floor = -Infinity, previous = null } = {}) => relaxCable(previous, ends, { length: USB_CABLE.lengthMm / 1000, radius: USB_CABLE.radiusMm / 1000, floor, iterations: previous ? 8 : 500 });
export const buildUsbCable = (points, light = false) => ({ name: 'USB cable', parts: [tube(new Mesh(), smoothLine(points.map(mm), light ? 1 : 4), USB_CABLE.radiusMm, light ? 6 : 14).part('usb_cable', 'tpe_white')] });
