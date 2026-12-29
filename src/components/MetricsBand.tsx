import React from 'react';

const HIGHLIGHTS = [
  { value: '28 ton', label: 'Capacidad útil en rampla plana' },
  { value: 'Grado 70', label: 'Cadenas y twist-lock certificados' },
  { value: 'Catemito', label: 'Salidas directas a Ruta 5 Sur' },
  { value: 'Licencia A5', label: 'Conductores y seguro vigentes' },
];

export const MetricsBand: React.FC = () => {
  return (
    <section className="metrics-band" aria-label="Capacidades operativas principales">
      <div className="container">
        <div className="metrics-grid">
          {HIGHLIGHTS.map((item) => (
            <div key={item.value} className="metric-item">
              <div className="metric-val">{item.value}</div>
              <div className="metric-label">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
