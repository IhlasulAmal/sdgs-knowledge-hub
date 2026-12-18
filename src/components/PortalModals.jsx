import React, { useMemo, useState, useEffect } from 'react';
import {
  X,
  Search,
  ArrowUpRight,
  Send,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { SDGS_GOALS } from '../data/sdgsData';
import {
  ASSISTANT_PROMPTS,
  NAV_MENUS,
  PLATFORM_ECOSYSTEM,
} from '../data/navigationData';

export function GlobalSearchModal({ open, initialQuery = '', onClose, onSelectGoal }) {
  const [query, setQuery] = useState(initialQuery);
  const [tab, setTab] = useState('Semua');

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const goalHits = SDGS_GOALS.filter(
      (g) =>
        !q ||
        g.titleId.toLowerCase().includes(q) ||
        g.titleEn.toLowerCase().includes(q) ||
        g.descId.toLowerCase().includes(q) ||
        `goal ${g.id}`.includes(q)
    ).map((g) => ({
      type: '17 Goals',
      title: `Goal ${g.id}: ${g.titleId}`,
      desc: g.descId,
      color: g.color,
      goal: g,
    }));

    const targetHits = [];
    SDGS_GOALS.forEach((g) => {
      g.targets.forEach((t) => {
        if (
          !q ||
          t.code.toLowerCase().includes(q) ||
          t.title.toLowerCase().includes(q) ||
          t.indicators.some((ind) => ind.toLowerCase().includes(q))
        ) {
          targetHits.push({
            type: 'Metadata',
            title: `Target ${t.code} (Goal ${g.id})`,
            desc: t.title,
            color: g.color,
            goal: g,
          });
        }
      });
    });

    const combined = [...goalHits, ...targetHits];
    if (tab === 'Semua') return combined.slice(0, 14);
    return combined.filter((r) => r.type === tab).slice(0, 14);
  }, [query, tab]);

  if (!open) return null;

  return (
    <div className="portal-modal-backdrop" onClick={onClose}>
      <div
        className="portal-modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Pencarian global"
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            paddingBottom: '16px',
            borderBottom: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          <Search size={18} style={{ color: 'rgba(255,255,255,0.72)' }} />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari Goal, target, indikator, atau pengetahuan SDGs..."
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#fff',
              fontSize: '15px',
            }}
          />
          <button type="button" className="portal-icon-btn" onClick={onClose} aria-label="Tutup">
            <X size={18} />
          </button>
        </div>

        <div style={{ display: 'flex', gap: '8px', margin: '14px 0', flexWrap: 'wrap' }}>
          {['Semua', '17 Goals', 'Metadata'].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTab(item)}
              style={{
                padding: '6px 14px',
                borderRadius: '999px',
                border: tab === item ? '1px solid rgba(255,255,255,0.22)' : '1px solid transparent',
                background: tab === item ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.05)',
                color: tab === item ? '#fff' : 'rgba(255,255,255,0.6)',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              {item}
            </button>
          ))}
        </div>

        <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.1em', color: 'rgba(255,255,255,0.5)', marginBottom: '10px', textTransform: 'uppercase' }}>
          {query.trim() ? 'Hasil Pencarian' : 'Akses cepat'}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {results.length === 0 ? (
            <div style={{ padding: '24px', textAlign: 'center', opacity: 0.65, fontSize: '13px' }}>
              Tidak ditemukan hasil untuk "{query}".
            </div>
          ) : (
            results.map((item, i) => (
              <button
                key={`${item.title}-${i}`}
                type="button"
                onClick={() => {
                  onSelectGoal(item.goal);
                  onClose();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '12px 14px',
                  borderRadius: '14px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: '#fff',
                  textAlign: 'left',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span
                    style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '999px',
                      background: item.color,
                      flexShrink: 0,
                    }}
                  />
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 600 }}>{item.title}</div>
                    <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.65)' }}>
                      {item.desc}
                    </div>
                  </div>
                </div>
                <span
                  style={{
                    fontSize: '11px',
                    padding: '3px 8px',
                    borderRadius: '999px',
                    background: 'rgba(255,255,255,0.09)',
                  }}
                >
                  {item.type}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* WHITE PLATFORM SDGs DRAWER (#fff with dark #14243a text) */
export function PlatformEcosystemModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="platform-drawer-backdrop" onClick={onClose}>
      <div
        className="platform-drawer"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Ekosistem Platform SDGs"
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            paddingBottom: '18px',
            borderBottom: '1px solid rgba(20, 36, 58, 0.12)',
            marginBottom: '20px',
          }}
        >
          <div>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.12em',
                color: '#75859a',
                textTransform: 'uppercase',
              }}
            >
              PLATFORM SDGs
            </span>
            <h2 style={{ margin: '4px 0 6px', fontSize: '20px', fontWeight: 600, color: '#14243a' }}>
              Ekosistem Platform SDGs
            </h2>
            <p style={{ margin: 0, fontSize: '13px', color: '#475b73', lineHeight: 1.5 }}>
              Seluruh aplikasi, layanan, dan kanal digital SDGs Indonesia dalam satu akses.
            </p>
          </div>
          <button
            type="button"
            className="platform-drawer-close"
            onClick={onClose}
            aria-label="Tutup"
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {PLATFORM_ECOSYSTEM.map((group) => (
            <div key={group.category}>
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: '#75859a',
                  marginBottom: '10px',
                }}
              >
                {group.category}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {group.items.map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="platform-drawer-item"
                  >
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: '#14243a' }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: '12px', color: '#475b73', marginTop: '3px', lineHeight: 1.45 }}>
                        {item.desc}
                      </div>
                    </div>
                    <ArrowUpRight size={15} color="#1e64a6" style={{ flexShrink: 0, marginTop: '2px' }} />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AssistantModal({ open, onClose, onSelectGoal }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Halo! Saya Asisten SDGs Knowledge Hub. Tanyakan tentang 17 Tujuan, target & indikator, atau praktik baik pembangunan berkelanjutan.',
    },
  ]);
  const [input, setInput] = useState('');

  if (!open) return null;

  const replyFor = (text) => {
    const q = text.toLowerCase();
    const matchedGoal = SDGS_GOALS.find(
      (g) =>
        q.includes(`goal ${g.id}`) ||
        q.includes(g.titleId.toLowerCase()) ||
        q.includes(g.titleEn.toLowerCase())
    );
    if (matchedGoal) {
      return {
        role: 'assistant',
        text: `Goal ${matchedGoal.id} (${matchedGoal.titleId}): ${matchedGoal.summaryId} Saat ini terdapat ${matchedGoal.targets.length} target utama dan ${matchedGoal.documentsCount} dokumen terkait.`,
        goal: matchedGoal,
      };
    }
    if (q.includes('praktik baik')) {
      return {
        role: 'assistant',
        text: 'Anda dapat menelusuri repositori praktik baik melalui platform SDG Good Practices di drawer Platform SDGs atau menu Aksi → Aksi Nyata pada header.',
      };
    }
    if (q.includes('indikator') || q.includes('target')) {
      return {
        role: 'assistant',
        text: 'Klik kartu Goal mana saja pada carousel untuk membuka tab "Target & Indikator" beserta fitur ekspor CSV, Excel, dan PDF.',
      };
    }
    return {
      role: 'assistant',
      text: 'Untuk informasi lebih spesifik, coba sebutkan nomor Goal (misalnya "Goal 4" atau "Pendidikan Berkualitas") atau gunakan Pencarian Global.',
    };
  };

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }, replyFor(trimmed)]);
    setInput('');
  };

  return (
    <div className="platform-drawer-backdrop" onClick={onClose}>
      <div
        className="assistant-drawer"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Asisten SDGs"
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '18px 20px',
            background: 'rgba(255,255,255,0.025)',
            borderBottom: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Sparkles size={18} color="#b4dcff" />
            <div>
              <div style={{ fontSize: '15px', fontWeight: 600, color: '#f4f7fb' }}>Asisten SDGs</div>
              <div style={{ fontSize: '11px', color: '#abb9c9' }}>
                Berbasis data Knowledge Hub
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              type="button"
              className="portal-icon-btn"
              style={{ width: '36px', height: '36px', border: '1px solid rgba(255,255,255,0.15)' }}
              title="Percakapan baru"
              onClick={() =>
                setMessages([
                  {
                    role: 'assistant',
                    text: 'Percakapan baru dimulai. Silakan tanyakan tentang 17 Goals SDGs.',
                  },
                ])
              }
            >
              <RotateCcw size={15} />
            </button>
            <button
              type="button"
              className="portal-icon-btn"
              style={{ width: '36px', height: '36px', border: '1px solid rgba(255,255,255,0.15)' }}
              onClick={onClose}
              aria-label="Tutup"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            padding: '18px 20px',
            overflowY: 'auto',
          }}
        >
          {messages.map((m, i) => (
            <div
              key={i}
              style={{
                alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '85%',
                padding: '10px 14px',
                borderRadius: '14px',
                background: m.role === 'user' ? '#1e64a6' : 'rgba(255,255,255,0.08)',
                fontSize: '13px',
                lineHeight: 1.5,
              }}
            >
              <div>{m.text}</div>
              {m.goal && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectGoal(m.goal);
                    onClose();
                  }}
                  style={{
                    marginTop: '8px',
                    padding: '6px 12px',
                    borderRadius: '999px',
                    border: 'none',
                    background: m.goal.color,
                    color: '#fff',
                    fontSize: '11px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Buka Goal {m.goal.id} →
                </button>
              )}
            </div>
          ))}
        </div>

        <div style={{ padding: '14px 20px 20px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
            {ASSISTANT_PROMPTS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => sendMessage(p)}
                style={{
                  padding: '6px 10px',
                  borderRadius: '999px',
                  border: '1px solid rgba(255,255,255,0.16)',
                  background: 'rgba(255,255,255,0.05)',
                  color: 'rgba(255,255,255,0.85)',
                  fontSize: '11px',
                  cursor: 'pointer',
                }}
              >
                {p}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            style={{
              display: 'flex',
              gap: '8px',
              background: 'rgba(255,255,255,0.07)',
              borderRadius: '14px',
              padding: '6px 8px 6px 14px',
              border: '1px solid rgba(255,255,255,0.14)',
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tulis pertanyaan Anda..."
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: '#fff',
                fontSize: '13px',
              }}
            />
            <button
              type="submit"
              className="portal-icon-btn"
              style={{ width: '36px', height: '36px', background: '#1e64a6', color: '#fff' }}
              aria-label="Kirim"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export function MobileMenuDrawer({ open, onClose, lang, onChangeLang, onNavigateHome }) {
  if (!open) return null;

  return (
    <div className="mobile-sheet-backdrop" onClick={onClose}>
      <div
        className="mobile-sheet"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Menu Knowledge Hub"
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: '14px',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            marginBottom: '16px',
          }}
        >
          <span style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', color: 'rgba(255,255,255,0.56)' }}>
            MENU KNOWLEDGE HUB
          </span>
          <button type="button" className="portal-icon-btn" style={{ width: '36px', height: '36px' }} onClick={onClose} aria-label="Tutup">
            <X size={18} />
          </button>
        </div>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '18px' }}>
          <button
            type="button"
            className="portal-lang-btn"
            aria-pressed={lang === 'id'}
            onClick={() => onChangeLang('id')}
            style={{ border: '1px solid rgba(255,255,255,0.18)' }}
          >
            Bahasa Indonesia
          </button>
          <button
            type="button"
            className="portal-lang-btn"
            aria-pressed={lang === 'en'}
            onClick={() => onChangeLang('en')}
            style={{ border: '1px solid rgba(255,255,255,0.18)' }}
          >
            English
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {NAV_MENUS.map((m) => (
            <div
              key={m.id}
              style={{
                padding: '14px',
                borderRadius: '14px',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>
                {lang === 'id' ? m.labelId : m.labelEn}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {m.sections.flatMap((s) => s.items).map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      onNavigateHome();
                      onClose();
                    }}
                    style={{
                      padding: '6px 8px',
                      borderRadius: '8px',
                      border: 'none',
                      background: 'transparent',
                      color: 'rgba(255,255,255,0.72)',
                      fontSize: '12px',
                      textAlign: 'left',
                      cursor: 'pointer',
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
