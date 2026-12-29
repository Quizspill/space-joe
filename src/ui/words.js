// What the speaker does and where the probes were, in words. There is no audio yet, so sounds are written down too.
export const LIGHTS = {
  off: 'Light off', charging: 'Charging light on', charging_flicker: 'Charging light flickers', full: 'Light shows full', low: 'Low battery light', on: 'Light on',
};
export const SOUNDS = {
  none: 'No sound', clean: 'Plays clearly', quiet: 'Plays too quietly', scratchy: 'Sounds scratchy', crackle: 'Crackles', rattle: 'Buzzes on low notes', hiss: 'Hisses',
};
export const SMELLS = { burnt: 'Smells burnt', sweet: 'Smells sweet' };

/** "battery+" -> "battery plug", "board.battery_2-" -> "battery 2 socket", "driver.plug:a" -> "driver plug" (ids: src/repair/meter.js). */
export function pointName(id) {
  if (!id) return 'nothing';
  const [, board, part, number, plug] = /^(board\.)?([a-z]+)(?:_(\d+))?(\.plug)?/.exec(id);
  if (part === 'port') return 'charge port';
  return `${part}${number ? ` ${number}` : ''}${board ? ' socket' : plug || part === 'battery' ? ' plug' : ' terminals'}`;
}

export function readingPlace({ red, black }) {
  if (!red && !black) return 'in the air';
  const a = pointName(red), b = pointName(black);
  return a === b ? a : `${a} to ${b}`;
}

export function testWords({ light, sound, cable, badButtons = [] }) {
  return [cable ? 'Cable in' : 'Cable out', LIGHTS[light], SOUNDS[sound], badButtons.length && `Not right: ${badButtons.join(', ')}`].filter(Boolean).join('. ');
}
