// Everything both test scenes must agree on: camera, lights, layout, how the phone rests. No library code here.

export const LOOK = {
  fovDeg: 28,                  // vertical
  toLight: [-0.46, 0.8, -0.38], // unit-ish vector from the subject towards the key light
  keyIntensity: 3,
  envIntensity: 0.6,
  exposure: 0.75,              // three.js ACES scale; Babylon's ACES leaves out three's built-in 1 / 0.6
  background: 0.05,            // linear grey
  shadowMapSize: 1024,
  anisotropy: 4,
};

const GAP_X = 0.1, GAP_Z = 0.18, TURN_SECONDS = 20;

export const quatMul = ([ax, ay, az, aw], [bx, by, bz, bw]) => [
  aw * bx + ax * bw + ay * bz - az * by,
  aw * by - ax * bz + ay * bw + az * bx,
  aw * bz + ax * by - ay * bx + az * bw,
  aw * bw - ax * bx - ay * by - az * bz,
];
export function rotate([x, y, z, w], [px, py, pz]) {
  const tx = 2 * (y * pz - z * py), ty = 2 * (z * px - x * pz), tz = 2 * (x * py - y * px);
  return [px + w * tx + y * tz - z * ty, py + w * ty + z * tx - x * tz, pz + w * tz + x * ty - y * tx];
}
/** Contract rotation: Euler radians, X applied first, then Y, then Z. */
export function eulerToQuat([x, y, z]) {
  const about = (axis, a) => [0, 1, 2].map((i) => (i === axis ? Math.sin(a / 2) : 0)).concat(Math.cos(a / 2));
  return quatMul(about(2, z), quatMul(about(1, y), about(0, x)));
}

/**
 * How the object really comes to rest on a flat surface (a phone leans on its camera bump).
 * Finds the highest plane that stays under every point, measured at the centre: that plane is the table.
 * Starts from a big triangle far above and swaps in the lowest point until nothing pokes through.
 */
export function restOnGround(points, faceQuat) {
  const p = points.map((q) => rotate(faceQuat, q));
  let tri = [[-9, 9, -9], [9, 9, -9], [0, 9, 9]];
  let a, b, c;
  for (let step = 0; step < 200; step++) {
    const [[x0, y0, z0], [x1, y1, z1], [x2, y2, z2]] = tri;
    const det = (x1 - x0) * (z2 - z0) - (x2 - x0) * (z1 - z0);
    a = ((y1 - y0) * (z2 - z0) - (y2 - y0) * (z1 - z0)) / det;
    b = ((x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0)) / det;
    c = y0 - a * x0 - b * z0;
    let worst = -1e-7, hit = null;
    for (const q of p) {
      const gap = q[1] - a * q[0] - b * q[2] - c;
      if (gap < worst) { worst = gap; hit = q; }
    }
    if (!hit) break;
    // Keep the swap whose triangle still surrounds the centre of mass (0, 0) best.
    const inside = (t) => {
      const cross = (u, v) => u[0] * v[2] - v[0] * u[2];
      const w = [cross(t[1], t[2]), cross(t[2], t[0]), cross(t[0], t[1])];
      const sum = w[0] + w[1] + w[2];
      return Math.abs(sum) < 1e-12 ? -Infinity : Math.min(...w.map((v) => v / sum));
    };
    tri = [0, 1, 2].map((i) => tri.map((q, j) => (i === j ? hit : q))).sort((s, t) => inside(t) - inside(s))[0];
  }
  const len = Math.hypot(a, 1, b), w = 1 + 1 / len; // turn the plane's normal (-a, 1, -b) to straight up
  const tilt = [b / len, 0, -a / len, w], n = Math.hypot(...tilt);
  const quat = quatMul(tilt.map((v) => v / n), faceQuat);
  let low = Infinity;
  for (const q of points) low = Math.min(low, rotate(quat, q)[1]);
  return { quat, height: -low };
}

function modelPoints(model) {
  const points = [];
  for (const part of model.parts) {
    const q = eulerToQuat(part.rotation);
    for (let i = 0; i < part.positions.length; i += 3) {
      points.push(rotate(q, part.positions.subarray(i, i + 3)).map((v, k) => v + part.position[k]));
    }
  }
  return points;
}

/** Where every copy sits, plus camera distance, mat size, fog and shadow extents that fit the group. */
export function layOut(model, copies) {
  const points = modelPoints(model);
  const faceUp = restOnGround(points, eulerToQuat([-Math.PI / 2, 0, 0]));
  const faceDown = copies > 1 && restOnGround(points, eulerToQuat([Math.PI / 2, Math.PI, 0]));
  const cols = Math.min(copies, Math.ceil(Math.sqrt(copies * 1.4 * GAP_Z / GAP_X))), rows = Math.ceil(copies / cols);
  const places = Array.from({ length: copies }, (_, i) => {
    const col = i % cols, row = Math.floor(i / cols);
    const pose = (col + row) % 2 ? faceDown : faceUp;
    return { position: [(col - (cols - 1) / 2) * GAP_X, pose.height, (row - (rows - 1) / 2) * GAP_Z], quat: pose.quat };
  });
  const radius = Math.hypot((cols - 1) * GAP_X + 0.076, (rows - 1) * GAP_Z + 0.16) / 2;
  const distance = radius * 3.3;
  const matSize = Math.max(1, Math.ceil(distance * 2.3));
  return {
    places, radius, distance, matSize,
    shadowExtent: radius * 1.35,
    fogNear: distance + matSize * 0.12, fogFar: distance + matSize * 0.45,
    near: distance * 0.03, far: distance + matSize * 2,
    target: [0, 0.004, 0],
  };
}

/** Turntable camera position. The height dips to 8 degrees three times a turn: bottom edge, then each side frame. */
export function cameraAt(timeSeconds, { distance, target }) {
  const turn = (timeSeconds / TURN_SECONDS) * Math.PI * 2 - 0.7;
  const lift = (27 - 19 * Math.cos(3 * turn)) * (Math.PI / 180);
  return [
    target[0] + distance * Math.cos(lift) * Math.sin(turn),
    target[1] + distance * Math.sin(lift),
    target[2] + distance * Math.cos(lift) * Math.cos(turn),
  ];
}

/**
 * Draw order for the see-through parts: innermost first, so a lens cover blends over the lens behind it.
 * Parts can share one position, so sorting by distance to the camera is not enough. Returns part -> 1, 2, 3...
 */
export function glassOrder(parts, materials) {
  const reach = (part) => {
    const q = eulerToQuat(part.rotation);
    let far = 0;
    for (let i = 0; i < part.positions.length; i += 3) {
      far = Math.max(far, Math.abs(rotate(q, part.positions.subarray(i, i + 3))[2] + part.position[2]));
    }
    return far;
  };
  const glass = parts.filter((part) => materials[part.material]?.transparent).map((part) => [reach(part), part]);
  return new Map(glass.sort((a, b) => a[0] - b[0]).map(([, part], i) => [part, i + 1]));
}

/** Bakes the material's texture repeat into a part's UVs, so materials that share a texture share one GPU copy. */
export function repeatUvs(uvs, [su, sv] = [1, 1]) {
  return su === 1 && sv === 1 ? uvs : uvs.map((v, i) => v * (i % 2 ? sv : su));
}

/** Flat ground square, facing up. Texture repeats once per metre. */
export function matGeometry(size) {
  const h = size / 2;
  return {
    positions: new Float32Array([-h, 0, h, h, 0, h, h, 0, -h, -h, 0, -h]),
    normals: new Float32Array([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0]),
    uvs: new Float32Array([0, 0, size, 0, size, size, 0, size]),
    indices: new Uint32Array([0, 1, 2, 0, 2, 3]),
  };
}
