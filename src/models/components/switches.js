// Click switches and slide switches. Local frame as in connectors.js: side-push parts are pressed from -y, others from +z.
import { roundRect, circle, Path, offset } from './kit.js';
import { fillet, joint } from './passives.js';

const leg = (k, x, y, a, w = 0.9, reach = 0.8, h = 1.2) => k.in([x, y, 0], { rz: a }, () => { k.strip('tin_plate', [[-0.2, h], [0.12, h], [0.12, 0.1], [reach, 0.1]], w, 0.2); k.in([reach, 0, 0], {}, () => fillet(k, w * 1.1, 0.4, 0.25)); });

// Square click switch pressed from the top. a = side, H = total height. worn: the button no longer springs back.
export function tactTop(k, { a = 6, H = 4.3, worn = false } = {}) {
  const g = k.group, base = a * 0.56, r = a * 0.29;
  k.as(`${g}_body`, () => {
    k.box('plastic_black', a, a, 0.05, base - 0.2, { e: 0.1, r: 0.35 });
    const o = roundRect(a - 0.1, a - 0.1, 0.4, 4), hole = circle(r + 0.12, 32), top = base + 0.1, t = 0.25;
    k.m('switch_steel').slab(o, top - t, top, 0.07, { holes: [hole], seg: 2 });
    for (const s of [-1, 1]) k.box('switch_steel', 0.2, a * 0.5, base * 0.35, top - 0.1, { cx: s * (a / 2 - 0.02), e: 0.05 });
    for (const x of [-1, 1]) for (const y of [-1, 1]) k.in([x * a * 0.36, y * a * 0.36, top], {}, () => k.turn('plastic_black', [[0, -0.05], [a * 0.07, -0.05], [a * 0.06, 0.07], [0, 0.1]], 16));
    for (const x of [-1, 1]) for (const s of [-1, 1]) leg(k, x * a * 0.375, s * (a / 2 - 0.05), s * 90, a * 0.115, a * 0.17, base * 0.45);
  });
  const down = worn ? H * 0.09 : 0;
  k.as(`${g}_plunger`, () => k.in([0, 0, -down], worn ? { rx: 5, ry: 3 } : {}, () => k.turn('switch_plunger', [[0, base - 0.4], [r, base - 0.4], [r, H - 0.15], [r - 0.15, H], [0, H]], 32)), [0, 0, 0]);
}

// Low rectangular click switch, 3 x 4 or 4.5 x 2.5 with a bar plunger
export function tactLow(k, { w = 4.2, d = 3.2, H = 2.5, worn = false } = {}) {
  const g = k.group;
  k.as(`${g}_body`, () => { k.box('plastic_white', w, d, 0.05, H * 0.55, { e: 0.1 }).box('switch_steel', w - 0.5, d + 0.06, H * 0.42, H * 0.64, { e: 0.05 }); for (const s of [-1, 1]) leg(k, s * (w / 2 - 0.05), 0, s > 0 ? 0 : 180, 1.0, 0.7, 0.6); });
  k.as(`${g}_plunger`, () => k.box('plastic_white', w * 0.52, d * 0.5, H * 0.4, worn ? H * 0.75 : H, { e: 0.15 * Math.min(1, H / 2.5), r: 0.4 }), [0, 0, 0]); // worn = stuck down, no click left
}

// Switch on the board edge, pressed from the side (-y). The plunger reaches `reach` past the origin.
export function tactSide(k, { w = 6.2, d = 3.4, H = 3.4, reach = 2.9, worn = false } = {}) {
  const g = k.group, f = -d / 2;
  k.as(`${g}_body`, () => {
    k.box('plastic_white', w, d, 0.05, H, { e: 0.12, r: 0.2 });
    k.box('switch_steel', w - 0.3, 0.25, 0.35, H - 0.15, { cy: f - 0.02, e: 0.06 }).box('switch_steel', w - 1.4, d * 0.7, H - 0.1, H + 0.12, { cy: f + d * 0.35, e: 0.05 });
    for (const s of [-1, 1]) {
      k.box('tin_plate', 0.25, 1.2, 0, 1.5, { cx: s * (w / 2 + 0.05), cy: 0.3, e: 0.05 }).in([s * (w / 2 + 0.17), 0.3, 0], { rz: s > 0 ? 0 : 180 }, () => fillet(k, 1.3, 0.8, 0.8));
      leg(k, s * 1.7, d / 2 - 0.05, 90, 0.7, 0.8, 0.7);
    }
  });
  k.as(`${g}_plunger`, () => k.in([worn ? 0.12 : 0, worn ? 0.55 : 0, 0], worn ? { rz: 6 } : {}, () => k.box('switch_plunger', w * 0.46, reach + f + 0.4, H * 0.28, H * 0.74, { cy: -(reach - f + -0.4 + 0.0) / 2 - 0.0, e: 0.14 })), [0, 0, 0]);
}

// Two-position slide switch lying on the board, lever out of the edge (-y)
export function slideSwitch(k, { on = false } = {}) {
  const g = k.group, W = 8.6, D = 3.6, H = 3.5, x = on ? 1 : -1;
  k.as(`${g}_body`, () => {
    k.box('plastic_black', W - 0.5, D - 0.5, 0.1, H - 0.2, { e: 0.1 });
    k.in([0, -D / 2 + 0.12, 0], { rx: 90 }, () => { // folded steel front with the lever slot
      const o = roundRect(W, H, 0.25, 4), slot = roundRect(4.2, 1.7, 0.3, 4);
      k.in([0, H / 2, 0], {}, () => k.m('switch_steel').slab(o, -0.05, 0.2, 0.06, { holes: [slot], seg: 2 }));
    });
    k.box('switch_steel', W, D - 0.2, H - 0.22, H, { e: 0.06 });
    for (const s of [-1, 1]) k.box('switch_steel', 0.22, D - 0.4, 0, H - 0.1, { cx: s * (W / 2 - 0.1), e: 0.06 }).in([s * W / 2, 0, 0], { rz: s > 0 ? 0 : 180 }, () => fillet(k, 1.6, 0.9, 0.8));
    for (const i of [-1, 0, 1]) leg(k, i * 2, D / 2 - 0.3, 90, 0.6, 0.8, 0.9);
  });
  k.as(`${g}_lever`, () => k.box('switch_plunger', 1.8, 2.7, H / 2 - 0.7, H / 2 + 0.7, { cx: x, cy: -D / 2 - 1.1, e: 0.12 }), [0, 0, 0]);
}
