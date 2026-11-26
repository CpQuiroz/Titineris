import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { Services } from './components/Services';
import { Fleet } from './components/Fleet';
import { Coverage } from './components/Coverage';
import { QuoteForm } from './components/QuoteForm';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-industrial-950 text-slate-100 flex flex-col selection:bg-amber-accent selection:text-industrial-950">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <Services />
        <Fleet />
        <Coverage />
        <QuoteForm />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default App;
