import assert from 'node:assert/strict';
import { createMarket } from './data.js';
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
assert.equal(market.inventory().length, 1);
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
game.changeMoney(500, 'test');
const fixed = market.search('ebuy', { kind: 'fixed' })[0];
const o = market.buy(fixed.id);
assert.ok(o.ok);
assert.equal(o.order.status, 'Delivered');
const auction = market.search('ebuy', { kind: 'auction', sort: 'ending' })[0];
assert.equal(market.bid(auction.id, 0).ok, false);
assert.ok(market.bid(auction.id, 200).leading);
pass(auction.auction.endsAt - ((game.clock.day - 1) * 1440 + game.state.clock.minute) + 60);
assert.ok(market.state.orders.some((x) => x.listingId === auction.id), 'winning puts an order in');
const sale = market.publish({ market: 'ebuy', itemId: o.item.id, title: 'Sale', price: Math.round(o.item.value), mode: 'fixed', freeShipping: false }).listing;
pass(600);
assert.equal(market.mine(sale.id).status, 'sold');
assert.equal(market.mine(sale.id).fee, Math.round(sale.price * 10) / 100);
assert.ok(market.ship(sale.id).ok);
assert.ok(market.dispute(o.order.id, ['listing', 'photos', 'messages']).ok);
pass(2000);
assert.ok(market.order(o.order.id).dispute.result);
console.log('market data: ok');
