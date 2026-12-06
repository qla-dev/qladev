import type { Language } from '../types';

const l = (en: string, bs: string): Record<Language, string> => ({ en, bs });

export const API_GROUPS = [
  {
    id: 'sales',
    label: l('Sales & channels', 'Prodaja i kanali'),
    flows: [
      { brand: 'Meta', logo: 'meta.svg', api: 'Marketing API / Webhooks', title: l('Lead ad → CRM lead', 'Upit iz oglasa → CRM'), detail: l('Map form answers to lead fields, assign an owner, and flag duplicates for review.', 'Povežite odgovore s poljima u CRM-u, dodijelite odgovornu osobu i označite duplikate.') },
      { brand: 'Instagram', logo: 'instagram.svg', api: 'Instagram Messaging API', title: l('Business message → support queue', 'Poslovna poruka → red za podršku'), detail: l('Route inquiries from an eligible professional account and draft replies using approved answers.', 'Usmjerite upite s profesionalnog računa i pripremite odgovore prema odobrenim uputama.') },
      { brand: 'LinkedIn', logo: 'linkedin.svg', api: 'Community Management API', title: l('Company Page activity → review', 'Aktivnost stranice → pregled'), detail: l('Bring eligible Page comments into a review queue for the communications team.', 'Prenesite komentare s odobrene stranice u red za pregled komunikacijskog tima.') },
      { brand: 'HubSpot', logo: 'hubspot.svg', api: 'CRM API / Webhooks', title: l('Won deal → onboarding handoff', 'Zaključen posao → uvođenje klijenta'), detail: l('Send account and deal context into the onboarding workflow when the deal closes.', 'Po zaključenju posla prenesite podatke o klijentu i poslu u proces uvođenja.') },
    ],
  },
  {
    id: 'commerce',
    label: l('Commerce & CMS', 'Trgovina i CMS'),
    flows: [
      { brand: 'Shopify', logo: 'shopify.svg', api: 'GraphQL Admin API / Webhooks', title: l('Paid order → ERP sales order', 'Plaćena narudžba → ERP prodajni nalog'), detail: l('Validate SKUs and totals before creating the sales order and routing exceptions.', 'Provjerite šifre artikala i iznose prije kreiranja naloga i usmjeravanja odstupanja.') },
      { brand: 'WooCommerce', logo: 'woocommerce.svg', api: 'REST API / Webhooks', title: l('Warehouse count → storefront stock', 'Stanje u skladištu → zaliha u trgovini'), detail: l('Publish available quantities from the warehouse ledger and flag mismatched item mappings.', 'Objavite dostupne količine iz evidencije skladišta i označite nepodudarne artikle.') },
      { brand: 'WordPress', logo: 'wordpress.svg', api: 'WordPress REST API', title: l('Product update → CMS draft', 'Izmjena proizvoda → CMS nacrt'), detail: l('Prepare updated product content, then send it to an editor for approval before publishing.', 'Pripremite ažuriran sadržaj proizvoda i pošaljite ga uredniku prije objave.') },
      { brand: 'Airbnb', logo: 'airbnb.svg', api: l('Approved PMS / Channel manager', 'Odobreni PMS / upravitelj kanala'), title: l('Booking update → operations calendar', 'Izmjena rezervacije → operativni kalendar'), detail: l('Use the property manager’s connected feed to plan housekeeping and flag changed dates.', 'Koristite povezane podatke upravitelja smještaja za raspored čišćenja i označite izmjene termina.') },
    ],
  },
  {
    id: 'finance',
    label: l('ERP & finance', 'ERP i finansije'),
    flows: [
      { brand: 'Pantheon', logo: 'pantheon.png', api: 'Datalab Pantheon Web Services (PAWS)', title: l('Webshop order → Pantheon sales order', 'Narudžba iz web trgovine → Pantheon prodajni nalog'), detail: l('Match customer and item records, transfer approved orders into Pantheon, and flag unmatched items for review.', 'Povežite kupce i artikle, prenesite odobrene narudžbe u Pantheon i izdvojite stavke bez podudaranja na pregled.') },
      { brand: 'Odoo', logo: 'odoo.svg', api: l('External API', 'Vanjski API'), title: l('Reorder threshold → purchase draft', 'Prag zalihe → nacrt nabavke'), detail: l('Combine stock, open receipts, and supplier terms into a draft for purchasing.', 'Objedinite zalihe, očekivane prijeme i uslove dobavljača u nacrt za nabavku.') },
      { brand: 'Business Central', logo: 'microsoft.svg', api: 'Dynamics 365 REST API', title: l('Approved order → ERP record', 'Odobrena narudžba → ERP zapis'), detail: l('Validate customer and item references, then create the approved sales order with its source ID.', 'Provjerite kupca i artikle, pa unesite odobreni prodajni nalog s izvornom oznakom.') },
      { brand: 'Stripe', logo: 'stripe.svg', api: 'Stripe API / Webhooks', title: l('Payment event → reconciliation queue', 'Događaj plaćanja → red za usklađivanje'), detail: l('Match payment or refund events against invoices and separate exceptions for finance.', 'Uskladite uplate i povrate s fakturama te izdvojite odstupanja za finansije.') },
      { brand: 'Xero', logo: 'xero.svg', api: 'Accounting API', title: l('Approved supplier bill → accounting', 'Odobrena faktura dobavljača → računovodstvo'), detail: l('Create a payable with the source reference so finance can reconcile it later.', 'Kreirajte obavezu s referencom na izvor kako bi je finansije kasnije mogle uskladiti.') },
    ],
  },
  {
    id: 'operations',
    label: l('Operations & IT', 'Operacije i IT'),
    flows: [
      { brand: 'Microsoft 365', logo: 'microsoft.svg', api: 'Microsoft Graph', title: l('Shared inbox → structured work item', 'Zajednički inbox → radni zadatak'), detail: l('Extract the request from a permitted mailbox, attach the source message, and route it to the owner.', 'Izdvojite zahtjev iz odobrenog sandučića, povežite izvornu poruku i dodijelite odgovornu osobu.') },
      { brand: 'Google Calendar', logo: 'googlecalendar.svg', api: 'Calendar API', title: l('Approved service visit → calendar', 'Odobrena servisna posjeta → kalendar'), detail: l('Check availability before scheduling the visit and link the event to its service order.', 'Provjerite dostupnost prije zakazivanja i povežite događaj sa servisnim nalogom.') },
      { brand: 'Slack', logo: 'slack.svg', api: 'Slack Web API', title: l('Critical exception → team alert', 'Kritično odstupanje → obavijest timu'), detail: l('Post the record link and reason to the responsible team’s channel when an exception needs attention.', 'Pošaljite link zapisa i razlog timu odgovornom za rješavanje odstupanja.') },
      { brand: l('Custom API & feeds', 'Prilagođeni API i izvori'), api: 'REST / SFTP / CSV', title: l('Legacy export → operations dashboard', 'Izvoz iz starog sistema → operativni panel'), detail: l('Validate each import, reconcile changes against the previous run, and surface rejected rows.', 'Provjerite svaki uvoz, uskladite promjene s prethodnim uvozom i prikažite odbijene redove.') },
    ],
  },
];

export const ENTERPRISE_COPY = {
  catalogLabel: l('Integration library', 'Biblioteka integracija'),
  catalogTitle: l('What can your systems do together?', 'Šta vaši sistemi mogu zajedno?'),
  catalogIntro: l('Explore API examples, from a single event to a workflow spanning several systems. The final design follows your platform access, data model, and approval rules.', 'Istražite API primjere, od pojedinačnog događaja do procesa koji povezuje više sistema. Dizajn se prilagođava pristupu platformama, modelu podataka i pravilima odobravanja.'),
  catalogFilter: l('Filter integration examples', 'Filtrirajte primjere integracija'),
  controlsLabel: l('Operational controls', 'Operativne kontrole'),
  controlsTitle: l('Keep people in control of every write.', 'Zadržite ljudsku kontrolu nad izmjenama.'),
  controlsIntro: l('Define access, approvals, and recovery while designing the workflow. The same rules apply whether the request comes from an embedded chat or a webhook.', 'Definišite pristup, odobrenja i oporavak pri dizajnu procesa. Ista pravila važe dolazi li zahtjev iz razgovora ili webhooka.'),
  controls: [
    { title: l('Scope the access', 'Ograničite pristup'), detail: l('Map readable records and allowed actions to the user’s role. Give each integration only the permissions it needs.', 'Vežite dostupne zapise i dopuštene radnje za korisničku ulogu. Svakoj integraciji dodijelite samo potrebne dozvole.') },
    { title: l('Review consequential actions', 'Pregledajte važne radnje'), detail: l('Show the source records and proposed fields before a person approves a write. Route uncertain cases to an owner.', 'Prikažite izvorne zapise i predložena polja prije odobrenja izmjene. Nejasne slučajeve dodijelite odgovornoj osobi.') },
    { title: l('Recover from failures', 'Oporavite se od grešaka'), detail: l('Use replay-safe writes and a visible exception queue. Trace an update back to its source event and reviewer.', 'Koristite upise sigurne pri ponavljanju i vidljiv red za odstupanja. Povežite izmjenu s izvornim događajem i osobom koja ju je odobrila.') },
  ],
  deliveryLabel: l('Project delivery', 'Realizacija projekta'),
  deliveryTitle: l('Take one workflow from discovery to rollout.', 'Provedite jedan proces od analize do primjene.'),
  delivery: [
    { title: l('Map the workflow', 'Mapirajte proces'), detail: l('Walk through the actual handoff, name its owner, and pick the records and outcomes that define success.', 'Prođite kroz stvarni prijenos zadatka, odredite odgovornu osobu i definišite zapise i ishode uspjeha.'), output: l('Workflow map', 'Mapa procesa') },
    { title: l('Verify the connections', 'Provjerite veze'), detail: l('Check permissions, sample payloads, and API limits. Agree which system owns each field.', 'Provjerite dozvole, primjere zahtjeva i API ograničenja. Dogovorite izvor za svako polje.'), output: l('Integration and field map', 'Mapa integracija i polja') },
    { title: l('Pilot with real exceptions', 'Pilotirajte stvarne izuzetke'), detail: l('Run representative cases in a test environment and verify approvals, duplicates, failures, and retries.', 'Pokrenite reprezentativne slučajeve u testnom okruženju. Provjerite odobrenja, duplikate, greške i ponovne pokušaje.'), output: l('Pilot and acceptance criteria', 'Pilot i kriteriji prihvata') },
    { title: l('Roll out and hand over', 'Uvedite i predajte rješenje'), detail: l('Release by workflow or team. Document alerts, ownership, and how to pause or replay failed events.', 'Uvedite rješenje po procesu ili timu. Dokumentujte upozorenja, odgovornost i način pauziranja ili ponavljanja događaja.'), output: l('Runbook and operational handover', 'Upute i operativna predaja') },
  ],
  faqTitle: l('Questions before you integrate', 'Pitanja prije integracije'),
  questions: [
    { question: l('Can this work with an older ERP or CMS?', 'Može li raditi sa starijim ERP-om ili CMS-om?'), answer: l('We first check for a supported API. A scheduled export, secure file transfer, or read-only data view can also support workflows that suit those access patterns.', 'Prvo provjeravamo postoji li podržan API. Zakazani izvoz, siguran prijenos datoteka ili prikaz podataka samo za čitanje mogu biti dovoljni za odgovarajuće procese.') },
    { question: l('Where does the agent appear?', 'Gdje se prikazuje agent?'), answer: l('It can live beside a record in the existing app when that app supports extensions, or in a dedicated web dashboard connected to the same records.', 'Može biti uz zapis u postojećoj aplikaciji koja podržava proširenja ili na namjenskom web panelu povezanom s istim zapisima.') },
    { question: l('What happens if a platform stops responding?', 'Šta ako platforma prestane odgovarati?'), answer: l('The workflow can retain its last confirmed state, retry recoverable errors, and route unresolved events to a visible queue for review.', 'Proces može zadržati zadnje potvrđeno stanje, ponoviti radnju nakon prolazne greške i poslati neriješene događaje na pregled.') },
  ],
};
