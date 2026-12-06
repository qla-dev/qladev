import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PRODUCTS_DATA, REAL_CLIENTS } from '../constants';
import type { Language } from '../types';
import { DeclarationPreview } from './DeclarationPreview';

const projects = [
  {
    name: 'deklarant.ai',
    wordmark: '/logo-light-ai-1024x133.png',
    en: {
      category: 'Customs operations',
      title: 'From invoice to export-ready declaration',
      description: 'Extract invoice lines, review suggested tariff codes, and prepare the declaration for export. Customs teams can correct fields in the same workspace before generating the final document.',
      features: 'Invoice extraction · Tariff review · ASYCUDA export',
    },
    bs: {
      category: 'Carinske operacije',
      title: 'Od fakture do deklaracije spremne za izvoz',
      description: 'Očitajte stavke fakture, pregledajte prijedloge tarifnih oznaka i pripremite deklaraciju za izvoz. Carinski tim može ispraviti polja u istom radnom prostoru prije izrade završnog dokumenta.',
      features: 'Očitavanje faktura · Pregled tarifa · ASYCUDA izvoz',
    },
  },
  {
    name: 'eNalog.app',
    dashboard: {
      en: { title: 'Production dashboard', labels: ['Open work orders', 'Awaiting material', 'Ready to release'], task: 'WO-804 · Finishing scheduled' },
      bs: { title: 'Proizvodni panel', labels: ['Otvoreni nalozi', 'Čekaju materijal', 'Spremno za izdavanje'], task: 'WO-804 · Završna obrada zakazana' },
      metrics: ['24', '5', '8'],
    },
    en: {
      category: 'Production operations',
      title: 'Work orders and materials in one view',
      description: 'Coordinate work orders, purchasing, and materials from a dashboard built for day-to-day production.',
      features: 'Work orders · Purchasing · Reporting',
    },
    bs: {
      category: 'Proizvodne operacije',
      title: 'Radni nalozi i materijal na jednom mjestu',
      description: 'Uskladite radne naloge, nabavku i materijal na operativnom panelu za svakodnevnu proizvodnju.',
      features: 'Radni nalozi · Nabavka · Izvještaji',
    },
  },
  {
    name: 'trackpal.app',
    url: 'https://trackpal.app/',
    dashboard: {
      en: { title: 'Returns dashboard', labels: ['Pallets out', 'Awaiting return', 'Reconciled'], task: 'Client DX-12 · 40 out, 6 overdue' },
      bs: { title: 'Panel povrata', labels: ['Palete izdane', 'Čeka povrat', 'Usklađeno'], task: 'Klijent DX-12 · 40 izdano, 6 u kašnjenju' },
      metrics: ['128', '34', '94'],
    },
    en: {
      category: 'Logistics and returns',
      title: 'Pallet returns and client balances in one ledger',
      description: 'Track pallet movements with QR scans, keep client balances current, and run collection workflows across transport and warehouse.',
      features: 'QR scans · Client balances · Collections',
    },
    bs: {
      category: 'Logistika i povrat',
      title: 'Povrat paleta i stanja klijenata u jednoj evidenciji',
      description: 'Pratite kretanje paleta QR skeniranjem, održavajte stanja klijenata ažurnim i vodite procese prikupljanja kroz transport i skladište.',
      features: 'QR skeniranje · Stanja klijenata · Prikupljanje',
    },
  },
  {
    name: 'NFFIS',
    dashboard: {
      en: { title: 'Risk monitoring dashboard', labels: ['Zones monitored', 'Elevated risk', 'Under review'], task: 'Zone B · Elevated wind and dry conditions' },
      bs: { title: 'Panel za praćenje rizika', labels: ['Zone pod nadzorom', 'Povišen rizik', 'U pregledu'], task: 'Zona B · Pojačan vjetar i suhi uslovi' },
      metrics: ['12', '3', '2'],
    },
    en: {
      category: 'Risk monitoring',
      title: 'Forest-fire risk in a map-based dashboard',
      description: 'Bring weather and risk indicators together in a geographic view for monitoring and early warning.',
      features: 'Weather data · Risk analysis · Map dashboard',
    },
    bs: {
      category: 'Praćenje rizika',
      title: 'Rizik od šumskih požara na karti',
      description: 'Objedinite vremenske podatke i pokazatelje rizika na karti za praćenje i rano upozoravanje.',
      features: 'Vremenski podaci · Analiza rizika · Operativna karta',
    },
  },
  {
    name: 'Putni nalozi',
    url: 'https://business.qla.dev/',
    dashboard: {
      en: { title: 'Travel orders', labels: ['Open orders', 'Awaiting approval', 'Receipts to scan'], task: 'TO-214 · Sarajevo to Zagreb, 3 receipts' },
      bs: { title: 'Putni nalozi', labels: ['Otvoreni nalozi', 'Čeka odobrenje', 'Računi za očitati'], task: 'PN-214 · Sarajevo, Zagreb, 3 računa' },
      metrics: ['9', '3', '5'],
    },
    en: {
      category: 'Travel and expenses',
      title: 'Travel orders and receipts from one phone',
      description: 'Create travel orders, scan receipts for automatic capture, and submit for approval. Finance receives structured records ready for accounting.',
      features: 'Travel orders · Receipt scanning · Approvals',
    },
    bs: {
      category: 'Putni nalozi i troškovi',
      title: 'Putni nalozi i računi s jednog telefona',
      description: 'Kreirajte putne naloge, skenirajte račune za automatsko očitavanje i pošaljite na odobrenje. Finansije dobijaju uredne zapise spremne za knjiženje.',
      features: 'Putni nalozi · Skeniranje računa · Odobrenja',
    },
  },
].flatMap((project) => {
  const product = PRODUCTS_DATA.find(({ title }) => title === project.name);
  const url = ('url' in project ? project.url : undefined) ?? product?.primaryUrl;
  return url ? [{ ...project, url }] : [];
});

const partners = [
  { name: 'JICA', image: 'jica.png', en: 'International development', bs: 'Međunarodni razvoj' },
  { name: 'Centar za razvoj poduzetništva', image: 'crp.png', en: 'Entrepreneurship development', bs: 'Razvoj poduzetništva' },
  { name: 'BoWido', image: 'bowido.svg', en: 'Building systems', bs: 'Građevinski sistemi' },
  { name: 'MobitelBA', image: 'mobitelba.png', dark: true, en: 'Consumer electronics', bs: 'Potrošačka elektronika' },
  { name: 'Bonaco Media', image: 'bonaco.png', dark: true, en: 'Media production', bs: 'Medijska produkcija' },
  { name: 'Doc.ba', image: 'doc.svg', dark: true, en: 'Software and GIS', bs: 'Softver i GIS' },
].flatMap(({ name, ...details }) => {
  const partner = REAL_CLIENTS.find((record) => record.name === name);
  return partner ? [{ ...details, name, url: partner.link }] : [];
});

const copy = {
  en: {
    projects: 'Selected projects',
    projectsTitle: 'Software built around real operations.',
    projectLink: 'Visit project',
    sample: 'Sample data',
    partners: 'Partners',
    partnersTitle: 'Organizations we work with.',
  },
  bs: {
    projects: 'Odabrani projekti',
    projectsTitle: 'Softver razvijen za stvarne operacije.',
    projectLink: 'Posjetite projekat',
    sample: 'Primjer podataka',
    partners: 'Partneri',
    partnersTitle: 'Organizacije s kojima sarađujemo.',
  },
};

export function BusinessShowcase({ lang }: { lang: Language }) {
  const text = copy[lang];
  return (
    <>
      <section id="projects" className="home-editorial home-projects" aria-labelledby="home-projects-title">
        <div className="home-container">
          <div className="home-section-heading" data-reveal>
            <p className="home-label">{text.projects}</p>
            <h2 id="home-projects-title">{text.projectsTitle}</h2>
          </div>
          <div className="home-project-list">
            {projects.map((project) => (
              <article className="home-project" key={project.name} data-reveal>
                <div className="home-project-copy">
                  <div className="home-project-brand">
                    {project.wordmark ? (
                      <img src={project.wordmark} alt={project.name} width="200" height="26" loading="lazy" decoding="async" />
                    ) : (
                      <span>{project.name}</span>
                    )}
                    <span className="home-label">{project[lang].category}</span>
                  </div>
                  <h3>{project[lang].title}</h3>
                  <p>{project[lang].description}</p>
                  <p className="home-project-features">{project[lang].features}</p>
                  <a className="home-button home-button-outline" href={project.url} target="_blank" rel="noreferrer" aria-label={`${text.projectLink} · ${project.name}`}>
                    {text.projectLink}<ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
                {project.dashboard ? (
                  <div className="home-project-preview">
                    <header><h4>{project.dashboard[lang].title}</h4><span>{text.sample}</span></header>
                    <dl className="home-preview-metrics">
                      {project.dashboard[lang].labels.map((label, index) => (
                        <div key={label}><dt>{label}</dt><dd>{project.dashboard.metrics[index]}</dd></div>
                      ))}
                    </dl>
                    <p className="home-preview-task">{project.dashboard[lang].task}</p>
                  </div>
                ) : (
                  <DeclarationPreview lang={lang} />
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="portfolio" className="home-editorial home-partners" aria-labelledby="home-partners-title">
        <div className="home-container">
          <div className="home-section-heading" data-reveal>
            <p className="home-label">{text.partners}</p>
            <h2 id="home-partners-title">{text.partnersTitle}</h2>
          </div>
          <ul className="home-partner-grid">
            {partners.map((partner) => (
              <li key={partner.name} data-reveal>
                <a href={partner.url} target="_blank" rel="noreferrer">
                  <span className="home-partner-logo" data-theme={partner.dark ? 'dark' : undefined}>
                    <img src={`/work/${partner.image}`} alt="" loading="lazy" decoding="async" onError={(event) => { event.currentTarget.hidden = true; }} />
                  </span>
                  <span className="home-partner-name">
                    <strong>{partner.name}</strong><small>{partner[lang]}</small>
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
