// Do shell and insides fit together? node src/models/speakers/fit.check.mjs
// Compares the shell's `mounts` and screws with the insides' numbers, and shoots a line out of every switch and port at the real shell.
import assert from 'node:assert/strict';
import { toModel } from './check-speaker.mjs';

const sub = (a, b) => a.map((v, k) => v - b[k]), dot = (a, b) => a.reduce((s, v, k) => s + v * b[k], 0), len = (a) => Math.hypot(...a);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const PORT = { charge_port: 'charge_port', aux_jack: 'audio_jack', card_slot: 'card_slot' };
const switchOf = (name, mounts) => { const id = `switch_${name.toLowerCase().replace('/pause', '').replace(' ', '_')}`; return mounts[id] ? id : 'switch_cap'; };
const triangles = (parts) => parts.flatMap((p) => { const v = Array.from({ length: p.positions.length / 3 }, (_, i) => toModel(p, i)); return Array.from({ length: p.indices.length / 3 }, (_, i) => [p.name, ...[0, 1, 2].map((k) => v[p.indices[3 * i + k]])]); });
// nearest thing in front of a point: { name, d } in mm
function ahead(tris, from, dir) {
  let best = { name: 'nothing', d: Infinity };
  for (const [name, a, b, c] of tris) {
    const e = sub(b, a), f = sub(c, a), h = cross(dir, f), det = dot(e, h); if (Math.abs(det) < 1e-9) continue;
    const s = sub(from, a), u = dot(s, h) / det, q = cross(s, e), v = dot(dir, q) / det, d = dot(f, q) / det;
    if (u >= 0 && v >= 0 && u + v <= 1 && d > -1 && d < best.d) best = { name, d }; // from 1 mm behind, so a pin inside the switch is found too
  }
  return best;
}

let wrong = 0;
for (const [id, build, buttons, lid] of [['squareLoop', 'SquareLoop', /./], ['nibble2', 'Nibble2', /./, /^port_flap/], ['loudbarPint', 'LoudbarPint', /^button_rubber/], ['bigPuck', 'BigPuck', /^rubber_band/, /^port_tab/]]) {
  const file = await import(`./${id}.parts.js`), shell = Array.isArray(file.parts) ? file : file.parts, M = shell.mounts, inner = await import(`../boards/${id}.parts.js`), bad = [];
  const model = (await import(`./${id}.js`))[`build${build}`](), tris = triangles(model.parts), solid = lid ? tris.filter(([n]) => !lid.test(n)) : tris;
  // aside = how far off its place, seen from the front; off = how far in front of or behind it
  const place = (what, p, key, off = 0.6, side = 0.3) => {
    const m = M[key]; if (!m) return bad.push(`${what}: the shell has no mount ${key}`);
    const d = sub(p, m.at), n = m.normal, along = dot(d, n) / len(n), aside = Math.sqrt(Math.max(0, dot(d, d) - along ** 2));
    if (aside > side || Math.abs(along) > off) bad.push(`${what} is ${aside.toFixed(2)} mm aside and ${along.toFixed(2)} mm along from ${key}`);
  };
  for (const p of inner.ports) {
    place(p.name, p.mouth, PORT[p.name]);
    const hit = ahead(solid, p.mouth.map((v, k) => v + p.out[k] * 1.01), p.out); if (hit.d < 15) bad.push(`${p.name} is blocked by ${hit.name}`);
  }
  for (const s of inner.switches) {
    const key = switchOf(s.name, M); place(s.name, s.position, key, key === 'switch_cap' ? 4 : 0.1);
    if (key === 'switch_cap') continue; // a loose cap of the insides sits between
    const dir = s.push.map((v) => -v), hit = ahead(tris, s.position.map((v, k) => v + (1 - Math.abs(dir[k])) * 0.07), dir);
    if (!buttons.test(hit.name) || hit.d < 0.02 || hit.d > 0.7) bad.push(`switch ${s.name}: ${hit.name} is ${hit.d.toFixed(2)} mm in front of it`);
  }
  for (const l of inner.lights) { const near = Object.keys(M).filter((k) => k.startsWith('status_led')).sort((a, b) => len(sub(l.position, M[a].at)) - len(sub(l.position, M[b].at)))[0]; place(l.name, l.position, near, 3, 1.1); /* a light window is 1.3 mm in radius at its inner end */ }
  const lugs = M.driver_wires ? M.driver_wires.at : [M.driver_wires_plus.at, M.driver_wires_minus.at];
  const joints = inner.solder.filter((s) => s.joint === 'driver' && lugs.some((q) => len(sub(q, s.position)) < 0.7)); if (joints.length !== 2) bad.push(`${joints.length} of 2 driver wires end at the lugs`);
  const mine = shell.screws.filter((s) => /^screw_(board|buttons)/.test(s.name));
  for (const h of inner.screws) if (!mine.some((s) => { const d = sub(s.at ?? s.position, h.position), a = dot(d, h.out); return Math.abs(a) < 1.6 && Math.sqrt(Math.max(0, dot(d, d) - a * a)) < 0.1; })) bad.push(`no screw of the shell for board hole ${h.name}`);
  if (mine.length !== inner.screws.length) bad.push(`${mine.length} board screws for ${inner.screws.length} holes`);
  wrong += bad.length;
  console.log(`${id}: ${inner.ports.length} ports, ${inner.switches.length} switches, ${inner.lights.length} lights, ${inner.screws.length} screw holes, driver wires: ${bad.length ? `\n  ${bad.join('\n  ')}` : 'fit'}`);
}
assert.equal(wrong, 0, `${wrong} places do not fit`);
