// The electronics shared by simple Bluetooth speakers: pin lists of the chips and the small parts each one needs.
// Pin lists are in pin order; '-' = not used. The layout tool puts every small part next to the pin it serves.
export const SOC40 = 'VDDIO K1 K2 K3 K4 LEDA CHG AMPEN MICP MICB AGND DACP DACN VREF AVDD K5 VBAT SWDC DVDD EN RF - XO XI GND SDA SCL TX RX AUXD FCS FDO VDDIO FCK FDI RST AUXL AUXR ADC -';
export const SOC48 = `${SOC40} CDET CCLK CCMD CDAT - - - GND`;
export const AMP20 = 'SPKP SPKP PVDD PVDD AMPEN BYP GND AINP AINN GND - GND GND AGC GND PVDD PVDD SPKN SPKN GND';
export const AMP8 = 'AMPEN BYP AINP AINN SPKP PVDD GND SPKN';

// Sound helper chip on Bluetooth modules (line input, microphone)
export const CODEC24 = 'VDDIO GND SDA SCL VREF AVDD AGND AUXL AUXR - - - GND - - VDDIO - - MICP MICB - - GND -';

export function around({ soc = 'U1', amp = 'U2', flash, charger, boost, keys = 0, light = true, usb = 'USB1', aux = false, extra = [] }) {
  const out = [], R = (at, nets, mark = '103', kind = 'r0402') => out.push([kind, at, nets, kind === 'r0402' ? {} : { mark }]), C = (at, nets, kind = 'c0402', o) => out.push([kind, at, nets, o]);
  if (soc) {
    for (const p of ['VDDIO', 'AVDD', 'DVDD', 'VREF', 'VBAT']) C(`${soc}.${p}`, `${p} GND`);
    C(`${soc}.33`, 'VDDIO GND'); C(`${soc}.AVDD`, 'AVDD GND', 'c0603'); C(`${soc}.DVDD`, 'DVDD GND', 'c0603');
    C(`${soc}.XI`, 'XI GND'); C(`${soc}.XO`, 'XO GND');
    out.push(['ind3', `${soc}.SWDC`, 'SWDC DVDD', { mark: '4R7' }]);
    out.push(['fb0603', `${soc}.VBAT`, 'VBAT VDDIO']);
    C(`${soc}.RF`, 'RF GND'); out.push(['c0402', `${soc}.RF`, 'RF ANT', { grey: true }]); C(`${soc}.RF`, 'ANT GND', 'c0402', { grey: true });
    R(`${soc}.RST`, 'RST VDDIO'); C(`${soc}.RST`, 'RST GND'); R(`${soc}.EN`, 'EN VBAT'); R(`${soc}.ADC`, 'ADC VBAT', '104'); R(`${soc}.ADC`, 'ADC GND', '104');
    R(`${soc}.MICB`, 'MICB MICP', '222'); C(`${soc}.MICP`, 'MICP GND');
    for (let i = 1; i <= keys; i++) R(`${soc}.K${i}`, `K${i} VDDIO`);
    if (light) R('LED1', 'LEDA LEDK', '102', 'r0603');
  }
  if (amp) {
    C(`${amp}.AINP`, 'DACP AINQ', 'c0603'); R(`${amp}.AINP`, 'AINQ AINP', '203', 'r0603'); C(`${amp}.AINN`, 'DACN AINM', 'c0603'); R(`${amp}.AINN`, 'AINM AINN', '203', 'r0603');
    C(`${amp}.BYP`, 'BYP GND', 'c0603'); C(`${amp}.PVDD`, 'PVDD GND', 'c0805'); C(`${amp}.PVDD`, 'PVDD GND'); R(`${amp}.AMPEN`, 'AMPEN GND', '104');
    C(`${amp}.SPKP`, 'SPKP GND', 'c0603'); C(`${amp}.SPKN`, 'SPKN GND', 'c0603');
  }
  if (flash) C(flash, 'VDDIO GND');
  if (charger) { C(`${charger}.VBUS`, 'VBUS GND', 'c0805'); C(`${charger}.VBAT`, 'VBAT GND', 'c0805'); R(`${charger}.PROG`, 'PROG GND', '222', 'r0603'); R(`${charger}.CHG`, 'CHG VBUS', '102', 'r0603'); }
  if (boost) { C(`${boost}.VBAT`, 'VBAT GND', 'c0805'); R(`${boost}.FB`, 'FB PVDD', '104', 'r0603'); R(`${boost}.FB`, 'FB GND', '203', 'r0603'); C(`${boost}.SW`, 'PVDD GND', 'c0805'); }
  else if (amp) out.push(['r0805', `${amp}.PVDD`, 'PVDD VBAT', { mark: '000' }]);
  if (usb) { out.push(['c0603', `${usb}.VBUS`, 'VBUS GND', {}]); R(`${usb}.VBUS`, 'VBUS CDETV', '103', 'r0603'); }
  if (aux) { for (const s of ['L', 'R']) { C(`${aux}.AUX${s}J`, `AUX${s}J AUX${s}`, 'c0603'); R(`${aux}.AUX${s}J`, `AUX${s}J GND`, '104'); } }
  return [...out, ...extra];
}
