import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Bot, CheckCircle2, Database, GitBranch, RotateCcw } from 'lucide-react';
import type { Language } from '../types';
import { INTEGRATION_PLATFORMS, SCENARIOS } from './homeWorkflows';

const SCENARIO = SCENARIOS.invoices;
const COPY = {
  en: {
    title: 'Accounts payable workspace',
    sample: 'Interactive demo',
    steps: ['Read records', 'Review exception', 'Log decision'],
    metrics: ['ERP records', 'Exceptions found', 'Routes logged'],
    records: 'Connected records',
    finding: 'Agent review',
    source: 'Agent request',
    audit: 'Decision logged',
    open: 'Run review',
    review: 'Route to purchasing',
    reset: 'Reset demo',
    browse: 'Browse integrations',
  },
  bs: {
    title: 'Pregled ulaznih faktura',
    sample: 'Interaktivni demo',
    steps: ['Učitaj zapise', 'Pregledaj odstupanje', 'Evidentiraj odluku'],
    metrics: ['ERP zapisi', 'Odstupanja', 'Evidentirana dodjela'],
    records: 'Povezani zapisi',
    finding: 'Pregled agenta',
    source: 'Zahtjev agentu',
    audit: 'Odluka evidentirana',
    open: 'Pokreni pregled',
    review: 'Proslijedi nabavci',
    reset: 'Ponovi demo',
    browse: 'Istražite integracije',
  },
};

export function HomeHeroPreview({ lang, onBrowse }: { lang: Language; onBrowse: (category: string) => void }) {
  const [step, setStep] = useState(0);
  const [hasDecision, setHasDecision] = useState(false);
  const text = COPY[lang];
  const stepTitles = [text.source, text.finding, text.audit];
  const stepBodies = [SCENARIO.question[lang], SCENARIO.finding[lang], SCENARIO.output[lang]];
  const actionLabels = [text.open, text.review, text.reset];
  const metrics = [SCENARIO.records.length, step === 0 && !hasDecision ? 0 : 2, Number(hasDecision)];
  const StatusIcon = step === 2 ? CheckCircle2 : Bot;

  const advance = () => {
    if (step === 1) setHasDecision(true);
    if (step === 2) setHasDecision(false);
    setStep(step === 2 ? 0 : step + 1);
  };

  return (
    <div className="home-hero-preview" data-reveal="from-right">
      <dl className="home-preview-metrics home-demo-metrics">
        {text.metrics.map((label, index) => <div key={label}><dt>{label}</dt><dd>{metrics[index]}</dd></div>)}
      </dl>
      <div className="home-demo">
        <header className="home-demo-header">
          <h2><GitBranch size={19} aria-hidden="true" />{text.title}</h2>
          <span className="home-demo-badge">{text.sample}</span>
        </header>
        <div className="home-demo-steps" role="group" aria-label={text.title}>
          {text.steps.map((label, index) => (
            <button
              key={index}
              type="button"
              aria-pressed={step === index}
              aria-controls="home-demo-inspector"
              disabled={index === 2 && !hasDecision}
              onClick={() => setStep(index)}
            >
              <span>{index + 1}</span>{label}
            </button>
          ))}
        </div>
        <div className="home-demo-grid">
          <div className="home-demo-records">
            <h3><Database size={16} aria-hidden="true" />{text.records}</h3>
            <dl>
              {SCENARIO.records.map(({ source, value }) => (
                <div key={source.en}><dt>{source[lang]}</dt><dd>{value[lang]}</dd></div>
              ))}
            </dl>
          </div>
          <div id="home-demo-inspector" className="home-demo-inspector" data-step={step}>
            <div aria-live="polite">
              <div key={step} className="home-slide-in">
                <StatusIcon size={23} aria-hidden="true" />
                <h3>{stepTitles[step]}</h3>
                <p>{stepBodies[step]}</p>
                {step === 2 && <span className="home-demo-result">{SCENARIO.writeback.id} · {SCENARIO.writeback.status[lang]}</span>}
              </div>
            </div>
            <button type="button" className="home-button home-button-primary" onClick={advance}>
              {actionLabels[step]}{step === 2 ? <RotateCcw size={15} aria-hidden="true" /> : <ArrowRight size={15} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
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
    </div>
  );
}
