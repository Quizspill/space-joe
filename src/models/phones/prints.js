// Prints on the chips of all phones: one shared atlas, 8 x 8 cells, cell 0 blank. Every part number here is invented.
// PRINTS grows at the end only. UVs keep real proportions: a cell is a square whose side equals the chip's longest side.
export const PRINT_ATLAS = 'phone_chip';
export const PRINTS = [
  '',
  // memory (RAM): maker code, size, speed
  ['RIMECO', 'LP5X 8GB', 'R8G-6400', '2331 KTB'], ['MOLTEN', 'LP5 8GB', 'MT8L564', '3FA77'],
  // storage
  ['STASHA', 'NV-128G', 'S7F128T', '2328'], ['STASHA', 'NV-256G', 'S7F256T', '2330'], ['RIMECO', 'NV-512G', 'RF512N', '2329'], ['STASHA', 'NV-1T', 'S7F1T0T', '2331'],
  // Pulse 15 Nectar: processor, modem, power, charging, sound, radio
  ['PIT-17', 'MGA1702', 'L08KW316', '2331'], ['QUORK', 'SD70M', 'JE317GMW', '002'], ['MGP109A', '1022', '2325'], ['CHG2017', '37K', 'AJ9X'], ['WPR5936', 'EA1', '2322'], ['MGS739', '00C1', '2327'], ['PMX65Q', '003', 'FG31'],
  ['TRX735', '001', 'JK315'], ['TRX546', '002', 'E280K'], ['MGU298', 'UWB'], ['AMP537', '2319'], ['PM616', 'B0'], ['STC1A3', 'GK31'], ['FEM8245', '2324'], ['FEM5844', '11'], ['MGW1232', 'WIFI'], ['NOR80', '1MB'], ['PM946', 'B0'], ['DSP843', '2325'], ['DPS657', 'B0'], ['NFC210', 'V3'], ['6AXIS', 'P31'],
  // stickers on camera modules, speaker and motor
  ['MCM-48W', 'F1.8', '23281904'], ['MCM-12U', 'F2.2', '23274417'], ['MCM-12T', 'F2.8', '23290563'], ['MSP-15', 'L 8R', '2327'], ['MVB-15', '0.18A'], ['MCM-12P', 'F2.8', '23295120'], ['MDS-15', '2326'],
  // Pulse 15
  ['PIT-16', 'MGA1602', 'L07KW222', '2320'], ['RIMECO', 'LP5 6GB', 'R6G-6400', '2317 KTB'], ['MCM-48B', 'F1.6', '23260418'], ['MSP-15B', 'L 8R', '2325'], ['MVB-15B', '0.17A'], ['MSP-15J', 'L 8R', '2326'], ['MVB-15J', '0.2A'],
  // Pulse 14
  ['PIT-15', 'MGA1502', 'L06KW938', '2236'], ['RIMECO', 'LP4X 6GB', 'R6X-4266', '2234 KTB'], ['QUORK', 'SD65M', 'JE214GMW', '001'], ['MCM-12W', 'F1.5', '22310277'], ['MSP-14', 'L 8R', '2235'], ['MVB-14', '0.17A'],
  // Pulse 16
  ['PIT-18', 'MGA1801', 'L09KW511', '2424'], ['QUORK', 'SD71M', 'JE420GMW', '002'], ['MCM-48F', 'F1.6', '24270391'], ['MSP-16', 'L 8R', '2425'], ['MVB-16', '0.17A'], ['MSP-16J', 'L 8R', '2426'], ['MVB-16J', '0.19A'],
  // Pulse 16 Slice
  ['MGC4020', 'MGA1C02', 'N4KW502'], ['MGC4080', '2501'], ['MCM-48S', 'F1.6', '24480117'], ['MSP-16S', 'L 8R', '2502'], ['MVB-16S', '0.17A'],
  // Pulse 17
  ['PIT-19', 'MGA1901', 'L08KW526', '2525'], ['MCM-48V', 'F2.2', '25270418'],
];
export function printUV(print, w, h) {
  const i = print ? PRINTS.findIndex((p) => p[0] === print || (Array.isArray(p) && p.slice(0, 2).join(' ') === print)) : 0, s = Math.max(w, h);
  if (i < 0) throw new Error(`no chip print ${print}`);
  return (x, y) => [(i % 8 + 0.5 + x / s * 0.94) / 8, ((i >> 3) + 0.5 + y / s * 0.94) / 8];
}
