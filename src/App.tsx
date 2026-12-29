import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MetricsBand } from './components/MetricsBand';
import { Clients } from './components/Clients';
import { Services } from './components/Services';
import { Fleet } from './components/Fleet';
import { Coverage } from './components/Coverage';
import { Standards } from './components/Standards';
import { FAQ } from './components/FAQ';
import { QuoteForm } from './components/QuoteForm';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export const App: React.FC = () => {
  return (
    <div className="site-shell">
      <Navbar />
      <main className="site-main">
        <Hero />
        <MetricsBand />
        <Clients />
        <Services />
        <Fleet />
        <Coverage />
        <Standards />
        <FAQ />
        <QuoteForm />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default App;
