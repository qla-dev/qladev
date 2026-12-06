import React from 'react';
import { BarChart3, Check, Radio, RotateCcw, Table2 } from 'lucide-react';
import type { Language } from '../types';
import { CHAT_SCENARIOS, TRACKING_EVENTS, type ChatEmbedKind, type ChatScenarioId } from './homeAgentScenarios';
import { SCENARIOS } from './homeWorkflows';

const COPY = {
  en: { records: 'Source records', chart: 'Sample figures', tracking: 'Simulated tracking', restart: 'Replay tracking' },
  bs: { records: 'Izvorni zapisi', chart: 'Ogledni podaci', tracking: 'Simulirano praćenje', restart: 'Ponovi praćenje' },
};

export function HomeChatEmbed({ kind, id, lang, trackingStep, onReplay }: {
  kind: ChatEmbedKind;
  id: ChatScenarioId;
  lang: Language;
  trackingStep: number;
  onReplay: () => void;
}) {
  const text = COPY[lang];
  const chart = CHAT_SCENARIOS.find((entry) => entry.id === id)?.samples;

  if (kind === 'tracker') {
    const event = TRACKING_EVENTS[trackingStep];
    const finished = trackingStep === TRACKING_EVENTS.length - 1;
    return (
      <div className="home-chat-embed home-chat-tracker">
        <header><Radio size={15} aria-hidden="true" /><strong>{text.tracking}</strong><code>{SCENARIOS.service.writeback.id}</code></header>
        <div className="home-chat-tracker-status" role="status">
          {finished ? <Check size={16} aria-hidden="true" /> : <i aria-hidden="true" />}
          <div><strong>{event.title[lang]}</strong><small>{event.detail[lang]}</small></div>
        </div>
        <div className="home-chat-tracker-footer">
          <progress value={trackingStep + 1} max={TRACKING_EVENTS.length} aria-label={text.tracking} />
          <button type="button" onClick={onReplay} aria-label={text.restart} title={text.restart}><RotateCcw size={15} aria-hidden="true" /></button>
        </div>
      </div>
    );
  }

  if (kind === 'chart' && chart) {
    const max = Math.max(...chart.bars.map(({ value }) => value));
    return (
      <div className="home-chat-embed home-chat-chart">
        <header><BarChart3 size={15} aria-hidden="true" /><strong>{chart.title[lang]}</strong><small>{text.chart}</small></header>
        <dl>
          {chart.bars.map(({ label, value }) => (
            <div key={label.en}>
              <dt>{label[lang]}</dt>
              <dd><span aria-hidden="true" className="home-chat-bar"><i style={{ width: `${(value / max) * 100}%` }} /></span><strong>{value} {chart.unit[lang]}</strong></dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }

  return (
    <div className="home-chat-embed">
      <header><Table2 size={15} aria-hidden="true" /><strong>{text.records}</strong></header>
      <table className="home-chat-records">
        <caption className="sr-only">{text.records}</caption>
        <tbody>
          {SCENARIOS[id].records.map(({ source, value }) => (
            <tr key={source.en}><th scope="row">{source[lang]}</th><td>{value[lang]}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
