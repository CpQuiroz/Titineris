import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { Services } from './components/Services';
import { Fleet } from './components/Fleet';
import { Standards } from './components/Standards';
import { Clients } from './components/Clients';
import { Coverage } from './components/Coverage';
import { FAQ } from './components/FAQ';
import { QuoteForm } from './components/QuoteForm';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-50 dark:bg-industrial-950 text-slate-900 dark:text-slate-100 flex flex-col transition-colors duration-200">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <TrustBar />
          <Services />
          <Fleet />
          <Standards />
          <Clients />
          <Coverage />
          <FAQ />
          <QuoteForm />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </ThemeProvider>
  );
};

export default App;
