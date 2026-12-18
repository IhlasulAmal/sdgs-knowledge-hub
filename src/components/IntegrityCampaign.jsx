import React from 'react';
import { ShieldCheck, ArrowUpRight } from 'lucide-react';
import { INTEGRITY_LINKS } from '../data/navigationData';

export default function IntegrityCampaign() {
  return (
    <aside
      className="integrity-campaign integrity-campaign--footer"
      aria-label="Kampanye Integritas"
    >
      <div className="integrity-campaign__inner">
        <div className="integrity-campaign__mark" aria-hidden="true">
          <ShieldCheck size={22} />
        </div>

        <div className="integrity-campaign__copy">
          <span className="integrity-campaign__eyebrow">KAMPANYE INTEGRITAS</span>
          <h2>Jaga Integritas. Jaga Kepercayaan Publik.</h2>
          <p>
            Kementerian PPN/Bappenas berkomitmen menolak suap, gratifikasi, dan
            benturan kepentingan.
          </p>
        </div>

        <div className="integrity-campaign__actions">
          {INTEGRITY_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="integrity-action-link"
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                <span className="integrity-action-badge">{item.short}</span>
                <span
                  style={{
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.label}
                </span>
              </span>
              <ArrowUpRight size={14} style={{ flexShrink: 0, opacity: 0.75 }} />
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
