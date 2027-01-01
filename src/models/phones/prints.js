// Prints on the chips of all phones: one shared atlas, 8 x 8 cells, cell 0 blank. Every part number here is invented.
// PRINTS grows at the end only. UVs keep real proportions: a cell is a square whose side equals the chip's longest side.
const SHEET = 64; // labels on one texture
export const PRINT_ATLASES = ['phone_chip', 'phone_chip_2', 'phone_chip_3'];
export const PRINTS = [
  '',
  // memory (RAM): maker code, size, speed
  ['RIMECO', 'LP5X 8GB', 'R8G-6400', '2331 KTB'], ['MOLTEN', 'LP5 8GB', 'MT8L564', '3FA77'],
  // storage
  ['STASHA', 'NV-128G', 'S7F128T', '2328'], ['STASHA', 'NV-256G', 'S7F256T', '2330'], ['RIMECO', 'NV-512G', 'RF512N', '2329'], ['STASHA', 'NV-1T', 'S7F1T0T', '2331'],
  // Pulse 15 Pro: processor, modem, power, charging, sound, radio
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
  // Pulse 16e
  ['MGC4020', 'MGA1C02', 'N4KW502'], ['MGC4080', '2501'], ['MCM-48S', 'F1.6', '24480117'], ['MSP-16S', 'L 8R', '2502'], ['MVB-16S', '0.17A'],
  // Pulse 17
  ['PIT-19', 'MGA1901', 'L08KW526', '2525'], ['MCM-48V', 'F2.2', '25270418'],
  // Pulse Air
  ['RIMECO', 'LP5X 12GB', 'R12G-9600', '2525 KTB'], ['MGM1901', 'R5C1', '2526'], ['MGT1901', '2526'], ['MGW1901', 'WIFI', '2525'], ['MSP-17P', 'M 8R', '2527'], ['MVB-17P', '0.16A'],
  // Pulse 16 Pro and its big sister
  ['PIT-18N', 'MGA1803', 'L09KW528', '2424'], ['MCM-48U', 'F2.2', '24270418'], ['MSP-16N', 'L 8R', '2426'], ['MVB-16N', '0.18A'], ['MSP-16NJ', 'L 8R', '2427'], ['MVB-16NJ', '0.2A'],
  // Pulse 14 Pro and its big sister
  ['MSP-14N', 'L 8R', '2234'], ['MVB-14N', '0.17A'], ['MSP-14NJ', 'L 8R', '2235'], ['MVB-14NJ', '0.19A'],
  // Pulse 17 Pro and its big sister
  ['PIT-19N', 'MGA1902', 'L08KW604', '2526'], ['MCM-48T', 'F2.8', '25270533'], ['MSP-17N', 'L 8R', '2527'], ['MVB-17N', '0.18A'], ['MSP-17NJ', 'L 8R', '2528'], ['MVB-17NJ', '0.2A'], ['STASHA', 'NV-2T', 'E8LT 2524', 'T7KX'],
  // Pulse 18 Pro and its big sister
  ['PIT-20N', 'MGA2002', 'L08KW631', '2627'], ['MSP-18N', 'L 8R', '2628'], ['MVB-18N', '0.18A'], ['MSP-18NJ', 'L 8R', '2628'], ['MVB-18NJ', '0.2A'],
  // Pulse 13 family
  ['MSP-13N', 'L 8R', '2136'], ['MVB-13N', '0.17A'], ['QUORK', 'SD60M', 'JE128GMW', '001'], ['RIMECO', 'LP4X 4GB', 'R4X-4266', '2130 KTB'], ['MSP-13', 'L 8R', '2136'], ['MVB-13', '0.17A'], ['MCM-12B', 'F1.6', '21360512'],
  ['PIT-14', 'MGA1402', 'L05KW512', '2036'], ['QUORK', 'SD55M', 'JE036GMW', '001'], ['STASHA', 'NV-064G', 'S7F064T', '2034'], ['MSP-12', 'L 8R', '2037'], ['MVB-12', '0.17A'],
  ['MSP-12J', 'L 8R', '2038'], ['MVB-12J', '0.2A'],
  // Milkyway 20 family
  ['QUORK', 'SD65G', 'JE008GMW', '001'], ['RIMECO', 'LP5 12GB', 'R12-5500', '2004 KTB'], ['SPM981', 'A2', '2003'], ['SCP77', '2003'], ['S50'], ['MAIN \u25b2'], ['SUB \u25bc'], ['UMF20', 'V42 A'], ['SDD790', '2002 A', 'S6BK1'],
  // Milkyway 20 Ultra
  ['RIMECO', 'LP5 16GB', 'R16G-5500', '2004 KTB'], ['ZOOM 100X'], ['COIL R05'],
  // Milkyway 21 family
  ['QUORK', 'SD88G', 'JE036GMX', '101'], ['M50'], ['NA21', 'E1D'],
  // Milkyway 22 family
  ['QUORK', 'SD8G1', 'JE148GMY', '102'], ['NA22', 'D2A'], ['H22', 'M0'],
  // Milkyway 23 family
  ['QUORK', 'SD8G2', 'JE231GMZ', '103'], ['NA23', 'A32'], ['H23', 'M1'],
  ['QUORK', 'SD8G3', 'KA307GMZ', '104'],
  // Milkyway 25
  ['QUORK', 'SD8E', 'KD418GMZ', '101'],
  // Bitmap 5
  ['QUORK', 'SD76G', 'JE033GMW', '001'], ['RIMECO', 'LP4X 8GB', 'R8X-4266', '2034 KTB'], ['ASP-5', 'L 8R', '2036'], ['AVM-5', '0.12A'], ['AFR-5', '2033'],
  // Bitmap 6
  ['CRUNCH', 'G1', 'AQ1-21', '2131'], ['RIMECO', 'LP5 8GB', 'R8G-6400', '2129 KTB'], ['GAB 5G-1', 'M51', '2129'], ['WAVY', 'W6E+', 'WY2-20'], ['ASP-6', 'L 8R', '2140'], ['AVM-6', '0.17A'], ['PMX-G1', '7759'], ['CRUNCH', 'G2', 'AQ2-22', '2224'], ['GAB 5G-2', 'M53', '2225'], ['MGP110A', '1030', '2226'], ['ASP-7', 'L 8R', '2230'], ['AVM-7', '0.17A'],
  // Bitmap 8
  ['CRUNCH', 'G3', 'AQ3-23', '2324'], ['GAB 5G-3', 'M54', '2325'], ['MGP111A', '1041', '2326'], ['ASP-8', 'L 8R', '2330'], ['AVM-8', '0.17A'],
  ['CRUNCH', 'G4', 'AQ4-24', '2424'], ['GAB 5G-4', 'M54', '2423'], ['MGP112A', '1051', '2425'], ['ASP-9', 'L 8R', '2428'], ['MVB-9', '0.17A'], ['RIMECO', 'LP5X 16GB', 'R16G-8533', '2424 KTB'], ['MGS742', '00B1', '2425'],
  // Bitmap 10
  ['CRUNCH', 'G5', 'AQ5-25', '2526'], ['MGP113A', '1062', '2527'], ['ASP-10', 'L 8R', '2530'], ['MVB-10', '0.17A'],
  // Smallgrain 10 Ultra
  ['ZOOM 120X'], ['108MP OIS'],
  // Smallgrain 17
  ['QUORK', 'SD8E5', 'KE524GMZ', '102'],
  // Ledge 50 Ultra
  ['QUORK', 'SD8SG3', 'KC226GMZ', '102'],
  // Ledge 60 Pro
  ['MEDLEY', 'T8350X', 'EX-ZA', '2512'], ['MEDLEY', 'R6195', '2509'], ['MEDLEY', 'W6639', '2510'],
  // Flourish
  ['QUORK', 'SD8G5', 'KE326GMZ', '101'],
  // Flourish 27
  ['QUORK', 'SD8EE6', 'KE341GMZ', '102'],
  // Slab 8
  ['PIT-12', 'MGA1202', 'L04KW377', '2033'], ['RIMECO', 'LP4X 3GB', 'R3X-4266', '2031 KTB'], ['STASHA', 'NV-032G', 'S7F032T', '2030'], ['MWL-52C', '339S00', '2032'], ['MTC-15', '343S', '2029'], ['MSP-S8', 'L 4R', '2033'], ['LCD-102R', '2160x1620', 'LTN 2034'], ['TCN-77', 'JK2', '2028'],
  // Slab 9
  ['MWL-61C', '339S01', '2130'], ['MTC-16', '343S', '2127'], ['PIT-13', 'MGA1301', 'L05KW121', '2133'],
  // Slab Air 4
  ['MSP-SA4', 'L 4R', '2039'],
  // Slab Mini 6
  ['MSP-SM6', 'L 4R', '2134'],
  // Slab Pro 11 (2022)
  ['RIMECO', 'LP5 4GB', 'R4G-6400', '2236 KTB'],
  // Slab 10
  ['MSP-S10', 'L 4R', '2238'], ['LCD-109R', 'MG1640'],
];
function indexOf(print) {
  const i = print ? PRINTS.findIndex((p) => p[0] === print || (Array.isArray(p) && p.slice(0, 2).join(' ') === print)) : 0;
  if (i < 0) throw new Error(`no chip print ${print}`);
  return i;
}
/** Material that carries this label. */
export const atlasOf = (print) => PRINT_ATLASES[Math.floor(indexOf(print) / SHEET)];
export const printsOn = (atlas) => PRINTS.slice(PRINT_ATLASES.indexOf(atlas) * SHEET).slice(0, SHEET);
export function printUV(print, w, h) {
  const i = indexOf(print) % SHEET, s = Math.max(w, h);
  return (x, y) => [(i % 8 + 0.5 + x / s * 0.94) / 8, ((i >> 3) + 0.5 + y / s * 0.94) / 8];
}
