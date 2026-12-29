import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { COMPANY_DATA, BROCHURE_URL } from '../data/companyData';
import { HERO_SLIDES } from '../data/heroSlides';
import { generateWhatsAppLink } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';
import { asset } from '../utils/assets';

const ROTATE_INTERVAL_MS = 5500;
const TOTAL_SLIDES = HERO_SLIDES.length;

function getInitialSlideIndex(): number {
  if (typeof window === 'undefined') return 0;
  const raw = new URLSearchParams(window.location.search).get('slide');
  if (raw === null) return 0;
  const parsed = Number.parseInt(raw, 10);
  if (Number.isInteger(parsed) && parsed >= 0 && parsed < TOTAL_SLIDES) {
    return parsed;
  }
  return 0;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getNeighborIndices(index: number): number[] {
  return [
    index,
    (index + 1) % TOTAL_SLIDES,
    (index - 1 + TOTAL_SLIDES) % TOTAL_SLIDES,
  ];
}

export const Hero: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(() => getInitialSlideIndex());
  const [isPaused, setIsPaused] = useState<boolean>(() => prefersReducedMotion());
  const [isTabVisible, setIsTabVisible] = useState<boolean>(true);
  const [mountedIndices, setMountedIndices] = useState<Set<number>>(
    () => new Set(getNeighborIndices(getInitialSlideIndex()))
  );

  const goToSlide = useCallback((nextIndex: number) => {
    const normalized = ((nextIndex % TOTAL_SLIDES) + TOTAL_SLIDES) % TOTAL_SLIDES;
    setActiveIndex(normalized);
    setMountedIndices((prev) => {
      const neighbors = getNeighborIndices(normalized);
      if (neighbors.every((i) => prev.has(i))) return prev;
      const updated = new Set(prev);
      neighbors.forEach((i) => updated.add(i));
      return updated;
    });
  }, []);

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  useEffect(() => {
    if (isPaused || !isTabVisible) return;
    const timer = window.setInterval(() => {
      goToSlide(activeIndex + 1);
    }, ROTATE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex, isPaused, isTabVisible, goToSlide]);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section id="inicio" className="hero">
      <figure className="hero-media" aria-label="Galería de flota y cargas en terreno">
        {HERO_SLIDES.map((slide, idx) => {
          if (!mountedIndices.has(idx)) return null;
          const isActive = idx === activeIndex;
          const slideStyle = {
            '--slide-pos-desktop': slide.objectPosition,
            '--slide-pos-mobile': slide.mobilePosition,
          } as React.CSSProperties;

          return (
            <img
              key={slide.src}
              src={asset(slide.src)}
              alt={isActive ? slide.alt : ''}
              aria-hidden={!isActive}
              fetchPriority={idx === activeIndex ? 'high' : undefined}
              loading="eager"
              decoding="async"
              style={slideStyle}
              className={`hero-slide ${isActive ? 'hero-slide--active' : ''}`}
            />
          );
        })}
      </figure>
      <div className="hero-scrim" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-copy">
          <h1 className="hero-title">
            Carga pesada directa,{' '}
            <span className="hero-title-accent">sin detener tu faena.</span>
          </h1>
          <p className="hero-lead">
            Ramplas planas de 28 ton desde Catemito a todo Chile.
          </p>

          <div className="hero-actions">
            <a
              href={generateWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('click_whatsapp', { location: 'hero' })}
              className="btn btn--primary"
            >
              Cotizar por WhatsApp
            </a>
            <a
              href={asset(BROCHURE_URL)}
              download="Brochure_Transportes_Itineris_SpA.pdf"
              onClick={() => trackEvent('download_brochure', { location: 'hero' })}
              className="btn"
            >
              Descargar brochure PDF
            </a>
          </div>

          <div className="hero-facts">
            <div>
              <span className="hero-fact-label">Salidas de flota</span>
              <span className="hero-fact-val">
                {COMPANY_DATA.operationsBase.sector}, {COMPANY_DATA.operationsBase.commune}
              </span>
            </div>
            <div>
              <span className="hero-fact-label">Oficina comercial</span>
              <span className="hero-fact-val">
                {COMPANY_DATA.address.street}, {COMPANY_DATA.address.commune}
              </span>
            </div>
            <div>
              <span className="hero-fact-label">Facturación empresa</span>
              <span className="hero-fact-val num">RUT {COMPANY_DATA.rut}</span>
            </div>
          </div>
        </div>

        <div className="hero-foot">
          <div className="hero-carousel-bar" role="region" aria-label="Controles de galería principal">
            <div className="hero-carousel-meta">
              <span className="hero-slide-label">{currentSlide.label}</span>
              <span className="hero-slide-count num">
                {String(activeIndex + 1).padStart(2, '0')} / {String(TOTAL_SLIDES).padStart(2, '0')}
              </span>
            </div>
            <div className="hero-carousel-actions">
              <button
                type="button"
                className="hero-carousel-btn"
                onClick={() => goToSlide(activeIndex - 1)}
                aria-label="Foto anterior"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className="hero-carousel-btn"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Reanudar rotación' : 'Pausar rotación'}
                aria-pressed={isPaused}
              >
                {isPaused ? <Play size={14} /> : <Pause size={14} />}
              </button>
              <button
                type="button"
                className="hero-carousel-btn"
                onClick={() => goToSlide(activeIndex + 1)}
                aria-label="Siguiente foto"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <aside className="dispatch-bar" aria-label="Ficha rápida de unidad propia">
            <div className="dispatch-bar-grid">
              <div className="dispatch-bar-cell dispatch-bar-head">
                <span className="dispatch-cell-label">Flota propia</span>
                <span className="dispatch-cell-value">International 9200i</span>
              </div>
              <div className="dispatch-bar-cell">
                <span className="dispatch-cell-label">Capacidad</span>
                <span className="dispatch-cell-value dispatch-cell-value--accent num">28 ton</span>
              </div>
              <div className="dispatch-bar-cell">
                <span className="dispatch-cell-label">Trincaje</span>
                <span className="dispatch-cell-value num">Cadenas G70</span>
              </div>
              <div className="dispatch-bar-cell">
                <span className="dispatch-cell-label">Contenedores</span>
                <span className="dispatch-cell-value num">20' y 40'</span>
              </div>
              <div className="dispatch-bar-cell">
                <span className="status-chip status-chip--green">Seguro vigente</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
