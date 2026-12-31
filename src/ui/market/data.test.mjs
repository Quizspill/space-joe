import assert from 'node:assert/strict';
import { createMarket } from './data.js';
import { checkRepairState } from '../../repair/save.js';
import { createGame } from '../../core/game.js';
import { config } from '../../config/start-values.js';
import { names } from '../../data/names.js';

const game = createGame({ config, names, storage: { read: async () => ({}), write: async () => {} } });
game.newGame();
const market = createMarket(game);
const pass = (minutes) => { // advance through nights too, running the market as the UI does
  for (let left = minutes; left > 0; left -= 30) {
    game.clock.advance(30);
    if (game.clock.isExhausted) game.clock.passNight();
    market.update();
  }
};
assert.ok(market.search('marketplace').length >= 15);
assert.ok(market.search('marketplace', { condition: 'parts' }).every((l) => l.condition === 'For parts or not working'));

// Marketplace: chat, buy, list, sell
const cheap = market.search('marketplace', { sort: 'low' })[0];
market.reply(cheap.id, 'available');
market.reply(cheap.id, 'offer85');
const price = market.convo(cheap.id).agreed ?? cheap.price;
const before = game.state.money;
const bought = market.buy(cheap.id);
assert.ok(bought.ok);
assert.equal(game.state.money, before - price);
assert.equal(market.inventory().length, 1, 'a new game starts with nothing but what was bought');
assert.equal(market.buy(cheap.id).ok, false, 'sold items cannot be bought twice');

const item = bought.item;
assert.equal(market.publish({ market: 'marketplace', itemId: item.id, title: 'x', price: -1 }).ok, false);
const { listing } = market.publish({ market: 'marketplace', itemId: item.id, title: 'For sale', price: Math.round(item.value), condition: item.condition });
assert.equal(market.publish({ market: 'ebuy', itemId: item.id, title: 'x', price: 5 }).ok, false, 'one listing per item');
pass(300);
const chat = market.state.convos.find((c) => c.listingId === listing.id);
assert.ok(chat, 'a buyer appears');
market.reply(chat.id, 'accept');
const cash = game.state.money;
market.reply(chat.id, 'collect');
assert.ok(game.state.money > cash, 'money arrives');
assert.equal(market.inventory().length, 0);
assert.equal(market.state.rep.marketplace.reviews.length, 1);

// e-Buy: buy now, auction, sell with fee, dispute
game.changeMoney(3000, 'test');
const fixed = market.search('ebuy', { kind: 'fixed' })[0];
const o = market.buy(fixed.id);
assert.ok(o.ok);
assert.equal(o.order.status, 'Delivered');
const auction = market.search('ebuy', { kind: 'auction', sort: 'ending' })[0];
assert.equal(market.bid(auction.id, 0).ok, false);
assert.ok(market.bid(auction.id, 1000).leading);
pass(auction.auction.endsAt - ((game.clock.day - 1) * 1440 + game.state.clock.minute) + 60);
assert.ok(market.state.orders.some((x) => x.listingId === auction.id), 'winning puts an order in');
market.inventory(); // the value follows its state now
const sale = market.publish({ market: 'ebuy', itemId: o.item.id, title: 'Sale', price: Math.round(o.item.value), mode: 'fixed', freeShipping: false }).listing;
pass(600);
assert.equal(market.mine(sale.id).status, 'sold');
assert.equal(market.mine(sale.id).fee, Math.round(sale.price * 10) / 100);
assert.ok(market.ship(sale.id).ok);
assert.ok(market.dispute(o.order.id, ['listing', 'photos', 'messages']).ok);
pass(2000);
assert.ok(market.order(o.order.id).dispute.result);
// buy a broken phone and the part it needs, fit it, sell it
game.newGame();
const shop = createMarket(game);
game.changeMoney(2000, 'test');
const R = () => game.state.repair;
let phone;
for (let day = 0; day < 200 && !phone; day++) {
  phone = shop.search('marketplace').concat(shop.search('ebuy', { kind: 'fixed' }))
    .find((l) => l.item.kind === 'phone' && l.item.faults[0] === 'cracked_screen');
  if (!phone) { game.clock.advance(2000); game.clock.passNight(); shop.update(); }
}
assert.ok(phone, 'broken phones are for sale');
const got = shop.buy(phone.id);
assert.ok(got.ok);
const id = got.item.dev;
assert.equal(R().devices[id].stored, false, 'it is on the table');
assert.equal(R().devices[id].truth[0].type, 'cracked_screen');
const spare = shop.search('ebuy').find((l) => l.item.kind === 'part' && l.item.sheet === phone.item.sheet && l.item.slot === 'screen');
assert.ok(spare, 'its part is for sale');
assert.ok(shop.buy(spare.id).ok);
R().benchDevice = id;
R().devices[id].slots.screen.state = 'removed'; // he took the old one out
assert.ok(game.repair.freshPart('screen').ok);
R().devices[id].slots.screen.state = 'attached';
assert.equal(game.repair.freshPart('screen').ok, false);
R().benchDevice = null;
assert.equal(shop.inventory().find((i) => i.dev === id).condition !== 'For parts or not working', true, 'it works again');
assert.doesNotThrow(() => game.save.check?.(game.state));
const worth = shop.inventory().find((i) => i.dev === id).value;
const up = shop.publish({ market: 'ebuy', itemId: got.item.id, title: 'Fixed phone', price: Math.round(worth) });
assert.ok(up.ok);
assert.equal(R().devices[id].stored, true, 'off the table while listed');
const money = game.state.money;
for (let t = 0; t < 600; t += 30) { game.clock.advance(30); shop.update(); }
assert.equal(shop.mine(up.listing.id).status, 'sold');
assert.ok(game.state.money > money, 'money arrives');
assert.equal(R().devices[id], undefined, 'the phone is gone');
assert.equal(Object.keys(R().units).some((u) => u.startsWith(`${id}.`)), false);
checkRepairState(JSON.parse(JSON.stringify(R())));

console.log('market data: ok');
