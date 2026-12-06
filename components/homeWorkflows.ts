import type { Language } from '../types';

type Localized = Record<Language, string>;
const localized = (en: string, bs: string): Localized => ({ en, bs });

export interface Scenario {
  id: string;
  title: Localized;
  business: Localized;
  brief: Localized;
  records: { source: Localized; value: Localized }[];
  question: Localized;
  finding: Localized;
  decision: Localized;
  requirement: Localized;
  approval: Localized;
  writeback: { id: string; status: Localized };
  output: Localized;
}

export const SCENARIOS = {
  quotes: {
    id: 'quotes',
    title: localized('Quote a custom part', 'Ponuda za izradu dijela'),
    business: localized('Metal fabrication shop', 'Radionica za obradu metala'),
    brief: localized('Turn an email and drawing into a costed quote beside the customer record.', 'Iz e-maila i crteža pripremite kalkulisanu ponudu uz zapis kupca.'),
    records: [
      { source: localized('Sales request', 'Upit kupca'), value: localized('RFQ-1042 · 250 brackets', 'RFQ-1042 · 250 nosača') },
      { source: localized('Item and material', 'Artikal i materijal'), value: localized('Aluminium 6082 · €4.20/kg', 'Aluminij 6082 · 4,20 €/kg') },
      { source: localized('Completed work order', 'Završeni radni nalog'), value: localized('WO-118 · 18 minutes per part', 'WO-118 · 18 minuta po komadu') },
    ],
    question: localized('Draft a quote for 250 brackets. Can we ship within two weeks?', 'Pripremi ponudu za 250 nosača. Možemo li isporučiti za dvije sedmice?'),
    finding: localized('The previous run took 75 machine hours. The schedule has 80 available before the requested date. Using the current material price, the draft comes to €7,250.', 'Prethodna serija trajala je 75 mašinskih sati. Do traženog roka slobodno je 80 sati. Uz trenutnu cijenu materijala nacrt iznosi 7.250 €.'),
    decision: localized('Create a quote for €7,250', 'Kreirati ponudu u iznosu od 7.250 €'),
    requirement: localized('Sales confirms price and delivery date. The draft stays in the ERP.', 'Prodaja potvrđuje cijenu i rok. Nacrt ostaje u ERP-u.'),
    approval: localized('Approve quote draft', 'Odobri nacrt ponude'),
    writeback: { id: 'Q-1042', status: localized('Ready to send', 'Spremno za slanje') },
    output: localized('Quote Q-1042 created with 250 units and the requested delivery date. Ready for the sales team to send.', 'Ponuda Q-1042 kreirana za 250 komada s traženim rokom isporuke. Prodaja je može poslati.'),
  },
  production: {
    id: 'production',
    title: localized('Recover a late production order', 'Rješavanje kašnjenja proizvodnje'),
    business: localized('Furniture manufacturer', 'Proizvođač namještaja'),
    brief: localized('Identify the operation blocking delivery and compare it against available capacity.', 'Pronađite operaciju koja usporava isporuku i uporedite slobodne kapacitete.'),
    records: [
      { source: localized('Work order', 'Radni nalog'), value: localized('WO-804 · 60 desks due Friday', 'WO-804 · 60 stolova do petka') },
      { source: localized('Operation routing', 'Redoslijed operacija'), value: localized('Finishing · 6 hours remaining', 'Završna obrada · još 6 sati') },
      { source: localized('Capacity calendar', 'Kalendar kapaciteta'), value: localized('Finishing line 2 · Thursday 08:00–14:00', 'Linija za obradu 2 · četvrtak 08:00–14:00') },
    ],
    question: localized('Why is WO-804 late, and is there another way to finish it by Friday?', 'Zašto WO-804 kasni i možemo li ga završiti do petka?'),
    finding: localized('The work order is waiting for finishing. Line 2 has a six-hour slot on Thursday and supports the same finish, so packing can stay on Friday.', 'Nalog čeka završnu obradu. Linija 2 ima šest slobodnih sati u četvrtak i podržava istu obradu, pa pakovanje može ostati u petak.'),
    decision: localized('Move finishing to line 2', 'Prebaciti obradu na liniju 2'),
    requirement: localized('The production planner confirms the new slot before the schedule changes.', 'Planer proizvodnje potvrđuje novi termin prije izmjene rasporeda.'),
    approval: localized('Approve schedule change', 'Odobri izmjenu rasporeda'),
    writeback: { id: 'WO-804', status: localized('Finishing rescheduled', 'Novi termin obrade') },
    output: localized('WO-804 now shows line 2 on Thursday. The dashboard keeps the Friday packing date.', 'WO-804 sada prikazuje liniju 2 u četvrtak. Na panelu je zadržan termin pakovanja u petak.'),
  },
  orders: {
    id: 'orders',
    title: localized('Enter an order from an email', 'Unos narudžbe iz e-maila'),
    business: localized('Building materials supplier', 'Dobavljač građevinskog materijala'),
    brief: localized('Match product descriptions to the item catalog and flag lines that need a sales rep.', 'Povežite opise iz e-maila s artiklima i označite stavke koje prodaja treba pregledati.'),
    records: [
      { source: localized('Customer purchase order', 'Narudžbenica kupca'), value: localized('PO-366 · 6 requested lines', 'PO-366 · 6 traženih stavki') },
      { source: localized('Catalog and pricing', 'Katalog i cjenovnik'), value: localized('5 exact matches · 1 ambiguous item', '5 tačnih podudaranja · 1 nejasan artikal') },
      { source: localized('Stock ledger', 'Evidencija zaliha'), value: localized('113 units available across matched lines', '113 dostupnih jedinica za podudarne stavke') },
    ],
    question: localized('Can you enter this purchase order under the customer’s contract prices?', 'Možeš li unijeti ovu narudžbenicu prema ugovorenim cijenama kupca?'),
    finding: localized('I matched five lines and used the contract prices. “Corner trim” matches two sizes, so that line is flagged for the order desk.', 'Pronašao sam pet podudaranja i primijenio ugovorene cijene. Opis „ugaona lajsna” odgovara dvjema dimenzijama, pa je stavka označena za pregled.'),
    decision: localized('Save the five matched lines and flag the sixth', 'Sačuvati pet stavki i označiti šestu'),
    requirement: localized('The order desk resolves the remaining item before releasing the order.', 'Prodaja provjerava preostalu stavku prije potvrde narudžbe.'),
    approval: localized('Approve order draft', 'Odobri nacrt narudžbe'),
    writeback: { id: 'SO-366', status: localized('Draft with one exception', 'Nacrt s jednim odstupanjem') },
    output: localized('Sales order SO-366 is in draft. The unresolved trim appears in the exceptions queue.', 'Prodajni nalog SO-366 je u nacrtu. Nejasna stavka nalazi se na listi za provjeru.'),
  },
  transfer: {
    id: 'transfer',
    title: localized('Prevent a stockout with a transfer', 'Interni transfer prije nestanka zaliha'),
    business: localized('Multi-location retailer', 'Trgovina s više lokacija'),
    brief: localized('Use demand, reservations, and stock at other branches to prepare a transfer.', 'Koristite potražnju, rezervacije i zalihe drugih poslovnica za pripremu transfera.'),
    records: [
      { source: localized('Branch stock', 'Zaliha poslovnice'), value: localized('North · 8 free units', 'Sjever · 8 slobodnih jedinica') },
      { source: localized('Sales forecast', 'Prognoza prodaje'), value: localized('North · 26 units through Sunday', 'Sjever · 26 jedinica do nedjelje') },
      { source: localized('Transfer availability', 'Dostupno za transfer'), value: localized('Central · 24 units above safety stock', 'Centar · 24 jedinice iznad sigurnosne zalihe') },
    ],
    question: localized('Can North cover weekend demand without placing a new order?', 'Može li Sjever pokriti potražnju za vikend bez nove narudžbe?'),
    finding: localized('North is 18 units short. Central can release 18 while staying above its safety stock. The next internal run is Friday morning.', 'Sjeveru nedostaje 18 jedinica. Centar može izdvojiti 18 i ostati iznad sigurnosne zalihe. Sljedeći interni prevoz je u petak ujutro.'),
    decision: localized('Transfer 18 units from Central to North', 'Prebaciti 18 jedinica iz Centra na Sjever'),
    requirement: localized('The inventory lead approves the quantity. The warehouse confirms the physical move.', 'Voditelj zaliha odobrava količinu. Skladište potvrđuje fizički transfer.'),
    approval: localized('Approve stock transfer', 'Odobri transfer'),
    writeback: { id: 'TR-026', status: localized('Queued for picking', 'Čeka pripremu') },
    output: localized('Transfer TR-026 is queued for picking. The dashboard shows 18 units due into North.', 'Transfer TR-026 čeka pripremu. Panel prikazuje očekivani dolazak 18 jedinica na Sjever.'),
  },
  purchasing: {
    id: 'purchasing',
    title: localized('Replenish packaging before a run', 'Nabavka ambalaže prije proizvodnje'),
    business: localized('Food processor', 'Proizvođač prehrambenih proizvoda'),
    brief: localized('Calculate the shortage against the production plan and evaluate approved suppliers.', 'Izračunajte manjak prema planu proizvodnje i provjerite odobrene dobavljače.'),
    records: [
      { source: localized('Production plan', 'Plan proizvodnje'), value: localized('Tuesday · 12,000 cartons required', 'Utorak · potrebno 12.000 kutija') },
      { source: localized('Inventory and inbound', 'Zalihe i najavljeni prijem'), value: localized('7,000 available · 2,000 confirmed inbound', '7.000 dostupno · 2.000 potvrđeno u dolasku') },
      { source: localized('Supplier terms', 'Uslovi dobavljača'), value: localized('Approved supplier · 3,000 minimum · 2 days', 'Odobreni dobavljač · minimum 3.000 · 2 dana') },
    ],
    question: localized('What do we need to buy to keep Tuesday’s run on schedule?', 'Šta trebamo naručiti da proizvodnja u utorak krene po planu?'),
    finding: localized('The confirmed receipts still leave a 3,000-carton gap. The approved supplier can deliver that quantity by Monday if the order is placed today.', 'Nakon potvrđenih prijema nedostaje 3.000 kutija. Odobreni dobavljač može ih isporučiti do ponedjeljka ako se naruče danas.'),
    decision: localized('Request 3,000 cartons for Monday receipt', 'Zatražiti 3.000 kutija s prijemom u ponedjeljak'),
    requirement: localized('Purchasing confirms supplier and expected receipt before issuing the purchase order.', 'Nabavka potvrđuje dobavljača i datum prijema prije slanja narudžbenice.'),
    approval: localized('Approve purchase request', 'Odobri zahtjev za nabavku'),
    writeback: { id: 'PR-208', status: localized('Assigned to purchasing', 'Dodijeljeno nabavci') },
    output: localized('Purchase request PR-208 enters the buyers’ queue. Tuesday’s shortage remains flagged until receipt is confirmed.', 'Zahtjev PR-208 ulazi na listu nabavke. Manjak za utorak ostaje označen do potvrde prijema.'),
  },
  discrepancies: {
    id: 'discrepancies',
    title: localized('Investigate a receiving discrepancy', 'Provjera odstupanja pri prijemu'),
    business: localized('Electrical wholesaler', 'Veleprodaja elektromaterijala'),
    brief: localized('Compare what was ordered, packed, and counted without opening three screens.', 'Uporedite naručene, otpremljene i prebrojane količine na jednom mjestu.'),
    records: [
      { source: localized('Purchase order', 'Narudžbenica'), value: localized('PO-902 · 100 units', 'PO-902 · 100 jedinica') },
      { source: localized('Supplier packing slip', 'Otpremnica dobavljača'), value: localized('PS-113 · 100 units declared', 'PS-113 · prijavljeno 100 jedinica') },
      { source: localized('Receiving count', 'Brojanje na prijemu'), value: localized('GR-541 · 94 accepted units', 'GR-541 · prihvaćene 94 jedinice') },
    ],
    question: localized('Show me what is missing from this receipt and prepare a supplier claim.', 'Prikaži šta nedostaje na prijemu i pripremi reklamaciju dobavljaču.'),
    finding: localized('The packing slip and order agree. Receiving counted six units fewer. I linked the count and packing slip to a shortage claim.', 'Otpremnica i narudžbenica se slažu. Na prijemu je prebrojano šest jedinica manje. Povezao sam brojanje i otpremnicu s reklamacijom.'),
    decision: localized('Open a supplier claim for six units', 'Otvoriti reklamaciju za šest jedinica'),
    requirement: localized('The warehouse verifies the count before sending the claim to purchasing.', 'Skladište provjerava brojanje prije prosljeđivanja reklamacije nabavci.'),
    approval: localized('Approve shortage claim', 'Odobri reklamaciju'),
    writeback: { id: 'SC-541', status: localized('Claim opened', 'Reklamacija otvorena') },
    output: localized('Claim SC-541 is assigned to purchasing. On-hand stock remains at the received quantity of 94.', 'Reklamacija SC-541 dodijeljena je nabavci. Zaliha ostaje na zaprimljene 94 jedinice.'),
  },
  invoices: {
    id: 'invoices',
    title: localized('Resolve a supplier invoice mismatch', 'Rješavanje neslaganja na fakturi'),
    business: localized('Facilities operator', 'Kompanija za održavanje objekata'),
    brief: localized('Reconcile the invoice, purchase order, and receipt before the payment run.', 'Uskladite fakturu, narudžbenicu i prijem prije naloga za plaćanje.'),
    records: [
      { source: localized('Supplier invoice', 'Faktura dobavljača'), value: localized('INV-981 · 120 units at €24', 'INV-981 · 120 jedinica po 24 €') },
      { source: localized('Purchase order', 'Narudžbenica'), value: localized('PO-442 · 120 units at €22', 'PO-442 · 120 jedinica po 22 €') },
      { source: localized('Goods receipt', 'Prijem robe'), value: localized('GR-501 · 100 received, 20 outstanding', 'GR-501 · primljeno 100, čeka se 20') },
    ],
    question: localized('Why did this invoice fail matching? Is it ready for payment?', 'Zašto ova faktura nije usklađena? Je li spremna za plaćanje?'),
    finding: localized('The invoice is €2 per unit over the agreed price and bills 20 units we have yet to receive. Those differences account for €680 against the received value.', 'Faktura je za 2 € po jedinici iznad ugovorene cijene i uključuje 20 jedinica koje još nisu primljene. Razlika prema primljenoj vrijednosti iznosi 680 €.'),
    decision: localized('Route the invoice to the buyer for review', 'Proslijediti fakturu nabavci na provjeru'),
    requirement: localized('Finance retains the payment hold until the buyer resolves the price and quantity.', 'Finansije zadržavaju blokadu plaćanja dok nabavka ne riješi cijenu i količinu.'),
    approval: localized('Send to invoice exceptions', 'Pošalji na listu odstupanja'),
    writeback: { id: 'INV-981', status: localized('Payment on hold', 'Plaćanje blokirano') },
    output: localized('INV-981 is assigned to purchasing with both discrepancies and the source records attached.', 'INV-981 je dodijeljena nabavci, zajedno s oba odstupanja i izvornim zapisima.'),
  },
  customs: {
    id: 'customs',
    title: localized('Prepare an import declaration', 'Priprema uvozne deklaracije'),
    business: localized('Industrial parts importer', 'Uvoznik industrijskih dijelova'),
    brief: localized('Extract invoice lines, compare product history, and surface classification questions.', 'Očitajte stavke fakture, provjerite historiju artikala i izdvojite nejasne klasifikacije.'),
    records: [
      { source: localized('Commercial invoice', 'Komercijalna faktura'), value: localized('CI-204 · 8 lines · €12,480', 'CI-204 · 8 stavki · 12.480 €') },
      { source: localized('Item classification history', 'Historija klasifikacije artikala'), value: localized('7 lines with previous classifications', '7 stavki s prethodnom klasifikacijom') },
      { source: localized('Product master', 'Matični podaci artikla'), value: localized('Line 8 · material field missing', 'Stavka 8 · nedostaje materijal') },
    ],
    question: localized('Prepare the declaration from CI-204 and tell me what needs a second look.', 'Pripremi deklaraciju iz CI-204 i reci šta treba dodatno provjeriti.'),
    finding: localized('Seven invoice lines match items with previous classifications. Line 8 needs its material confirmed before a tariff code can be selected.', 'Sedam stavki odgovara ranije klasifikovanim artiklima. Za stavku 8 treba potvrditi materijal prije odabira tarifne oznake.'),
    decision: localized('Create a declaration draft with line 8 flagged', 'Kreirati nacrt deklaracije s označenom stavkom 8'),
    requirement: localized('The declarant reviews classifications and completes the flagged line before filing.', 'Deklarant provjerava klasifikacije i dopunjava označenu stavku prije predaje.'),
    approval: localized('Save declaration for review', 'Sačuvaj deklaraciju za pregled'),
    writeback: { id: 'CD-204', status: localized('One line incomplete', 'Jedna stavka nepotpuna') },
    output: localized('Declaration CD-204 is in the reviewer’s queue. Line 8 is marked incomplete.', 'Deklaracija CD-204 čeka pregled. Stavka 8 je označena kao nepotpuna.'),
  },
  service: {
    id: 'service',
    title: localized('Schedule a warranty repair', 'Zakazivanje popravke pod garancijom'),
    business: localized('Commercial kitchen service team', 'Servis profesionalne kuhinjske opreme'),
    brief: localized('Check serial number, warranty terms, parts, and technician availability from the ticket.', 'Iz prijave provjerite serijski broj, garanciju, rezervne dijelove i dostupnost servisera.'),
    records: [
      { source: localized('Asset and warranty', 'Oprema i garancija'), value: localized('Asset KM-104 · coverage active', 'Oprema KM-104 · garancija aktivna') },
      { source: localized('Service parts', 'Servisni dijelovi'), value: localized('Seal kit · 3 kits in depot', 'Set brtvi · 3 seta u skladištu') },
      { source: localized('Technician schedule', 'Raspored servisera'), value: localized('Qualified technician · Wednesday 10:00', 'Kvalifikovani serviser · srijeda u 10:00') },
    ],
    question: localized('Is this oven covered, and when can a technician get there with the right part?', 'Je li peć pod garancijom i kada serviser može doći s potrebnim dijelom?'),
    finding: localized('The asset is covered. The closest depot has a seal kit, and a qualified technician has a Wednesday 10:00 opening.', 'Oprema je pod garancijom. Najbliže skladište ima set brtvi, a kvalifikovani serviser slobodan je u srijedu u 10:00.'),
    decision: localized('Book Wednesday 10:00 and reserve one seal kit', 'Zakazati srijedu u 10:00 i rezervisati set brtvi'),
    requirement: localized('Dispatch checks the customer’s availability before confirming the visit.', 'Dispečer provjerava dostupnost kupca prije potvrde posjete.'),
    approval: localized('Confirm service work order', 'Potvrdi servisni nalog'),
    writeback: { id: 'SV-104', status: localized('Visit confirmed', 'Posjeta potvrđena') },
    output: localized('Work order SV-104 appears in the technician’s schedule. One seal kit is reserved against the job.', 'Nalog SV-104 prikazan je u rasporedu servisera. Jedan set brtvi rezervisan je za popravku.'),
  },
  maintenance: {
    id: 'maintenance',
    title: localized('Plan maintenance around operations', 'Planiranje održavanja uz radni raspored'),
    business: localized('Commercial property operator', 'Upravitelj poslovnih objekata'),
    brief: localized('Combine asset maintenance history with building occupancy and staffing.', 'Povežite historiju održavanja opreme sa zauzetošću objekta i rasporedom osoblja.'),
    records: [
      { source: localized('Asset maintenance log', 'Evidencija održavanja'), value: localized('AHU-17 · service due in 5 days', 'AHU-17 · servis za 5 dana') },
      { source: localized('Occupancy schedule', 'Raspored zauzetosti'), value: localized('Zone B · Saturday 07:00–10:00 clear', 'Zona B · slobodna u subotu 07:00–10:00') },
      { source: localized('Maintenance resources', 'Resursi održavanja'), value: localized('2 filters available · 1 technician on shift', '2 dostupna filtera · 1 tehničar u smjeni') },
    ],
    question: localized('Find a maintenance window for AHU-17 that keeps the occupied floors running.', 'Nađi termin održavanja AHU-17 dok prostorije koje opslužuje nisu zauzete.'),
    finding: localized('The asset only serves Zone B. The zone is empty on Saturday morning, and both the technician and replacement filters are available.', 'Uređaj opslužuje samo Zonu B. Zona je prazna u subotu ujutro, a tehničar i zamjenski filteri su dostupni.'),
    decision: localized('Schedule Saturday service and reserve two filters', 'Zakazati subotnji servis i rezervisati dva filtera'),
    requirement: localized('Facilities confirms the shutdown window before releasing the work order.', 'Upravitelj potvrđuje termin isključenja prije izdavanja radnog naloga.'),
    approval: localized('Release maintenance work order', 'Izdaj nalog za održavanje'),
    writeback: { id: 'PM-017', status: localized('Maintenance scheduled', 'Održavanje zakazano') },
    output: localized('Maintenance order PM-017 is scheduled for Saturday. The dashboard shows the allocated technician and filters.', 'Nalog PM-017 zakazan je za subotu. Na panelu se vide dodijeljeni tehničar i rezervisani filteri.'),
  },
} satisfies Record<string, Scenario>;

export const SCENARIO_GROUPS = [
  {
    id: 'sales-production',
    title: localized('Sales & production', 'Prodaja i proizvodnja'),
    description: localized('Move a customer request from the inbox into quoting, sales orders, or the production schedule.', 'Pretvorite upit kupca u ponudu, prodajni nalog ili izmjenu plana proizvodnje.'),
    examples: [SCENARIOS.quotes, SCENARIOS.production, SCENARIOS.orders],
  },
  {
    id: 'stock-purchasing',
    title: localized('Inventory & purchasing', 'Zalihe i nabavka'),
    description: localized('Use what is in stock, committed, and inbound to decide what to move, buy, or investigate.', 'Na osnovu dostupnih, rezervisanih i očekivanih količina utvrdite šta prebaciti, nabaviti ili provjeriti.'),
    examples: [SCENARIOS.transfer, SCENARIOS.purchasing, SCENARIOS.discrepancies],
  },
  {
    id: 'finance-compliance',
    title: localized('Finance & compliance', 'Finansije i usklađenost'),
    description: localized('Bring together the documents and transactions reviewers need to clear an exception or prepare a filing.', 'Objedinite dokumente i transakcije potrebne za rješavanje odstupanja ili pripremu prijave.'),
    examples: [SCENARIOS.invoices, SCENARIOS.customs],
  },
  {
    id: 'service-operations',
    title: localized('Service & maintenance', 'Servis i održavanje'),
    description: localized('Turn a service request or maintenance deadline into a work order backed by parts and staff availability.', 'Pretvorite zahtjev za servis ili rok održavanja u radni nalog prema dostupnosti dijelova i osoblja.'),
    examples: [SCENARIOS.service, SCENARIOS.maintenance],
  },
] as const;

export const INTEGRATION_PLATFORMS = [
  { name: 'Meta', logo: 'meta.svg', category: 'sales' },
  { name: 'Instagram', logo: 'instagram.svg', category: 'sales' },
  { name: 'LinkedIn', logo: 'linkedin.svg', category: 'sales' },
  { name: 'Airbnb', logo: 'airbnb.svg', category: 'commerce' },
  { name: 'Pantheon', logo: 'pantheon.png', category: 'finance' },
];

export const HOME_COPY = {
  eyebrow: localized('AI AGENTS · AUTOMATION · INTEGRATIONS', 'AI AGENTI · AUTOMATIZACIJA · INTEGRACIJE'),
  headline: localized('agents', 'agenti'),
  headlineDetail: localized('in your current', 'u vašim postojećim'),
  headlineAccent: localized('business data', 'poslovnim podacima'),
  intro: localized('Connect AI to your existing ERP or CMS. Automate repetitive work, sync data across platforms, and give your team AI agents and dashboards inside the tools they already use.', 'Povežite AI s postojećim ERP-om ili CMS-om. Automatizujte ponavljajuće zadatke, uskladite podatke između platformi i uvedite AI agente i operativne panele u alate koje vaš tim već koristi.'),
  primary: localized('Discuss your integration', 'Razgovarajmo o integraciji'),
  secondary: localized('Explore 10 scenarios', 'Istražite 10 scenarija'),
  scenarios: localized('Business scenarios', 'Poslovni scenariji'),
  scenarioTitle: localized('See how AI fits into the work.', 'Pogledajte kako se AI uklapa u posao.'),
  scenarioIntro: localized('Choose a scenario to see the records the agent uses, run the conversation, and review the proposed change. All records and outcomes are simulated.', 'Odaberite scenarij, pogledajte zapise koje agent koristi, pokrenite razgovor i pregledajte predloženu izmjenu. Svi zapisi i ishodi su simulirani.'),
  examples: localized('examples', 'primjera'),
  records: localized('ERP records in use', 'ERP zapisi u upotrebi'),
  conversation: localized('Embedded conversation', 'Ugrađeni razgovor'),
  dashboard: localized('Operations dashboard', 'Operativni panel'),
  updatedRecord: localized('Updated record', 'Izmijenjeni zapis'),
  ready: localized('Ready for a question', 'Spremno za pitanje'),
  reviewing: localized('Awaiting review', 'Čeka odobrenje'),
  updated: localized('ERP updated in demo', 'ERP izmijenjen u demonstraciji'),
  idleDashboard: localized('The agent’s proposal will appear here for review.', 'Prijedlog agenta pojavit će se ovdje na pregledu.'),
  ask: localized('Ask the agent', 'Pitaj agenta'),
  reset: localized('Reset scenario', 'Ponovo pokreni scenarij'),
  integrations: localized('Implementation', 'Implementacija'),
  integrationTitle: localized('Connect the systems you already use.', 'Povežite sisteme koje već koristite.'),
  integrationIntro: localized('We build around the API access and permissions available to your business, including approved property management connections for Airbnb.', 'Integracije gradimo prema API pristupu i dozvolama dostupnim vašem poslovanju, uključujući odobrene veze s Airbnbom putem sistema za upravljanje smještajem.'),
  capabilities: [
    { title: localized('Connect your data', 'Povežite podatke'), detail: localized('Use REST APIs, webhooks, or scheduled imports to connect your ERP, CMS, and external platforms.', 'Povežite ERP, CMS i vanjske platforme putem REST API-ja, webhookova ili zakazanog uvoza.') },
    { title: localized('Automate the handoffs', 'Automatizujte prijenos zadataka'), detail: localized('Send new leads to sales, route messages to the right team, or sync booking updates with your calendar.', 'Proslijedite nove upite prodaji, usmjerite poruke pravom timu ili uskladite rezervacije s kalendarom.') },
    { title: localized('Give teams control', 'Dajte timu kontrolu'), detail: localized('Embed the agent in a dashboard or alongside a record. Set what it can update, what needs approval, and what to log.', 'Ugradite agenta u operativni panel ili uz zapis. Odredite koje izmjene može napraviti, šta traži odobrenje i šta se evidentira.') },
  ],
};
