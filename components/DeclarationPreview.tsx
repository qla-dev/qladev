import React, { useState } from 'react';
import { ArrowRight, Check, ClipboardCheck, FileText, RotateCcw, ScanLine } from 'lucide-react';
import type { Language } from '../types';
import { SCENARIOS } from './homeWorkflows';

const STEP_ICONS = [FileText, ScanLine, ClipboardCheck];
const LINES = [
  { number: '01', quantity: '80', en: 'Mounting bracket', bs: 'Montažni nosač' },
  { number: '04', quantity: '40', en: 'Bearing housing', bs: 'Kućište ležaja' },
  { number: '08', quantity: '120', en: 'Threaded coupling', bs: 'Navojna spojnica' },
];
const COPY = {
  en: {
    title: 'Declaration workspace',
    sample: 'Sample workflow',
    steps: ['Invoice received', 'Extract and match', 'Review for export'],
    document: 'Commercial invoice',
    lines: 'Invoice lines',
    review: 'Require review',
    status: 'Queue status',
    statuses: ['Ready to scan', 'Material missing on line 8', 'Ready for export'],
    actions: ['Run sample scan', 'Confirm stainless steel', 'Reset sample'],
    item: 'Invoice item',
    line: 'Line',
    match: 'Review status',
    units: 'units',
    pending: 'Awaiting scan',
    matched: 'History matched',
    needsReview: 'Material missing',
    confirmed: 'Material confirmed',
    details: [
      'Scan CI-204 to match invoice lines to item history.',
      'The item record lists stainless steel. Confirm the material to clear line 8 for export review.',
      'Declaration CD-204 is prepared for ASYCUDA XML export.',
    ],
  },
  bs: {
    title: 'Radni prostor za deklaracije',
    sample: 'Primjer procesa',
    steps: ['Faktura primljena', 'Očitaj i uporedi', 'Pregled za izvoz'],
    document: 'Komercijalna faktura',
    lines: 'Stavke fakture',
    review: 'Za pregled',
    status: 'Status obrade',
    statuses: ['Spremno za skeniranje', 'Nedostaje materijal na stavci 8', 'Spremno za izvoz'],
    actions: ['Pokreni probno skeniranje', 'Potvrdi nehrđajući čelik', 'Ponovi primjer'],
    item: 'Stavka fakture',
    line: 'Red',
    match: 'Status pregleda',
    units: 'kom.',
    pending: 'Čeka skeniranje',
    matched: 'Pronađeno u historiji',
    needsReview: 'Nedostaje materijal',
    confirmed: 'Materijal potvrđen',
    details: [
      'Skenirajte CI-204 da povežete stavke fakture s historijom artikala.',
      'U zapisu artikla naveden je nehrđajući čelik. Potvrdite materijal kako bi stavka 8 bila spremna za završni pregled.',
      'Deklaracija CD-204 pripremljena je za ASYCUDA XML izvoz.',
    ],
  },
};

export function DeclarationPreview({ lang }: { lang: Language }) {
  const [step, setStep] = useState(0);
  const text = COPY[lang];
  const invoice = SCENARIOS.customs.records[0];

  return (
    <div className="home-project-preview home-declaration-preview">
      <header><h4>{text.title}</h4><span>{text.sample}</span></header>
      <dl className="home-preview-metrics">
        <div><dt>{text.document}</dt><dd>CI-204</dd></div>
        <div><dt>{text.lines}</dt><dd>{step > 0 ? '8' : '—'}</dd></div>
        <div><dt>{text.review}</dt><dd>{step === 0 ? '—' : step === 1 ? '1' : '0'}</dd></div>
      </dl>
      <ol className="home-declaration-flow">
        {text.steps.map((label, index) => {
          const Icon = index < step ? Check : STEP_ICONS[index];
          return (
            <li key={index} aria-current={index === step ? 'step' : undefined} data-state={index < step ? 'complete' : undefined}>
              <Icon size={17} aria-hidden="true" />{label}
            </li>
          );
        })}
      </ol>
      <table className="home-declaration-lines">
        <caption className="sr-only">{invoice.value[lang]}</caption>
        <thead><tr><th scope="col">{text.line}</th><th scope="col">{text.item}</th><th scope="col">{text.match}</th></tr></thead>
        <tbody>
          {LINES.map((line) => {
            const needsReview = line.number === '08';
            const status = step === 0 ? text.pending : needsReview ? (step === 1 ? text.needsReview : text.confirmed) : text.matched;
            return (
              <tr key={line.number} data-review={needsReview && step === 1 ? 'pending' : undefined}>
                <th scope="row">{line.number}</th>
                <td>{line[lang]}<small>{line.quantity} {text.units}</small></td>
                <td className="home-declaration-line-status">{status}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className="home-declaration-action">
        <div className="home-declaration-result" role="status">
          <span>{text.status}</span>
          <strong key={step} className="home-slide-in">{text.statuses[step]}</strong>
          <small>{text.details[step]}</small>
        </div>
        <button type="button" className="home-button home-button-primary" onClick={() => setStep((step + 1) % text.steps.length)}>
          {text.actions[step]}{step === 2 ? <RotateCcw size={15} aria-hidden="true" /> : <ArrowRight size={15} aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
