// Print on component tops. The texture agents draw these into atlases of 8 x 8 cells; cell 0 is blank (plain body).
// UVs keep real proportions: a cell is a square whose side equals the component's longest side.
// Every part number here is invented. Row 0 of the atlas is the bottom row (v = 0), as everywhere.
export const MARKS = {
  ic_epoxy: ['', ['QK3566S', 'Q1828'], ['ZT2866', 'V1846'], ['HX7781', '1833B'], ['NX6140', '18A7'], ['CG5405', '8C21'], ['F25M8', '1749'], ['TB1751', 'R822'],
    ['SA8250', '163905'], ['BLU68X', '1632'], ['PMX892', '1741K'], ['ZTA602', '1809'], ['A6X'], ['G6182'], ['D0528', '1815'], ['PW10K'],
    ['M43A'], ['LVR33'], ['TMP311', '75K8'], ['QX5152', '1801'], ['HK88F', '1719'], ['ACX281', '1746'], ['BQ9818', '1923'], ['FN8033', '1912'], ['SQM491', '1735']],
  resistor_glaze: ['', '103', '102', '472', '104', '222', '000', '1R0', '2R2', '512', '331', '473', '105', 'R10', '5R1', '203'],
  cap_top: ['', ['100', '10V', 'CS'], ['220', '10V', 'CS'], ['470', '10V', 'CD'], ['47', '16V', 'VT']],
  inductor_ferrite: ['', '4R7', '2R2', '100', '6R8'],
};
const key = (m) => [m].flat()[0];
// UV function for a w x h top centred on the origin. mark = first line of the print, or '' for a blank body.
export function markUV(material, mark, w, h) {
  const i = MARKS[material].findIndex((m) => key(m) === mark), s = Math.max(w, h);
  if (i < 0) throw new Error(`no mark ${mark} in ${material}`);
  return (x, y) => [(i % 8 + 0.5 + x / s * 0.94) / 8, ((i >> 3) + 0.5 + y / s * 0.94) / 8];
}
