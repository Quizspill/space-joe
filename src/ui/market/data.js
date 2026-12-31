// The shared market data and rules of both apps. No DOM here, so Node can test it. Shapes: DATA.md.
// STAND-IN: listings, people, chat replies and buyer behaviour are made up here until the simulation and dialogue agents replace them.
import { rng } from '../../materials/tex.js';
import { bluetoothSpeakers } from '../../data/devices/bluetooth-speakers.js';
import { readySpeakers } from '../../world/speaker-models.js';
import { phones } from '../../data/devices/phones.js';
import { phoneFaultsFor } from '../../repair/repair.js';

export const CONDITIONS = ['New', 'Used, like new', 'Used, good', 'Used, fair', 'For parts or not working'];
export const BROKEN = CONDITIONS[4];
export const AUCTION_DAYS = [1, 3, 5, 7];
const DAY = 1440, SHIP = { speaker: 6, thing: 9, phone: 6, part: 4 };
const TABLE_ROOM = 5; // as many as the table and shelf have places for (src/world/table.js, FREE)
// Phone parts that can be fitted (src/repair/guide.js PHONE_PARTS)
const PARTS = { screen: 'screen', back_glass: 'back glass', battery: 'battery', rear_camera: 'camera', loudspeaker: 'loudspeaker', port: 'charging port', buttons_right: 'button strip' };

// STAND-IN second-hand gear besides speakers: things that have a 3D model, so their photos can be taken.
const THINGS = [
  { key: 'multimeter', category: 'Tools', value: 14, note: 'Works. Leads are a bit stiff.' },
  { key: 'screwdriverSet', category: 'Tools', value: 9, note: 'Some bits are worn.' },
  { key: 'deskLamp', category: 'Home', value: 9, note: 'Works. Joint is a bit loose.' },
  { key: 'charger', category: 'Electronics', value: 5, note: 'Untested. Came out of a drawer clear-out.' },
];

const REVIEWS = [
  [5, 'Just as described. Easy to deal with.'], [5, 'Friendly, quick reply, fair price.'], [4, 'Good item, a bit late to meet.'],
  [3, 'Item had more scratches than in the photos.'], [2, 'Said it worked. It did not.'], [1, 'Stopped replying after I asked for more photos.'],
  [5, 'Would buy again.'], [4, 'Packed well, arrived fine.'], [2, 'Not as described.'],
];

const DESCRIPTIONS = {
  ok: ['Works fine, I just do not use it any more.', 'Bought it last year. Selling because I got another one.', 'Some light scuffs. Plays loud.'],
  broken: ['Stopped working one day. Sold as is.', 'Does not turn on. Maybe an easy fix?', 'Charging is dodgy. For parts or repair.'],
};

/** A game minute counted from midnight of day 1. */
export const now = (game) => (game.clock.day - 1) * DAY + game.state.clock.minute;

export function ago(game, at) {
  const m = Math.max(0, now(game) - at);
  if (m < 60) return `${Math.max(1, Math.round(m))} min ago`;
  if (m < DAY) return `${Math.round(m / 60)} h ago`;
  return `${Math.round(m / DAY)} d ago`;
}
export function left(game, at) {
  const m = Math.max(0, at - now(game));
  if (m >= DAY) return `${Math.floor(m / DAY)}d ${Math.floor((m % DAY) / 60)}h`;
  if (m >= 60) return `${Math.floor(m / 60)}h ${Math.floor(m % 60)}m`;
  return `${Math.ceil(m)}m`;
}

const round = (n) => Math.max(1, Math.round(n));
const cents = (n) => Math.round(n * 100) / 100;
const pickOf = (random, list) => list[Math.floor(random() * list.length)];
export const step = (bid) => (bid < 20 ? 0.5 : bid < 100 ? 1 : 2.5);

export function createMarket(game) {
  const cfg = game.config.market;

  const M = () => {
    if (!game.state.market?.v) seed();
    return game.state.market;
  };
  // One saved counter drives every roll, so the same save always plays out the same way.
  const random = () => {
    const m = game.state.market;
    return rng(Math.imul(m.seed + (m.rolls += 1), 0x9e3779b1))();
  };
  const newId = (prefix) => `${prefix}${(M().nextId += 1)}`;

  function person(market) {
    const { people } = game.names, r = random;
    const first = pickOf(r, people.first), last = pickOf(r, people.last);
    const sales = Math.floor(r() ** 2 * 120), good = r();
    const p = {
      id: newId('p'), market,
      name: market === 'ebuy' ? `${pickOf(r, people.handles)}_${pickOf(r, people.handleEnds)}${Math.floor(r() * 90)}` : `${first} ${last}`,
      hue: Math.floor(r() * 360), rating: cents(3.4 + 1.6 * good), sales, feedback: Math.round((88 + 12 * good) * 10) / 10,
      since: 2018 + Math.floor(r() * 10), replyMins: pickOf(r, [10, 30, 60, 180, 1440]), trust: Math.round(55 + 45 * good), others: Math.floor(r() * 12),
      reviews: Array.from({ length: Math.min(sales, 4) }, () => { const [stars, text] = pickOf(r, good > 0.4 ? REVIEWS.slice(0, 4).concat(REVIEWS.slice(6, 8)) : REVIEWS); return { stars, text, daysAgo: 1 + Math.floor(r() * 200) }; }),
    };
    M().people[p.id] = p;
    return p;
  }

  const speakerName = (s) => game.names.companies[s.company].devices[s.model].name;

  const phoneName = (s) => game.names.companies[s.company].devices[s.model].short;
  const phoneSheet = (id) => phones.find((s) => s.id === id);

  /** One stand-in listing. want: { sheet, slot } makes a phone part listing for that slot. */
  function listing(market, age = random() * 3 * DAY, want = null) {
    const r = random, seller = person(market), roll = want ? 0.8 : r();
    let item, value, condition, description, category = 'Electronics';
    if (roll >= 0.5 && roll < 0.75) {
      const sheet = pickOf(r, phones), broken = r() < 0.6, colour = pickOf(r, sheet.variants.filter((v) => v.kind === 'colour'));
      const fault = broken ? pickOf(r, phoneFaultsFor(sheet.id)) : null, [lo, hi] = broken ? sheet.price.broken : sheet.price.usedWorking;
      value = lo + (hi - lo) * r();
      condition = broken ? BROKEN : pickOf(r, CONDITIONS.slice(1, 4));
      item = { kind: 'phone', sheet: sheet.id, colour: colour.id, faults: fault ? [fault.type] : [], name: `${game.names.companies[sheet.company].devices[sheet.model].name}, ${colour.label}` };
      description = fault ? fault.says : 'Works fine. Reset and ready to use.';
    } else if (roll >= 0.75 && roll < 0.85) {
      const sheet = want ? phoneSheet(want.sheet) : pickOf(r, phones), slot = want?.slot ?? pickOf(r, Object.keys(PARTS));
      const [lo, hi] = sheet.parts.find((p) => p.id === slot).value;
      value = Math.max(2, lo + (hi - lo) * r());
      condition = CONDITIONS[1];
      item = { kind: 'part', sheet: sheet.id, slot, name: `New ${PARTS[slot]} for ${phoneName(sheet)}` };
      description = 'Spare part, never fitted. Fits this model only.';
    } else if (roll < 0.5) {
      const sheet = pickOf(r, bluetoothSpeakers.filter((s) => readySpeakers.includes(s.id))), broken = r() < 0.45;
      const colour = pickOf(r, sheet.variants.filter((v) => v.kind === 'colour'));
      const [lo, hi] = broken ? sheet.price.broken : sheet.price.usedWorking;
      value = lo + (hi - lo) * r();
      condition = broken ? BROKEN : pickOf(r, CONDITIONS.slice(1, 4));
      item = { kind: 'speaker', sheet: sheet.id, colour: colour.id, name: `${speakerName(sheet)} speaker, ${colour.label}` };
      description = pickOf(r, broken ? DESCRIPTIONS.broken : DESCRIPTIONS.ok);
    } else {
      const t = pickOf(r, THINGS);
      value = t.value * (0.8 + 0.5 * r());
      condition = CONDITIONS[2 + Math.floor(r() * 2)];
      category = t.category;
      item = { kind: 'thing', key: t.key, name: game.names.tools[t.key].name };
      description = t.note;
    }
    const asked = round(value * (0.75 + 0.6 * r()));
    const l = {
      id: newId('l'), market, sellerId: seller.id, title: item.name, item, category, condition, description, photos: [], value: cents(value),
      price: asked, floor: round(asked * (0.72 + 0.23 * r())), postedAt: now(game) - age, sold: false,
      area: pickOf(r, game.names.people.areas), distanceKm: cents(0.4 + r() * 7),
      shipping: market === 'ebuy' ? (r() < 0.35 ? 0 : SHIP[item.kind]) : null, deliveryDays: 2 + Math.floor(r() * 5),
      stats: {
        saves: Math.floor(r() * 12), messaged: Math.floor(r() * 5), views: Math.floor(5 + r() * 90), drops: r() < 0.2 ? 1 + Math.floor(r() * 2) : 0,
        relists: r() < 0.15 ? 1 : 0, verified: Math.floor(r() * 4), vsMarket: Math.round((asked / value - 1) * 100),
      },
      questions: market === 'ebuy' && r() < 0.5 ? [{ q: 'Does it come with a cable?', a: 'Sorry, no cable.' }] : [],
    };
    if (market === 'ebuy' && r() < 0.45) {
      const start = round(value * (0.25 + 0.3 * r()));
      l.auction = { endsAt: now(game) + 30 + r() * 3 * DAY, bid: start, bids: Math.floor(r() * 6), rivalMax: cents(Math.max(start, value * (0.6 + 0.5 * r()))), myMax: 0, leading: null };
    }
    M().listings.push(l);
    return l;
  }

  function seed() {
    game.state.market = {
      v: 1, seed: Math.floor(Math.random() * 2 ** 31), rolls: 0, nextId: 0, day: game.clock.day, people: {}, listings: [], convos: [], orders: [], mine: [], watch: [], searches: [],
      rep: { marketplace: { reviews: [] }, ebuy: { reviews: [] } }, joined: game.clock.dateISO,
    };
    for (let i = 0; i < 18; i++) listing('marketplace');
    for (let i = 0; i < 18; i++) listing('ebuy');
  }

  const inventory = () => game.state.hooks.inventory;
  const find = (list, id) => list.find((x) => x.id === id);
  const fail = (say) => ({ ok: false, say });
  const persist = () => { game.save.now('market'); };

  function take(l, price, from) { // FUTURE HOOK: pickup flow (local) and shipping days (e-Buy). Stage 4: straight into the inventory
    const item = { id: newId('i'), seed: l.id, ...l.item, title: l.item.name, category: l.category, condition: l.condition, paid: price, from, day: game.clock.day, value: l.value, listed: null };
    inventory().push(item);
    l.sold = true;
    if (item.kind === 'speaker' || item.kind === 'phone') { build(item, l.description); if (item.dev && room()) game.repair.shelve(item.dev, false); }
    stockParts();
    return item;
  }

  // ---- the things that can be repaired ----
  const devices = () => game.state.repair?.devices;
  const room = () => Object.values(devices() ?? {}).filter((d) => !d.stored && d.done !== 'return').length < TABLE_ROOM;

  /** Makes the real device of a bought phone or speaker, put away. */
  function build(item, story = '') {
    const made = game.repair?.stockDevice({ sheet: item.sheet, colour: item.colour, faults: item.faults, broken: item.condition === BROKEN, story });
    if (made) item.dev = made.id;
  }

  /** What it is worth and what a buyer would find, after whatever was done to it on the table. */
  function refresh(item) {
    if (!game.repair || !devices()?.[item.dev]) return item;
    const { works, whole } = game.repair.appraise(item.dev), good = works && whole;
    const sheet = phoneSheet(item.sheet) ?? bluetoothSpeakers.find((s) => s.id === item.sheet);
    const [lo, hi] = good ? sheet.price.usedWorking : sheet.price.broken;
    item.condition = good ? (item.condition === BROKEN ? CONDITIONS[2] : item.condition) : BROKEN;
    item.value = cents((lo + hi) / 2);
    return item;
  }

  /** Joe's own devices on the table are his to sell too. */
  function sync() {
    for (const [id, d] of Object.entries(devices() ?? {})) {
      if (d.role !== 'own' || inventory().some((i) => i.dev === id)) continue;
      const phone = phoneSheet(d.sheet), sheet = phone ?? bluetoothSpeakers.find((s) => s.id === d.sheet);
      const name = phone ? game.names.companies[sheet.company].devices[sheet.model].name : `${speakerName(sheet)} speaker`;
      const title = `${name}, ${sheet.variants.find((v) => v.id === d.colour)?.label ?? ''}`;
      inventory().push({ id: newId('i'), dev: id, kind: phone ? 'phone' : 'speaker', sheet: d.sheet, colour: d.colour, name: title, title, category: 'Electronics', condition: CONDITIONS[2], paid: 0, from: 'yours', day: game.clock.day, value: 0, listed: null });
    }
  }
  const owned = () => { sync(); inventory().forEach(refresh); return inventory(); };

  /** Gets a thing out onto the table, or puts it away. */
  function place(itemId) {
    const item = find(inventory(), itemId);
    if (!item || item.listed || (item.kind !== 'phone' && item.kind !== 'speaker')) return fail('That cannot go on the table.');
    if (!devices()?.[item.dev]) build(item);
    if (!devices()?.[item.dev]) return fail('Start repairing first.');
    const stored = devices()[item.dev].stored;
    if (stored && !room()) return fail('The table is full. Put something away first.');
    if (game.state.world?.places?.[item.dev] === 'hands') return fail('Put it down first.');
    game.repair.shelve(item.dev, !stored);
    persist();
    return { ok: true, stored: !stored };
  }
  const onTable = (item) => !!devices()?.[item.dev] && !devices()[item.dev].stored;

  /** A bought phone that needs a part must always be able to get one. */
  function stockParts() {
    for (const item of inventory()) {
      const d = item.kind === 'phone' && devices()?.[item.dev];
      if (!d) continue;
      for (const slot of new Set([...d.truth.filter((f) => f.swap).map((f) => f.at), ...d.damage.map((x) => x.at)])) {
        const same = (x) => x.kind === 'part' && x.sheet === d.sheet && x.slot === slot;
        if (!PARTS[slot] || inventory().some(same) || M().listings.some((l) => l.market === 'ebuy' && !l.sold && !l.auction && same(l.item))) continue;
        const l = listing('ebuy', 0, { sheet: d.sheet, slot });
        delete l.auction;
      }
    }
  }

  /** Makes sure this part can be bought now on e-Buy. -> the search filter that shows it. */
  function needPart(sheet, slot) {
    const part = `${sheet}:${slot}`;
    if (PARTS[slot] && !M().listings.some((l) => l.market === 'ebuy' && !l.sold && !l.auction && `${l.item.sheet}:${l.item.slot}` === part)) delete listing('ebuy', 0, { sheet, slot }).auction;
    persist();
    return { part };
  }

  function order(l, price, shipping, status) {
    const o = { id: newId('o'), market: l.market, listingId: l.id, sellerId: l.sellerId, title: l.title, price, shipping, at: now(game), status, feedback: null, dispute: null };
    M().orders.unshift(o);
    return o;
  }

  /** Buy at `price` (the listing price, or a price the seller agreed in chat). */
  function buy(id, price) {
    const l = find(M().listings, id);
    if (!l || l.sold) return fail('This one has gone.');
    if (l.auction) return fail('This is an auction. Place a bid.');
    const agreed = find(M().convos, id)?.agreed;
    price = price ?? agreed ?? l.price;
    const shipping = l.shipping ?? 0;
    if (!game.changeMoney(-(price + shipping), `Bought ${l.title} (${l.market === 'ebuy' ? game.names.apps.nationalMarket : game.names.apps.localMarket})`)) return fail('Not enough money.');
    const item = take(l, price, l.market);
    const o = order(l, price, shipping, 'Delivered');
    persist();
    return { ok: true, item, order: o };
  }

  // ---- chat ----
  const say = (c, from, text) => { c.msgs.push({ from, text, at: now(game) }); if (from === 'them') c.unread = true; };

  function convo(listingId) {
    let c = find(M().convos, listingId);
    if (!c) {
      const l = find(M().listings, listingId);
      c = { id: listingId, market: l.market, side: 'buy', listingId, withId: l.sellerId, msgs: [], agreed: null, closed: false, unread: false };
      M().convos.unshift(c);
    }
    return c;
  }

  /** The replies the player can pick now: [{ id, text }]. */
  function choices(id) {
    const c = convo(id);
    if (c.closed) return [];
    if (c.side === 'sell') {
      const l = find(M().mine, c.listingId);
      if (l.status !== 'active') return [];
      if (c.agreed) return [{ id: 'collect', text: `Here you go. $${c.agreed} cash, please.` }, { id: 'decline', text: 'Sorry, I changed my mind.' }];
      return [
        { id: 'accept', text: `Sure, $${c.offer} is fine.` },
        ...(l.firm || c.countered ? [] : [{ id: 'counter', text: `Could you do $${round((c.offer + l.price) / 2)}?` }]),
        { id: 'honest', text: 'It is exactly as the listing says.' },
        { id: 'decline', text: 'No thanks.' },
      ];
    }
    const l = find(M().listings, c.listingId);
    if (l.sold) return [];
    const asked = new Set(c.asked ?? []);
    const chat = [['available', 'Hi, is this still available?'], ['why', 'Why are you selling it?'], ['works', 'Does everything work?'], ['photos', 'Could you send more photos?']]
      .filter(([k]) => !asked.has(k)).map(([k, text]) => ({ id: k, text }));
    if (l.auction) return chat;
    const offers = c.agreed ? [] : [
      { id: 'offer85', text: `Would you take $${round(l.price * 0.85)}?` },
      { id: 'offer65', text: `I can do $${round(l.price * 0.65)}.` },
      { id: 'offer40', text: `$${round(l.price * 0.4)}, today, cash.` },
    ];
    return [...chat, ...offers];
  }

  function reply(id, choice) {
    const c = convo(id), option = choices(id).find((x) => x.id === choice);
    if (!option) return fail('You cannot say that now.');
    say(c, 'me', option.text);
    c.unread = false;
    if (c.side === 'sell') return sellReply(c, choice);
    const l = find(M().listings, c.listingId);
    const answers = {
      available: 'Yes, still here.',
      why: pickOf(random, ['Clearing out a drawer.', 'Got a newer one.', 'Moving house next month.', 'Need the cash, honestly.']),
      works: l.condition === BROKEN ? 'No, as I wrote, it has a fault. Selling as is.' : 'As far as I know, yes.',
      photos: 'I will try to take a couple more tonight.',
    };
    if (answers[choice]) {
      (c.asked ??= []).push(choice);
      say(c, 'them', answers[choice]);
    } else {
      const offer = round(l.price * { offer85: 0.85, offer65: 0.65, offer40: 0.4 }[choice]);
      if (offer >= l.floor) { c.agreed = offer; say(c, 'them', `Ok, $${offer} and it is yours.`); }
      else if (offer >= l.floor * 0.8) say(c, 'them', `Too low. I could go to $${l.floor}.`);
      else { c.closed = true; say(c, 'them', 'No. Please do not waste my time.'); }
    }
    persist();
    return { ok: true };
  }

  function sellReply(c, choice) {
    const l = find(M().mine, c.listingId);
    if (choice === 'accept') { c.agreed = c.offer; say(c, 'them', 'Great. I am outside, can you bring it to the door?'); }
    else if (choice === 'honest') say(c, 'them', 'Ok, good to hear.');
    else if (choice === 'decline') { c.closed = true; c.agreed = null; say(c, 'them', 'No worries.'); schedule(l); }
    else if (choice === 'counter') {
      const ask = round((c.offer + l.price) / 2);
      c.countered = true;
      if (ask <= l.value * 1.15) { c.offer = c.agreed = ask; say(c, 'them', `Fine, $${ask}. I am outside now.`); }
      else say(c, 'them', `Sorry, $${c.offer} is my best.`);
    } else if (choice === 'collect') { // FUTURE HOOK: pickup flow (meet-up scene, inspection, payment check)
      c.closed = true;
      finishSale(l, c.agreed, c.withId, 0);
      say(c, 'them', 'Thanks! Enjoy the rest of your day.');
    }
    persist();
    return { ok: true };
  }

  // ---- selling ----
  function schedule(l) {
    const [lo, hi] = cfg.buyerDelayMinutes;
    l.nextAt = now(game) + lo + (hi - lo) * random();
  }

  /** draft: { market, itemId, title, price, condition, description, firm, mode: 'fixed'|'auction', days, reserve, freeShipping } */
  function publish(draft) {
    sync();
    const item = find(inventory(), draft.itemId);
    if (!item || item.listed) return fail('Choose something you own that is not listed yet.');
    if (game.state.world?.places?.[item.dev] === 'hands') return fail('Put it down first.');
    refresh(item);
    const price = Number(draft.price);
    if (!(price >= 1 && price <= 100000)) return fail('Set a price of $1 or more.');
    const title = String(draft.title ?? '').trim().slice(0, 80);
    if (!title) return fail('Give it a title.');
    const ebuy = draft.market === 'ebuy', auction = ebuy && draft.mode === 'auction';
    const l = {
      id: newId('m'), market: draft.market, itemId: item.id, seed: item.seed, item: { kind: item.kind, sheet: item.sheet, colour: item.colour, key: item.key, slot: item.slot }, was: item.condition, title, price: cents(price), condition: CONDITIONS.includes(draft.condition) ? draft.condition : item.condition,
      description: String(draft.description ?? '').trim().slice(0, 400), firm: !!draft.firm, photos: [], postedAt: now(game), status: 'active', views: 0, value: item.value,
      shipping: ebuy ? (draft.freeShipping ? 0 : SHIP[item.kind]) : null, shipCost: ebuy ? SHIP[item.kind] : 0, honest: !(item.condition === BROKEN && draft.condition !== BROKEN),
    };
    if (auction) {
      const days = AUCTION_DAYS.includes(Number(draft.days)) ? Number(draft.days) : 3;
      l.auction = { endsAt: now(game) + days * DAY, bid: l.price, bids: 0, reserve: cents(Math.max(0, Number(draft.reserve) || 0)) };
    }
    item.listed = l.id;
    if (onTable(item)) game.repair.shelve(item.dev, true); // it waits by the door for its buyer
    M().mine.unshift(l);
    schedule(l);
    persist();
    return { ok: true, listing: l };
  }

  function unlist(id) {
    const l = find(M().mine, id);
    if (l?.status !== 'active') return fail('That listing is not live.');
    if (l.auction?.bids) return fail('An auction with bids cannot be ended.');
    l.status = 'ended';
    back(l);
    M().convos.filter((c) => c.listingId === id).forEach((c) => { c.closed = true; });
    persist();
    return { ok: true };
  }

  /** A listing ended without a sale: the thing comes back, onto the table if there is room. */
  function back(l) {
    const item = find(inventory(), l.itemId);
    if (!item) return;
    item.listed = null;
    if (devices()?.[item.dev] && room()) game.repair.shelve(item.dev, false);
  }

  function finishSale(l, price, buyerId, shippingPaid) {
    const ebuy = l.market === 'ebuy', fee = ebuy ? cents(price * cfg.ebuyFee) : 0;
    const payout = cents(price + shippingPaid - fee - l.shipCost);
    game.changeMoney(Math.max(0, payout), `Sold ${l.title} (${ebuy ? game.names.apps.nationalMarket : game.names.apps.localMarket})`);
    const item = find(inventory(), l.itemId);
    if (item) { inventory().splice(inventory().indexOf(item), 1); if (item.dev) game.repair?.discard(item.dev); }
    Object.assign(l, { status: 'sold', soldFor: price, fee, payout, buyerId, soldAt: now(game), profit: cents(payout - (item?.paid ?? 0)), toShip: ebuy });
    const [stars, text] = l.honest ? pickOf(random, [[5, 'Great seller, exactly as described.'], [5, 'Smooth and friendly.'], [4, 'All good.'], [3, 'Fine, a bit slow to reply.']]) : [1, 'Not what the listing said. Disappointed.'];
    M().rep[l.market].reviews.unshift({ stars, text, from: M().people[buyerId]?.name ?? 'Buyer', at: now(game), reply: null });
  }

  /** FUTURE HOOK: packing, label and the FedUp Express depot (Stage 6). */
  function ship(id) {
    const l = find(M().mine, id);
    if (!l?.toShip) return fail('Nothing to send.');
    l.toShip = false;
    persist();
    return { ok: true };
  }

  function replyReview(market, index, text) {
    const r = M().rep[market].reviews[index];
    if (!r || r.reply) return fail('You can reply once.');
    r.reply = String(text).slice(0, 200);
    persist();
    return { ok: true };
  }

  // ---- auctions, watching, searching ----
  function bid(id, max) {
    const l = find(M().listings, id), a = l?.auction;
    max = cents(Number(max));
    if (!a || l.sold || a.endsAt <= now(game)) return fail('The auction is over.');
    const least = cents(a.bid + (a.bids ? step(a.bid) : 0));
    if (!(max >= least)) return fail(`Bid at least $${least}.`);
    if (max + (l.shipping ?? 0) > game.state.money) return fail('You could not pay that. Bid less.');
    a.myMax = Math.max(max, a.myMax);
    if (a.myMax > a.rivalMax) { a.bid = Math.max(a.bid, cents(Math.min(a.myMax, a.rivalMax + step(a.bid)))); a.leading = 'me'; a.bids += 1; }
    else { a.bid = cents(Math.min(a.rivalMax, a.myMax + step(a.myMax))); a.leading = 'rival'; a.bids += 2; }
    if (!M().watch.includes(id)) M().watch.push(id);
    persist();
    return { ok: true, leading: a.leading === 'me' };
  }

  function watch(id) {
    const w = M().watch, at = w.indexOf(id);
    if (at < 0) w.push(id); else w.splice(at, 1);
    persist();
    return at < 0;
  }

  /** filters: { q, category, condition ('parts' = for parts only), min, max, kind: 'fixed'|'auction', freeShipping, stars, maxKm, sort } */
  function search(market, f = {}) {
    const words = String(f.q ?? '').toLowerCase().split(/\s+/).filter(Boolean);
    const total = (l) => (l.auction ? l.auction.bid : l.price);
    const list = M().listings.filter((l) => l.market === market && !l.sold
      && words.every((w) => `${l.title} ${l.description} ${l.category}`.toLowerCase().includes(w))
      && (!f.category || l.category === f.category)
      && (!f.part || `${l.item.sheet}:${l.item.slot}` === f.part)
      && (!f.condition || (f.condition === 'parts' ? l.condition === BROKEN : l.condition === f.condition))
      && (!f.min || total(l) >= Number(f.min)) && (!f.max || total(l) <= Number(f.max))
      && (!f.kind || (f.kind === 'auction') === !!l.auction)
      && (!f.freeShipping || l.shipping === 0)
      && (!f.stars || M().people[l.sellerId].rating >= Number(f.stars))
      && (!f.maxKm || l.distanceKm <= Number(f.maxKm)));
    const by = { low: (a, b) => total(a) - total(b), high: (a, b) => total(b) - total(a), ending: (a, b) => (a.auction?.endsAt ?? Infinity) - (b.auction?.endsAt ?? Infinity), near: (a, b) => a.distanceKm - b.distanceKm };
    return list.sort(by[f.sort] ?? ((a, b) => b.postedAt - a.postedAt));
  }

  function saveSearch(market, filters) {
    const key = JSON.stringify([market, filters]);
    if (M().searches.some((s) => s.key === key)) return fail('Already saved.');
    M().searches.push({ id: newId('s'), key, market, filters, seenAt: now(game) });
    persist();
    return { ok: true };
  }
  const alerts = (s) => search(s.market, s.filters).filter((l) => l.postedAt > s.seenAt).length;
  const seeSearch = (id) => { const s = find(M().searches, id); if (s) s.seenAt = now(game); return s; };
  const dropSearch = (id) => { M().searches = M().searches.filter((s) => s.id !== id); persist(); };

  // ---- after buying ----
  function feedback(orderId, stars) {
    const o = find(M().orders, orderId);
    if (!o || o.feedback) return fail('Feedback already left.');
    o.feedback = stars;
    persist();
    return { ok: true };
  }

  function dispute(orderId, evidence) {
    const o = find(M().orders, orderId);
    if (!o || o.dispute) return fail('There is already a claim for this order.');
    if (!game.changeMoney(-cfg.disputeFee, 'Dispute fee')) return fail('Not enough money for the fee.');
    o.dispute = { evidence: [...evidence], resolvesAt: now(game) + (evidence.length >= 3 ? 0.5 : 2) * DAY, result: null };
    persist();
    return { ok: true };
  }

  // ---- time ----
  /** Moves the markets on to the current game time: buyers arrive, auctions end, claims are settled. True if anything happened. */
  function update() {
    const m = M(), at = now(game);
    let changed = false;
    if (game.clock.day > m.day) {
      m.day = game.clock.day;
      for (const market of ['marketplace', 'ebuy']) for (let i = 0; i < cfg.newListingsPerDay; i++) listing(market, random() * 300);
      const gone = (l) => l.sold || at - l.postedAt > 14 * DAY;
      const keep = new Set([...m.watch, ...m.convos.map((c) => c.listingId), ...m.orders.map((o) => o.listingId)]);
      m.listings = m.listings.filter((l) => !gone(l) || keep.has(l.id));
      changed = true;
    }
    stockParts();
    for (const l of m.listings) {
      const a = l.auction;
      if (!a || l.sold || a.endsAt > at) continue;
      l.sold = changed = true;
      if (a.leading !== 'me') continue;
      if (game.changeMoney(-(a.bid + l.shipping), `Won ${l.title} (${game.names.apps.nationalMarket})`)) { take(l, a.bid, 'ebuy'); order(l, a.bid, l.shipping, 'Delivered'); }
      else order(l, a.bid, l.shipping, 'Not paid');
    }
    for (const l of m.mine) {
      if (l.status !== 'active') continue;
      const fair = l.price <= l.value * 1.25 || (l.auction && l.price <= l.value);
      if (l.nextAt <= at && !m.convos.some((c) => c.listingId === l.id && !c.closed)) {
        changed = true;
        l.views += 3 + Math.floor(random() * 9);
        schedule(l);
        if (!fair && !(l.market === 'marketplace' && l.price <= l.value * 2)) continue; // too dear: nobody bites
        if (l.auction) {
          const top = cents(l.value * (0.7 + 0.5 * random()));
          if (l.auction.bid < top) { l.auction.bid = cents(Math.min(top, l.auction.bid + (l.auction.bids ? step(l.auction.bid) * (1 + Math.floor(random() * 3)) : 0))); l.auction.bids += 1; l.buyerId = person('ebuy').id; }
        } else if (l.market === 'ebuy') {
          finishSale(l, l.price, person('ebuy').id, l.shipping);
        } else {
          const buyer = person('marketplace');
          const offer = round(Math.min(l.price, l.value * 1.15) * (l.firm && fair ? 1 : 0.7 + 0.25 * random()));
          const c = { id: newId('c'), market: 'marketplace', side: 'sell', listingId: l.id, withId: buyer.id, msgs: [], offer: l.firm ? l.price : offer, agreed: null, closed: false, unread: false };
          m.convos.unshift(c);
          say(c, 'them', l.firm ? `Hi! I can pay $${l.price} today. Still available?` : `Hi, is this still available? Would you take $${offer}?`);
        }
      }
      if (l.auction && l.auction.endsAt <= at && l.status === 'active') {
        changed = true;
        if (l.auction.bids && l.auction.bid >= l.auction.reserve) finishSale(l, l.auction.bid, l.buyerId, l.shipping);
        else { l.status = 'ended'; back(l); }
      }
    }
    for (const o of m.orders) {
      const d = o.dispute;
      if (!d || d.result || d.resolvesAt > at) continue;
      changed = true;
      d.result = random() < 0.2 + 0.25 * d.evidence.length ? 'Won' : 'Lost';
      if (d.result === 'Won') game.changeMoney(o.price + o.shipping, `Refund: ${o.title}`);
      else m.rep.ebuy.reviews.unshift({ stars: 2, text: 'Claim against a seller was rejected.', from: game.names.apps.nationalMarket, at, reply: null });
    }
    if (changed) persist();
    return changed;
  }

  const rating = (market) => { const r = M().rep[market].reviews; return r.length ? cents(r.reduce((n, x) => n + x.stars, 0) / r.length) : null; };
  const unread = (market) => M().convos.filter((c) => c.unread && (!market || c.market === market)).length;

  return {
    game,
    get state() { return M(); },
    inventory: owned, needPart, place, onTable, update, search, buy, bid, watch, convo, choices, reply, publish, unlist, ship, replyReview, saveSearch, alerts, seeSearch, dropSearch, feedback, dispute, rating, unread,
    listing: (id) => find(M().listings, id),
    mine: (id) => find(M().mine, id),
    order: (id) => find(M().orders, id),
    person: (id) => M().people[id],
  };
}
