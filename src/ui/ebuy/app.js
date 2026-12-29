// "e-Buy": the national market, shipped and auctioned. Layout of a big auction site's phone app (jobs/02-marketplace.md 4.2f).
import { avatar, photo, esc, money, icon, ago, chat, inbox, reviews, options, shared } from '../market/parts.js';
import { AUCTION_DAYS, CONDITIONS, left, now, step } from '../market/data.js';
import { createForm } from '../market/app.js';

const M = 'ebuy';
const CATEGORIES = [['Electronics', 'phone'], ['Tools', 'sliders'], ['Home', 'home'], ['Sport', 'spring'], ['parts', 'save']];
const EVIDENCE = [['listing', 'Screenshot of the listing'], ['photos', 'My photos of what arrived'], ['tracking', 'The tracking page'], ['messages', 'Our saved messages']];

const logo = (ctx) => `<span class="eb-logo">${esc(ctx.game.names.apps.nationalMarket)}</span>`;
const price = (l) => (l.auction ? l.auction.bid : l.price);
const shipLine = (l) => (l.shipping ? `+${money(l.shipping)} shipping` : 'Free shipping');
const bidsLine = (ctx, a) => `${a.bids} bid${a.bids === 1 ? '' : 's'} · ${a.endsAt > now(ctx.game) ? `${left(ctx.game, a.endsAt)} left` : 'ended'}`;
const searchBar = (ctx, q = '') => `<form class="eb-search" data-form="search"><input name="q" type="search" data-key="q" value="${esc(q)}" placeholder="Search for anything" aria-label="Search ${esc(ctx.game.names.apps.nationalMarket)}"><button class="eb-go" aria-label="Search">${icon('search')}</button></form>`;

const row = (ctx, l, extra = '') => `<li><button class="eb-row" data-go="item" data-arg="${esc(l.id)}">${photo(l)}<span>
    <span class="eb-name">${esc(l.title)}</span><small>${esc(l.condition)}</small>
    <b>${money(price(l))}</b>
    <small>${l.auction ? bidsLine(ctx, l.auction) : 'Buy it now'}</small>
    <small>${shipLine(l)}</small>${l.stats?.saves > 7 ? `<small class="hot">${l.stats.saves} watching</small>` : ''}${extra}</span></button></li>`;
const rows = (ctx, list, empty = 'No results. Try fewer words or filters.') => (list.length ? `<ul class="list eb-rows">${list.map((l) => row(ctx, l)).join('')}</ul>` : `<p class="empty">${empty}</p>`);
const tile = (l) => `<button class="eb-tile" data-go="item" data-arg="${esc(l.id)}">${photo(l)}<span>${esc(l.title)}</span><b>${money(price(l))}</b>${l.stats.vsMarket < -5 ? `<small class="hot">${-l.stats.vsMarket}% off</small>` : ''}</button>`;
const menu = (items) => `<ul class="list">${items.map(([view, iconName, text, note = '']) => `<li><button class="line" data-go="${view}">${icon(iconName)}<span><b>${text}</b><small>${note}</small></span></button></li>`).join('')}</ul>`;
const gone = { title: 'Listing', body: '<p class="empty">This listing has ended.</p>' };

const views = {
  home(ctx) {
    const m = ctx.market, deals = m.search(M, { kind: 'fixed' }).sort((a, b) => a.stats.vsMarket - b.stats.vsMarket).slice(0, 8);
    return {
      header: `<h2>${logo(ctx)}</h2><button class="icon-btn" data-go="watching" aria-label="Watchlist">${icon('heart')}</button>`,
      body: `${searchBar(ctx)}
        <div class="eb-cats">${CATEGORIES.map(([c, i]) => `<button data-do="category" data-arg="${c}"><span>${icon(i)}</span>${c === 'parts' ? 'For parts' : c}</button>`).join('')}</div>
        <h3>Today's deals</h3><div class="eb-strip">${deals.map(tile).join('')}</div>
        <h3>Auctions ending soon</h3>${rows(ctx, m.search(M, { kind: 'auction', sort: 'ending' }).slice(0, 6), 'No auctions right now.')}`,
    };
  },
  results(ctx) {
    const f = (ctx.local.filters ??= {}), list = ctx.market.search(M, f);
    const tab = (kind, text) => `<button data-do="kind" data-arg="${kind}" aria-pressed="${(f.kind ?? '') === kind}">${text}</button>`;
    const select = (name, label, pairs) => `<select name="${name}" data-key="${name}" aria-label="${label}">${options(pairs, f[name])}</select>`;
    return {
      header: searchBar(ctx, f.q),
      body: `<div class="eb-kinds">${tab('', 'All')}${tab('auction', 'Auction')}${tab('fixed', 'Buy it now')}</div>
        <details ${ctx.local.open ? 'open' : ''}><summary data-do="toggleFilters">Filter and sort</summary><form data-form="filter">
          <div class="two">${select('condition', 'Condition', [['', 'Any condition'], ['parts', 'For parts'], ...CONDITIONS.slice(0, 4).map((c) => [c, c])])}
          ${select('sort', 'Sort', [['', 'Newly listed'], ['ending', 'Ending soonest'], ['low', 'Lowest price'], ['high', 'Highest price']])}
          <input name="min" type="number" min="0" placeholder="Min $" aria-label="Lowest price" value="${esc(f.min ?? '')}">
          <input name="max" type="number" min="0" placeholder="Max $" aria-label="Highest price" value="${esc(f.max ?? '')}">
          ${select('stars', 'Seller rating', [['', 'Any seller'], [4, '4 stars and up'], [4.5, '4.5 stars and up']])}
          <label class="check"><input type="checkbox" name="freeShipping" ${f.freeShipping ? 'checked' : ''}>Free shipping</label></div>
          <button class="btn tape">Show results</button></form></details>
        <div class="eb-count"><b>${list.length} results</b><button class="chip" data-do="saveSearch">${icon('heart')}Save search</button></div>
        ${rows(ctx, list)}`,
    };
  },
  item(ctx, id) {
    const m = ctx.market, l = m.listing(id);
    if (!l) return gone;
    const p = m.person(l.sellerId), a = l.auction, watched = m.state.watch.includes(id), live = !l.sold && (!a || a.endsAt > now(ctx.game));
    const agreed = m.state.convos.find((c) => c.id === id)?.agreed;
    return {
      title: 'Item',
      body: `${photo(l, 'wide')}
        <h3 class="eb-title">${esc(l.title)}</h3>
        <button class="line" data-go="seller" data-arg="${esc(l.id)}">${avatar(p)}<span><b>${esc(p.name)} (${p.sales})</b><small>${p.feedback}% positive feedback · since ${Number(p.since)}</small></span></button>
        <div><p class="eb-price">${money(agreed ?? price(l))}</p>
          <small class="dim">${a ? bidsLine(ctx, a) : 'Buy it now'}${a?.leading && live ? ` · <b class="${a.leading === 'me' ? 'good' : 'bad'}">${a.leading === 'me' ? 'You are winning' : 'You have been outbid'}</b>` : ''}</small></div>
        ${live ? `${a ? `<button class="btn tape" data-go="bid" data-arg="${esc(id)}" data-focus>Place bid</button>` : `<button class="btn tape" data-go="checkout" data-arg="${esc(id)}" data-focus>Buy it now</button>
          <button class="btn" data-do="message" data-arg="${esc(id)}">Make offer</button>`}
          <button class="btn" data-do="watch" data-arg="${esc(id)}" aria-pressed="${watched}">${icon('heart')}${watched ? 'Watching' : 'Add to watchlist'}</button>` : '<p class="empty">This listing has ended.</p>'}
        <dl class="facts"><dt>Shipping</dt><dd>${shipLine(l)}</dd><dt>Delivery</dt><dd>Estimated ${Number(l.deliveryDays)} days</dd><dt>Returns</dt><dd>Seller does not accept returns</dd><dt>Watching</dt><dd>${l.stats.saves} · ${l.stats.views} views</dd><dt>Against similar</dt><dd>${l.stats.vsMarket > 0 ? '+' : ''}${l.stats.vsMarket}%</dd></dl>
        <h3>About this item</h3><dl class="facts"><dt>Condition</dt><dd>${esc(l.condition)}</dd><dt>Category</dt><dd>${esc(l.category)}</dd></dl>
        <p>${esc(l.description)}</p>
        <h3>Questions and answers</h3>
        ${l.questions.length ? l.questions.map((q) => `<p><b>Q: ${esc(q.q)}</b><br>A: ${esc(q.a)}</p>`).join('') : '<p class="empty">No questions yet.</p>'}
        <button class="btn" data-do="message" data-arg="${esc(id)}">Message seller</button>`,
    };
  },
  seller(ctx, id) {
    const p = ctx.market.person(ctx.market.listing(id)?.sellerId);
    if (!p) return gone;
    return { title: 'Seller', body: `<div class="line">${avatar(p, 'big')}<span><b>${esc(p.name)}</b><small>${p.feedback}% positive · ${p.sales} sales · member since ${Number(p.since)}</small><small>${p.others} other items listed</small></span></div><h3>Feedback</h3>${reviews(p.reviews, M)}` };
  },
  bid(ctx, id) {
    const l = ctx.market.listing(id), a = l?.auction;
    if (!a) return gone;
    const least = Math.round((a.bid + (a.bids ? step(a.bid) : 0)) * 100) / 100;
    return {
      title: 'Place bid',
      body: `<div class="about">${photo(l, 'tiny')}<span><b>${esc(l.title)}</b><small>${bidsLine(ctx, a)}</small></span></div>
        <p class="eb-price">${money(a.bid)}</p>
        ${a.leading === 'me' ? `<p class="good">You are winning. Your maximum is ${money(a.myMax)}.</p>` : a.leading ? '<p class="bad">Someone has bid higher than your maximum.</p>' : ''}
        <form data-form="bid" data-arg="${esc(id)}"><label class="field">Your maximum bid ($)<input name="max" type="number" min="${least}" step="0.5" value="${least}" data-focus data-key="max" required></label>
        <small class="dim">Enter ${money(least)} or more. We bid for you, only as high as needed, up to your maximum. Plus ${shipLine(l).replace('+', '')}.</small>
        <button class="btn tape">Confirm bid</button></form>
        <p class="empty">The auction only moves while the phone is away.</p>`,
    };
  },
  checkout(ctx, id) {
    const l = ctx.market.listing(id);
    if (!l || l.sold) return gone;
    const agreed = ctx.market.state.convos.find((c) => c.id === id)?.agreed, cost = agreed ?? l.price, total = cost + l.shipping;
    return {
      title: 'Checkout',
      body: `<div class="about">${photo(l, 'tiny')}<span><b>${esc(l.title)}</b><small>Sold by ${esc(ctx.market.person(l.sellerId).name)}</small></span></div>
        <h3>Ship to</h3><p>${esc(ctx.game.names.character.full)}<br>The garage</p>
        <h3>Pay with</h3><p>${esc(ctx.game.names.apps.nationalMarket)} balance: ${money(ctx.game.state.money)}</p>
        <dl class="facts eb-sum"><dt>Item</dt><dd>${money(cost)}</dd><dt>Shipping</dt><dd>${money(l.shipping)}</dd><dt><b>Order total</b></dt><dd><b>${money(total)}</b></dd></dl>
        <button class="btn tape" data-do="buy" data-arg="${esc(id)}" data-focus>Confirm and pay</button>`,
    };
  },
  watching(ctx) {
    const m = ctx.market, items = m.state.watch.map((id) => m.listing(id)).filter((l) => l?.market === M), saved = m.state.searches.filter((s) => s.market === M);
    return {
      title: 'Watchlist',
      body: `${rows(ctx, items, 'Nothing watched yet.')}
        <h3>Saved searches</h3>
        ${saved.length ? `<ul class="list">${saved.map((s) => `<li class="line"><button class="line" data-do="runSearch" data-arg="${esc(s.id)}">${icon('search')}<span><b>${esc(s.filters.q || s.filters.category || 'All items')}</b><small>${m.alerts(s)} new since you looked</small></span></button><button class="chip" data-do="dropSearch" data-arg="${esc(s.id)}">Remove</button></li>`).join('')}</ul>` : '<p class="empty">No saved searches.</p>'}`,
    };
  },
  orders(ctx) {
    const list = ctx.market.state.orders.filter((o) => o.market === M);
    return {
      title: 'Purchases',
      body: list.length ? `<ul class="list">${list.map((o) => `<li><button class="eb-row" data-go="order" data-arg="${esc(o.id)}">${photo(ctx.market.listing(o.listingId))}<span><span class="eb-name">${esc(o.title)}</span><b class="${o.status === 'Delivered' ? 'good' : 'bad'}">${esc(o.status)}</b><small>${money(o.price + o.shipping)} · ${ago(ctx.game, o.at)}</small></span></button></li>`).join('')}</ul>` : '<p class="empty">No purchases yet.</p>',
    };
  },
  order(ctx, id) {
    const o = ctx.market.order(id);
    if (!o) return gone;
    const paid = o.status !== 'Not paid';
    return {
      title: 'Order and tracking',
      body: `<div class="about">${photo(ctx.market.listing(o.listingId), 'tiny')}<span><b>${esc(o.title)}</b><small>${money(o.price + o.shipping)} · ${esc(ctx.market.person(o.sellerId)?.name ?? '')}</small></span></div>
        ${paid ? `<p>${esc(ctx.game.names.carrier)} · tracking FU${esc(o.id.slice(1)).padStart(9, '0')}</p>
        <ol class="eb-track">${['Paid', 'Posted by the seller', 'On its way', 'Delivered to your garage'].map((t) => `<li>${icon('check')}${t}</li>`).join('')}</ol>
        <h3>Leave feedback</h3>
        ${o.feedback ? `<p>You left ${o.feedback} of 5 stars.</p>` : `<div class="chips">${[[5, 'Positive'], [3, 'Neutral'], [1, 'Negative']].map(([n, t]) => `<button class="chip" data-do="feedback" data-arg="${esc(o.id)}|${n}">${t}</button>`).join('')}</div>`}
        <button class="btn" data-go="claim" data-arg="${esc(o.id)}">${o.dispute ? 'See your claim' : 'Something is wrong? Open a claim'}</button>` : '<p class="bad">You won this auction but could not pay. The item was not sent.</p>'}`,
    };
  },
  claim(ctx, id) {
    const o = ctx.market.order(id), d = o?.dispute;
    if (!o) return gone;
    return {
      title: 'Open a claim',
      body: `<p><b>${esc(o.title)}</b></p>
        ${d ? `<dl class="facts"><dt>Status</dt><dd>${d.result ? (d.result === 'Won' ? 'Decided for you, refunded' : 'Rejected') : `Under review, about ${left(ctx.game, d.resolvesAt)}`}</dd><dt>Evidence</dt><dd>${d.evidence.length} item${d.evidence.length === 1 ? '' : 's'}</dd></dl>`
    : `<p>Not as described, not working, or never arrived? Attach what you can prove.</p>
          <form data-form="claim" data-arg="${esc(id)}">${EVIDENCE.map(([v, t]) => `<label class="check"><input type="checkbox" name="${v}">${t}</label>`).join('')}
          <small class="dim">Filing costs ${money(ctx.game.config.market.disputeFee)}. If you lose, your reputation takes a small hit.</small>
          <button class="btn tape">File claim</button></form>`}`,
    };
  },
  claims(ctx) {
    const list = ctx.market.state.orders.filter((o) => o.market === M && o.status === 'Delivered');
    return { title: 'Claims', body: list.length ? menu(list.map((o) => [`claim" data-arg="${esc(o.id)}`, 'warn', esc(o.title), o.dispute ? (o.dispute.result ?? 'Under review') : 'No claim'])) : '<p class="empty">Nothing to claim. Claims start from a purchase.</p>' };
  },
  sell: (ctx) => ({
    title: 'List an item',
    body: createForm(ctx, M, (item) => {
      const auction = ctx.local.mode === 'auction', value = Math.max(1, Math.round(item.value));
      return `<div class="eb-kinds"><button type="button" data-do="mode" data-arg="fixed" aria-pressed="${!auction}">Buy it now</button><button type="button" data-do="mode" data-arg="auction" aria-pressed="${auction}">Auction</button></div>
        <input type="hidden" name="mode" value="${auction ? 'auction' : 'fixed'}">
        <label class="field">${auction ? 'Starting price' : 'Price'} ($)<input name="price" type="number" min="1" step="1" value="${auction ? Math.max(1, Math.round(value * 0.4)) : value}" required></label>
        ${auction ? `<div class="two"><label class="field">Length<select name="days">${options(AUCTION_DAYS.map((d) => [d, `${d} day${d > 1 ? 's' : ''}`]), 3)}</select></label><label class="field">Hidden reserve ($)<input name="reserve" type="number" min="0" step="1" placeholder="None"></label></div>` : ''}
        <label class="check"><input type="checkbox" name="freeShipping">Offer free shipping (you pay it)</label>
        <small class="dim">Free to list. ${Math.round(ctx.game.config.market.ebuyFee * 100)}% fee only when it sells.</small>`;
    }),
  }),
  hub(ctx) {
    const mine = ctx.market.state.mine.filter((l) => l.market === M);
    const ship = mine.filter((l) => l.toShip), active = mine.filter((l) => l.status === 'active'), sold = mine.filter((l) => l.status === 'sold' && !l.toShip), ended = mine.filter((l) => l.status === 'ended');
    const line = (l, note, button = '') => `<li class="line">${photo(l, 'tiny')}<span><b>${esc(l.title)}</b><small>${note}</small></span>${button}</li>`;
    const section = (title, list, note, button) => (list.length ? `<h3>${title} (${list.length})</h3><ul class="list">${list.map((l) => line(l, note(l), button?.(l))).join('')}</ul>` : '');
    return {
      title: 'Selling',
      body: `<button class="btn tape" data-go="sell">List an item</button>
        <div class="eb-stats"><p><b>${active.length}</b>Active</p><p><b>${ship.length}</b>To send</p><p><b>${mine.filter((l) => l.status === 'sold').length}</b>Sold</p></div>
        ${section('To do: send these parcels', ship, (l) => `Paid ${money(l.soldFor)}`, (l) => `<button class="chip" data-do="ship" data-arg="${esc(l.id)}">Mark as sent</button>`)}
        ${section('Active', active, (l) => (l.auction ? `${money(l.auction.bid)} · ${bidsLine(ctx, l.auction)}` : `${money(l.price)} · ${l.views} views`), (l) => `<button class="chip" data-do="unlist" data-arg="${esc(l.id)}">End</button>`)}
        ${section('Sold', sold, (l) => `${money(l.soldFor)} · fee ${money(l.fee)} · you made ${money(l.profit)}`)}
        ${section('Ended without selling', ended, (l) => money(l.price))}
        <button class="btn" data-go="dashboard">Seller dashboard</button>`,
    };
  },
  dashboard(ctx) {
    const sold = ctx.market.state.mine.filter((l) => l.market === M && l.status === 'sold'), sum = (key) => sold.reduce((n, l) => n + l[key], 0), rating = ctx.market.rating(M);
    return {
      title: 'Seller dashboard',
      body: `<dl class="facts"><dt>Sales</dt><dd>${money(sum('soldFor'))}</dd><dt>Fees (${Math.round(ctx.game.config.market.ebuyFee * 100)}%)</dt><dd>−${money(sum('fee'))}</dd><dt>Paid out to you</dt><dd><b>${money(sum('payout'))}</b></dd><dt>Profit on goods</dt><dd>${money(sum('profit'))}</dd><dt>Your rating</dt><dd>${rating ? `${rating.toFixed(1)} of 5` : 'No ratings yet'}</dd></dl>
        <h3>Payouts</h3>${sold.length ? `<ul class="list">${sold.map((l) => `<li class="line"><span><b>${esc(l.title)}</b><small>${ago(ctx.game, l.soldAt)}</small></span><b class="good">+${money(l.payout)}</b></li>`).join('')}</ul>` : '<p class="empty">No payouts yet.</p>'}`,
    };
  },
  inbox: (ctx) => ({ title: 'Messages', body: inbox(ctx.market, M) }),
  chat: (ctx, id) => ({ title: esc(ctx.market.person(ctx.market.convo(id).withId)?.name ?? 'Message'), body: chat(ctx.market, id) }),
  feedback(ctx) {
    const left_ = ctx.market.state.orders.filter((o) => o.market === M && o.feedback);
    return { title: 'Feedback', body: `<h3>About you</h3>${reviews(ctx.market.state.rep.ebuy.reviews, M, true)}<h3>Left by you</h3>${left_.length ? left_.map((o) => `<p>${esc(o.title)}: ${o.feedback} of 5 stars</p>`).join('') : '<p class="empty">None yet.</p>'}` };
  },
  account(ctx) {
    const m = ctx.market, n = m.state.rep.ebuy.reviews.length;
    return {
      header: `<h2>My ${logo(ctx)}</h2>`,
      body: `<div class="line">${avatar({ name: ctx.game.names.character.full, hue: 220 }, 'big')}<span><b>${esc(ctx.game.names.character.full)}</b><small>${n} feedback · member since ${esc(m.state.joined.slice(0, 4))}</small></span></div>
        ${menu([['orders', 'save', 'Purchases', `${m.state.orders.filter((o) => o.market === M).length} orders`], ['watching', 'heart', 'Watchlist', `${m.state.watch.filter((id) => m.listing(id)?.market === M).length} items`],
    ['hub', 'tag', 'Selling', `${m.state.mine.filter((l) => l.market === M && l.status === 'active').length} active`], ['dashboard', 'sliders', 'Seller dashboard', 'Fees and payouts'], ['feedback', 'chat', 'Feedback', ''], ['claims', 'warn', 'Claims', '']])}`,
    };
  },
};

const actions = {
  ...shared,
  search(ctx, form) { ctx.local.filters = { q: form.q }; ctx.home('results'); },
  filter(ctx, form) { ctx.local.filters = { q: ctx.local.filters?.q, kind: ctx.local.filters?.kind, category: ctx.local.filters?.category, ...form }; ctx.local.open = false; },
  toggleFilters(ctx) { ctx.local.open = !ctx.local.open; },
  kind(ctx, kind) { ctx.local.filters.kind = kind; },
  category(ctx, c) { ctx.local.filters = c === 'parts' ? { condition: 'parts' } : { category: c }; ctx.go('results'); },
  saveSearch(ctx) { ctx.check(ctx.market.saveSearch(M, { ...ctx.local.filters }), 'Search saved to your watchlist'); },
  runSearch(ctx, id) { const s = ctx.market.seeSearch(id); if (s) { ctx.local.filters = { ...s.filters }; ctx.go('results'); } },
  message(ctx, id) { ctx.market.convo(id); ctx.go('chat', id); },
  bid(ctx, form, id) {
    const r = ctx.market.bid(id, form.max);
    if (ctx.check(r)) ctx.toast(r.leading ? 'You are the highest bidder' : 'Outbid already. Try a higher maximum.', !r.leading);
  },
  buy(ctx, id) {
    const r = ctx.market.buy(id);
    if (ctx.check(r, 'Paid. It has arrived in your garage.')) ctx.go('order', r.order.id, true);
  },
  feedback(ctx, arg) { const [id, n] = arg.split('|'); ctx.check(ctx.market.feedback(id, Number(n)), 'Feedback left'); },
  claim(ctx, form, id) { ctx.check(ctx.market.dispute(id, Object.keys(form)), 'Claim filed'); },
  pick(ctx, id) { ctx.local.itemId = id; },
  mode(ctx, mode) { ctx.local.mode = mode; },
  publish(ctx, form) { if (ctx.check(ctx.market.publish({ ...form, market: M, condition: form.condition }), 'Your listing is live')) ctx.go('hub', undefined, true); },
  ship(ctx, id) { ctx.check(ctx.market.ship(id), 'Parcel sent'); },
};

export const ebuy = {
  mark: 'e', title: (game) => game.names.apps.nationalMarket,
  tabs: [{ view: 'home', label: 'Home', icon: 'home' }, { view: 'account', label: 'Account', icon: 'user' }, { view: 'results', label: 'Search', icon: 'search' }, { view: 'inbox', label: 'Inbox', icon: 'chat' }, { view: 'hub', label: 'Selling', icon: 'tag' }],
  views, actions,
};
