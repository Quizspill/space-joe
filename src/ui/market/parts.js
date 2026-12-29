// Small pieces both market apps draw: photo, avatar, stars, the chat.
import { icon } from '../icons.js';
import { esc, money } from '../format.js';
import { ago } from './data.js';
import { photoCount } from './photos.js';

export { esc, money, icon, ago };

/** Names the pictures of a thing: the same thing keeps its pictures when it changes hands in this game. */
export const photoKey = (market, x) => `${market.state.seed}:${x.seed ?? x.id}`;

/** A slot the photo helper fills (phone.js). x: a listing, one of the player's listings, or a thing they own. */
export const photo = (x, cls = '', n = 0) => `<span class="photo slot ${cls}" ${x ? `data-photo="${esc(x.id)}" data-n="${Number(n)}"` : ''} role="img" aria-label="Photo${x ? ` of ${esc(x.title)}` : ''}">${icon('camera')}</span>`;

/** All the seller's photos of a listing, to swipe through. */
export function gallery(market, l) {
  const count = photoCount(photoKey(market, l));
  return `<div class="gallery">${Array.from({ length: count }, (_, n) => `<figure>${photo(l, 'wide', n)}<figcaption>${n + 1}/${count}</figcaption></figure>`).join('')}</div>`;
}

export const avatar = (p, cls = '') => `<span class="avatar ${cls}" style="--hue:${Number(p?.hue) || 0}" aria-hidden="true">${esc(String(p?.name ?? '?').charAt(0).toUpperCase())}</span>`;

export const stars = (n) => `<span class="stars" role="img" aria-label="${n ? `${Number(n).toFixed(1)} of 5 stars` : 'No rating yet'}">${'★'.repeat(Math.round(n ?? 0))}${'☆'.repeat(5 - Math.round(n ?? 0))}</span>`;

export const replyHours = (m) => (m >= 1440 ? 'within a day' : m >= 60 ? `within ${m / 60} h` : `within ${m} min`);

export const options = (list, chosen) => list.map(([value, label]) => `<option value="${esc(value)}" ${String(value) === String(chosen ?? '') ? 'selected' : ''}>${esc(label)}</option>`).join('');

export function reviews(list, market, replyable = false) {
  return list.length ? list.map((r, i) => `<div class="review">
      <p>${stars(r.stars)} <small>${esc(r.from ?? 'A buyer')}${r.daysAgo ? `, ${Number(r.daysAgo)} d ago` : ''}</small></p>
      <p>${esc(r.text)}</p>
      ${r.reply ? `<p class="replied"><b>Your reply:</b> ${esc(r.reply)}</p>` : replyable ? `<div class="chips">
        <button class="chip" data-do="review" data-arg="${market}|${i}|Thanks, glad it worked out.">Say thanks</button>
        <button class="chip" data-do="review" data-arg="${market}|${i}|Sorry about that. I described it as best I knew.">Apologise</button></div>` : ''}
    </div>`).join('') : '<p class="empty">No reviews yet.</p>';
}

/** The message thread and the replies to pick from. */
export function chat(market, id) {
  const c = market.convo(id);
  c.unread = false;
  const l = c.side === 'sell' ? market.mine(c.listingId) : market.listing(c.listingId);
  const them = market.person(c.withId);
  const canBuy = c.side === 'buy' && l && !l.sold && !l.auction && !c.closed;
  const price = c.agreed ?? l?.price;
  return `<div class="thread">
      <button class="about" data-go="${c.side === 'sell' ? 'selling' : 'item'}" data-arg="${esc(c.listingId)}">${photo(l, 'tiny')}<span><b>${esc(l?.title ?? 'Item')}</b><small>${money(price ?? 0)} · ${esc(them?.name ?? '')}</small></span></button>
      <ol class="bubbles" aria-live="polite">${c.msgs.map((m) => `<li class="${m.from}">${m.from === 'them' ? avatar(them, 'small') : ''}<p>${esc(m.text)}</p></li>`).join('')}</ol>
      ${c.closed ? '<p class="empty">This chat has ended.</p>' : ''}
      <div class="replies">
        ${canBuy ? `<button class="btn tape" data-do="buy" data-arg="${esc(l.id)}">Buy for ${money(price)}</button>` : ''}
        ${market.choices(id).map((o) => `<button class="chip" data-do="reply" data-arg="${esc(id)}|${o.id}">${esc(o.text)}</button>`).join('')}
      </div>
    </div>`;
}

export function inbox(market, name) {
  const list = market.state.convos.filter((c) => c.market === name && c.msgs.length);
  return list.length ? `<ul class="list">${list.map((c) => {
    const p = market.person(c.withId), l = c.side === 'sell' ? market.mine(c.listingId) : market.listing(c.listingId), last = c.msgs.at(-1);
    return `<li><button class="line ${c.unread ? 'new' : ''}" data-go="chat" data-arg="${esc(c.id)}">${avatar(p)}<span><b>${esc(p?.name)} · ${esc(l?.title ?? 'Item')}</b><small>${last.from === 'me' ? 'You: ' : ''}${esc(last.text)} · ${ago(market.game, last.at)}</small></span>${c.unread ? '<i class="dot" aria-label="Unread"></i>' : ''}</button></li>`;
  }).join('')}</ul>` : '<p class="empty">No messages yet. Open a listing and write to the seller.</p>';
}

/** The actions both apps share. */
export const shared = {
  reply(ctx, arg) { const [id, choice] = arg.split('|'); ctx.check(ctx.market.reply(id, choice)); },
  review(ctx, arg) { const [m, i, text] = arg.split('|'); ctx.check(ctx.market.replyReview(m, Number(i), text), 'Reply posted'); },
  watch(ctx, id) { ctx.toast(ctx.market.watch(id) ? 'Saved' : 'Removed'); },
  unlist(ctx, id) { ctx.check(ctx.market.unlist(id), 'Listing ended'); },
  dropSearch(ctx, id) { ctx.market.dropSearch(id); },
};
