import React, { useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, ClipboardCheck, Network, RotateCcw, ShieldCheck } from 'lucide-react';
import type { Language } from '../types';
import { API_GROUPS, ENTERPRISE_COPY as copy } from './homeEnterpriseContent';
import { HOME_COPY } from './homeWorkflows';

const CONTROL_ICONS = [ShieldCheck, ClipboardCheck, RotateCcw];

export function IntegrationLibrary({ lang, category, selectedFlow, onSelect }: {
  lang: Language;
  category: string;
  selectedFlow?: string;
  onSelect: (id: string) => void;
}) {
  const group = API_GROUPS.find((item) => item.id === category) ?? API_GROUPS[0];
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (selectedFlow) heading.current?.focus({ preventScroll: true });
  }, [selectedFlow]);

  return (
    <section id="api-integrations" className="home-editorial home-library" aria-labelledby="home-library-title">
      <div className="home-container">
        <div className="home-section-heading" data-reveal>
          <p className="home-label">{copy.catalogLabel[lang]}</p>
          <h2 id="home-library-title" ref={heading} tabIndex={-1}>{copy.catalogTitle[lang]}</h2>
          <p>{copy.catalogIntro[lang]}</p>
        </div>
        <div className="home-filter" role="group" aria-label={copy.catalogFilter[lang]} data-reveal>
          {API_GROUPS.map((item) => (
            <button type="button" key={item.id} aria-pressed={group.id === item.id} aria-controls="home-api-results" onClick={() => onSelect(item.id)}>
              {item.label[lang]}
            </button>
          ))}
        </div>
        <div id="home-api-results" aria-live="polite">
          <ul className="home-api-list home-slide-in" key={group.id} aria-label={group.label[lang]}>
            {group.flows.map(({ brand, logo, api, title, detail }) => (
              <li key={title.en} data-reveal data-selected={selectedFlow === title.en ? 'true' : undefined}>
                <div className="home-api-platform">
                  <span className="home-platform-logo">
                    {logo ? <img src={`/integration-logos/${logo}`} alt="" width="22" height="22" loading="lazy" /> : <Network size={19} aria-hidden="true" />}
                  </span>
                  <div><strong>{typeof brand === 'string' ? brand : brand[lang]}</strong><small>{typeof api === 'string' ? api : api[lang]}</small></div>
                </div>
                <div className="home-api-description"><h3>{title[lang]}</h3><p>{detail[lang]}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function EnterpriseDelivery({ lang, onContact }: { lang: Language; onContact: () => void }) {
  return (
    <>
      <section id="controls" className="home-editorial home-controls" aria-labelledby="home-controls-title">
        <div className="home-container home-editorial-split">
          <div className="home-section-heading" data-reveal>
            <p className="home-label">{copy.controlsLabel[lang]}</p>
            <h2 id="home-controls-title">{copy.controlsTitle[lang]}</h2>
            <p>{copy.controlsIntro[lang]}</p>
          </div>
          <div className="home-control-list">
            {copy.controls.map(({ title, detail }, index) => {
              const Icon = CONTROL_ICONS[index];
              return (
                <article key={title.en} data-reveal>
                  <Icon size={25} aria-hidden="true" />
                  <div><h3>{title[lang]}</h3><p>{detail[lang]}</p></div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="delivery" className="home-editorial home-delivery" aria-labelledby="home-delivery-title">
        <div className="home-container">
          <div className="home-section-heading" data-reveal>
            <p className="home-label">{copy.deliveryLabel[lang]}</p>
            <h2 id="home-delivery-title">{copy.deliveryTitle[lang]}</h2>
          </div>
          <ol className="home-delivery-steps">
            {copy.delivery.map(({ title, detail, output }, index) => (
              <li key={title.en} data-reveal>
                <span className="home-delivery-step">{index + 1}</span>
                <h3>{title[lang]}</h3>
                <p>{detail[lang]}</p>
                <span className="home-delivery-output"><ArrowRight size={15} aria-hidden="true" />{output[lang]}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="integration-faq" className="home-editorial home-faq" aria-labelledby="home-faq-title">
        <div className="home-container home-editorial-split">
          <div className="home-section-heading" data-reveal>
            <h2 id="home-faq-title">{copy.faqTitle[lang]}</h2>
            <button type="button" className="home-button home-button-primary" onClick={onContact}>
              {HOME_COPY.primary[lang]}<ArrowUpRight size={17} aria-hidden="true" />
            </button>
          </div>
          <div className="home-faq-list">
            {copy.questions.map(({ question, answer }) => (
              <details key={question.en} data-reveal>
                <summary>{question[lang]}<ChevronDown size={18} aria-hidden="true" /></summary>
                <p>{answer[lang]}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
