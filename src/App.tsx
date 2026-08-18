import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Gallery } from './components/Gallery';
import { ServiceArea } from './components/ServiceArea';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedServiceForQuote, setSelectedServiceForQuote] = useState<string>('');

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceForQuote(serviceId);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans antialiased selection:bg-sky-500 selection:text-white">
      {/* Sticky Header Navigation */}
      <Navbar />

      {/* Main Page Landmark */}
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Services onSelectService={handleSelectService} />
        <WhyChooseUs />
        <Gallery />
        <ServiceArea />
        <Contact selectedServiceId={selectedServiceForQuote} />
      </main>

      {/* Footer Landmark */}
      <Footer />
    </div>
  );
}
