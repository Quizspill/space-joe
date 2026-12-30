// Wires between two parts that move apart: the finished wire model is bent, every vertex going along with the end it is nearest to.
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

/** meshes: the wire at rest. line: its path in the same unit as the mesh. Returns bend(from, to) with { pos, turn } of the two ends. */
export function bendable(meshes, line) {
  const kept = meshes.map((mesh) => {
    const { position, normal } = mesh.geometry.attributes, rest = position.array.slice(), up = normal.array.slice(), share = new Float32Array(position.count);
    for (let i = 0; i < position.count; i++) { const t = shareAlong(line, [rest[i * 3], rest[i * 3 + 1], rest[i * 3 + 2]]); share[i] = t * t * (3 - 2 * t); } // smooth, so the wire leaves both ends straight
    mesh.frustumCulled = false;
    const along = share.map((v) => Math.sin(Math.PI * v));
    return { mesh, rest, up, share, along };
  });
  const a = new THREE.Vector3(), b = new THREE.Vector3();
  let last = '';
  /** rim = { top, floor }: once the ends move apart the wire is lifted over `top` in its middle, and never goes under `floor`. */
  return (from, to, rim) => {
    const key = [from, to].flatMap((e) => [...e.pos.toArray(), ...e.turn.toArray()]).concat(rim?.top ?? 0, rim?.floor ?? 0).map((v) => v.toFixed(5)).join();
    if (key === last) return;
    last = key;
    const apart = rim ? Math.min(1, (from.pos.distanceTo(to.pos) + 0.02 * from.turn.angleTo(to.turn)) / 0.02) : 0; // 0: both ends on one piece, the wire lies as built
    for (const { mesh, rest, up, share, along } of kept) {
      const { position, normal } = mesh.geometry.attributes;
      for (let i = 0; i < share.length; i++) {
        a.fromArray(rest, i * 3).applyQuaternion(from.turn).add(from.pos);
        a.lerp(b.fromArray(rest, i * 3).applyQuaternion(to.turn).add(to.pos), share[i]);
        if (apart) a.y = Math.max(rim.floor, a.y + apart * along[i] ** 0.5 * Math.max(0, rim.top - a.y));
        a.toArray(position.array, i * 3);
        a.fromArray(up, i * 3).applyQuaternion(from.turn);
        a.lerp(b.fromArray(up, i * 3).applyQuaternion(to.turn), share[i]).normalize().toArray(normal.array, i * 3);
      }
      position.needsUpdate = normal.needsUpdate = true;
      mesh.geometry.computeBoundingSphere(); // the mouse finds it by this,
      mesh.geometry.boundingBox = null; // and an old box would hide it from the mouse
    }
  };
}
