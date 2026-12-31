// The ONE central names file (jobs/02-marketplace.md section 4.2e). Every invented name in the game lives here,
// so any of them can be renamed in one place. Never type a name into other text, art or code: import it from here.
// Never put a real brand name in this file.
// null = TODO: the name is still open. The stage named in the comment chooses it; until then nothing may show it.
export const names = {
  game: {
    title: 'Space Joe', // working title, taken from the repo name
  },

  // The fixed main character, the same in every game (DECISIONS_LOG.md, Stage 2)
  character: { first: 'Joe', last: 'Hartley', full: 'Joe Hartley' },

  // Companies that make things
  companies: {
    mango: { // phones and other devices (AGENTS.md C18, Nate's own example)
      name: 'Mango',
      madeIn: 'Designed by Mango in Owlsburg', // fine print on the back of its devices
      oldPlug: 'Pip', // the small flat charging plug of its older devices
      devices: {
        pulse14: { name: 'Mango Pulse 14', short: 'Pulse 14', modelNumber: 'MP14-A' },
        pulse14jumbo: { name: 'Mango Pulse 14 Jumbo', short: 'Pulse 14 Jumbo', modelNumber: 'MP14-J' },
        pulse15: { name: 'Mango Pulse 15', short: 'Pulse 15', modelNumber: 'MP15-A' },
        pulse15jumbo: { name: 'Mango Pulse 15 Jumbo', short: 'Pulse 15 Jumbo', modelNumber: 'MP15-J' },
        pulse16: { name: 'Mango Pulse 16', short: 'Pulse 16', modelNumber: 'MP16-A' },
        pulse16jumbo: { name: 'Mango Pulse 16 Jumbo', short: 'Pulse 16 Jumbo', modelNumber: 'MP16-J' },
        pulse16slice: { name: 'Mango Pulse 16 Slice', short: 'Pulse 16 Slice', modelNumber: 'MP16-S' },
        pulse17: { name: 'Mango Pulse 17', short: 'Pulse 17', modelNumber: 'MP17-A' },
        pulse17slice: { name: 'Mango Pulse 17 Slice', short: 'Pulse 17 Slice', modelNumber: 'MP17-S' },
        pulse17peel: { name: 'Mango Pulse 17 Peel', short: 'Pulse 17 Peel', modelNumber: 'MP17-P' },
        pulse16nectar: { name: 'Mango Pulse 16 Nectar', short: 'Pulse 16 Nectar', modelNumber: 'MP16-N' },
        pulse16nectarjumbo: { name: 'Mango Pulse 16 Nectar Jumbo', short: 'Pulse 16 Nectar Jumbo', modelNumber: 'MP16-NJ' },
        pulse12: { name: 'Mango Pulse 12', short: 'Pulse 12', modelNumber: 'MP12-A' },
        pulse12nectar: { name: 'Mango Pulse 12 Nectar', short: 'Pulse 12 Nectar', modelNumber: 'MP12-N' },
        pulse13bite: { name: 'Mango Pulse 13 Bite', short: 'Pulse 13 Bite', modelNumber: 'MP13-B' },
        pulse13: { name: 'Mango Pulse 13', short: 'Pulse 13', modelNumber: 'MP13-A' },
        pulse13nectar: { name: 'Mango Pulse 13 Nectar', short: 'Pulse 13 Nectar', modelNumber: 'MP13-N' },
        pulse13nectarjumbo: { name: 'Mango Pulse 13 Nectar Jumbo', short: 'Pulse 13 Nectar Jumbo', modelNumber: 'MP13-NJ' },
        pulse14nectar: { name: 'Mango Pulse 14 Nectar', short: 'Pulse 14 Nectar', modelNumber: 'MP14-N' },
        pulse14nectarjumbo: { name: 'Mango Pulse 14 Nectar Jumbo', short: 'Pulse 14 Nectar Jumbo', modelNumber: 'MP14-NJ' },
        pulse17nectar: { name: 'Mango Pulse 17 Nectar', short: 'Pulse 17 Nectar', modelNumber: 'MP17-N' },
        pulse17nectarjumbo: { name: 'Mango Pulse 17 Nectar Jumbo', short: 'Pulse 17 Nectar Jumbo', modelNumber: 'MP17-NJ' },
        pulse18nectar: { name: 'Mango Pulse 18 Nectar', short: 'Pulse 18 Nectar', modelNumber: 'MP18-N' }, pulse18nectarjumbo: { name: 'Mango Pulse 18 Nectar Jumbo', short: 'Pulse 18 Nectar Jumbo', modelNumber: 'MP18-NJ' },
        // size and class words for the whole line: Nectar = the top class, Jumbo = the big size
        pulse15nectar: { name: 'Mango Pulse 15 Nectar', short: 'Pulse 15 Nectar', modelNumber: 'MP15-N' },
        pulse15nectarjumbo: { name: 'Mango Pulse 15 Nectar Jumbo', short: 'Pulse 15 Nectar Jumbo', modelNumber: 'MP15-NJ' },
      },
    },
    zapnada: { name: 'ZAPNADA' }, // anti-static bench mats

    // ---- Devices: Bluetooth speakers (data: src/data/devices/bluetooth-speakers.js) ----
    jabble: { // big-name party speakers
      name: 'Jabble',
      devices: {
        nibble2: { name: 'Jabble Nibble 2', short: 'Nibble 2', modelNumber: 'JB-N2' },
        dangle3: { name: 'Jabble Dangle 3', short: 'Dangle 3', modelNumber: 'JB-D3' },
      },
    },
    hanker: { // charger company that also makes good-value speakers
      name: 'Hanker',
      devices: {
        loudbar2: { name: 'Hanker Loudbar 2', short: 'Loudbar 2', modelNumber: 'HK-LB2' },
        loudbarPint: { name: 'Hanker Loudbar Pint', short: 'Loudbar Pint', modelNumber: 'HK-LP1' },
      },
    },
    phony: { // old electronics giant
      name: 'Phony',
      devices: {
        thudling10: { name: 'Phony Thudling 10', short: 'Thudling 10', modelNumber: 'PH-T10' },
      },
    },
    kathumpo: { // online-only bargain brand
      name: 'Kathumpo',
      devices: {
        rumbleLoaf: { name: 'Kathumpo Rumble Loaf', short: 'Rumble Loaf', modelNumber: 'KT-RL1' },
        wedge3: { name: 'Kathumpo Wedge 3', short: 'Wedge 3', modelNumber: 'KT-W3' },
        bruiser2: { name: 'Kathumpo Bruiser II', short: 'Bruiser II', modelNumber: 'KT-B2' },
      },
    },
    mehday: { // a big store's own cheap brand
      name: 'MehDay',
      devices: {
        squareLoop: { name: 'MehDay Square Loop', short: 'Square Loop', modelNumber: 'MD-SL1' },
        bigPuck: { name: 'MehDay Big Puck', short: 'Big Puck', modelNumber: 'MD-BP1' },
      },
    },
  },

  // Tools and bench gear (models: src/models/tools/)
  tools: {
    screwdriverSet: { brand: 'Stripwell', name: 'Stripwell 14-Bit Screwdriver Set', short: 'Screwdriver set', modelNumber: 'SW-14' }, // cheap, soft bits
    pryTool: { brand: 'Stripwell', name: 'Stripwell Pry Stick', short: 'Pry stick', modelNumber: 'SW-PS1' },
    multimeter: { brand: 'Ohmly', name: 'Ohmly OK-20 Multimeter', short: 'Multimeter', modelNumber: 'OK-20' }, // 20 selector positions
    deskLamp: { brand: 'Glowmo', name: 'Glowmo Bendy Desk Lamp', short: 'Desk lamp', modelNumber: 'GM-L2' },
    battery9V: { brand: 'Fizzlecell', name: 'Fizzlecell 9V Battery', short: '9V battery', modelNumber: 'FC-9V' }, // in the multimeter
    alcohol: { brand: 'Dabwell', name: 'Dabwell Rubbing Alcohol', short: 'Rubbing alcohol', modelNumber: null }, // 70% isopropyl, 473 ml
    glue: { brand: 'Clingleton', name: 'Clingleton Clear Flexible Glue', short: 'Glue', modelNumber: null }, // 28 ml tube
    charger: { brand: 'Hanker', name: 'Hanker Trickle 10', short: 'Phone charger', modelNumber: 'HK-T10' }, // 5 V, 2 A; same company as companies.hanker
  },

  // Apps, sites and services
  apps: {
    localMarket: 'Marketplace', // the local market [DECIDED, Nate]
    nationalMarket: 'e-Buy',    // the national market [DECIDED, Nate]
    paymentApp: null,           // TODO (Stage 4, markets): the app buyers use to pay at a meetup
  },
  carrier: 'FedUp Express',     // parcels and the depot [DECIDED, Nate]

  // STAND-IN people and household things for the markets, until the simulation and dialogue agents fill them.
  people: {
    first: ['Dana', 'Marcus', 'Priya', 'Tom', 'Elsie', 'Ramon', 'Kelly', 'Gordon', 'Mei', 'Sam', 'Brianna', 'Otis', 'Lena', 'Victor', 'June', 'Hassan', 'Nora', 'Cliff', 'Ada', 'Wes'],
    last: ['Pruitt', 'Vance', 'Okafor', 'Lindqvist', 'Moreno', 'Tillman', 'Baxter', 'Huang', 'Delgado', 'Frost', 'Keane', 'Sutter', 'Abbott', 'Novak', 'Ibarra', 'Crowe'],
    handles: ['retro', 'garage', 'bargain', 'volt', 'attic', 'spare', 'bolt', 'fixit', 'lucky', 'old', 'north', 'copper'],
    handleEnds: ['finds', 'shed', 'parts', 'trader', 'box', 'depot', 'picker', 'gear'],
    areas: ['Maple Row', 'Old Mill', 'Harbor Flats', 'Pine Hollow', 'Kettle Street', 'Eastfield', 'Brickyard', 'Cedar Rise'],
  },

  // Places
  places: {
    owlsburg: 'Owlsburg',       // where Mango designs its devices. NOT the player's town
    town: null,                 // TODO (Stage 5, town): the town Joe lives in
    uptown: 'Uptown',           // the three areas of the town [DECIDED, Nate]
    downtown: 'Downtown',
    suburbs: 'Suburbs',
  },

  // Businesses in the town
  shops: {
    electronicsParts: null,     // TODO (Stage 6): the electronics parts shop
    hardware: null,             // TODO (Stage 6): the hardware shop
    auctionHouse: null,         // TODO (Stage 6): the auction house
    scrapyard: null,            // TODO (Stage 5, town): the outdoor scrapyard
  },
};
