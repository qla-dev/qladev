import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, FileInput, GitCompareArrows, ListChecks, Play, SlidersHorizontal } from 'lucide-react';
import type { Language } from '../types';
import { SCENARIOS } from './homeWorkflows';
import './HomeDataPipeline.css';

const STAGE_ICONS = [FileInput, SlidersHorizontal, GitCompareArrows, ListChecks];
const INVOICE = SCENARIOS.invoices;
const FACTS = { invoicedUnits: 120, receivedUnits: 100, invoicedPrice: 24, agreedPrice: 22 };
const AMOUNTS = {
  invoiced: FACTS.invoicedUnits * FACTS.invoicedPrice,
  received: FACTS.receivedUnits * FACTS.agreedPrice,
  price: FACTS.invoicedUnits * (FACTS.invoicedPrice - FACTS.agreedPrice),
  quantity: (FACTS.invoicedUnits - FACTS.receivedUnits) * FACTS.agreedPrice,
};
const REVIEW = 2;
const ROUTE = 3;
const COPY = {
  en: {
    label: 'ERP automation',
    title: 'Trace an invoice exception.',
    intro: 'Follow a supplier invoice from the ERP to purchasing. The evidence stays attached to the decision.',
    sample: 'Sample run',
    steps: ['Receive', 'Normalize', 'Compare', 'Route'],
    run: 'Run example',
    running: 'Running…',
    checking: 'Checking the source records',
    received: 'Received at agreed price',
    invoiced: 'Invoiced',
    delta: 'Open discrepancy',
    revised: 'Discrepancy routed',
    price: 'Unit price difference',
    quantity: 'Goods still outstanding',
    verdict: 'Payment on hold',
    note: 'Purchasing must confirm the price and receipt before finance releases payment.',
    send: 'Send to purchasing',
    sent: 'Assigned to purchasing',
    timeline: 'Run activity',
    events: ['Three ERP records linked', 'Quantities and prices aligned', 'Two discrepancies identified', 'Exception assigned to purchasing'],
    sources: 'ERP source records',
    normalized: 'Comparable fields',
    normalizedFields: ['Invoiced units', 'Received units', 'Agreed unit price'],
    routeTitle: 'Purchasing exceptions',
    routeReady: 'Awaiting approval',
    routeSent: 'Assigned',
  },
  bs: {
    label: 'ERP automatizacija',
    title: 'Pratite odstupanje na fakturi.',
    intro: 'Pratite ulaznu fakturu od ERP-a do nabavke. Izvorni podaci ostaju povezani s odlukom.',
    sample: 'Ogledna obrada',
    steps: ['Prijem', 'Usklađivanje', 'Poređenje', 'Dodjela'],
    run: 'Pokreni primjer',
    running: 'Obrada u toku…',
    checking: 'Provjera izvornih zapisa',
    received: 'Primljeno po ugovorenoj cijeni',
    invoiced: 'Fakturisano',
    delta: 'Neriješeno odstupanje',
    revised: 'Odstupanje proslijeđeno',
    price: 'Razlika u jediničnoj cijeni',
    quantity: 'Roba koja još nije primljena',
    verdict: 'Plaćanje blokirano',
    note: 'Nabavka potvrđuje cijenu i prijem prije nego što finansije odobre plaćanje.',
    send: 'Proslijedi nabavci',
    sent: 'Dodijeljeno nabavci',
    timeline: 'Tok obrade',
    events: ['Povezana tri ERP zapisa', 'Usklađene količine i cijene', 'Utvrđena dva odstupanja', 'Odstupanje dodijeljeno nabavci'],
    sources: 'Izvorni ERP zapisi',
    normalized: 'Polja za poređenje',
    normalizedFields: ['Fakturisane jedinice', 'Primljene jedinice', 'Ugovorena jedinična cijena'],
    routeTitle: 'Odstupanja za nabavku',
    routeReady: 'Čeka odobrenje',
    routeSent: 'Dodijeljeno',
  },
};

function StageDetail({ view, lang, routed }: { view: number; lang: Language; routed: boolean }) {
  const text = COPY[lang];
  const euro = new Intl.NumberFormat(lang === 'bs' ? 'bs-BA' : 'en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const receivedWidth = (AMOUNTS.received / AMOUNTS.invoiced) * 100;

  if (view === 0) {
    return (
      <div className="home-pipeline-detail">
        <h3>{text.sources}</h3>
        <ul className="home-pipeline-source-list">
          {INVOICE.records.map(({ source, value }) => (
            <li key={source.en}><FileInput size={17} aria-hidden="true" /><div><span>{source[lang]}</span><strong>{value[lang]}</strong></div></li>
          ))}
        </ul>
      </div>
    );
  }

  if (view === 1) {
    const values = [FACTS.invoicedUnits, FACTS.receivedUnits, euro.format(FACTS.agreedPrice)];
    return (
      <div className="home-pipeline-detail">
        <h3>{text.normalized}</h3>
        <dl className="home-pipeline-normalized">
          {text.normalizedFields.map((label, index) => <div key={label}><dt>{label}</dt><dd>{values[index]}</dd></div>)}
        </dl>
      </div>
    );
  }

  if (view === ROUTE) {
    return (
      <div className="home-pipeline-detail">
        <h3>{text.routeTitle}</h3>
        <p className="home-pipeline-route"><code>{INVOICE.writeback.id}</code><ArrowRight size={20} aria-hidden="true" /><strong>{routed ? text.routeSent : text.routeReady}</strong></p>
      </div>
    );
  }

  return (
    <div className="home-pipeline-detail home-pipeline-comparison">
      <dl className="home-pipeline-costs">
        <div><dt>{text.invoiced}</dt><dd>{euro.format(AMOUNTS.invoiced)}</dd></div>
        <div><dt>{text.received}</dt><dd>{euro.format(AMOUNTS.received)}</dd></div>
      </dl>
      <div className="home-pipeline-bar" aria-hidden="true"><span style={{ width: `${receivedWidth}%` }} /><span /></div>
      <dl className="home-pipeline-breakdown">
        <div><dt>{text.price}</dt><dd>{euro.format(AMOUNTS.price)}</dd></div>
        <div><dt>{text.quantity}</dt><dd>{euro.format(AMOUNTS.quantity)}</dd></div>
      </dl>
    </div>
  );
}

export function HomeDataPipeline({ lang }: { lang: Language }) {
  const [view, setView] = useState(REVIEW);
  const [run, setRun] = useState({ step: REVIEW, running: false, routed: false });
  const text = COPY[lang];
  const euro = new Intl.NumberFormat(lang === 'bs' ? 'bs-BA' : 'en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });

  useEffect(() => {
    if (!run.running) return;

    const timeout = window.setTimeout(() => {
      const next = run.step + 1;
      setRun({ step: next, running: next < REVIEW, routed: false });
      setView(next);
    }, 570);
    return () => window.clearTimeout(timeout);
  }, [run.running, run.step]);

  const start = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRun({ step: REVIEW, running: false, routed: false });
      setView(REVIEW);
      return;
    }
    setRun({ step: 0, running: true, routed: false });
    setView(0);
  };

  const route = () => {
    setRun({ step: ROUTE, running: false, routed: true });
    setView(ROUTE);
  };

  return (
    <section className="home-editorial home-data-pipeline" id="data-pipeline" aria-labelledby="home-pipeline-title">
      <div className="home-container">
        <header className="home-pipeline-heading" data-reveal>
          <div>
            <p className="home-label">{text.label}</p>
            <h2 id="home-pipeline-title">{text.title}</h2>
          </div>
          <p>{text.intro}</p>
        </header>
        <div className="home-pipeline-layout">
          <div className="home-pipeline-canvas" data-reveal="from-left">
            <header>
              <p>{text.sample} <code>{INVOICE.writeback.id}</code></p>
              <button type="button" className="home-button home-button-outline" onClick={start} disabled={run.running}>
                <Play size={15} aria-hidden="true" />{run.running ? text.running : text.run}
              </button>
            </header>
            <ol className="home-pipeline-flow" data-running={run.running}>
              {text.steps.map((label, index) => {
                const Icon = STAGE_ICONS[index];
                return (
                  <li key={label} data-reached={index <= run.step}>
                    <button type="button" aria-pressed={index === view} aria-controls="home-pipeline-stage" disabled={run.running} onClick={() => setView(index)}>
                      <span><Icon size={21} aria-hidden="true" /></span>{label}
                    </button>
                  </li>
                );
              })}
            </ol>
            <div id="home-pipeline-stage" aria-live="polite">
              <StageDetail key={view} view={view} lang={lang} routed={run.routed} />
            </div>
          </div>

          <aside className="home-pipeline-decision" data-reveal="from-right">
            <div className="home-pipeline-outcome" role="status" data-routed={run.routed}>
              <p className="home-label">{run.running ? text.checking : run.routed ? text.revised : text.delta}</p>
              <strong>{run.running ? '—' : euro.format(AMOUNTS.price + AMOUNTS.quantity)}</strong>
              <h3>{text.verdict}</h3>
              <p>{text.note}</p>
            </div>
            <button type="button" className="home-button home-button-primary" disabled={run.running || run.routed} onClick={route}>
              {run.routed ? text.sent : text.send}{run.routed ? <Check size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}
            </button>
            <div className="home-pipeline-activity">
              <h3>{text.timeline}</h3>
              <ol>
                {text.events.slice(0, run.step + 1).map((event) => <li key={event}><Check size={14} aria-hidden="true" />{event}</li>)}
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
