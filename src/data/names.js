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
    motormoth: { // phones and radios, an old maker with screens that run over the edge
      name: 'Motormoth',
      madeIn: 'Designed by Motormoth',
      devices: {
        ledgeplus: { name: 'Motormoth Ledge+', short: 'Ledge+', modelNumber: 'MM-01P' },
        ledge20pro: { name: 'Motormoth Ledge 20 Pro', short: 'Ledge 20 Pro', modelNumber: 'MM-20P' },
        ledge30pro: { name: 'Motormoth Ledge 30 Pro', short: 'Ledge 30 Pro', modelNumber: 'MM-30P' },
        ledge30ultra: { name: 'Motormoth Ledge 30 Ultra', short: 'Ledge 30 Ultra', modelNumber: 'MM-30U' },
        ledge40pro: { name: 'Motormoth Ledge 40 Pro', short: 'Ledge 40 Pro', modelNumber: 'MM-40P' },
        ledge50ultra: { name: 'Motormoth Ledge 50 Ultra', short: 'Ledge 50 Ultra', modelNumber: 'MM-50U' },
        ledge60pro: { name: 'Motormoth Ledge 60 Pro', short: 'Ledge 60 Pro', modelNumber: 'MM-60P' },
        flourish: { name: 'Motormoth Flourish', short: 'Flourish', modelNumber: 'MM-FL1' },
        flourish27: { name: 'Motormoth Flourish 27', short: 'Flourish 27', modelNumber: 'MM-FL27' },
      },
    },
    smallgrain: { // phones, much phone for little money
      name: 'Smallgrain',
      madeIn: 'Designed by Smallgrain',
      devices: {
        smallgrain13ultra: { name: 'Smallgrain 13 Ultra', short: 'Smallgrain 13 Ultra', modelNumber: 'SG-13U' },
        smallgrain17ultra: { name: 'Smallgrain 17 Ultra', short: 'Smallgrain 17 Ultra', modelNumber: 'SG-17U' },
        smallgrain17: { name: 'Smallgrain 17', short: 'Smallgrain 17', modelNumber: 'SG-17A' },
        smallgrain15ultra: { name: 'Smallgrain 15 Ultra', short: 'Smallgrain 15 Ultra', modelNumber: 'SG-15U' },
        smallgrain15: { name: 'Smallgrain 15', short: 'Smallgrain 15', modelNumber: 'SG-15A' },
        smallgrain14ultra: { name: 'Smallgrain 14 Ultra', short: 'Smallgrain 14 Ultra', modelNumber: 'SG-14U' },
        smallgrain14: { name: 'Smallgrain 14', short: 'Smallgrain 14', modelNumber: 'SG-14A' },
        smallgrain13pro: { name: 'Smallgrain 13 Pro', short: 'Smallgrain 13 Pro', modelNumber: 'SG-13P' },
        smallgrain13: { name: 'Smallgrain 13', short: 'Smallgrain 13', modelNumber: 'SG-13A' },
        smallgrain12pro: { name: 'Smallgrain 12 Pro', short: 'Smallgrain 12 Pro', modelNumber: 'SG-12P' },
        smallgrain12: { name: 'Smallgrain 12', short: 'Smallgrain 12', modelNumber: 'SG-12A' },
        smallgrain11ultra: { name: 'Smallgrain 11 Ultra', short: 'Smallgrain 11 Ultra', modelNumber: 'SG-11U' },
        smallgrain11: { name: 'Smallgrain 11', short: 'Smallgrain 11', modelNumber: 'SG-11A' },
        smallgrain10ultra: { name: 'Smallgrain 10 Ultra', short: 'Smallgrain 10 Ultra', modelNumber: 'SG-10U' },
        smallgrain10pro: { name: 'Smallgrain 10 Pro', short: 'Smallgrain 10 Pro', modelNumber: 'SG-10P' },
        smallgrain10: { name: 'Smallgrain 10', short: 'Smallgrain 10', modelNumber: 'SG-10A' },
      },
    },
    askalot: { // phones, from the company behind the search box everybody asks
      name: 'Askalot',
      madeIn: 'Made by Askalot',
      devices: {
        bitmap10proxl: { name: 'Askalot Bitmap 10 Pro XL', short: 'Bitmap 10 Pro XL', modelNumber: 'AB-10C' },
        bitmap10pro: { name: 'Askalot Bitmap 10 Pro', short: 'Bitmap 10 Pro', modelNumber: 'AB-10B' },
        bitmap10: { name: 'Askalot Bitmap 10', short: 'Bitmap 10', modelNumber: 'AB-10A' },
        bitmap9proxl: { name: 'Askalot Bitmap 9 Pro XL', short: 'Bitmap 9 Pro XL', modelNumber: 'AB-09PX' },
        bitmap9pro: { name: 'Askalot Bitmap 9 Pro', short: 'Bitmap 9 Pro', modelNumber: 'AB-09P' },
        bitmap9: { name: 'Askalot Bitmap 9', short: 'Bitmap 9', modelNumber: 'AB-09A' },
        bitmap8pro: { name: 'Askalot Bitmap 8 Pro', short: 'Bitmap 8 Pro', modelNumber: 'AB-08P' },
        bitmap8: { name: 'Askalot Bitmap 8', short: 'Bitmap 8', modelNumber: 'AB-08A' },
        bitmap7pro: { name: 'Askalot Bitmap 7 Pro', short: 'Bitmap 7 Pro', modelNumber: 'AB-07P' },
        bitmap7: { name: 'Askalot Bitmap 7', short: 'Bitmap 7', modelNumber: 'AB-07A' },
        bitmap6pro: { name: 'Askalot Bitmap 6 Pro', short: 'Bitmap 6 Pro', modelNumber: 'AB-06P' },
        bitmap6: { name: 'Askalot Bitmap 6', short: 'Bitmap 6', modelNumber: 'AB-06A' },
        bitmap5: { name: 'Askalot Bitmap 5', short: 'Bitmap 5', modelNumber: 'AB-05A' },
      },
    },
    samwich: { // phones, the big rival of Mango
      name: 'Samwich',
      madeIn: 'Made by Samwich Electronics',
      devices: {
        milkyway20ultra: { name: 'Samwich Milkyway 20 Ultra', short: 'Milkyway 20 Ultra', modelNumber: 'SW-20C' },
        milkyway23: { name: 'Samwich Milkyway 23', short: 'Milkyway 23', modelNumber: 'SW-23A' },
        milkyway23plus: { name: 'Samwich Milkyway 23 Plus', short: 'Milkyway 23 Plus', modelNumber: 'SW-23B' },
        milkyway23ultra: { name: 'Samwich Milkyway 23 Ultra', short: 'Milkyway 23 Ultra', modelNumber: 'SW-23C' },
        milkyway24: { name: 'Samwich Milkyway 24', short: 'Milkyway 24', modelNumber: 'SW-24A' },
        milkyway24plus: { name: 'Samwich Milkyway 24 Plus', short: 'Milkyway 24 Plus', modelNumber: 'SW-24B' },
        milkyway24ultra: { name: 'Samwich Milkyway 24 Ultra', short: 'Milkyway 24 Ultra', modelNumber: 'SW-24C' },
        milkyway25: { name: 'Samwich Milkyway 25', short: 'Milkyway 25', modelNumber: 'SW-25A' },
        milkyway25plus: { name: 'Samwich Milkyway 25 Plus', short: 'Milkyway 25 Plus', modelNumber: 'SW-25B' },
        milkyway25edge: { name: 'Samwich Milkyway 25 Edge', short: 'Milkyway 25 Edge', modelNumber: 'SW-25C' },
        milkyway25ultra: { name: 'Samwich Milkyway 25 Ultra', short: 'Milkyway 25 Ultra', modelNumber: 'SW-25D' },
        milkyway26: { name: 'Samwich Milkyway 26', short: 'Milkyway 26', modelNumber: 'SW-26A' },
        milkyway26plus: { name: 'Samwich Milkyway 26 Plus', short: 'Milkyway 26 Plus', modelNumber: 'SW-26B' },
        milkyway26ultra: { name: 'Samwich Milkyway 26 Ultra', short: 'Milkyway 26 Ultra', modelNumber: 'SW-26C' },
        milkyway22ultra: { name: 'Samwich Milkyway 22 Ultra', short: 'Milkyway 22 Ultra', modelNumber: 'SW-22C' },
        milkyway22plus: { name: 'Samwich Milkyway 22 Plus', short: 'Milkyway 22 Plus', modelNumber: 'SW-22B' },
        milkyway22: { name: 'Samwich Milkyway 22', short: 'Milkyway 22', modelNumber: 'SW-22A' },
        milkyway21ultra: { name: 'Samwich Milkyway 21 Ultra', short: 'Milkyway 21 Ultra', modelNumber: 'SW-21C' },
        milkyway21plus: { name: 'Samwich Milkyway 21 Plus', short: 'Milkyway 21 Plus', modelNumber: 'SW-21B' },
        milkyway21: { name: 'Samwich Milkyway 21', short: 'Milkyway 21', modelNumber: 'SW-21A' },
        milkyway20plus: { name: 'Samwich Milkyway 20 Plus', short: 'Milkyway 20 Plus', modelNumber: 'SW-20B' },
        milkyway20: { name: 'Samwich Milkyway 20', short: 'Milkyway 20', modelNumber: 'SW-20A' },
      },
    },
    mango: { // phones and other devices (AGENTS.md C18, Nate's own example)
      name: 'Mango',
      madeIn: 'Designed by Mango in Owlsburg', // fine print on the back of its devices
      oldPlug: 'Pip', // the small flat charging plug of its older devices
      devices: {
        slab8: { name: 'Mango Slab 8', short: 'Slab 8', modelNumber: 'MS8-A' }, // tablets: Slab
        slab9: { name: 'Mango Slab 9', short: 'Slab 9', modelNumber: 'MS9-A' },
        slabair4: { name: 'Mango Slab Air 4', short: 'Slab Air 4', modelNumber: 'MSA4-A' },
        slabair5: { name: 'Mango Slab Air 5', short: 'Slab Air 5', modelNumber: 'MSA5-A' },
        slabpro11a: { name: 'Mango Slab Pro 11 (2020)', short: 'Slab Pro 11 (2020)', modelNumber: 'MSP11-A' },
        slabpro11b: { name: 'Mango Slab Pro 11 (2021)', short: 'Slab Pro 11 (2021)', modelNumber: 'MSP11-B' },
        slabpro13a: { name: 'Mango Slab Pro 13 (2020)', short: 'Slab Pro 13 (2020)', modelNumber: 'MSP13-A' },
        slabpro13b: { name: 'Mango Slab Pro 13 (2021)', short: 'Slab Pro 13 (2021)', modelNumber: 'MSP13-B' },
        slabmini6: { name: 'Mango Slab Mini 6', short: 'Slab Mini 6', modelNumber: 'MSM6-A' },
        slab10: { name: 'Mango Slab 10', short: 'Slab 10', modelNumber: 'MS10-A' },
        slabpro11c: { name: 'Mango Slab Pro 11 (2022)', short: 'Slab Pro 11', modelNumber: 'MSP11-C' },
        pulse14: { name: 'Mango Pulse 14', short: 'Pulse 14', modelNumber: 'MP14-A' },
        pulse14jumbo: { name: 'Mango Pulse 14 Plus', short: 'Pulse 14 Plus', modelNumber: 'MP14-J' },
        pulse15: { name: 'Mango Pulse 15', short: 'Pulse 15', modelNumber: 'MP15-A' },
        pulse15jumbo: { name: 'Mango Pulse 15 Plus', short: 'Pulse 15 Plus', modelNumber: 'MP15-J' },
        pulse16: { name: 'Mango Pulse 16', short: 'Pulse 16', modelNumber: 'MP16-A' },
        pulse16jumbo: { name: 'Mango Pulse 16 Plus', short: 'Pulse 16 Plus', modelNumber: 'MP16-J' },
        pulse16slice: { name: 'Mango Pulse 16e', short: 'Pulse 16e', modelNumber: 'MP16-S' },
        pulse17: { name: 'Mango Pulse 17', short: 'Pulse 17', modelNumber: 'MP17-A' },
        pulse17slice: { name: 'Mango Pulse 17e', short: 'Pulse 17e', modelNumber: 'MP17-S' },
        pulse17peel: { name: 'Mango Pulse Air', short: 'Pulse Air', modelNumber: 'MP17-P' },
        pulse16nectar: { name: 'Mango Pulse 16 Pro', short: 'Pulse 16 Pro', modelNumber: 'MP16-N' },
        pulse16nectarjumbo: { name: 'Mango Pulse 16 Pro Max', short: 'Pulse 16 Pro Max', modelNumber: 'MP16-NJ' },
        pulse12bite: { name: 'Mango Pulse 12 mini', short: 'Pulse 12 mini', modelNumber: 'MP12-B' },
        pulse12: { name: 'Mango Pulse 12', short: 'Pulse 12', modelNumber: 'MP12-A' },
        pulse12nectar: { name: 'Mango Pulse 12 Pro', short: 'Pulse 12 Pro', modelNumber: 'MP12-N' },
        pulse12nectarjumbo: { name: 'Mango Pulse 12 Pro Max', short: 'Pulse 12 Pro Max', modelNumber: 'MP12-NJ' },
        pulse13bite: { name: 'Mango Pulse 13 mini', short: 'Pulse 13 mini', modelNumber: 'MP13-B' },
        pulse13: { name: 'Mango Pulse 13', short: 'Pulse 13', modelNumber: 'MP13-A' },
        pulse13nectar: { name: 'Mango Pulse 13 Pro', short: 'Pulse 13 Pro', modelNumber: 'MP13-N' },
        pulse13nectarjumbo: { name: 'Mango Pulse 13 Pro Max', short: 'Pulse 13 Pro Max', modelNumber: 'MP13-NJ' },
        pulse14nectar: { name: 'Mango Pulse 14 Pro', short: 'Pulse 14 Pro', modelNumber: 'MP14-N' },
        pulse14nectarjumbo: { name: 'Mango Pulse 14 Pro Max', short: 'Pulse 14 Pro Max', modelNumber: 'MP14-NJ' },
        pulse17nectar: { name: 'Mango Pulse 17 Pro', short: 'Pulse 17 Pro', modelNumber: 'MP17-N' },
        pulse17nectarjumbo: { name: 'Mango Pulse 17 Pro Max', short: 'Pulse 17 Pro Max', modelNumber: 'MP17-NJ' },
        pulse18nectar: { name: 'Mango Pulse 18 Pro', short: 'Pulse 18 Pro', modelNumber: 'MP18-N' }, pulse18nectarjumbo: { name: 'Mango Pulse 18 Pro Max', short: 'Pulse 18 Pro Max', modelNumber: 'MP18-NJ' },
        // shown words, Nate's pick: Pro, Pro Max, Plus, mini, e, Air. In the keys they are nectar, nectarjumbo, jumbo, bite, slice, peel
        pulse15nectar: { name: 'Mango Pulse 15 Pro', short: 'Pulse 15 Pro', modelNumber: 'MP15-N' },
        pulse15nectarjumbo: { name: 'Mango Pulse 15 Pro Max', short: 'Pulse 15 Pro Max', modelNumber: 'MP15-NJ' },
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
