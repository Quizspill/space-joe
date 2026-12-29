// What does a ray hit first? three.js tries every triangle; here each big shape gets a tree of boxes the first time a ray comes near it, so only a few triangles are tried.
import * as THREE from 'three';

const LEAF = 8, SMALL = 200; // triangles
const trees = new WeakMap();

/** Boxes in halves: node = 6 numbers (min, max), first child or first triangle, count (0 = has two children). */
function treeOf(geometry) {
  if (trees.has(geometry)) return trees.get(geometry);
  const { index, attributes: { position } } = geometry, n = index.count / 3, order = new Uint32Array(n), box = new Float32Array(n * 6), p = [0, 0, 0];
  for (let t = 0; t < n; t++) {
    order[t] = t;
    for (let k = 0; k < 3; k++) { box[t * 6 + k] = Infinity; box[t * 6 + k + 3] = -Infinity; }
    for (let c = 0; c < 3; c++) {
      const v = index.getX(t * 3 + c);
      p[0] = position.getX(v); p[1] = position.getY(v); p[2] = position.getZ(v);
      for (let k = 0; k < 3; k++) { box[t * 6 + k] = Math.min(box[t * 6 + k], p[k]); box[t * 6 + k + 3] = Math.max(box[t * 6 + k + 3], p[k]); }
    }
  }
  const nodes = [];
  const split = (at, from, to) => {
    const b = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
    for (let i = from; i < to; i++) for (let k = 0; k < 3; k++) { b[k] = Math.min(b[k], box[order[i] * 6 + k]); b[k + 3] = Math.max(b[k + 3], box[order[i] * 6 + k + 3]); }
    const leaf = () => { nodes[at] = [...b, from, to - from]; };
    if (to - from <= LEAF) return leaf();
    const size = [b[3] - b[0], b[4] - b[1], b[5] - b[2]], axis = size.indexOf(Math.max(...size)), middle = b[axis] + b[axis + 3]; // both sides doubled: no halving needed
    let mid = from;
    for (let i = from; i < to; i++) if (box[order[i] * 6 + axis] + box[order[i] * 6 + axis + 3] < middle) { const t = order[i]; order[i] = order[mid]; order[mid++] = t; }
    if (mid === from || mid === to) mid = (from + to) >> 1; // all in one place: halve the list
    const child = nodes.length;
    nodes.push(null, null);
    nodes[at] = [...b, child, 0];
    split(child, from, mid);
    split(child + 1, mid, to);
  };
  nodes.push(null);
  split(0, 0, n);
  const tree = { nodes: Float64Array.from(nodes.flat()), order };
  trees.set(geometry, tree);
  return tree;
}

const local = new THREE.Ray(), inverse = new THREE.Matrix4(), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), at = new THREE.Vector3(), near = new THREE.Vector3();

function hitMesh(raycaster, mesh, found) {
  const { geometry, material } = mesh, { index, attributes: { position } } = geometry;
  if (!index || index.count < SMALL * 3 || position.version > 0) { // small, or a wire that changes its shape: the usual way
    const hits = [];
    mesh.raycast(raycaster, hits);
    if (hits.length) found.push(hits.reduce((x, y) => (y.distance < x.distance ? y : x)));
    return;
  }
  local.copy(raycaster.ray).applyMatrix4(inverse.copy(mesh.matrixWorld).invert());
  if (!geometry.boundingBox) geometry.computeBoundingBox();
  if (!local.intersectsBox(geometry.boundingBox)) return;
  const { nodes, order } = treeOf(geometry), o = [local.origin.x, local.origin.y, local.origin.z], d = [local.direction.x, local.direction.y, local.direction.z], stack = [0];
  let best = Infinity;
  while (stack.length) {
    const i = stack.pop() * 8;
    let from = 0, to = best;
    for (let k = 0; k < 3 && from <= to; k++) {
      if (d[k] === 0) { if (o[k] < nodes[i + k] || o[k] > nodes[i + k + 3]) to = -1; continue; }
      const x = (nodes[i + k] - o[k]) / d[k], y = (nodes[i + k + 3] - o[k]) / d[k];
      from = Math.max(from, Math.min(x, y)); to = Math.min(to, Math.max(x, y));
    }
    if (from > to) continue;
    if (nodes[i + 7] === 0) { stack.push(nodes[i + 6], nodes[i + 6] + 1); continue; }
    for (let j = nodes[i + 6]; j < nodes[i + 6] + nodes[i + 7]; j++) {
      const t = order[j] * 3;
      a.fromBufferAttribute(position, index.getX(t)); b.fromBufferAttribute(position, index.getX(t + 1)); c.fromBufferAttribute(position, index.getX(t + 2));
      const hit = material.side === THREE.BackSide ? local.intersectTriangle(c, b, a, true, at) : local.intersectTriangle(a, b, c, material.side === THREE.FrontSide, at);
      if (hit && at.distanceTo(local.origin) < best) { best = at.distanceTo(local.origin); near.copy(at); }
    }
  }
  if (best === Infinity) return;
  const point = near.clone().applyMatrix4(mesh.matrixWorld), distance = point.distanceTo(raycaster.ray.origin);
  if (distance >= raycaster.near && distance <= raycaster.far) found.push({ distance, point, object: mesh });
}

/** The nearest hit of every visible mesh in these objects, nearest first. Hidden things are left out. */
export function castRay(raycaster, objects) {
  const found = [], walk = (o) => { if (!o.visible) return; if (o.isMesh) hitMesh(raycaster, o, found); o.children.forEach(walk); };
  objects.forEach(walk);
  return found.sort((x, y) => x.distance - y.distance);
}
