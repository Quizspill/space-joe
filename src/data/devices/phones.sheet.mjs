// Writes the readable phone sheets into research/devices/phones.md from the data: node src/data/devices/phones.sheet.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { names } from '../names.js';
import { phones, phoneFaultTypes } from './phones.js';

const file = new URL('../../../research/devices/phones.md', import.meta.url), list = (a) => a.join(', '), money = ([a, b]) => `$${a} to $${b}`;
const nameOf = (s) => names.companies[s.company].devices[s.model].name;
const out = ['## The phones and tablets', '', '| Phone or tablet | Year | New | Used, working | Broken | Size | Battery | Memory versions |', '|---|---|---|---|---|---|---|---|',
  ...phones.map((s) => `| ${nameOf(s)} | ${s.year} | $${s.price.new} | ${money(s.price.usedWorking)} | ${money(s.price.broken)} | ${s.sizeMm.w} x ${s.sizeMm.h} x ${s.sizeMm.d} mm | ${s.battery.mAh} mAh | ${list([s.memory.storageGB, ...s.variants.filter((v) => v.storageGB).map((v) => v.storageGB)])} GB |`), '',
  '## Faults: what the player sees and how to find the cause', '', '| Fault | What it looks like | Why it happens | How to test |', '|---|---|---|---|', ...Object.values(phoneFaultTypes).map((f) => `| ${f.label} | ${f.symptom} | ${f.cause} | ${f.test} |`), ''];
for (const s of phones) out.push(`## ${nameOf(s)} (${s.year}, model ${names.companies[s.company].devices[s.model].modelNumber})`, '', s.look, '',
  `- **Outside:** ${s.sizeMm.w} x ${s.sizeMm.h} x ${s.sizeMm.d} mm, ${s.weightG} g, ${s.chargePort}, ${s.waterproof ?? 'no water rating'}. Colours: ${list(s.variants.filter((v) => v.hex).map((v) => v.label))}.`,
  `- **Screen:** ${s.screen.inches} inch ${s.screen.kind}, ${s.screen.px.join(' x ')}, ${s.screen.hz} Hz. **Cameras:** ${list(s.cameras.rear)}; front ${s.cameras.front}.`,
  `- **Chip:** ${s.chip}, ${s.memory.ramGB} GB RAM. **Battery:** ${s.battery.kind}, ${s.battery.mAh} mAh, ${s.battery.volts} V (full ${s.battery.fullVolts} V), held by ${s.battery.heldBy}.`,
  `- **Opens from:** the ${s.opens}. **Screws:** ${s.screws.map((q) => `${q.count} x ${q.drive} ${[...new Set(q.lengths ?? [q.mm])].join('/')} mm (${s.parts.find((p) => p.id === q.holds).name.toLowerCase()})`).join('; ')}.`,
  `- **Parts:** ${s.parts.map((p) => `${p.name}${p.count > 1 ? ` x${p.count}` : ''} $${p.value.join('-')}`).join('; ')}.`,
  `- **UNVERIFIED:** ${Object.entries(s.unverified).map(([k, v]) => `${k}: ${v}`).join(' ')}`,
  `- **Sources:** ${Object.entries(s.sources).map(([k, v]) => `${k} ${v.join(' ')}`).join('; ')}`, '');
const text = readFileSync(file, 'utf8');
writeFileSync(file, text.replace(/(<!-- sheets:.*-->\n)[\s\S]*?(<!-- \/sheets -->)/, (_, a, b) => `${a}${out.join('\n')}\n${b}`));
