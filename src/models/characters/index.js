// Joe Hartley, ready to use. Format: FORMAT.md
import { unpack } from './pack.js';
const load = (file) => async () => {
  const r = await fetch(new URL(file, import.meta.url));
  if (!r.ok) throw new Error(`${file}: ${r.status}`);
  return unpack(await r.arrayBuffer());
};
export const loadJoe = load('./joe.bin');        // whole body, third person
export const loadHands = load('./joe-hands.bin'); // hands and forearms, bench view
