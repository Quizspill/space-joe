// Joe's text messages: where neighbours ask for repairs.
import { icon } from './icons.js';
import { esc } from './format.js';
import { readySpeakers } from '../world/speaker-models.js';

export const texts = {
  mark: icon('chat'),
  title: () => 'Messages',
  unread: (game) => (game.state.repair?.text ? 1 : 0),
  tabs: [{ view: 'home', label: 'Texts', icon: 'chat' }],
  views: {
    home(ctx) {
      const offer = ctx.game.state.repair?.text;
      return {
        title: 'Messages',
        body: offer
          ? `<div class="thread"><ol class="bubbles"><li class="them"><p><b>${esc(offer.from)}</b><br>Hi Joe, my ${offer.kind} is broken. Could you fix it? I will pay you when it works.</p></li></ol>
              <div class="replies"><button class="btn tape" data-do="take" data-focus>Sure, drop it off</button></div></div>`
          : '<p class="empty">No new texts. When a neighbour needs something fixed, it shows up here.</p>',
      };
    },
  },
  actions: {
    take(ctx) { ctx.check(ctx.game.repair.acceptText({ sheets: readySpeakers }), 'It is on your table'); },
  },
};
