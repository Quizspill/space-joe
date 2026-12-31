// Wires between two parts. While both ends lie as built the finished wire model is shown. Once they move apart, plain round wires are
// drawn between the two ends instead: a model made for one shape smears into flat blades when it is pulled into another.
import * as THREE from 'three';

/** 0 at the start of the line of points, 1 at its end: how far along the point nearest to p lies. */
export function shareAlong(line, p) {
  const lengths = line.slice(1).map((b, i) => Math.hypot(...b.map((v, k) => v - line[i][k]))), total = lengths.reduce((a, b) => a + b, 0);
  let best = Infinity, share = 0, before = 0;
  lengths.forEach((length, i) => {
    const a = line[i], d = line[i + 1].map((v, k) => v - a[k]);
    const t = Math.min(1, Math.max(0, d.reduce((sum, v, k) => sum + v * (p[k] - a[k]), 0) / (length * length || 1))), far = Math.hypot(...d.map((v, k) => a[k] + v * t - p[k]));
    if (far < best) { best = far; share = (before + t * length) / total; }
    before += length;
  });
  return share;
}

const RADIUS = 0.0007, STEPS = 24; // START VALUES: a thin insulated wire, in metres

/**
 * meshes: the wire model at rest. lines: the path of every wire in it, in the same unit as the mesh.
 * Returns bend(from, to, rim, dt) with { pos, turn } of the two ends. rim = { top, floor }: the wires go over `top` and never under `floor`.
 */
export function bendable(meshes, lines) {
  if (typeof lines[0][0] === 'number') lines = [lines];
  const kept = meshes.map((mesh) => {
    const { position, normal } = mesh.geometry.attributes, rest = position.array.slice(), up = normal.array.slice(), share = new Float32Array(position.count);
    for (let i = 0; i < position.count; i++) share[i] = shareAlong(lines[0], [rest[i * 3], rest[i * 3 + 1], rest[i * 3 + 2]]);
    mesh.frustumCulled = false;
    return { mesh, rest, up, share };
  });
  // the colours of the insulation: what most of the model is made of
  const bulk = new Map();
  for (const { mesh, share } of kept) bulk.set(mesh.material, (bulk.get(mesh.material) ?? 0) + share.length);
  const colours = [...bulk].sort((x, y) => y[1] - x[1]).map(([material]) => material);
  const drawn = lines.map((line, i) => {
    const mesh = new THREE.Mesh(new THREE.BufferGeometry(), colours[i % colours.length]);
    mesh.visible = mesh.frustumCulled = false;
    if (meshes[0].userData) Object.assign(mesh.userData, meshes[0].userData); // the mouse finds it as the same wire
    meshes[0].parent?.add(mesh);
    return mesh;
  });
  const a = new THREE.Vector3(), b = new THREE.Vector3(), swing = new THREE.Vector3(), speed = new THREE.Vector3(), mid = new THREE.Vector3(), was = new THREE.Vector3();
  let last = '';
  return (from, to, rim, dt = 0) => {
    const apart = !!rim && from.pos.distanceTo(to.pos) + 0.02 * from.turn.angleTo(to.turn) > 0.002;
    // the middle lags behind when the ends move, and swings on a damped spring
    mid.addVectors(from.pos, to.pos).multiplyScalar(0.5);
    if (apart && dt > 0 && was.lengthSq()) {
      const step = Math.min(dt, 1 / 30);
      swing.addScaledVector(was.sub(mid), 0.6).clampLength(0, 0.02);
      speed.addScaledVector(swing, -220 * step).multiplyScalar(Math.exp(-9 * step));
      swing.addScaledVector(speed, step);
      if (swing.lengthSq() < 1e-8 && speed.lengthSq() < 1e-6) swing.set(0, 0, 0), speed.set(0, 0, 0);
    } else swing.set(0, 0, 0), speed.set(0, 0, 0);
    was.copy(mid);
    const key = [from, to].flatMap((e) => [...e.pos.toArray(), ...e.turn.toArray()]).concat(apart, ...swing.toArray()).map((v) => +v).map((v) => v.toFixed(5)).join();
    if (key === last) return;
    last = key;
    for (const mesh of meshes) mesh.visible = !apart;
    drawn.forEach((mesh, i) => {
      mesh.visible = apart;
      if (!apart) return;
      const line = lines[i], start = new THREE.Vector3(...line[0]).applyQuaternion(from.turn).add(from.pos), end = new THREE.Vector3(...line.at(-1)).applyQuaternion(to.turn).add(to.pos);
      const gap = start.distanceTo(end), points = [0, 0.2, 0.5, 0.8, 1].map((t) => {
        const p = start.clone().lerp(end, t), bow = Math.sin(Math.PI * t);
        p.y += bow ** 0.5 * Math.max(0, rim.top - p.y) - bow * Math.min(0.006, gap * 0.08); // over the rim, with a little hang
        p.addScaledVector(swing, bow);
        p.y = Math.max(rim.floor, p.y);
        return p;
      });
      mesh.geometry.dispose();
      mesh.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), STEPS, RADIUS, 6);
    });
    if (apart) return;
    for (const { mesh, rest, up, share } of kept) {
      const { position, normal } = mesh.geometry.attributes;
      for (let i = 0; i < share.length; i++) {
        a.fromArray(rest, i * 3).applyQuaternion(from.turn).add(from.pos);
        a.lerp(b.fromArray(rest, i * 3).applyQuaternion(to.turn).add(to.pos), share[i]).toArray(position.array, i * 3);
        a.fromArray(up, i * 3).applyQuaternion(from.turn);
        a.lerp(b.fromArray(up, i * 3).applyQuaternion(to.turn), share[i]).normalize().toArray(normal.array, i * 3);
      }
      position.needsUpdate = normal.needsUpdate = true;
      mesh.geometry.computeBoundingSphere(); // the mouse finds it by this,
      mesh.geometry.boundingBox = null; // and an old box would hide it from the mouse
    }
  };
}
