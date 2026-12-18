import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Download,
  FileText,
  BookOpen,
  Layers,
  ExternalLink,
} from 'lucide-react';
import { SDGS_GOALS } from '../data/sdgsData';

export default function GoalDetailView({ goal, lang, onBack, onSelectGoal }) {
  const [activeTab, setActiveTab] = useState('ringkasan');

  const title = lang === 'id' ? goal.titleId : goal.titleEn;
  const desc = lang === 'id' ? goal.descId : goal.descEn;
  const prevGoal = SDGS_GOALS.find((g) => g.id === goal.id - 1);
  const nextGoal = SDGS_GOALS.find((g) => g.id === goal.id + 1);

  const exportCSV = (ext = 'csv') => {
    const rows = [['Kode Target', 'Target', 'Indikator']];
    goal.targets.forEach((t) => {
      t.indicators.forEach((ind) => {
        rows.push([t.code, t.title, ind]);
      });
    });
    const csv = rows
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sdgs-goal-${goal.slug}-targets.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="goal-detail-page">
      <section
        className="goal-detail-hero"
        style={{
          background: `linear-gradient(135deg, ${goal.color} 0%, color-mix(in srgb, ${goal.color} 55%, #071421) 100%)`,
        }}
      >
        <div className="goal-detail-hero-inner">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px',
              marginBottom: '24px',
            }}
          >
            <button
              type="button"
              onClick={onBack}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 14px',
                borderRadius: '999px',
                background: 'rgba(255,255,255,0.16)',
                border: '1px solid rgba(255,255,255,0.28)',
                color: '#fff',
                fontSize: '12px',
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              <ArrowLeft size={14} />
              <span>Kembali ke 17 Goals</span>
            </button>

            <div className="portal-breadcrumb-pill">
              <span>Beranda</span>
              <span style={{ opacity: 0.5 }}>/</span>
              <span>17 Goals</span>
              <span style={{ opacity: 0.5 }}>/</span>
              <strong style={{ color: '#fff' }}>Goal {goal.id}</strong>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr auto',
              gap: '24px',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ fontSize: '12px', letterSpacing: '0.12em', opacity: 0.85, fontWeight: 600 }}>
                GOAL {goal.id} · PILAR {goal.pillar.toUpperCase()}
              </div>
              <h1 style={{ margin: '8px 0 10px', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 600 }}>
                {title}
              </h1>
              <p style={{ margin: '0 0 20px', fontSize: '15px', maxWidth: '640px', opacity: 0.92 }}>
                {desc}
              </p>
              <button
                type="button"
                onClick={() => setActiveTab('target')}
                style={{
                  padding: '10px 18px',
                  borderRadius: '999px',
                  border: 'none',
                  background: '#ffffff',
                  color: '#0f172a',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Lihat target & indikator
              </button>
            </div>

            <div
              className="goal-cinematic-icon"
              style={{ width: '120px', height: '100px', opacity: 0.95 }}
              aria-hidden="true"
              dangerouslySetInnerHTML={{
                __html: `<svg viewBox="${goal.svgViewBox}" xmlns="http://www.w3.org/2000/svg">${goal.svgMarkup}</svg>`,
              }}
            />
          </div>
        </div>
      </section>

      {/* Quick 1-17 Switcher */}
      <div
        style={{
          background: '#0b1626',
          padding: '10px 32px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          overflowX: 'auto',
        }}
        aria-label="Pilih Goal"
      >
        <div
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)', marginRight: '6px', whiteSpace: 'nowrap' }}>
            Pilih Goal:
          </span>
          {SDGS_GOALS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => onSelectGoal(g)}
              style={{
                minWidth: '32px',
                height: '32px',
                borderRadius: '8px',
                border: g.id === goal.id ? '2px solid #fff' : '1px solid rgba(255,255,255,0.16)',
                background: g.color,
                color: '#fff',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
                opacity: g.id === goal.id ? 1 : 0.72,
              }}
            >
              {g.id}
            </button>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="goal-detail-tabs">
        <div className="goal-detail-tabs-inner" role="tablist" aria-label="Bagian halaman Goal">
          {[
            { id: 'ringkasan', label: 'Ringkasan' },
            { id: 'target', label: 'Target & Indikator' },
            { id: 'dokumen', label: 'Dokumen' },
            { id: 'konten', label: 'Konten Terkait' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className="goal-tab-btn"
              style={{
                borderBottomColor: activeTab === tab.id ? goal.color : 'transparent',
              }}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          padding: '32px',
        }}
      >
        {activeTab === 'ringkasan' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px',
              alignItems: 'start',
            }}
          >
            <div
              style={{
                gridColumn: 'span 2',
                background: '#fff',
                borderRadius: '20px',
                padding: '28px',
                boxShadow: '0 4px 20px rgba(15, 23, 42, 0.05)',
              }}
            >
              <h2 style={{ margin: '0 0 12px', fontSize: '20px', fontWeight: 600 }}>
                Ringkasan Goal {goal.id}
              </h2>
              <p style={{ margin: '0 0 20px', fontSize: '15px', lineHeight: 1.7, color: '#334155' }}>
                {goal.summaryId}
              </p>
              <blockquote
                style={{
                  margin: 0,
                  padding: '18px 22px',
                  borderLeft: `4px solid ${goal.color}`,
                  background: '#f8fafc',
                  borderRadius: '0 14px 14px 0',
                  fontFamily: 'var(--ui-font-serif)',
                  fontStyle: 'italic',
                  fontSize: '17px',
                  lineHeight: 1.6,
                  color: '#1e293b',
                }}
              >
                “{goal.quoteId}”
              </blockquote>
            </div>

            <aside
              style={{
                background: '#fff',
                borderRadius: '20px',
                padding: '24px',
                boxShadow: '0 4px 20px rgba(15, 23, 42, 0.05)',
              }}
            >
              <div style={{ fontSize: '12px', fontWeight: 600, color: '#64748b', textTransform: 'uppercase' }}>
                Pengetahuan terkait Goal {goal.id}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px' }}>
                  <Layers size={16} color={goal.color} />
                  <span>
                    <strong>{goal.targets.length}</strong> target ·{' '}
                    <strong>{goal.targets.reduce((acc, t) => acc + t.indicators.length, 0)}</strong> indikator
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px' }}>
                  <FileText size={16} color={goal.color} />
                  <span>
                    <strong>{goal.documentsCount}</strong> dokumen
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px' }}>
                  <BookOpen size={16} color={goal.color} />
                  <span>
                    <strong>{goal.relatedCount}</strong> konten terkait
                  </span>
                </div>
              </div>
            </aside>
          </div>
        )}

        {activeTab === 'target' && (
          <div
            style={{
              background: '#fff',
              borderRadius: '20px',
              padding: '28px',
              boxShadow: '0 4px 20px rgba(15, 23, 42, 0.05)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px',
                marginBottom: '20px',
              }}
            >
              <div>
                <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 600 }}>
                  Target & Indikator Goal {goal.id}
                </h2>
                <div style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>
                  Pilar Pembangunan: <strong>{goal.pillar}</strong>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  onClick={() => exportCSV('csv')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    border: '1px solid #cbd5e1',
                    background: '#fff',
                    fontSize: '12px',
                    fontWeight: 500,
                    cursor: 'pointer',
                  }}
                >
                  <Download size={14} /> CSV
                </button>
                <button
                  type="button"
                  onClick={() => exportCSV('xls')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    border: '1px solid #cbd5e1',
                    background: '#fff',
                    fontSize: '12px',
                    fontWeight: 500,
                    cursor: 'pointer',
                  }}
                >
                  <Download size={14} /> Excel
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    border: '1px solid #cbd5e1',
                    background: '#fff',
                    fontSize: '12px',
                    fontWeight: 500,
                    cursor: 'pointer',
                  }}
                >
                  <Download size={14} /> PDF
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {goal.targets.map((t) => (
                <div
                  key={t.code}
                  style={{
                    padding: '18px',
                    borderRadius: '14px',
                    border: '1px solid #e2e8f0',
                    background: '#f8fafc',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <span
                      style={{
                        padding: '3px 10px',
                        borderRadius: '999px',
                        background: goal.color,
                        color: '#fff',
                        fontSize: '12px',
                        fontWeight: 600,
                      }}
                    >
                      Target {t.code}
                    </span>
                    <span style={{ fontSize: '12px', color: '#64748b' }}>
                      {t.indicators.length} indikator
                    </span>
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: 600, marginBottom: '10px' }}>
                    {t.title}
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '18px', color: '#475569', fontSize: '13px' }}>
                    {t.indicators.map((ind) => (
                      <li key={ind} style={{ marginBottom: '4px' }}>
                        {ind}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'dokumen' && (
          <div
            style={{
              background: '#fff',
              borderRadius: '20px',
              padding: '28px',
              boxShadow: '0 4px 20px rgba(15, 23, 42, 0.05)',
            }}
          >
            <h2 style={{ margin: '0 0 16px', fontSize: '20px', fontWeight: 600 }}>
              Dokumen & Publikasi Terkait Goal {goal.id}
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
              {[
                `Metadata Indikator TPB/SDGs Pilar ${goal.pillar} — Edisi II`,
                `Voluntary National Review (VNR) Indonesia: Capaian Goal ${goal.id}`,
                `Pedoman Teknis Penyusunan RAD TPB/SDGs Goal ${goal.id}`,
              ].map((docTitle) => (
                <a
                  key={docTitle}
                  href={`https://sdgs.bappenas.go.id/17-goals/${goal.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    padding: '16px',
                    borderRadius: '14px',
                    border: '1px solid #e2e8f0',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '10px',
                    alignItems: 'center',
                  }}
                >
                  <span style={{ fontSize: '13px', fontWeight: 500 }}>{docTitle}</span>
                  <ExternalLink size={15} color="#64748b" style={{ flexShrink: 0 }} />
                </a>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'konten' && (
          <div
            style={{
              background: '#fff',
              borderRadius: '20px',
              padding: '28px',
              boxShadow: '0 4px 20px rgba(15, 23, 42, 0.05)',
            }}
          >
            <h2 style={{ margin: '0 0 16px', fontSize: '20px', fontWeight: 600 }}>
              Konten Terkait & Praktik Baik
            </h2>
            <p style={{ fontSize: '14px', color: '#475569', margin: 0 }}>
              Terdapat <strong>{goal.relatedCount}</strong> artikel, berita, dan praktik baik yang
              terhubung dengan Goal {goal.id}: {title} pada portal resmi SDGs Knowledge Hub.
            </p>
          </div>
        )}

        {/* Prev / Next Goal */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: '16px',
            marginTop: '32px',
            flexWrap: 'wrap',
          }}
        >
          {prevGoal ? (
            <button
              type="button"
              onClick={() => onSelectGoal(prevGoal)}
              style={{
                flex: '1 1 240px',
                padding: '18px 20px',
                borderRadius: '16px',
                border: '1px solid #e2e8f0',
                background: '#fff',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>
                ← GOAL SEBELUMNYA
              </div>
              <div style={{ fontSize: '15px', fontWeight: 600, marginTop: '4px' }}>
                Goal {prevGoal.id}: {prevGoal.titleId}
              </div>
            </button>
          ) : (
            <div />
          )}

          {nextGoal && (
            <button
              type="button"
              onClick={() => onSelectGoal(nextGoal)}
              style={{
                flex: '1 1 240px',
                padding: '18px 20px',
                borderRadius: '16px',
                border: '1px solid #e2e8f0',
                background: '#fff',
                textAlign: 'right',
                cursor: 'pointer',
              }}
            >
              <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>
                GOAL BERIKUTNYA →
              </div>
              <div style={{ fontSize: '15px', fontWeight: 600, marginTop: '4px' }}>
                Goal {nextGoal.id}: {nextGoal.titleId}
              </div>
            </button>
          )}
        </div>
      </main>

      <footer className="portal-footer">
        <div
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '32px',
            paddingBottom: '32px',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <div>
            <strong style={{ fontSize: '16px', color: '#fff' }}>SDGs Knowledge Hub</strong>
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>
              Portal pengetahuan, data indikator, dan kolaborasi multipihak Tujuan Pembangunan
              Berkelanjutan Indonesia — Kementerian PPN/Bappenas.
            </p>
          </div>
          <div>
            <strong style={{ fontSize: '13px', color: '#fff' }}>Jelajahi</strong>
            <ul style={{ listStyle: 'none', padding: 0, margin: '10px 0 0', fontSize: '13px', lineHeight: 2 }}>
              <li><button type="button" onClick={onBack} style={{ background: 'none', border: 'none', color: 'inherit', padding: 0, cursor: 'pointer' }}>17 Goals</button></li>
              <li><a href="https://sdgs.bappenas.go.id/metadata-sdgs" target="_blank" rel="noreferrer">Metadata Indikator</a></li>
              <li><a href="https://sdgs.bappenas.go.id/dokumen-publikasi" target="_blank" rel="noreferrer">Dokumen & Publikasi</a></li>
            </ul>
          </div>
          <div>
            <strong style={{ fontSize: '13px', color: '#fff' }}>Ekosistem SDGs & Hubungi Kami</strong>
            <ul style={{ listStyle: 'none', padding: 0, margin: '10px 0 0', fontSize: '13px', lineHeight: 2 }}>
              <li><a href="https://sdgs.bappenas.go.id/dashboard" target="_blank" rel="noreferrer">SDG Dashboard Analitik</a></li>
              <li><a href="https://sdgs.bappenas.go.id/ekosistem/sdg-academy" target="_blank" rel="noreferrer">SDG Academy Indonesia</a></li>
              <li>Sekretariat Nasional SDGs · Jl. Taman Suropati No. 2, Jakarta</li>
            </ul>
          </div>
        </div>
        <div style={{ maxWidth: '1240px', margin: '20px auto 0', fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>
          © 2026 Sekretariat Nasional SDGs · Kementerian PPN/Bappenas
        </div>
      </footer>
    </div>
  );
}
