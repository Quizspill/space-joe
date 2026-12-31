// "Marketplace": the local, face to face market. Layout of a neighbourhood selling app (jobs/02-marketplace.md 4.2).
import { avatar, stars, photo, gallery, esc, money, icon, ago, chat, inbox, reviews, replyHours, options, shared } from './parts.js';
import { BROKEN, CONDITIONS } from './data.js';

const CHIPS = [['', 'All'], ['Electronics', 'Electronics'], ['parts', 'For parts or not working'], ['Tools', 'Tools'], ['Home', 'Home']];
const PLACE = 'marketplace';

const card = (l) => `<button class="mp-card" data-go="item" data-arg="${esc(l.id)}">${photo(l)}<b>${money(l.price)}</b><span>${esc(l.title)}</span><small>${esc(l.area)} · ${Number(l.distanceKm).toFixed(1)} km</small></button>`;
const grid = (list) => (list.length ? `<div class="mp-grid">${list.map(card).join('')}</div>` : '<p class="empty">Nothing matches. Try other words or filters.</p>');
const searchBtn = `<button class="icon-btn" data-go="search" aria-label="Search">${icon('search')}</button>`;
const filtersOf = (chip) => (chip === 'parts' ? { condition: 'parts' } : chip ? { category: chip } : {});

const chipRow = (chosen) => `<div class="chips scroll">${CHIPS.map(([v, t]) => `<button class="chip" data-do="chip" data-arg="${v}" aria-pressed="${(chosen ?? '') === v}">${t}</button>`).join('')}</div>`;

export const createForm = (ctx, market, extra) => {
  const free = ctx.market.inventory().filter((i) => !i.listed);
  if (!free.length) return '<p class="empty">You have nothing to sell yet. Things you buy show up here.</p>';
  const item = free.find((i) => i.id === ctx.local.itemId) ?? free[0];
  return `<div class="chips" role="group" aria-label="Item to sell">${free.map((i) => `<button class="chip" data-do="pick" data-arg="${esc(i.id)}" aria-pressed="${i === item}">${esc(i.title)}</button>`).join('')}</div>
    <div class="shots">${[0, 1, 2].map((n) => photo(item, '', n)).join('')}</div>
    <form data-form="publish" data-arg="${market}">
      <input type="hidden" name="itemId" value="${esc(item.id)}">
      <label class="field">Title<input name="title" maxlength="80" value="${esc(item.title)}" required></label>
      ${extra(item)}
      <label class="field">Condition<select name="condition">${options(CONDITIONS.map((c) => [c, c]), item.condition)}</select></label>
      ${item.condition === BROKEN ? '<p class="empty">Claiming it works when it does not can come back as a bad review.</p>' : ''}
      <label class="field">Description<textarea name="description" rows="3" maxlength="400" placeholder="What it is, what is wrong, what comes with it"></textarea></label>
      <button class="btn tape">Publish</button>
    </form>`;
};

const views = {
  home(ctx) {
    const list = ctx.market.search(PLACE, filtersOf(ctx.local.chip));
    return {
      header: `<h2>${esc(ctx.game.names.apps.localMarket)}</h2><button class="icon-btn" data-go="profile" aria-label="Your profile">${icon('user')}</button>${searchBtn}`,
      body: `<div class="two"><button class="btn" data-go="create">${icon('tag')}Sell</button><button class="btn" data-go="alerts">${icon('bell')}Saved</button></div>
        ${chipRow(ctx.local.chip)}
        <p class="where"><b>Today's picks</b><span>${icon('pin')} Within 10 km</span></p>
        ${grid(list)}`,
    };
  },
  search(ctx) {
    const f = (ctx.local.filters ??= {});
    return {
      title: 'Search',
      body: `<form data-form="search">
          <input name="q" type="search" data-focus data-key="q" value="${esc(f.q ?? '')}" placeholder="Search ${esc(ctx.game.names.apps.localMarket)}" aria-label="Search words">
          <div class="two">
            <select name="condition" aria-label="Condition">${options([['', 'Any condition'], ['parts', 'For parts'], ...CONDITIONS.slice(0, 4).map((c) => [c, c])], f.condition)}</select>
            <select name="maxKm" aria-label="Distance">${options([['', 'Any distance'], [2, 'Within 2 km'], [5, 'Within 5 km']], f.maxKm)}</select>
            <select name="max" aria-label="Highest price">${options([['', 'Any price'], [5, 'Up to $5'], [15, 'Up to $15'], [40, 'Up to $40']], f.max)}</select>
            <select name="sort" aria-label="Sort">${options([['', 'Newest first'], ['low', 'Price: low to high'], ['high', 'Price: high to low'], ['near', 'Nearest first']], f.sort)}</select>
          </div>
          <div class="two"><button class="btn tape">Search</button><button class="btn" type="button" data-do="saveSearch">${icon('bell')}Save search</button></div>
        </form>
        ${grid(ctx.market.search(PLACE, f))}`,
    };
  },
  item(ctx, id) {
    const l = ctx.market.listing(id);
    if (!l) return { title: 'Listing', body: '<p class="empty">This listing is gone.</p>' };
    const p = ctx.market.person(l.sellerId), saved = ctx.market.state.watch.includes(id), s = l.stats;
    const vs = s.vsMarket === 0 ? 'About the usual price' : `${Math.abs(s.vsMarket)}% ${s.vsMarket < 0 ? 'below' : 'above'} similar listings`;
    return {
      title: 'Listing',
      body: `${gallery(ctx.market, l)}
        <div><h3 class="mp-title">${esc(l.title)}</h3><p class="mp-price">${money(l.price)}</p>
        <small class="dim">Listed ${ago(ctx.game, l.postedAt)} in ${esc(l.area)}${l.sold ? ' · Sold' : ''}</small></div>
        ${l.sold ? '' : `<button class="btn tape" data-do="message" data-arg="${esc(id)}" data-focus>${icon('chat')}Message seller</button>
        <div class="two"><button class="btn" data-do="buy" data-arg="${esc(id)}">Buy ${money(l.price)}</button><button class="btn" data-do="watch" data-arg="${esc(id)}" aria-pressed="${saved}">${icon('heart')}${saved ? 'Saved' : 'Save'}</button></div>`}
        <h3>Details</h3><dl class="facts"><dt>Condition</dt><dd>${esc(l.condition)}</dd><dt>Category</dt><dd>${esc(l.category)}</dd></dl>
        <p>${esc(l.description)}</p>
        <h3>Seller information</h3>
        <div class="line">${avatar(p, 'big')}<span><b>${esc(p.name)}</b><small>Joined in ${Number(p.since)} · replies ${replyHours(p.replyMins)}</small><span>${stars(p.rating)} <small class="dim">${p.sales} ratings · ${p.trust}% reliable</small></span></span></div>
        <dl class="facts"><dt>Price check</dt><dd>${vs}</dd><dt>Interest</dt><dd>${s.saves} saved · ${s.messaged} messaged today · ${s.views} views</dd>
          <dt>History</dt><dd>${s.drops ? `price dropped ${s.drops}×` : 'no price drops'}${s.relists ? ' · relisted' : ''}</dd>
          <dt>Photos</dt><dd>${s.verified} verified</dd><dt>Other listings</dt><dd>${p.others}</dd></dl>
        ${reviews(p.reviews, PLACE)}
        <h3>Location is approximate</h3>
        <div class="map" role="img" aria-label="${esc(l.area)}, ${Number(l.distanceKm).toFixed(1)} km away"><i></i></div>
        <small class="dim">${esc(l.area)} · ${Number(l.distanceKm).toFixed(1)} km from your garage</small>`,
    };
  },
  inbox: (ctx) => ({ title: 'Inbox', body: inbox(ctx.market, PLACE) }),
  chat: (ctx, id) => ({ title: esc(ctx.market.person(ctx.market.convo(id).withId)?.name ?? 'Chat'), body: chat(ctx.market, id) }),
  selling(ctx) {
    const list = ctx.market.state.mine.filter((l) => l.market === PLACE);
    return {
      title: 'Your listings',
      body: `<button class="btn tape" data-go="create">${icon('plus')}Create new listing</button>
        ${list.length ? `<ul class="list">${list.map((l) => `<li class="line">${photo(l, 'tiny')}<span><b>${esc(l.title)}</b><small>${money(l.soldFor ?? l.price)} · ${l.status === 'active' ? `Active · ${l.views} views · listed ${ago(ctx.game, l.postedAt)}` : l.status === 'sold' ? `Sold · you made ${money(l.profit)}` : 'Ended'}</small></span>
          ${l.status === 'active' ? `<button class="chip" data-do="unlist" data-arg="${esc(l.id)}">End</button>` : ''}</li>`).join('')}</ul>` : '<p class="empty">Nothing listed yet.</p>'}
        <p class="empty">Buyers write to you over the next hours.</p>`,
    };
  },
  create: (ctx) => ({
    title: 'New listing',
    body: createForm(ctx, PLACE, (item) => `<label class="field">Price ($)<input name="price" type="number" min="1" step="1" value="${Math.max(1, Math.round(item.value))}" required></label>
      <label class="check"><input type="checkbox" name="firm">Price is firm</label>`),
  }),
  alerts(ctx) {
    const m = ctx.market, saved = m.state.searches.filter((s) => s.market === PLACE), watched = m.state.watch.map((id) => m.listing(id)).filter((l) => l?.market === PLACE && !l.sold);
    return {
      title: 'Saved',
      body: `<h3>Alerts for your searches</h3>
        ${saved.length ? `<ul class="list">${saved.map((s) => `<li class="line"><button class="line" data-do="runSearch" data-arg="${esc(s.id)}">${icon('bell')}<span><b>${esc(s.filters.q || s.filters.category || (s.filters.condition === 'parts' ? 'For parts' : 'All listings'))}</b><small>${m.alerts(s)} new since you looked</small></span></button><button class="chip" data-do="dropSearch" data-arg="${esc(s.id)}">Remove</button></li>`).join('')}</ul>` : '<p class="empty">Search for something, then press “Save search”.</p>'}
        <h3>Saved items</h3>${grid(watched)}`,
    };
  },
  profile(ctx) {
    const m = ctx.market, rating = m.rating(PLACE), mine = m.state.mine.filter((l) => l.market === PLACE);
    return {
      title: 'Your profile',
      body: `<div class="line">${avatar({ name: ctx.game.names.character.full, hue: 150 }, 'big')}<span><b>${esc(ctx.game.names.character.full)}</b><small>Joined ${esc(m.state.joined.slice(0, 4))}</small><span>${stars(rating)} <small class="dim">${m.state.rep.marketplace.reviews.length} ratings</small></span></span></div>
        <div class="two"><button class="btn" data-go="selling">${mine.filter((l) => l.status === 'active').length} active listings</button><button class="btn" data-go="alerts">Saved</button></div>
        <h3>Things you own</h3>
        ${m.inventory().length ? `<ul class="list">${m.inventory().map((i) => `<li class="line">${photo(i, 'tiny')}<span><b>${esc(i.title)}</b><small>${esc(i.condition)} · paid ${money(i.paid)}${i.listed ? ' · listed' : ''}</small></span>${!i.listed && (i.kind === 'phone' || i.kind === 'speaker') ? `<button class="chip" data-do="place" data-arg="${esc(i.id)}">${m.onTable(i) ? 'Put away' : 'Put on the table'}</button>` : ''}</li>`).join('')}</ul>` : '<p class="empty">Nothing yet.</p>'}
        <h3>Reviews of you</h3>${reviews(m.state.rep.marketplace.reviews, PLACE, true)}`,
    };
  },
};

const actions = {
  ...shared,
  chip(ctx, v) { ctx.local.chip = v; },
  place(ctx, id) { const r = ctx.market.place(id); ctx.check(r, r.stored ? 'Put away.' : 'It is on the table.'); },
  search(ctx, form) { ctx.local.filters = form; },
  saveSearch(ctx) {
    ctx.local.filters = Object.fromEntries(new FormData(document.querySelector('.phone form[data-form=search]')));
    ctx.check(ctx.market.saveSearch(PLACE, ctx.local.filters), 'Search saved. New matches show under Saved.');
  },
  runSearch(ctx, id) { const s = ctx.market.seeSearch(id); if (s) { ctx.local.filters = { ...s.filters }; ctx.go('search'); } },
  message(ctx, id) {
    const c = ctx.market.convo(id);
    if (!c.msgs.length) ctx.market.reply(id, 'available');
    ctx.go('chat', id);
  },
  buy(ctx, id) { if (ctx.check(ctx.market.buy(id), 'Bought. It is in your things.')) ctx.go('profile'); },
  pick(ctx, id) { ctx.local.itemId = id; },
  publish(ctx, form, market) { if (ctx.check(ctx.market.publish({ ...form, market }), 'Your listing is live')) ctx.go('selling', undefined, true); },
};

export const marketplace = {
  mark: 'M', title: (game) => game.names.apps.localMarket,
  tabs: [{ view: 'home', label: 'Browse', icon: 'home' }, { view: 'inbox', label: 'Inbox', icon: 'chat' }, { view: 'selling', label: 'Sell', icon: 'tag' }, { view: 'alerts', label: 'Saved', icon: 'bell' }, { view: 'profile', label: 'You', icon: 'user' }],
  views, actions,
};
