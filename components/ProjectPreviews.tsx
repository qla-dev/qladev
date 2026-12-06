import React from 'react';
import {
  Inbox, Cog, Hammer, PackageCheck, Boxes,
  Truck, Route, RotateCcw, CheckCircle2,
  Flame, Wind, Thermometer, Droplets,
  MapPin, Plane, ScanLine, Wallet, FileText, Send,
} from 'lucide-react';
import type { Language } from '../types';
import './ProjectPreviews.css';

type L = Record<Language, string>;
const l = (en: string, bs: string): L => ({ en, bs });
const SAMPLE = l('Sample data', 'Primjer podataka');

type IconType = React.ComponentType<{ size?: number; 'aria-hidden'?: boolean | 'true' | 'false' }>;
type Stage = { icon: IconType; label: L; value?: string; state?: 'done' | 'active' | 'todo' };

function Shell({ title, lang, cls, children }: { title: L; lang: Language; cls: string; children: React.ReactNode }) {
  return (
    <div className={`home-project-preview ${cls}`}>
      <header><h4>{title[lang]}</h4><span>{SAMPLE[lang]}</span></header>
      {children}
    </div>
  );
}

function Flow({ stages, lang }: { stages: Stage[]; lang: Language }) {
  return (
    <ol className="home-proj-flow">
      {stages.map(({ icon: Icon, label, value, state }) => (
        <li key={label.en} data-state={state}>
          <span className="home-proj-node"><Icon size={18} aria-hidden="true" /></span>
          {value && <strong>{value}</strong>}
          <small>{label[lang]}</small>
        </li>
      ))}
    </ol>
  );
}

function Enalog({ lang }: { lang: Language }) {
  return (
    <Shell lang={lang} cls="home-proj-pipe" title={l('Production line', 'Proizvodna linija')}>
      <Flow lang={lang} stages={[
        { icon: Inbox, label: l('Planned', 'Planirano'), value: '12' },
        { icon: Cog, label: l('Machining', 'Obrada'), value: '6', state: 'active' },
        { icon: Hammer, label: l('Finishing', 'Završno'), value: '3' },
        { icon: PackageCheck, label: l('Released', 'Izdano'), value: '8', state: 'done' },
      ]} />
      <div className="home-proj-meter">
        <p><Boxes size={15} aria-hidden="true" />{l('Material availability', 'Dostupnost materijala')[lang]}</p>
        <strong>82%</strong>
        <div className="home-proj-bar"><i style={{ width: '82%' }} /></div>
      </div>
    </Shell>
  );
}

function Trackpal({ lang }: { lang: Language }) {
  const clients = [
    { id: 'DX-12', out: 40, back: 34 },
    { id: 'AM-07', out: 26, back: 25 },
  ];
  return (
    <Shell lang={lang} cls="home-proj-pipe" title={l('Pallet flow', 'Tok paleta')}>
      <Flow lang={lang} stages={[
        { icon: Truck, label: l('Dispatched', 'Izdano'), value: '128' },
        { icon: Route, label: l('In transit', 'U prevozu'), value: '42', state: 'active' },
        { icon: RotateCcw, label: l('Returned', 'Vraćeno'), value: '34' },
        { icon: CheckCircle2, label: l('Reconciled', 'Usklađeno'), value: '94', state: 'done' },
      ]} />
      <ul className="home-proj-rows">
        {clients.map(({ id, out, back }) => (
          <li key={id}>
            <span>{id}</span>
            <div className="home-proj-bar"><i style={{ width: `${Math.round((back / out) * 100)}%` }} /></div>
            <small>{back}/{out}</small>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

function Nffis({ lang }: { lang: Language }) {
  const weather: { icon: IconType; value: string; label: L; tone?: string }[] = [
    { icon: Flame, value: '72', label: l('Index', 'Indeks'), tone: 'fire' },
    { icon: Wind, value: '34', label: l('km/h', 'km/h') },
    { icon: Thermometer, value: '31°', label: l('Temp', 'Temp') },
    { icon: Droplets, value: '18%', label: l('Humidity', 'Vlaga') },
  ];
  const zones = [
    { id: l('Zone A', 'Zona A'), level: l('Low', 'Nizak'), risk: 28, tone: 'low' },
    { id: l('Zone B', 'Zona B'), level: l('High', 'Visok'), risk: 86, tone: 'high' },
    { id: l('Zone C', 'Zona C'), level: l('Moderate', 'Umjeren'), risk: 54, tone: 'mid' },
  ];
  return (
    <Shell lang={lang} cls="home-proj-risk" title={l('Risk monitor', 'Praćenje rizika')}>
      <div className="home-proj-weather">
        {weather.map(({ icon: Icon, value, label, tone }) => (
          <span key={label.en} data-tone={tone}>
            <Icon size={15} aria-hidden="true" /><strong>{value}</strong><small>{label[lang]}</small>
          </span>
        ))}
      </div>
      <ul className="home-proj-zones">
        {zones.map(({ id, level, risk, tone }) => (
          <li key={id.en} data-tone={tone}>
            <span>{id[lang]}</span>
            <div className="home-proj-bar"><i style={{ width: `${risk}%` }} /></div>
            <small>{level[lang]}</small>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

function Putni({ lang }: { lang: Language }) {
  const steps: Stage[] = [
    { icon: FileText, label: l('Draft', 'Nacrt'), state: 'done' },
    { icon: Send, label: l('Submitted', 'Poslano'), state: 'done' },
    { icon: CheckCircle2, label: l('Approved', 'Odobreno'), state: 'active' },
    { icon: Wallet, label: l('Reimbursed', 'Isplata'), state: 'todo' },
  ];
  return (
    <Shell lang={lang} cls="home-proj-travel" title={l('Travel order · TO-214', 'Putni nalog · PN-214')}>
      <p className="home-proj-route">
        <MapPin size={15} aria-hidden="true" />Sarajevo
        <span className="home-proj-leg"><Plane size={14} aria-hidden="true" /></span>
        Zagreb<MapPin size={15} aria-hidden="true" />
      </p>
      <ol className="home-proj-steps">
        {steps.map(({ icon: Icon, label, state }) => (
          <li key={label.en} data-state={state}>
            <span className="home-proj-node"><Icon size={16} aria-hidden="true" /></span>
            <small>{label[lang]}</small>
          </li>
        ))}
      </ol>
      <div className="home-proj-foot">
        <span><ScanLine size={15} aria-hidden="true" />3 {l('receipts', 'računa')[lang]}</span>
        <strong>€420</strong>
      </div>
    </Shell>
  );
}

const PREVIEWS: Record<string, React.ComponentType<{ lang: Language }>> = {
  enalog: Enalog,
  trackpal: Trackpal,
  nffis: Nffis,
  putni: Putni,
};

export function ProjectPreview({ kind, lang }: { kind: string; lang: Language }) {
  const Component = PREVIEWS[kind];
  return Component ? <Component lang={lang} /> : null;
}
