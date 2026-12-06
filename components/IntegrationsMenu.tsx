import React, { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Network } from 'lucide-react';
import type { Language } from '../types';
import { API_GROUPS } from './homeEnterpriseContent';
import './IntegrationsMenu.css';

const COPY = {
  en: { title: 'Explore integrations', summary: 'Connect your ERP, CMS, and the tools your teams use.', library: 'View the full library', preview: 'Example workflow' },
  bs: { title: 'Istražite integracije', summary: 'Povežite ERP, CMS i alate koje vaš tim koristi.', library: 'Pogledajte sve integracije', preview: 'Primjer radnog procesa' },
};

type Flow = (typeof API_GROUPS)[number]['flows'][number];
type MenuMode = 'closed' | 'hover' | 'expanded';

export function IntegrationsMenu({ lang, label, compact = false, onBrowse, onSelect }: {
  lang: Language;
  label: string;
  compact?: boolean;
  onBrowse: () => void;
  onSelect: (category: string, title: string) => void;
}) {
  const [mode, setMode] = useState<MenuMode>('closed');
  const [preview, setPreview] = useState(API_GROUPS[0].flows[0]);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const open = mode !== 'closed';
  const text = COPY[lang];

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setMode('closed');
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);

  const activate = (category: string, flow: Flow) => {
    setMode('closed');
    onSelect(category, flow.title.en);
  };

  return (
    <div
      ref={root}
      className={`integration-menu ${compact ? 'integration-menu-compact' : ''}`}
      onPointerEnter={(event) => {
        if (!compact && event.pointerType === 'mouse') setMode((current) => current === 'closed' ? 'hover' : current);
      }}
      onPointerLeave={(event) => {
        const focusedInside = document.activeElement !== trigger.current && root.current?.contains(document.activeElement);
        if (event.pointerType === 'mouse' && !focusedInside) {
          setMode((current) => current === 'hover' ? 'closed' : current);
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMode('closed');
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return;
        event.preventDefault();
        event.stopPropagation();
        setMode('closed');
        trigger.current?.focus();
      }}
    >
      <button
        ref={trigger}
        type="button"
        className="integration-menu-trigger"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setMode((current) => current === 'expanded' ? 'closed' : 'expanded')}
      >
        {label}<ChevronDown size={15} aria-hidden="true" />
      </button>
      {open && (
        <section id={panelId} className="integration-menu-panel" aria-label={text.title}>
          <div className="integration-menu-inner">
            <header className="integration-menu-heading">
              <div><h2>{text.title}</h2><p>{text.summary}</p></div>
              <button type="button" onClick={() => { setMode('closed'); onBrowse(); }}>
                {text.library}<ArrowRight size={16} aria-hidden="true" />
              </button>
            </header>
            <div className="integration-menu-groups">
              {API_GROUPS.map((group) => (
                <section key={group.id}>
                  <h3>{group.label[lang]}</h3>
                  <ul>
                    {group.flows.map((flow) => (
                      <li key={flow.title.en}>
                        <button
                          type="button"
                          className="integration-menu-entry"
                          data-preview={preview === flow}
                          onPointerEnter={(event) => { if (event.pointerType === 'mouse') setPreview(flow); }}
                          onFocus={() => setPreview(flow)}
                          onClick={() => activate(group.id, flow)}
                        >
                          <span className="home-platform-logo">
                            {flow.logo ? <img src={`/integration-logos/${flow.logo}`} alt="" width="22" height="22" /> : <Network size={18} aria-hidden="true" />}
                          </span>
                          <span><strong>{typeof flow.brand === 'string' ? flow.brand : flow.brand[lang]}</strong><small>{flow.title[lang]}</small></span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
            <div className="integration-menu-preview">
              <p>{text.preview}</p>
              <div><strong>{preview.title[lang]}</strong><span>{preview.detail[lang]}</span></div>
              <span>{typeof preview.api === 'string' ? preview.api : preview.api[lang]}</span>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
