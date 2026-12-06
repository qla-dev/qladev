import type { Language } from '../types';
import { SCENARIOS } from './homeWorkflows';

type Localized = Record<Language, string>;
const localized = (en: string, bs: string): Localized => ({ en, bs });

export type ChatScenarioId = 'invoices' | 'quotes' | 'transfer' | 'service' | 'customs';
export type ChatEmbedKind = 'records' | 'chart' | 'tracker';

interface ChatExchange {
  question: Localized;
  reply: Localized;
  embed?: ChatEmbedKind;
}

const exchange = (question: Localized, reply: Localized, embed?: ChatEmbedKind): ChatExchange => ({ question, reply, embed });

interface ChatScenario {
  id: ChatScenarioId;
  label: Localized;
  agent: Localized;
  input: Localized;
  transcript: [ChatExchange, ChatExchange, ChatExchange, ChatExchange, ChatExchange];
  samples?: {
    title: Localized;
    unit: Localized;
    bars: { label: Localized; value: number }[];
  };
}

export const CHAT_SCENARIOS: ChatScenario[] = [
  {
    id: 'invoices',
    label: localized('Invoice review', 'Pregled fakture'),
    agent: localized('Finance agent', 'Finansijski agent'),
    input: localized('Ask about invoice INV-981…', 'Pitajte o fakturi INV-981…'),
    transcript: [
      exchange(localized('Why is INV-981 flagged?', 'Zašto je INV-981 označena?'), localized('The invoice bills 120 units at €24. The order says €22, and receiving confirmed 100 units.', 'Fakturisano je 120 jedinica po 24 €. Na narudžbenici je 22 €, a prijem je potvrdio 100 jedinica.'), 'records'),
      exchange(localized('How much is the difference?', 'Kolika je razlika?'), localized('The invoice totals €2,880. The 100 units received are worth €2,200 at the agreed price, leaving a difference of €680.', 'Faktura iznosi 2.880 €. Vrijednost 100 primljenih jedinica po ugovorenoj cijeni je 2.200 €, pa je razlika 680 €.')),
      exchange(localized('How many units are still open?', 'Koliko se jedinica još čeka?'), localized('Twenty units are still outstanding on PO-442.', 'Na narudžbenici PO-442 još se čeka 20 jedinica.')),
      exchange(localized('Should finance release payment?', 'Trebaju li finansije odobriti plaćanje?'), localized('Keep the payment hold in place until purchasing confirms the price and the remaining delivery.', 'Zadržite blokadu plaćanja dok nabavka ne potvrdi cijenu i preostalu isporuku.')),
      exchange(localized('What would you send to purchasing?', 'Šta biste poslali nabavci?'), localized('The price and quantity discrepancies, along with invoice INV-981, order PO-442, and receipt GR-501. The review is ready to route.', 'Odstupanja u cijeni i količini, uz fakturu INV-981, narudžbenicu PO-442 i prijem GR-501. Predmet je spreman za prosljeđivanje.')),
    ],
  },
  {
    id: 'quotes',
    label: localized('CNC quote', 'CNC ponuda'),
    agent: localized('Quoting agent', 'Agent za ponude'),
    input: localized('Ask about quote RFQ-1042…', 'Pitajte o ponudi RFQ-1042…'),
    transcript: [
      exchange(localized('Can we make 250 brackets in two weeks?', 'Možemo li izraditi 250 nosača za dvije sedmice?'), localized('This run needs about 75 machine hours. The schedule has 80 available before the requested date.', 'Za seriju je potrebno oko 75 mašinskih sati. Do traženog roka slobodno je 80 sati.'), 'chart'),
      exchange(localized('What did you use for the estimate?', 'Šta ste koristili za procjenu?'), localized('I used the 18-minute cycle from WO-118 and the current price of aluminium 6082, €4.20 per kilogram.', 'Koristio sam 18 minuta po komadu iz naloga WO-118 i trenutnu cijenu aluminija 6082 od 4,20 € po kilogramu.')),
      exchange(localized('What’s the draft price?', 'Koliki je iznos ponude?'), localized('The draft price is €7,250 for 250 brackets, or €29 each.', 'Nacrt ponude iznosi 7.250 € za 250 nosača, odnosno 29 € po komadu.')),
      exchange(localized('How much room is left in the schedule?', 'Koliko je još slobodnog vremena u rasporedu?'), localized('Five machine hours remain before the requested date.', 'Do traženog roka preostaje pet mašinskih sati.')),
      exchange(localized('Can sales send it now?', 'Može li prodaja sada poslati ponudu?'), localized('Sales should confirm the price and delivery date first. The draft can then be saved as Q-1042.', 'Prodaja prvo treba potvrditi cijenu i rok isporuke. Nacrt se zatim može sačuvati kao Q-1042.')),
    ],
    samples: {
      title: localized('Capacity before requested date', 'Kapacitet do traženog roka'),
      unit: localized('h', 'h'),
      bars: [
        { label: localized('Hours needed', 'Potrebno sati'), value: 75 },
        { label: localized('Hours available', 'Dostupno sati'), value: 80 },
      ],
    },
  },
  {
    id: 'transfer',
    label: localized('Stock transfer', 'Transfer zaliha'),
    agent: localized('Inventory agent', 'Agent za zalihe'),
    input: localized('Ask about weekend stock…', 'Pitajte o zalihama za vikend…'),
    transcript: [
      exchange(localized('Does North have enough stock for the weekend?', 'Ima li Sjever dovoljno zaliha za vikend?'), localized('North has eight units available against forecast demand of 26. It is short by 18.', 'Sjever ima osam dostupnih jedinica prema prognozi potražnje od 26. Nedostaje 18.'), 'chart'),
      exchange(localized('Can another branch cover that?', 'Može li druga poslovnica pokriti manjak?'), localized('Central can release 18 units and still retain six units above its safety stock.', 'Centar može izdvojiti 18 jedinica i zadržati još šest iznad sigurnosne zalihe.')),
      exchange(localized('When can it leave?', 'Kada može krenuti?'), localized('The next internal transfer run leaves Friday morning.', 'Sljedeći interni prevoz polazi u petak ujutro.')),
      exchange(localized('Show what you checked.', 'Prikažite šta ste provjerili.'), localized('I compared North’s free stock and sales forecast with Central’s available transfer quantity.', 'Uporedio sam slobodnu zalihu i prognozu prodaje Sjevera s količinom dostupnom za transfer iz Centra.'), 'records'),
      exchange(localized('Who needs to approve it?', 'Ko treba odobriti transfer?'), localized('The inventory lead approves the quantity. The warehouse confirms the physical move against TR-026.', 'Voditelj zaliha odobrava količinu. Skladište potvrđuje fizički transfer na nalogu TR-026.')),
    ],
    samples: {
      title: localized('Weekend stock at North', 'Zaliha na Sjeveru za vikend'),
      unit: localized('units', 'kom.'),
      bars: [
        { label: localized('Free stock', 'Slobodna zaliha'), value: 8 },
        { label: localized('Demand', 'Potražnja'), value: 26 },
        { label: localized('Transfer needed', 'Potreban transfer'), value: 18 },
      ],
    },
  },
  {
    id: 'service',
    label: localized('Service tracking', 'Praćenje servisa'),
    agent: localized('Service agent', 'Servisni agent'),
    input: localized('Ask for a status update…', 'Pitajte za status posjete…'),
    transcript: [
      exchange(localized('Track the service visit for SV-104.', 'Pratite servisnu posjetu SV-104.'), localized('Here is the sample visit timeline. It updates as dispatch confirms each event.', 'Ovo je ogledni tok posjete. Ažurira se kako dispečer potvrđuje događaje.'), 'tracker'),
      exchange(localized('Is the oven still covered by warranty?', 'Je li peć još pod garancijom?'), localized('Yes. Coverage for asset KM-104 is active.', 'Da. Garancija za opremu KM-104 je aktivna.')),
      exchange(localized('Does the technician have the right part?', 'Ima li serviser odgovarajući dio?'), localized('One seal kit is reserved against the service order.', 'Jedan set brtvi rezervisan je za ovaj servisni nalog.')),
      exchange(localized('When was the visit booked?', 'Za kada je zakazana posjeta?'), localized('The qualified technician was booked for Wednesday at 10:00.', 'Kvalifikovani serviser zakazan je za srijedu u 10:00.')),
      exchange(localized('Where do I see completion?', 'Gdje mogu vidjeti završetak?'), localized('The tracker updates when the completion is logged against SV-104. You can replay the sample timeline from the tracking card.', 'Praćenje se ažurira nakon evidentiranja završetka na nalogu SV-104. Ogledni tok možete ponoviti iz kartice za praćenje.')),
    ],
  },
  {
    id: 'customs',
    label: localized('Customs review', 'Carinski pregled'),
    agent: localized('Customs agent', 'Carinski agent'),
    input: localized('Ask about declaration CI-204…', 'Pitajte o deklaraciji CI-204…'),
    transcript: [
      exchange(localized('Is CI-204 ready for customs review?', 'Je li CI-204 spremna za carinski pregled?'), localized('Seven of eight lines match previously classified items. Line 8 still needs its material confirmed.', 'Sedam od osam stavki odgovara ranije klasifikovanim artiklima. Za stavku 8 još treba potvrditi materijal.'), 'records'),
      exchange(localized('What’s missing on line 8?', 'Šta nedostaje na stavci 8?'), localized('The product master has no material value. A reviewer needs that value before selecting a tariff code.', 'U matičnim podacima artikla nedostaje materijal. Deklarant ga treba potvrditi prije odabira tarifne oznake.')),
      exchange(localized('Can we keep the seven matches?', 'Možemo li zadržati sedam podudaranja?'), localized('Yes. Keep those classifications in the draft for review and leave line 8 flagged.', 'Da. Zadržite te klasifikacije u nacrtu za pregled, a stavku 8 ostavite označenu.')),
      exchange(localized('What’s the total on the invoice?', 'Koliki je iznos fakture?'), localized('CI-204 totals €12,480 across eight invoice lines.', 'Faktura CI-204 ukupno iznosi 12.480 € za osam stavki.')),
      exchange(localized('What happens next?', 'Šta je sljedeći korak?'), localized('Save draft CD-204 for review. The declarant verifies the classifications and completes line 8 before filing.', 'Sačuvajte nacrt CD-204 za pregled. Deklarant provjerava klasifikacije i dopunjava stavku 8 prije predaje.')),
    ],
  },
];

export const TRACKING_EVENTS = [
  { title: localized('Visit scheduled', 'Posjeta zakazana'), detail: localized('Wednesday, 10:00 · Seal kit reserved', 'Srijeda, 10:00 · Set brtvi rezervisan') },
  { title: localized('Technician en route', 'Serviser na putu'), detail: localized('Dispatch confirmed departure', 'Dispečer potvrdio polazak') },
  { title: localized('Technician on site', 'Serviser na lokaciji'), detail: localized('Service visit started', 'Servisna posjeta započela') },
  { title: localized('Work order completed', 'Radni nalog završen'), detail: localized('Completion logged against SV-104', 'Završetak evidentiran na SV-104') },
];

export function getScenarioSources(id: ChatScenarioId, lang: Language) {
  return SCENARIOS[id].records.map(({ source, value }) => `${source[lang]}: ${value[lang]}`).join(' · ');
}
