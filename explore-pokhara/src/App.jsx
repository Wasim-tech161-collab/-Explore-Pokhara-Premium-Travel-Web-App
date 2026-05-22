import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Section from './components/Section';
import Contact from './components/Contact'; // Import the new component
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-slate-950 min-h-screen font-sans selection:bg-cyan-500 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Section />
        <Contact /> {/* Added here right above the map/footer */}
      </main>
      <Footer />
    </div>
  );
}