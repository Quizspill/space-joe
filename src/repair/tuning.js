// Every tunable number of the repair simulation. All are START VALUES unless a line says otherwise: change them here, nowhere else.
// Forces are 0 to 1 of what a hand can do. src/config/start-values.js should take this object in as `repair`.
export const repairTuning = {
  warning: {
    graceSeconds: 0.45,       // how long a hand must stay over the limit before the mistake happens (rested)
    tiredGraceSeconds: 0.25,  // the same at 23:00
    recoverPerSecond: 1.5,    // how fast the strain goes away after backing off
    tintFromBeginner: 0.6,    // danger at which the red tint starts at skill level 1 (later than an expert's)
    tintFromExpert: 0.3,      // the same at the top level
    tintMaxBeginner: 0.55,    // strongest tint at level 1 (fainter than an expert's)
    tintMaxExpert: 0.9,
    expertLevel: 10,
    tiredFaint: 0.25,         // share of the tint that gets lost when fully tired: warning signs are harder to notice
    minSetting: 0.3,          // the setting can turn the tint down to this, never off
  },
  hands: {
    driftMm: 1.6,             // hand drift at the tool tip when fully tired
    tremor: 0.22,             // share by which the pressure wobbles when fully tired
    tiredTilt: 0.25,          // how crooked a tired hand holds the screwdriver
    slipsPerMinute: 5,        // chance per minute of real time of a tired slip, only while a hand already works near the limit
  },
  screw: {
    mmPerTurn: 2.2,           // a 9 mm screw takes about 4 turns: fewer than real life, so it stays a pleasure
    minTurns: 2, maxTurns: 5,
    windUp: 0.6,              // force that builds up per radian while the screw does not move
    free: 0.12,               // force needed once it is loose
    breakLoose: 0.45,         // extra force to start a screw that was done up to 1
    rustGrip: 1,              // extra force needed by a fully rusted or glued screw
    speedDrag: 0.025,         // extra force per radian per second
    rockLoosens: 0.12,        // how much rust lets go each time the player rocks the screw the other way
    rockWedged: 0.08,         // how much a stripped screw gives each time a wedged flat bit is rocked
    pressBest: 0.55, pressGrind: 0.9, // good pressure, and the pressure that grinds the head away
    slipWear: 0.22,           // head damage per slip, more with a wrong bit
    bitWearSlip: 0.03, bitWearTurn: 0.0006, // the starter bits are soft metal
    snapForce: 0.95, rustWeakens: 0.35,     // a rusted screw snaps earlier
    tightPerRadian: 0.35,     // how fast it gets tight once it is all the way in
    snug: 0.5, overTight: 1.3,// tight enough, and where the plastic post cracks
    tooLongMm: 1.5,           // a screw this much longer than the right one pushes through
  },
  // How well a bit holds a screw: 1 = right bit. Anything not listed does not turn it at all.
  bitFit: { oneSizeOff: 0.5, twoSizesOff: 0.22, flatInCross: 0.32, crossInStar: 0.22, starInCross: 0.18, wedgedFlat: 0.42 },
  // strength: force to let go. angle: best degrees between tool and seam. tough: force the part stands before it cracks.
  // rate: how fast it lets go. refit: 'snap' goes back by pressing, 'glue' needs glue to hold well again
  bonds: {
    clips:    { strength: 0.4, angle: 30, tough: 0.75, rate: 2.2, refit: 'snap' },
    fit:      { strength: 0.35, angle: 30, tough: 0.8, rate: 2.2, refit: 'snap' },
    rubber:   { strength: 0.35, angle: 25, tough: 0.8, rate: 1.6, refit: 'snap' },
    glue:     { strength: 0.45, angle: 15, tough: 0.8, rate: 0.7, refit: 'glue' },
    silicone: { strength: 0.35, angle: 15, tough: 0.8, rate: 0.9, refit: 'glue' },
    paste:    { strength: 0.3, angle: 15, tough: 0.8, rate: 1.1, refit: 'glue' },
    tape:     { strength: 0.3, angle: 10, tough: 0.8, rate: 0.9, refit: 'glue' },
    solder:   { strength: 0.9, angle: 15, tough: 0.8, rate: 0.3, refit: 'glue' }, // chips: needs hot air, which he does not have yet
    resin:    { strength: 0.45, angle: 15, tough: 0.8, rate: 0.6, refit: 'glue' },
  },
  pry: {
    wrongAngle: 1.3,          // extra strain at 45 degrees off the best angle
    metalTool: 1.5,           // extra strain with a screwdriver used as a pry tool
    fingers: 0.7,             // fingers are gentler and weaker
    batteryTough: 0.62,       // a soft pouch takes less bending than plastic
    batteryGlue: 0.8,         // battery glue is made to let go more easily
    swollenTough: 0.75,       // a swollen one less again
    oldGlueHolds: 0.35, wetGlueHolds: 0.55, glueDryMinutes: 480, // game minutes
    pressTooHard: 0.85,
  },
  lift: { clearMm: 12, resistMm: 3, forceLimit: 0.7, tearStretch: 1.25, jamTilt: 35 },
  place: { offsetMm: 1.5, tiltDeg: 8, press: 0.25, tooHard: 0.85 },
  plug: { hold: 0.35, wiresHurt: 1.9, badAngle: 25, latchShut: 2.4, rate: 2.5, holds: 0.8, touches: 0.35, pushNeeded: 0.4 },
  clean: { strokesMm: 60, portBend: 0.7, dryMinutes: 20, alcoholDryMinutes: 10 }, // START VALUES: game minutes, so real seconds. A whole night was no fun
  power: {
    cellEmpty: 3.0, cellFull: 4.2, sag: 1.35, cutOff: 3.1, // volts for one battery cell
    usb: 5.05, wakeMinutes: 3,  // game minutes on the cable until a sleeping safety circuit wakes up
    looseShowsAfter: 12,        // game minutes of play until a half-loose plug cuts out
    goodHealth: 0.6,
  },
  // What counts as looking at a spot: facing 1 = straight at the camera, light 1 = right under the lamp, distance from eye to spot
  inspect: { facing: 0.5, light: 0.35, mm: 260, portMm: 140 }, // you have to look INTO a port, so closer
  static: { minutesToCharge: 20, dry: { winter: 1, autumn: 0.35, spring: 0.2, summer: 0 }, zapAt: 0.75 },
  lost: { rollsAway: 0.12 },    // chance that a screw left on the bare mat rolls off when a part is moved
  jobs: {
    pay: 25,                    // the neighbour's job. jobs/01 section 3.10: simple jobs pay $15 to $120
    phonePay: 60,               // a neighbour's phone. START VALUE, inside the same $15 to $120
    textAfter: 30,              // game minutes (30 real seconds) from handing a job back to the next text. START VALUE
    phoneShare: 0.5,            // chance that a text is about a phone, not a speaker. START VALUE
    damageCut: 0.4,             // share of the pay lost for a crack Joe made
    secondFault: 0.35,          // chance of a hidden second fault
    needsSolder: 0.15,          // chance that Joe's own speaker also has a fault that has to wait for a soldering iron
    wrongStory: 0.2,            // chance that the neighbour describes it wrongly
    openedBefore: 0.3,          // chance that someone already tried to repair it
    sleepingBattery: 0.25,      // chance that a good spare battery reads 0 V until it was charged once
    soakGood: 30,               // game minutes of play that count as a soak test
  },
};
