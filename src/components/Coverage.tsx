import React, { useEffect, useRef, useState } from 'react';
import { COVERAGE_REGIONS } from '../data/companyData';
import { generateWhatsAppLink } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

interface MapHub {
  id: string;
  x: number;
  y: number;
  label: string;
  primary?: boolean;
}

const HUBS: MapHub[] = [
  { id: 'rm', x: 470, y: 255, label: 'Catemito (Salidas)', primary: true },
  { id: 'valpo', x: 282, y: 208, label: 'Valparaíso / San Antonio' },
  { id: 'norte', x: 420, y: 74, label: 'Norte Chico y Grande' },
  { id: 'ohiggins', x: 492, y: 362, label: 'Rancagua y Maule' },
  { id: 'sur', x: 432, y: 468, label: 'Biobío y Zona Sur' },
];

export const Coverage: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeRegion = COVERAGE_REGIONS[selectedIndex];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const colPaper = styles.getPropertyValue('--color-paper').trim();
    const colPaper2 = styles.getPropertyValue('--color-paper-2').trim();
    const colGrid = styles.getPropertyValue('--color-grid-strong').trim();
    const colContour = styles.getPropertyValue('--color-contour').trim();
    const colWater = styles.getPropertyValue('--color-water').trim();
    const colInk = styles.getPropertyValue('--color-ink').trim();
    const colInk2 = styles.getPropertyValue('--color-ink-2').trim();
    const colAccent = styles.getPropertyValue('--color-accent').trim();
    const colAccentInk = styles.getPropertyValue('--color-accent-ink').trim();
    const colHedge = styles.getPropertyValue('--color-hedge').trim();
    const colMuted = styles.getPropertyValue('--color-muted').trim();

    const W = canvas.width;
    const H = canvas.height;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = colPaper;
    ctx.fillRect(0, 0, W, H);

    // Pacific coastal water band
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(255, 0);
    ctx.bezierCurveTo(215, 110, 290, 220, 250, 340);
    ctx.bezierCurveTo(220, 440, 275, 520, 230, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.globalAlpha = 0.2;
    ctx.fillStyle = colWater;
    ctx.fill();
    ctx.globalAlpha = 0.65;
    ctx.strokeStyle = colWater;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Survey grid
    ctx.globalAlpha = 0.35;
    ctx.strokeStyle = colGrid;
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y < H; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Andes contour lines
    ctx.globalAlpha = 0.32;
    ctx.strokeStyle = colContour;
    for (let i = 0; i < 16; i++) {
      ctx.beginPath();
      const baseX = 560 + i * 26;
      ctx.lineWidth = i % 4 === 0 ? 1.8 : 0.9;
      for (let y = -20; y <= H + 20; y += 20) {
        const wave = Math.sin(y * 0.011 + i * 0.55) * 34 + Math.cos(y * 0.023 - i * 0.3) * 14;
        const x = baseX + wave;
        if (y === -20) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Subtle coastal contours
    ctx.globalAlpha = 0.22;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.lineWidth = 0.9;
      const bx = 310 + i * 28;
      for (let y = -20; y <= H + 20; y += 24) {
        const x = bx + Math.sin(y * 0.014 + i) * 18;
        if (y === -20) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Central agricultural zone hint
    ctx.globalAlpha = 0.26;
    ctx.strokeStyle = colHedge;
    ctx.setLineDash([4, 5]);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(495, 405, 82, 54, -0.25, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    const baseHub = HUBS[0];
    const activeId = activeRegion.id;

    // Highlight RM / Catemito operational polygon
    ctx.fillStyle = colAccent;
    ctx.globalAlpha = 0.16;
    ctx.beginPath();
    ctx.moveTo(426, 220);
    ctx.lineTo(524, 226);
    ctx.lineTo(536, 292);
    ctx.lineTo(444, 302);
    ctx.lineTo(418, 260);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 0.88;
    ctx.strokeStyle = colAccent;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Dashed freight routes from Catemito
    HUBS.slice(1).forEach((hub) => {
      const isSelected = hub.id === activeId;
      ctx.beginPath();
      ctx.moveTo(baseHub.x, baseHub.y);
      const mx = (baseHub.x + hub.x) / 2 + (hub.id === 'valpo' ? -18 : 22);
      const my = (baseHub.y + hub.y) / 2;
      ctx.quadraticCurveTo(mx, my, hub.x, hub.y);
      ctx.strokeStyle = isSelected ? colAccent : colInk2;
      ctx.globalAlpha = isSelected ? 1 : 0.48;
      ctx.lineWidth = isSelected ? 3.2 : 1.8;
      ctx.setLineDash(isSelected ? [10, 6] : [6, 6]);
      ctx.stroke();
    });
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;

    // Draw pins and crisp labels
    HUBS.forEach((hub) => {
      const isSelected = hub.id === activeId || hub.primary;
      ctx.beginPath();
      ctx.arc(hub.x, hub.y, hub.primary ? 10 : isSelected ? 8 : 6, 0, Math.PI * 2);
      ctx.fillStyle = isSelected ? colAccent : colInk;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = colPaper;
      ctx.stroke();

      ctx.font = hub.primary
        ? '600 15px "Red Hat Text", sans-serif'
        : isSelected
          ? '600 14px "Red Hat Text", sans-serif'
          : '500 13px "Red Hat Text", sans-serif';
      const tw = ctx.measureText(hub.label).width;
      const px = hub.x + (hub.x < 320 ? 16 : 16);
      const py = hub.y - 15;
      const bw = tw + 20;
      const bh = 30;

      ctx.fillStyle = isSelected ? colAccent : colPaper2;
      ctx.strokeStyle = isSelected ? colAccent : colGrid;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(px, py, bw, bh, 6);
      } else {
        ctx.rect(px, py, bw, bh);
      }
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isSelected ? colAccentInk : colInk;
      ctx.textBaseline = 'middle';
      ctx.fillText(hub.label, px + 10, py + bh / 2 + 0.5);
    });

    // Geographic orientation captions
    ctx.font = '500 13px "Red Hat Text", sans-serif';
    ctx.fillStyle = colMuted;
    ctx.fillText('Océano Pacífico', 64, 320);
    ctx.fillText('Cordillera de los Andes', 690, 128);
  }, [activeRegion.id]);

  return (
    <section id="cobertura" className="section section--deep">
      <div className="container">
        <div className="section-head">
          <h2>Salidas desde Catemito a todo Chile</h2>
          <p className="section-lead">
            Base de flota en Catemito, San Bernardo (acceso directo a Ruta 5 Sur) y oficina comercial en La Cisterna.
          </p>
        </div>

        <div className="map-grid">
          <div className="survey-frame">
            <canvas
              ref={canvasRef}
              className="survey-canvas"
              width={960}
              height={600}
              aria-label="Mapa topográfico de corredores de carga desde Catemito, San Bernardo"
            />
            <div className="survey-legend">
              <span className="legend-item">
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                  <circle cx="6" cy="6" r="5" fill="var(--color-accent)" />
                </svg>
                Salidas Catemito
              </span>
              <span className="legend-item">
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                  <circle cx="6" cy="6" r="4" fill="var(--color-ink)" />
                </svg>
                Corredores activos
              </span>
              <span className="num">Rutas 5, 68 y 78</span>
            </div>
          </div>

          <div className="corridor-panel">
            <ul className="corridor-list">
              {COVERAGE_REGIONS.map((region, idx) => {
                const active = idx === selectedIndex;
                return (
                  <li key={region.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      aria-pressed={active}
                      className={`corridor-btn ${active ? 'corridor-btn--active' : ''}`}
                    >
                      <div>
                        <div className="corridor-name">{region.name}</div>
                        <div className="corridor-detail">{region.highlight}</div>
                      </div>
                      <span className="num corridor-dist">{region.distance}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <a
              href={generateWhatsAppLink({
                details: `Cotización de flete desde Catemito hacia ${activeRegion.name}`,
              })}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('click_whatsapp', {
                  location: 'coverage',
                  region: activeRegion.name,
                })
              }
              className="btn btn--primary btn--full"
            >
              Cotizar viaje a {activeRegion.name}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
