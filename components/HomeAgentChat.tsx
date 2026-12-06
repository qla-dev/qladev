import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Bot, Send } from 'lucide-react';
import type { Language } from '../types';
import { INTEGRATION_PLATFORMS, SCENARIOS } from './homeWorkflows';
import { CHAT_SCENARIOS, TRACKING_EVENTS, getScenarioSources, type ChatEmbedKind, type ChatScenarioId } from './homeAgentScenarios';
import { HomeChatEmbed } from './HomeChatEmbed';

const SCENARIO = SCENARIOS.invoices;
const COPY = {
  en: {
    sample: 'Demo · 5 sample exchanges',
    user: 'You',
    send: 'Send message',
    browse: 'Browse integrations',
    alternatives: 'Other conversations',
    sources: 'I used invoice INV-981, purchase order PO-442, and goods receipt GR-501. The purchase order gives the agreed price, and the receipt shows what actually arrived.',
    quantity: 'The invoice covers 120 units. The goods receipt confirms 100, leaving 20 outstanding. At the agreed €22 per unit, the received goods are worth €2,200.',
    price: 'The invoice charges €24 per unit, €2 above the agreed €22. The invoice total is €2,880, and the value of goods received at the agreed price is €2,200. The difference is €680.',
    hold: 'Payment is on hold. Purchasing needs to confirm the price difference and account for the 20 units still outstanding before finance can release the invoice.',
    holdRouted: 'Payment is still on hold. The demo has routed INV-981 to purchasing, with the invoice, order, and receipt attached.',
    alreadyRouted: 'INV-981 is already in the sample purchasing queue. The payment hold is still in place.',
    next: 'Ask the supplier to explain the higher unit price and verify whether another delivery is expected. You can tell me “route to purchasing” to record that handoff in this demo.',
    nextRouted: 'Purchasing has the sample exception. The next step is to verify the price and outstanding delivery, then return the invoice to finance for review.',
    fallback: 'This demo covers INV-981. I can explain the mismatch, show the source records and quantities, check the payment hold, or route the sample exception to purchasing.',
  },
  bs: {
    sample: 'Demo · 5 primjera razmjene',
    user: 'Vi',
    send: 'Pošalji poruku',
    browse: 'Istražite integracije',
    alternatives: 'Drugi razgovori',
    sources: 'Koristio sam fakturu INV-981, narudžbenicu PO-442 i prijem robe GR-501. Na narudžbenici je ugovorena cijena, a prijem pokazuje šta je stiglo.',
    quantity: 'Fakturisano je 120 jedinica, a potvrđen prijem za 100. Još se čeka 20 jedinica. Po ugovorenoj cijeni od 22 € vrijednost primljene robe iznosi 2.200 €.',
    price: 'Na fakturi je cijena 24 € po jedinici, 2 € više od ugovorenih 22 €. Iznos fakture je 2.880 €, a vrijednost primljene robe po ugovorenoj cijeni je 2.200 €. Razlika je 680 €.',
    hold: 'Plaćanje je blokirano. Nabavka treba potvrditi razliku u cijeni i provjeriti 20 jedinica koje još nisu primljene prije nego što finansije odobre plaćanje.',
    holdRouted: 'Plaćanje je i dalje blokirano. U ovom demu faktura INV-981 je dodijeljena nabavci s fakturom, narudžbenicom i potvrdom prijema.',
    alreadyRouted: 'Faktura INV-981 je već na oglednoj listi nabavke. Blokada plaćanja ostaje na snazi.',
    next: 'Provjerite s dobavljačem zašto je cijena viša i očekuje li se još jedna isporuka. Napišite „proslijedi nabavci” da evidentirate tu dodjelu u demu.',
    nextRouted: 'Nabavka je preuzela ogledni predmet. Sljedeći korak je provjera cijene i preostale isporuke, pa povrat fakture finansijama na pregled.',
    fallback: 'Ovaj demo koristi fakturu INV-981. Mogu objasniti razlike, prikazati izvorne zapise i količine, provjeriti blokadu plaćanja ili dodijeliti predmet nabavci.',
  },
};

const normalize = (question: string) => question.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
const SOURCE_REQUEST = /\b(source|sources|evidence|records|documents|refs|table|izvor\w*|dokaz\w*|zapis\w*|dokument\w*|tabel\w*)\b/;
const STATUS_REQUEST = /\b(track\w*|status|eta|update|live|prat\w*|azurir\w*|dolaz\w*)\b/;
const CHART_REQUEST = /\b(chart|graph|graf\w*|kapacitet\w*|capacity|forecast|prognoz\w*)\b/;
const NEGATED_REQUEST = /\b(not|never|don['\u2019]t|do not|should i|should we|how do|nemoj|ne salji|trebam li|kako da)\b/;

function getInvoiceReply(words: string, routed: boolean, lang: Language) {
  const copy = COPY[lang];
  const wantsRouting = /\b(route|send|assign|forward|escalate|proslijedi|posalji|dodijeli|uputi)\b/.test(words)
    && /\b(purchasing|procurement|buyer|nabavc[iu]|nabavk[aeu])\b/.test(words)
    && !NEGATED_REQUEST.test(words);

  if (wantsRouting) {
    return { text: routed ? copy.alreadyRouted : SCENARIO.output[lang], applied: true };
  }

  let text = copy.fallback;
  if (SOURCE_REQUEST.test(words)) return { text: copy.sources, applied: routed, embed: 'records' as const };
  else if (/\b(ready|status|payment|pay|hold|release|placan\w*|plat\w*|blokad\w*)\b/.test(words)) text = routed ? copy.holdRouted : copy.hold;
  else if (/\b(680|price|cost|value|total|amount|calculate\w*|cijen\w*|iznos\w*|izracun\w*)\b/.test(words)) text = copy.price;
  else if (/\b(20|100|120|quantity|received|units|outstanding|missing|delivery|kolicin\w*|primljen\w*|jedinic\w*|nedostaj\w*)\b/.test(words)) text = copy.quantity;
  else if (/\b(next|resolve|fix|buyer|purchasing|procurement|korak\w*|rijes\w*|nabav\w*)\b/.test(words)) text = routed ? copy.nextRouted : copy.next;
  else if (/\b(why|mismatch\w*|exception\w*|compare|invoice|summary|review|zasto|razlik\w*|odstup\w*|faktur\w*|uspored\w*|upored\w*)\b/.test(words)) text = SCENARIO.finding[lang];
  return { text, applied: routed };
}

type Reply = { text: string; applied: boolean; embed?: ChatEmbedKind };

function getCaseReply(id: ChatScenarioId, words: string, applied: boolean, lang: Language, trackingStep: number): Reply {
  if (id === 'invoices') return getInvoiceReply(words, applied, lang);

  const scenario = SCENARIOS[id];
  if (SOURCE_REQUEST.test(words)) return { text: getScenarioSources(id, lang), applied, embed: 'records' };
  if (id === 'service' && STATUS_REQUEST.test(words)) {
    const event = TRACKING_EVENTS[trackingStep];
    return { text: event.detail[lang], applied, embed: 'tracker' };
  }
  if ((id === 'quotes' || id === 'transfer') && CHART_REQUEST.test(words)) {
    return { text: scenario.finding[lang], applied, embed: 'chart' };
  }
  if (/\b(approve|confirm|save|apply|book|odobri|potvrdi|sacuvaj|zakazi)\b/.test(words) && !NEGATED_REQUEST.test(words)) {
    return { text: scenario.output[lang], applied: true };
  }
  if (applied && STATUS_REQUEST.test(words)) return { text: scenario.output[lang], applied };
  if (/\b(next|review|need|before|provjer\w*|pregled\w*|korak\w*)\b/.test(words)) return { text: scenario.requirement[lang], applied };
  return { text: scenario.finding[lang], applied };
}

type Message = { sender: 'user' | 'agent'; text: string; embed?: ChatEmbedKind };
type ChatHistory = { messages: Message[]; applied: boolean };
const EMPTY_CHAT: ChatHistory = { messages: [], applied: false };
const TRACKING_INTERVAL = 2600;

export function HomeAgentChat({ lang, onBrowse }: { lang: Language; onBrowse: (category: string) => void }) {
  const [draft, setDraft] = useState('');
  const [active, setActive] = useState(CHAT_SCENARIOS[0]);
  const [histories, setHistories] = useState<Partial<Record<ChatScenarioId, ChatHistory>>>({});
  const [trackingStart, setTrackingStart] = useState<number | null>(null);
  const [trackingStep, setTrackingStep] = useState(0);
  const thread = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const text = COPY[lang];
  const chat = histories[active.id] ?? EMPTY_CHAT;
  const sampleMessages = active.transcript.flatMap<Message>(({ question, reply, embed }) => [
    { sender: 'user', text: question[lang] },
    { sender: 'agent', text: reply[lang], embed },
  ]);

  useLayoutEffect(() => {
    const currentThread = thread.current;
    if (currentThread) currentThread.scrollTop = chat.messages.length ? currentThread.scrollHeight : 0;
  }, [active.id, chat.messages.length]);

  useEffect(() => {
    if (trackingStart === null || active.id !== 'service') return;

    const last = TRACKING_EVENTS.length - 1;
    const start = trackingStart;
    let timeout: number | undefined;
    const update = () => {
      const elapsed = Date.now() - start;
      const step = Math.min(last, Math.floor(elapsed / TRACKING_INTERVAL));
      setTrackingStep(step);
      if (step < last) timeout = window.setTimeout(update, TRACKING_INTERVAL - elapsed % TRACKING_INTERVAL);
    };
    update();
    return () => window.clearTimeout(timeout);
  }, [active.id, trackingStart]);

  const replayTracking = () => {
    setTrackingStep(0);
    setTrackingStart(Date.now());
  };

  const selectConversation = (conversation: (typeof CHAT_SCENARIOS)[number]) => {
    setActive(conversation);
    setDraft('');
    if (conversation.id === 'service' && trackingStart === null) replayTracking();
    input.current?.focus({ preventScroll: true });
  };

  const sendMessage = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const question = draft.trim();
    if (!question) return;

    const words = normalize(question);
    setHistories((previous) => {
      const history = previous[active.id] ?? EMPTY_CHAT;
      const reply = getCaseReply(active.id, words, history.applied, lang, trackingStep);
      return {
        ...previous,
        [active.id]: {
          applied: reply.applied,
          messages: [...history.messages, { sender: 'user', text: question }, { sender: 'agent', text: reply.text, embed: reply.embed }],
        },
      };
    });
    setDraft('');
    input.current?.focus({ preventScroll: true });
  };

  return (
    <section className="home-agent-chat" id="agent-demo" aria-labelledby="home-agent-chat-title" data-reveal="from-right">
      <header className="home-agent-chat-header">
        <h2 id="home-agent-chat-title"><Bot size={21} aria-hidden="true" />{active.agent[lang]}</h2>
        <span>{text.sample}</span>
      </header>
      <div className="home-chat-examples" role="group" aria-label={text.alternatives}>
        {CHAT_SCENARIOS.filter(({ id }) => id !== active.id).map((conversation) => (
          <button key={conversation.id} type="button" aria-controls="home-chat-thread" onClick={() => selectConversation(conversation)}>
            {conversation.label[lang]}
          </button>
        ))}
      </div>
      <div id="home-chat-thread" className="home-chat-thread" ref={thread} role="log" aria-label={active.agent[lang]}>
        {[...sampleMessages, ...chat.messages].map(({ sender, text: message, embed }, index) => {
          const live = index >= sampleMessages.length;
          return (
            <div
              key={active.id + index}
              className={'home-chat-message home-chat-' + sender + (live ? ' home-slide-in' : '')}
              {...(live ? {} : { 'data-reveal': '' })}
            >
              <span>{sender === 'user' ? text.user : active.agent[lang]}</span><p>{message}</p>
              {embed && <HomeChatEmbed kind={embed} id={active.id} lang={lang} trackingStep={trackingStep} onReplay={replayTracking} />}
            </div>
          );
        })}
      </div>
      <form className="home-chat-composer" onSubmit={sendMessage}>
        <input
          id="home-agent-message"
          type="text"
          ref={input}
          autoComplete="off"
          aria-label={active.input[lang]}
          placeholder={active.input[lang]}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <button type="submit" className="home-button home-button-primary" aria-label={text.send} title={text.send} disabled={!draft.trim()}>
          <Send size={18} aria-hidden="true" />
        </button>
      </form>
      <div className="home-demo-links">
        <ul className="home-demo-platforms" aria-label={text.browse}>
          {INTEGRATION_PLATFORMS.map(({ name, logo, category }) => (
            <li key={name}>
              <a className="home-platform-logo" href="#api-integrations" aria-label={name} title={name} onClick={() => onBrowse(category)}>
                <img src={`/integration-logos/${logo}`} alt="" width="22" height="22" />
              </a>
            </li>
          ))}
        </ul>
        <a className="home-demo-browse" href="#api-integrations">
          {text.browse}<ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
