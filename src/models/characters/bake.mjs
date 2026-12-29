// Makes the finished files the game loads: node src/models/characters/bake.mjs   (run it after any change to the generators)
import { writeFileSync } from 'node:fs';
import { pack } from './pack.js';
const which = process.argv.slice(2);
for (const [file, load] of [['joe', async () => (await import('./joe.js')).sculptJoe()], ['joe-hands', async () => (await import('./hands.js')).sculptHands()]]) {
  if (which.length && !which.includes(file)) continue;
  const t = performance.now(), model = await load(), bytes = await pack(model);
  writeFileSync(new URL(`./${file}.bin`, import.meta.url), bytes);
  console.log(`${file}: ${model.parts.reduce((s, p) => s + p.indices.length / 3, 0)} triangles, ${(bytes.length / 1e6).toFixed(2)} MB, ${Math.round(performance.now() - t)} ms`);
}
