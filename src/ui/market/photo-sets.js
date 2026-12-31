// The places listing photos are taken: corners of rooms made from the game's own furniture, things and materials.
// Metres. `spot` is where the item goes (its height is found by looking down); the camera stands on the +z side.
import * as THREE from 'three';
import { fixedParts } from '../../world/house-view.js';
import { baseCabinet, worktop, mug, fruitBowl, kettle, toaster, canisters, roundTable } from '../../models/house/kitchen.js';
import { sofa, pillow, coffeeTable, magazines, remote, rug, plant } from '../../models/house/living.js';
import { cushion } from '../../models/props/furniture.js';
import { buildTray, buildGlue } from '../../models/tools/household.js';
import { buildSpudger } from '../../models/tools/spudger.js';
import { buildDriver } from '../../models/tools/screwdriver.js';

/** A three.js shape as a model part, so it takes the game's materials (1 UV = 64 mm). */
function part(material, geometry, position = [0, 0, 0], rotation = [0, 0, 0], tint, tile = 1) {
  const uv = geometry.getAttribute('uv');
  return {
    material, tint, position, rotation, positions: geometry.getAttribute('position').array, normals: geometry.getAttribute('normal').array,
    uvs: uv.array.map((v) => v * tile), indices: new Uint32Array(geometry.index.array),
  };
}
/** A box whose texture keeps its true size on every face (a BoxGeometry alone stretches it over each face). */
function board(material, w, h, d, position, rotation, tint) {
  const geometry = new THREE.BoxGeometry(w, h, d), p = geometry.getAttribute('position'), n = geometry.getAttribute('normal'), uv = geometry.getAttribute('uv');
  for (let i = 0; i < p.count; i++) {
    const side = Math.abs(n.getX(i)) > 0.5, top = Math.abs(n.getY(i)) > 0.5;
    uv.setXY(i, (side ? p.getZ(i) : p.getX(i)) / 0.064, (top ? p.getZ(i) : p.getY(i)) / 0.064);
  }
  return part(material, geometry, position, rotation, tint);
}
const floor = (material, tint) => board(material, 7, 0.02, 7, [0, -0.011, 0], undefined, tint);
const wall = (material, z, tint) => board(material, 7, 3, 0.02, [0, 1.5, z - 0.01], undefined, tint);
const line = (material, points, radius, closed = false) => part(material, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), closed), 80, radius, 8, closed), undefined, undefined, undefined, 2);

/** A group of parts set down at x, y, z. */
const at = (parts, x, y, z, turn = 0) => [parts].flat(2).map((p) => {
  const [px, py, pz] = p.position ?? [0, 0, 0], c = Math.cos(turn), s = Math.sin(turn), [rx, ry, rz] = p.rotation ?? [0, 0, 0];
  return { ...p, position: [x + px * c + pz * s, y + py, z - px * s + pz * c], rotation: [rx, ry + turn, rz] };
});

/** A bunch of keys on a ring, lying flat. */
function keys() {
  const parts = [part('steel_polished', new THREE.TorusGeometry(0.014, 0.0016, 8, 32), [0, 0.0016, 0], [Math.PI / 2, 0, 0])];
  for (const [turn, material, long] of [[0.3, 'brass_worn', 0.034], [1.25, 'steel_brushed', 0.029]]) {
    const blade = new THREE.Shape([[0, -0.003], [long * 0.6, -0.003], [long * 0.68, -0.0012], [long * 0.76, -0.0034], [long * 0.86, -0.0014], [long, -0.002], [long, 0.0028], [0, 0.003]].map(([x, y]) => new THREE.Vector2(x, y)));
    const flat = (shape) => { const g = new THREE.ExtrudeGeometry(shape, { depth: 0.0022, bevelSize: 0.0004, bevelThickness: 0.0004, bevelSegments: 1 }); g.setIndex([...Array(g.getAttribute('position').count).keys()]); return g; };
    const head = new THREE.Shape().absarc(0, 0, 0.011, 0, Math.PI * 2);
    head.holes.push(new THREE.Path().absarc(-0.004, 0, 0.003, 0, Math.PI * 2, true));
    parts.push(...at([part(material, flat(head), [0.022, 0.0026, 0], [-Math.PI / 2, 0, 0]), part(material, flat(blade), [0.03, 0.0026, 0], [-Math.PI / 2, 0, 0])], 0, 0, 0, turn));
  }
  return [...parts, board('plastic_black', 0.034, 0.012, 0.052, [-0.036, 0.006, 0.014], [0, 0.6, 0])];
}

/** A charging cable thrown down in a loose loop. */
function cable(material = 'rubber_black') {
  const points = [[-0.11, 0, -0.02], [-0.05, 0, 0.035], [0.03, 0, 0.03], [0.05, 0, -0.035], [-0.01, 0, -0.055], [-0.04, 0.004, -0.015], [0.01, 0, 0.05], [0.09, 0, 0.065]].map(([x, y, z]) => [x, y + 0.0025, z]);
  return [line(material, points, 0.0022), board('plastic_black', 0.026, 0.008, 0.012, [-0.121, 0.004, -0.028], [0, -0.7, 0]), board('steel_brushed', 0.014, 0.0045, 0.009, [-0.137, 0.004, -0.042], [0, -0.7, 0]),
    board('plastic_black', 0.022, 0.007, 0.01, [0.101, 0.0035, 0.07], [0, -0.4, 0])];
}

const bench = () => [
  ...[-0.13, 0.02, 0.17].map((z) => board('pine_worn', 1.3, 0.035, 0.147, [0, 0.882, z])),
  ...[-0.58, 0.58].flatMap((x) => [-0.16, 0.19].map((z) => board('stud_wood', 0.06, 0.87, 0.06, [x, 0.435, z]))),
];

export const SETTINGS = {
  kitchen: {
    light: '#fff1d8', spot: [0, 0.34], parts: () => [floor('tile_floor'), wall('tile_wall', 0),
      at([worktop('worktop', -900, 900, 600), baseCabinet('left', 900, [['door', 1]]), at(baseCabinet('right', 900, 'drawers'), 0.45, 0, 0)], 0, 0, 0),
      at(mug('mug'), -0.21, 0.913, 0.27, 2.4), at(fruitBowl(), 0.33, 0.913, 0.17), at(kettle(), -0.4, 0.913, 0.14, 0.5), at(canisters(), 0.02, 0.913, 0.1), at(toaster(), 0.62, 0.913, 0.18, -0.2), at(keys(), 0.19, 0.913, 0.42, 0.8)],
  },
  coffee: {
    light: '#ffe2b8', spot: [0, 0.06], parts: () => [floor('oak_floor'), wall('wall_paint_living', -0.95),
      at(rug(1600, 1100), 0, 0, 0.1), at(coffeeTable(), 0, 0.009, 0), at(sofa(3), 0, 0, -0.93),
      at(mug('mug', 'enamel_blue'), 0.24, 0.439, -0.06, -0.7), at(magazines(), -0.32, 0.439, -0.03, 0.3), at(remote(), 0.2, 0.439, 0.15, 1.1), at(plant(3, 650), 0.75, 0, -0.55)],
  },
  table: {
    light: '#eaf1ff', spot: [0, 0.14], parts: () => [floor('vinyl_floor'), wall('wall_paint_kitchen', -0.75),
      at(roundTable(), 0, 0, 0), at(mug('mug'), -0.19, 0.745, 0.01, 3.6), at(cable('tpe_white'), 0.2, 0.745, 0.02, 0.4), at(keys(), 0.16, 0.745, 0.27, -0.9), at(plant(7, 420), 0.62, 0, -0.45)],
  },
  bench: {
    light: '#f4f6ff', spot: [0, 0.03], parts: () => [floor('concrete_floor'), wall('sheathing_board', -0.3), ...[-0.62, -0.2, 0.22, 0.64].map((x) => board('stud_wood', 0.038, 3, 0.09, [x, 1.5, -0.255])),
      bench(), at(buildTray().parts, -0.33, 0.9, -0.05, 0.3), at(buildGlue().parts, 0.22, 0.9, -0.09), at(cable(), 0.3, 0.9, 0.08, 2.6), at(buildSpudger().parts, -0.17, 0.903, 0.13, 1.2), at(buildDriver().parts, 0.19, 0.906, 0.15, 0.2)],
  },
  carpet: {
    light: '#ffe4bd', spot: [0, 0.25], parts: () => [floor('carpet_beige'), wall('wall_paint_bedroom', -0.95),
      at(rug(1500, 1000), -0.45, 0, 0.1, 0.12), at(sofa(2), 0.45, 0, -0.93), at(remote(), 0.2, 0, 0.22, -0.6), at(keys(), -0.2, 0.009, 0.3, 2), at(magazines(), -0.42, 0.009, 0.0, -0.5), at(cable(), 0.3, 0, 0.0, 0.9)],
  },
  sofa: {
    light: '#ffe9c9', spot: [0.04, 0.62], parts: () => [floor('oak_floor'), wall('wall_paint_living', -0.02),
      at(sofa(3), 0, 0, 0), at(pillow('throw', 'fabric_towel'), -0.55, 0.56, 0.48, 0.3).map((p) => ({ ...p, rotation: [1.15, p.rotation[1], 0] })), at(remote(), 0.27, 0.51, 0.66, 0.9)],
  },
  carseat: {
    light: '#e8f0ff', exposure: 1.3, spot: [0, 0.06], parts: () => {
      const cloth = (name, size, position, rotation, tint = '#a2a9b8') => ({ ...cushion(name, 'fabric_sofa', size, { swell: [6, 14, 6], wrinkle: 3 }), position, rotation, tint });
      return [floor('mat_coir', '#77777a'), wall('fabric_sofa', -0.55, '#3f424a'),
        cloth('seat', [340, 130, 460], [0, 0.4, 0.04], [0, 0, 0]), ...[-1, 1].map((x) => cloth(`bolster_${x}`, [110, 150, 470], [x * 0.215, 0.43, 0.04], [0, 0, -x * 0.16], '#656b78')),
        cloth('back', [340, 120, 520], [0, 0.66, -0.27], [Math.PI / 2 - 0.3, 0, 0]), ...[-1, 1].map((x) => cloth(`wing_${x}`, [110, 140, 520], [x * 0.215, 0.67, -0.26], [Math.PI / 2 - 0.3, 0, 0], '#656b78')),
        line('webbing', [[-0.27, 0.78, -0.24], [-0.1, 0.62, -0.2], [0.09, 0.5, -0.17], [0.17, 0.475, -0.09], [0.24, 0.52, 0.02]], 0.007), board('plastic_red', 0.035, 0.02, 0.05, [0.17, 0.49, -0.07], [0, 0.5, 0]),
        at(keys(), -0.11, 0.475, 0.18, 1.4)];
    },
  },
  hand: {
    light: '#fff0dc', spot: [0, 0.16], parts: () => [floor('oak_floor'), wall('wall_paint_living', -0.95),
      at(rug(1600, 1100), 0, 0, 0.1), at(coffeeTable(), 0, 0.009, -0.1), at(sofa(3), 0, 0, -0.93), at(magazines(), -0.3, 0.439, -0.15, 0.3), at(mug('mug', 'enamel_blue'), 0.3, 0.439, -0.16, -0.7)],
  },
};

// Close up, the furniture's wood grain is far bigger than on a real table, so it is repeated more often in photos.
const fineGrain = (p) => (/^(wood_|pine_)/.test(p.material) ? { ...p, uvs: p.uvs.map((v) => v * 3) } : p);

export const buildSetting = (name, kit, lamps) => fixedParts(SETTINGS[name].parts().flat(3).map(fineGrain), kit, lamps);
