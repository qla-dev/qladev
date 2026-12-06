import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Bot, CheckCircle2, ClipboardCheck, Database, Factory,
  LayoutDashboard, Link2, MessageSquare, Package, ReceiptText, RotateCcw, Workflow, Wrench,
} from 'lucide-react';
import type { Language } from '../types';
import { HOME_COPY as copy, SCENARIO_GROUPS, type Scenario } from './homeWorkflows';
import { BusinessShowcase } from './BusinessShowcase';
import { EnterpriseDelivery, IntegrationLibrary } from './EnterpriseSections';
import { HomeAgentChat } from './HomeAgentChat';
import { HomeDataPipeline } from './HomeDataPipeline';
import './HomeExperience.css';

const GROUP_ICONS = [Factory, Package, ReceiptText, Wrench];
const CAPABILITY_ICONS = [Link2, Workflow, ClipboardCheck];
type ScenarioGroup = (typeof SCENARIO_GROUPS)[number];
type DemoStage = 'ready' | 'reviewing' | 'updated';

function ScenarioWorkspace({ scenario, lang }: { scenario: Scenario; lang: Language }) {
  const [stage, setStage] = useState<DemoStage>('ready');
  const outcomeRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (stage === 'updated') outcomeRef.current?.focus({ preventScroll: true });
  }, [stage]);

  return (
    <div className="home-workspace home-slide-in">
      <header className="home-workspace-header" data-reveal>
        <div>
          <p className="home-label">{scenario.business[lang]}</p>
          <h4>{scenario.title[lang]}</h4>
          <p>{scenario.brief[lang]}</p>
        </div>
        <span className="home-status" data-stage={stage} role="status">
          <i aria-hidden="true" />{copy[stage][lang]}
        </span>
      </header>

      <div className="home-workspace-grid">
        <div className="home-record-panel" data-reveal="from-left">
          <h5><Database size={16} aria-hidden="true" />{copy.records[lang]}</h5>
          <dl className="home-records">
            {scenario.records.map(({ source, value }) => (
              <div key={source.en}>
                <dt>{source[lang]}</dt>
                <dd>{value[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="home-conversation" data-reveal="from-right">
          <h5><MessageSquare size={16} aria-hidden="true" />{copy.conversation[lang]}</h5>
          <div className="home-thread">
            <p className="home-prompt">{scenario.question[lang]}</p>
            {stage !== 'ready' && (
              <div className="home-answer home-slide-in">
                <Bot size={18} aria-hidden="true" />
                <p>{scenario.finding[lang]}</p>
              </div>
            )}
            <button
              type="button"
              className="home-button home-button-outline"
              onClick={() => setStage(stage === 'ready' ? 'reviewing' : 'ready')}
            >
              {stage === 'ready' ? <ArrowRight size={16} /> : <RotateCcw size={14} />}
              {stage === 'ready' ? copy.ask[lang] : copy.reset[lang]}
            </button>
          </div>
        </div>
      </div>

      <div className="home-dashboard" data-stage={stage} data-reveal>
        <div className="home-dashboard-detail">
          <h5>{stage === 'updated' ? <CheckCircle2 size={17} /> : <LayoutDashboard size={17} />}{copy.dashboard[lang]}</h5>
          {stage === 'ready' && <p>{copy.idleDashboard[lang]}</p>}
          {stage === 'reviewing' && (
            <div className="home-slide-in">
              <strong>{scenario.decision[lang]}</strong>
              <p>{scenario.requirement[lang]}</p>
            </div>
          )}
          {stage === 'updated' && <p ref={outcomeRef} tabIndex={-1} className="home-outcome home-slide-in">{scenario.output[lang]}</p>}
        </div>
        {stage === 'reviewing' && (
          <button type="button" className="home-button home-button-primary" onClick={() => setStage('updated')}>
            {scenario.approval[lang]}<ArrowRight size={16} aria-hidden="true" />
          </button>
        )}
        {stage === 'updated' && (
          <dl className="home-writeback home-slide-in">
            <dt>{copy.updatedRecord[lang]}</dt>
            <dd><code>{scenario.writeback.id}</code><span>{scenario.writeback.status[lang]}</span></dd>
          </dl>
        )}
      </div>
    </div>
  );
}

function ScenarioSection({ group, lang, index }: { group: ScenarioGroup; lang: Language; index: number }) {
  const [selection, setSelection] = useState(0);
  const scenario = group.examples[selection];
  const Icon = GROUP_ICONS[index];
  const workspaceId = `${group.id}-workspace`;

  return (
    <section className="home-scenario" id={group.id} aria-labelledby={`${group.id}-title`}>
      <div className="home-scenario-index" data-reveal>
        <h3 id={`${group.id}-title`}><Icon size={24} aria-hidden="true" />{group.title[lang]}</h3>
        <p>{group.description[lang]}</p>
      </div>
      <div className="home-scenario-picker" role="group" aria-labelledby={`${group.id}-title`} data-reveal>
        {group.examples.map((item, itemIndex) => (
          <button
            type="button"
            key={item.id}
            aria-pressed={selection === itemIndex}
            aria-controls={workspaceId}
            onClick={() => setSelection(itemIndex)}
          >
            <span>{item.title[lang]}</span><ArrowRight size={15} aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="home-workspace-wrap" id={workspaceId}>
        <ScenarioWorkspace key={scenario.id} scenario={scenario} lang={lang} />
      </div>
    </section>
  );
}

export function HomeExperience({ lang, onContact, integrationCategory, integrationFlow, onSelectIntegrationCategory }: {
  lang: Language;
  onContact: () => void;
  integrationCategory: string;
  integrationFlow?: string;
  onSelectIntegrationCategory: (category: string) => void;
}) {
  const pageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const page = pageRef.current?.closest('main');
    if (!page || !('IntersectionObserver' in window)) return;

    const reveal = (element: Element, animate: boolean) => {
      element.setAttribute('data-revealed', animate ? 'animated' : 'immediate');
      observer.unobserve(element);
    };

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) reveal(entry.target, true);
      }
    }, { rootMargin: '0px 0px -13% 0px' });

    const candidate = '[data-reveal]:not([data-revealed])';
    const observe = (root: Element) => {
      if (root.matches(candidate)) observer.observe(root);
      root.querySelectorAll(candidate).forEach((element) => observer.observe(element));
    };
    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node instanceof Element) observe(node);
        }
        for (const node of record.removedNodes) {
          if (!(node instanceof Element) || page.contains(node)) continue;
          if (node.matches(candidate)) observer.unobserve(node);
          node.querySelectorAll(candidate).forEach((element) => observer.unobserve(element));
        }
      }
    });
    const revealFocused = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      const element = event.target.closest(candidate);
      if (element && page.contains(element)) reveal(element, false);
    };

    page.setAttribute('data-scroll-reveals', '');
    observe(page);
    mutations.observe(page, { childList: true, subtree: true });
    page.addEventListener('focusin', revealFocused);

    return () => {
      page.removeAttribute('data-scroll-reveals');
      page.removeEventListener('focusin', revealFocused);
      mutations.disconnect();
      observer.disconnect();
    };
  }, []);

  return (
    <div className="home-experience" ref={pageRef}>
      <section id="hero" className="home-hero" aria-labelledby="home-headline">
        <div className="home-container home-hero-inner">
          <div className="home-hero-copy home-hero-enter">
            <p className="home-label">{copy.eyebrow[lang]}</p>
            <h1 id="home-headline">
              AI {copy.headline[lang]}{' '}
              <span className="home-headline-detail">
                {copy.headlineDetail[lang]} <span className="home-headline-accent">{copy.headlineAccent[lang]}</span>
              </span>
            </h1>
            <p className="home-hero-description">{copy.intro[lang]}</p>
            <div className="home-hero-actions">
              <button type="button" className="home-button home-button-primary" onClick={onContact}>
                {copy.primary[lang]}<ArrowUpRight size={17} aria-hidden="true" />
              </button>
              <a className="home-button home-button-link" href="#home-agent-message">
                {copy.openDemo[lang]}<ArrowDown size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
          <HomeAgentChat lang={lang} onBrowse={onSelectIntegrationCategory} />
        </div>
        <nav className="home-container home-group-nav" aria-label={copy.scenarios[lang]} data-reveal>
          {SCENARIO_GROUPS.map((group, index) => {
            const Icon = GROUP_ICONS[index];
            return (
              <a key={group.id} href={`#${group.id}`}>
                <Icon size={20} aria-hidden="true" />
                <span><strong>{group.title[lang]}</strong><small>{group.examples.length} {copy.examples[lang]}</small></span>
                <ArrowDown size={15} aria-hidden="true" />
              </a>
            );
          })}
        </nav>
      </section>

      <IntegrationLibrary lang={lang} category={integrationCategory} selectedFlow={integrationFlow} onSelect={onSelectIntegrationCategory} />

      <HomeDataPipeline lang={lang} />

      <section id="workflows" className="home-workflows" aria-labelledby="home-workflows-title">
        <div className="home-container">
          <div className="home-section-heading" data-reveal>
            <p className="home-label">{copy.scenarios[lang]}</p>
            <h2 id="home-workflows-title">{copy.scenarioTitle[lang]}</h2>
            <p>{copy.scenarioIntro[lang]}</p>
          </div>
          {SCENARIO_GROUPS.map((group, index) => <ScenarioSection key={group.id} group={group} index={index} lang={lang} />)}
        </div>
      </section>

      <BusinessShowcase lang={lang} />

      <section id="services" className="home-integrations" aria-labelledby="home-integrations-title">
        <div className="home-container">
          <div className="home-section-heading" data-reveal>
            <p className="home-label">{copy.integrations[lang]}</p>
            <h2 id="home-integrations-title">{copy.integrationTitle[lang]}</h2>
            <p>{copy.integrationIntro[lang]}</p>
          </div>
          <div className="home-capabilities">
            {copy.capabilities.map(({ title, detail }, index) => {
              const Icon = CAPABILITY_ICONS[index];
              return (
                <article key={title.en} data-reveal>
                  <span className="home-feature-icon"><Icon size={21} aria-hidden="true" /></span>
                  <h3>{title[lang]}</h3>
                  <p>{detail[lang]}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <EnterpriseDelivery lang={lang} onContact={onContact} />
    </div>
  );
}
