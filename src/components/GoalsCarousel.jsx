import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  LayoutGrid,
  GalleryHorizontalEnd,
} from 'lucide-react';
import { SDGS_GOALS } from '../data/sdgsData';

const OFFSET_CURVE = {
  0: { rotate: 0, scale: 1.045, y: -4, opacity: 1, z: 30 },
  1: { rotate: 4.3, scale: 0.925, y: 13, opacity: 0.86, z: 27 },
  2: { rotate: 8.6, scale: 0.85, y: 42.24, opacity: 0.72, z: 24 },
  3: { rotate: 12.9, scale: 0.775, y: 84.15, opacity: 0.58, z: 21 },
  4: { rotate: 17.2, scale: 0.7, y: 137.23, opacity: 0.44, z: 18 },
  5: { rotate: 21.5, scale: 0.68, y: 200.54, opacity: 0.4, z: 15 },
};

export default function GoalsCarousel({
  activeIndex,
  onChangeIndex,
  onSelectGoal,
  lang,
}) {
  const [viewMode, setViewMode] = useState('carousel');
  const [brokenImages, setBrokenImages] = useState({});
  const touchStartX = useRef(null);

  const activeGoal = SDGS_GOALS[activeIndex];

  useEffect(() => {
    if (viewMode !== 'carousel') return;
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') {
        onChangeIndex((prev) => Math.min(SDGS_GOALS.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, onChangeIndex]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 36) return;
    if (delta < 0) {
      onChangeIndex((prev) => Math.min(SDGS_GOALS.length - 1, prev + 1));
    } else {
      onChangeIndex((prev) => Math.max(0, prev - 1));
    }
  };

  return (
    <section
      className="goals-cinematic-explorer"
      style={{ '--active-goal-color': activeGoal.color }}
      aria-label={
        lang === 'id'
          ? 'Jelajahi 17 Tujuan Pembangunan Berkelanjutan'
          : 'Explore 17 Sustainable Development Goals'
      }
    >
      <div className="goals-cinematic-atmosphere" aria-hidden="true" />
      <div className="goals-cinematic-dotgrid" aria-hidden="true" />

      <div className="goals-cinematic-top">
        <div className="goals-cinematic-heading">
          <span className="portal-eyebrow">AGENDA 2030</span>
          <h1>
            {lang === 'id'
              ? '17 Tujuan Pembangunan Berkelanjutan'
              : '17 Sustainable Development Goals'}
          </h1>
          <p>
            {lang === 'id'
              ? 'Pilih sebuah Goal untuk menjelajahi target, indikator, dan pengetahuan yang saling terhubung.'
              : 'Select a Goal to explore interconnected targets, indicators, and knowledge.'}
          </p>
        </div>

        <nav className="portal-breadcrumb-pill" aria-label="Breadcrumb">
          <span>{lang === 'id' ? 'Beranda' : 'Home'}</span>
          <span style={{ opacity: 0.45 }}>/</span>
          <strong style={{ color: '#fff', fontWeight: 500 }}>17 Goals</strong>
        </nav>
      </div>

      {viewMode === 'carousel' ? (
        <div
          className="goals-cinematic-stage"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="goals-cinematic-orbit" aria-hidden="true" />
          <div className="goals-cinematic-track">
            {SDGS_GOALS.map((goal, idx) => {
              const offset = idx - activeIndex;
              const absOffset = Math.abs(offset);
              const isVisible = absOffset <= 5;
              const isActive = offset === 0;
              const curve = OFFSET_CURVE[Math.min(absOffset, 5)];
              const sign = offset < 0 ? -1 : 1;

              const title = lang === 'id' ? goal.titleId : goal.titleEn;
              const desc = lang === 'id' ? goal.descId : goal.descEn;

              return (
                <button
                  key={goal.id}
                  type="button"
                  className="goal-cinematic-card"
                  data-active={isActive}
                  data-visible={isVisible}
                  aria-label={`Goal ${goal.id}: ${title}`}
                  style={{
                    '--goal-color': goal.color,
                    '--goal-offset': offset,
                    '--goal-rotate': `${sign * curve.rotate}deg`,
                    '--goal-scale': curve.scale,
                    '--goal-y': `${curve.y}px`,
                    '--goal-opacity': isVisible ? curve.opacity : 0,
                    '--goal-z': curve.z,
                  }}
                  onClick={() => {
                    if (isActive) {
                      onSelectGoal(goal);
                    } else {
                      onChangeIndex(idx);
                    }
                  }}
                >
                  <div className="goal-cinematic-surface" aria-hidden="true" />
                  {!brokenImages[goal.id] && (
                    <img
                      className="goal-cinematic-photo"
                      src={goal.image}
                      alt=""
                      loading={absOffset <= 3 ? 'eager' : 'lazy'}
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [goal.id]: true }))
                      }
                    />
                  )}
                  <div className="goal-cinematic-wash" aria-hidden="true" />

                  <span className="goal-cinematic-number">{goal.id}</span>

                  <span
                    className="goal-cinematic-pictogram"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{
                      __html: `<svg viewBox="${goal.svgViewBox}" xmlns="http://www.w3.org/2000/svg">${goal.svgMarkup}</svg>`,
                    }}
                  />

                  <div className="goal-cinematic-copy">
                    <strong>{title}</strong>
                    {isActive && <span className="goal-cinematic-desc">{desc}</span>}
                    <span className="goal-cinematic-action">
                      {lang === 'id' ? 'Jelajahi Goal' : 'Explore Goal'}
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="goals-grid-stage">
          {SDGS_GOALS.map((goal) => {
            const title = lang === 'id' ? goal.titleId : goal.titleEn;
            const desc = lang === 'id' ? goal.descId : goal.descEn;
            return (
              <button
                key={goal.id}
                type="button"
                className="goals-grid-card"
                style={{
                  background: `linear-gradient(155deg, ${goal.color} 0%, color-mix(in srgb, ${goal.color} 55%, #071421) 100%)`,
                }}
                onClick={() => onSelectGoal(goal)}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    width: '100%',
                  }}
                >
                  <span style={{ fontSize: '28px', fontWeight: 600, lineHeight: 1 }}>
                    {goal.id}
                  </span>
                  <span
                    style={{ width: '44px', height: '38px', display: 'inline-flex' }}
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{
                      __html: `<svg viewBox="${goal.svgViewBox}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;fill:#fff">${goal.svgMarkup}</svg>`,
                    }}
                  />
                </div>
                <div>
                  <div style={{ fontSize: '15px', fontWeight: 600, marginBottom: '4px' }}>
                    {title}
                  </div>
                  <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.82)' }}>
                    {desc}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      <div className="goals-cinematic-controls">
        {viewMode === 'carousel' ? (
          <div className="goals-nav-group">
            <button
              type="button"
              className="goals-arrow-btn"
              onClick={() => onChangeIndex((prev) => Math.max(0, prev - 1))}
              disabled={activeIndex === 0}
              aria-label="Goal sebelumnya"
              style={{ opacity: activeIndex === 0 ? 0.45 : 1 }}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="goals-arrow-btn"
              onClick={() =>
                onChangeIndex((prev) => Math.min(SDGS_GOALS.length - 1, prev + 1))
              }
              disabled={activeIndex === SDGS_GOALS.length - 1}
              aria-label="Goal berikutnya"
              style={{ opacity: activeIndex === SDGS_GOALS.length - 1 ? 0.45 : 1 }}
            >
              <ChevronRight size={18} />
            </button>
            <div className="goals-counter" aria-live="polite">
              <strong>{activeIndex + 1}</strong>
              <small>/ 17</small>
            </div>
          </div>
        ) : (
          <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.75)' }}>
            {lang === 'id'
              ? 'Menampilkan seluruh 17 Tujuan Pembangunan Berkelanjutan'
              : 'Showing all 17 Sustainable Development Goals'}
          </div>
        )}

        <div className="goals-view-toggle" role="group" aria-label="Mode tampilan">
          <button
            type="button"
            className="goals-view-btn"
            aria-pressed={viewMode === 'carousel'}
            onClick={() => setViewMode('carousel')}
          >
            <GalleryHorizontalEnd size={14} />
            <span>Carousel</span>
          </button>
          <button
            type="button"
            className="goals-view-btn"
            aria-pressed={viewMode === 'grid'}
            onClick={() => setViewMode('grid')}
          >
            <LayoutGrid size={14} />
            <span>Grid</span>
          </button>
        </div>
      </div>

      <div className="goals-cinematic-spectrum" aria-hidden="true">
        {SDGS_GOALS.map((g) => (
          <div key={g.id} style={{ background: g.color }} />
        ))}
      </div>
    </section>
  );
}
