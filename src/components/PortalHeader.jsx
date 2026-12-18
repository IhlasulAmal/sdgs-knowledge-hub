import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  LayoutGrid,
  Bot,
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { NAV_MENUS } from '../data/navigationData';

export default function PortalHeader({
  lang,
  onChangeLang,
  onNavigateHome,
  onOpenSearch,
  onOpenEcosystem,
  onOpenAssistant,
  onOpenMobileMenu,
}) {
  const [openMenuId, setOpenMenuId] = useState(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMenuId(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpenMenuId(null);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const activeMenu = NAV_MENUS.find((m) => m.id === openMenuId);

  return (
    <div ref={headerRef}>
      <header className="portal-header" role="banner">
        <button
          type="button"
          className="portal-brand"
          onClick={() => {
            setOpenMenuId(null);
            onNavigateHome();
          }}
          aria-label="SDGs Knowledge Hub Beranda"
        >
          <span className="portal-brand-badge" aria-hidden="true">
            <span className="portal-brand-badge-inner" />
          </span>
          <span className="portal-brand-text">SDGs Knowledge Hub</span>
        </button>

        <nav className="portal-main-nav" aria-label="Navigasi Utama">
          {NAV_MENUS.map((menu) => {
            const isOpen = openMenuId === menu.id;
            return (
              <button
                key={menu.id}
                type="button"
                className="portal-main-nav-btn"
                data-open={isOpen}
                aria-expanded={isOpen}
                onClick={() => setOpenMenuId(isOpen ? null : menu.id)}
              >
                <span>{lang === 'id' ? menu.labelId : menu.labelEn}</span>
                <ChevronDown
                  size={13}
                  style={{
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.18s ease',
                  }}
                />
              </button>
            );
          })}
        </nav>

        <div className="portal-utilities">
          <div className="portal-util-pill">
            <button
              type="button"
              className="portal-icon-btn"
              onClick={() => {
                setOpenMenuId(null);
                onOpenSearch('');
              }}
              aria-label="Pencarian global"
              title="Pencarian global"
            >
              <Search size={17} />
            </button>
            <button
              type="button"
              className="portal-icon-btn"
              onClick={() => {
                setOpenMenuId(null);
                onOpenEcosystem();
              }}
              aria-label="Buka Platform SDGs"
              title="Platform SDGs"
            >
              <LayoutGrid size={17} />
            </button>
            <button
              type="button"
              className="portal-icon-btn"
              onClick={() => {
                setOpenMenuId(null);
                onOpenAssistant();
              }}
              aria-label="Buka Asisten SDGs"
              title="Asisten SDGs"
            >
              <Bot size={17} />
            </button>
            <button
              type="button"
              className="portal-icon-btn portal-hamburger-btn"
              onClick={() => {
                setOpenMenuId(null);
                onOpenMobileMenu();
              }}
              aria-label="Buka navigasi"
              title="Menu Knowledge Hub"
            >
              <Menu size={18} />
            </button>
          </div>

          <div className="portal-lang-switch" role="group" aria-label="Pilihan bahasa">
            <button
              type="button"
              className="portal-lang-btn"
              aria-pressed={lang === 'id'}
              onClick={() => onChangeLang('id')}
            >
              ID
            </button>
            <button
              type="button"
              className="portal-lang-btn"
              aria-pressed={lang === 'en'}
              onClick={() => onChangeLang('en')}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      {activeMenu && (
        <div className="portal-dropdown-panel" role="dialog" aria-label={activeMenu.titleId}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(200px, 0.9fr) minmax(300px, 1.5fr) minmax(200px, 0.85fr)',
              gap: '24px',
              alignItems: 'start',
            }}
          >
            {/* Left Intro Column */}
            <div style={{ paddingRight: '12px' }}>
              <div style={{ fontSize: '11px', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.56)', textTransform: 'uppercase', marginBottom: '6px' }}>
                {lang === 'id' ? activeMenu.labelId : activeMenu.labelEn}
              </div>
              <div style={{ fontSize: '20px', fontWeight: 600, lineHeight: 1.25 }}>
                {activeMenu.titleId}
              </div>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.55, marginTop: '10px' }}>
                {activeMenu.subtitleId}
              </p>
            </div>

            {/* Center Grouped Links */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                gap: '18px',
                borderLeft: '1px solid rgba(255,255,255,0.1)',
                borderRight: '1px solid rgba(255,255,255,0.1)',
                padding: '0 20px',
              }}
            >
              {activeMenu.sections.map((section) => (
                <div key={section.heading}>
                  <h3
                    style={{
                      margin: '0 0 10px',
                      fontSize: '11px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      color: 'rgba(255,255,255,0.56)',
                    }}
                  >
                    {section.heading}
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {section.items.map((item) =>
                      item.external ? (
                        <a
                          key={item.label}
                          href={item.external}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            padding: '8px 10px',
                            borderRadius: '10px',
                            color: 'rgba(255,255,255,0.78)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '8px',
                            fontSize: '13px',
                            transition: 'background 0.16s ease, color 0.16s ease',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                            e.currentTarget.style.color = '#fff';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.color = 'rgba(255,255,255,0.78)';
                          }}
                        >
                          <span>{item.label}</span>
                          <ArrowUpRight size={13} style={{ flexShrink: 0, opacity: 0.7 }} />
                        </a>
                      ) : (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => {
                            setOpenMenuId(null);
                            if (item.route === '/17-goals' || item.route === '/') {
                              onNavigateHome();
                            } else {
                              onOpenSearch(item.label);
                            }
                          }}
                          style={{
                            padding: '8px 10px',
                            borderRadius: '10px',
                            background: 'transparent',
                            border: 'none',
                            textAlign: 'left',
                            color: 'rgba(255,255,255,0.78)',
                            fontSize: '13px',
                            cursor: 'pointer',
                            transition: 'background 0.16s ease, color 0.16s ease',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                            e.currentTarget.style.color = '#fff';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.color = 'rgba(255,255,255,0.78)';
                          }}
                        >
                          {item.label}
                        </button>
                      )
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Right Sorotan Column */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.1em', color: 'rgba(255,255,255,0.56)', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <Sparkles size={12} /> SOROTAN
                </span>
                <button
                  type="button"
                  className="portal-icon-btn"
                  style={{ width: '32px', height: '32px' }}
                  onClick={() => setOpenMenuId(null)}
                  aria-label="Tutup menu"
                >
                  <X size={16} />
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {activeMenu.highlights.map((hl) => (
                  <button
                    key={hl.label}
                    type="button"
                    onClick={() => {
                      setOpenMenuId(null);
                      onOpenSearch(hl.label);
                    }}
                    style={{
                      padding: '14px',
                      borderRadius: '14px',
                      background: 'linear-gradient(112deg, rgba(2, 14, 28, 0.92), rgba(4, 18, 34, 0.62))',
                      border: '1px solid rgba(255,255,255,0.14)',
                      color: '#fff',
                      textAlign: 'left',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ fontSize: '13px', fontWeight: 600 }}>{hl.label}</div>
                    <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.65)', marginTop: '4px' }}>
                      {hl.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
