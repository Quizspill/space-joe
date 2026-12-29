// Writes light-data.js: node src/models/tools/light.bake.mjs
import { writeFileSync } from 'node:fs';
import { lighten } from './thin.mjs';
import { all } from './light.models.mjs';

const ERROR_MM = 0.2, lists = [];
for (const model of all()) for (const part of lighten(model, ERROR_MM).parts) {
  const corners = part.positions.length / 3;
  if (corners > 65535) throw new Error(`${part.name}: too many corners for 16-bit lists`);
  const b = Buffer.alloc(part.indices.length * 2);
  part.indices.forEach((v, i) => b.writeUInt16LE(v, 2 * i));
  lists.push(`  '${model.name}|${model.wear ?? ''}|${part.name}': [${corners}, '${b.toString('base64')}'],`);
}
writeFileSync(new URL('./light-data.js', import.meta.url), `// Made by light.bake.mjs. Do not edit.\nexport const LIGHT_ERROR_MM = ${ERROR_MM};\nexport const LISTS = {\n${lists.join('\n')}\n};\n`);
