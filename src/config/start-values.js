// Every tunable START VALUE in the game, in one place. A START VALUE is a first guess: change it here, nowhere else.
// Later stages add their numbers to this object. Each line says what it is and which file it comes from.
// Money is in dollars. Clock hours use the 24-hour clock.
import { repairTuning } from '../repair/tuning.js';

export const config = {
  repair: repairTuning, // forces, wear, risks, pay for a repair: src/repair/tuning.js
  time: {
    gameMinutesPerRealSecond: 1, // [DECIDED, not a guess] 1 real minute = 1 game hour. part-1-spec.md section 5
    awakeHours: 16,              // [DECIDED, not a guess] hours awake each day. part-1-spec.md section 5
    wakeHour: 7,                 // START VALUE: the day starts at 07:00. src/CONTRACT-STAGE2.md, "Rules"
    bedFromHour: 20,             // START VALUE: Joe can go to bed from 20:00. DECISIONS_LOG.md, Stage 2
    tiredFromHour: 21,           // START VALUE: the screen says "Getting tired" from 21:00. reports/stage-2-review.md, finding 6
    veryTiredFromHour: 22,       // START VALUE: the screen says "Very tired" from 22:00. reports/stage-2-review.md, finding 6
    startDate: '2027-06-07',     // START VALUE: day 1, a Monday. DECISIONS_LOG.md, Stage 2
    maxStepSeconds: 0.25,        // START VALUE: longest real time one frame may add, so a freeze never jumps the clock. src/CONTRACT-STAGE2.md, "Rules"
  },
  money: {
    start: 100,                  // START VALUE: money on day 1. part-1-spec.md section 4.1
    foodPerDay: 5,               // START VALUE: food, paid at the start of each new day. CLAUDE.md section 3, "Living costs"
  },
  saving: {
    autosaveGameHours: 2,        // START VALUE: autosave every 2 game hours. src/CONTRACT-STAGE2.md, "Saving"
    maxImportBytes: 50 * 1024 * 1024, // START VALUE: largest save file accepted (50 MB). One money change adds about 180 bytes, so the first 5 MB
                                      // limit would one day have refused the game's own export. reports/stage-2-review.md, finding 11
  },
  walking: {
    speed: 1.4,                  // START VALUE: metres per second. An easy walk
    fastSpeed: 2.6,              // START VALUE: metres per second with Shift held
    speedUp: 9,                  // START VALUE: metres per second gained or lost each second, so starts and stops look natural
    turn: 10,                    // START VALUE: radians per second Joe turns towards where he walks
    bodyRadius: 0.22,            // START VALUE: metres kept from walls and furniture
    reach: 0.9,                  // START VALUE: metres from which he can use a thing
    mouseTurn: 0.0015,           // START VALUE: radians the view turns per pixel of mouse movement
  },
  camera: {
    distance: 2.1,               // START VALUE: metres behind Joe in third person
    side: 0.32,                  // START VALUE: metres to the right, so Joe does not cover what he looks at
    eyeHeight: 1.65,             // START VALUE: metres above the floor, first person
    bob: 0.022,                  // START VALUE: metres his head goes down and up at a normal walk
    stepLength: 0.72,            // START VALUE: metres per step
    lookEase: 18,                // START VALUE: how fast the view catches up with the mouse; lower is softer
    walkFov: 60,                 // START VALUE: degrees from top to bottom while walking
    benchFov: 42,                // START VALUE: degrees at the table: closer, like leaning in
    sitSpeed: 1.6,               // START VALUE: pace of sitting down and standing up; at 1 it takes 2.4 s
  },
  market: {                      // jobs/02-marketplace.md. Both markets
    ebuyFee: 0.1,                // START VALUE: share of each e-Buy sale the site keeps. 4.2c
    disputeFee: 2,               // START VALUE: filing an e-Buy dispute. 4.2c
    buyerDelayMinutes: [30, 240],// START VALUE: game minutes until a buyer turns up for your listing. 4.7 step 5
    newListingsPerDay: 4,        // START VALUE: fresh listings per market each morning
  },
  // FUTURE HOOK: land_for_sale. When all three are reached, the "land for sale" listing appears. CLAUDE.md section 3, "End of Part 1"
  part1Milestone: {
    money: 5000,                 // START VALUE: money saved
    electronicsLevel: 5,         // START VALUE: electronics skill level
    otherJobs: 2,                // START VALUE: how many other jobs also need a level
    otherJobLevel: 3,            // START VALUE: the level those other jobs need
  },
};
