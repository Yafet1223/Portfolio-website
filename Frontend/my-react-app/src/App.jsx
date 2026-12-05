import { useState } from 'react';
import './App.css';
import AboutSection from './components/AboutSection';
import CapabilitiesSection from './components/CapabilitiesSection';
import ContactSection from './components/ContactSection';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import PaletteInspector from './components/PaletteInspector';
import { ScrollProgressBar } from './components/Reveal';
import SelectedWork from './components/SelectedWork';

function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toneMode, setToneMode] = useState('roasted');

  return (
    <div className="app-shell">
      <ScrollProgressBar />
      <div className="grain-overlay" aria-hidden="true" />
      <Navbar
        paletteOpen={paletteOpen}
        onTogglePalette={() => setPaletteOpen((prev) => !prev)}
      />

      <main>
        <Hero toneMode={toneMode} />
        <SelectedWork />
        <AboutSection />
        <CapabilitiesSection />
        <ContactSection />
      </main>

      <footer className="site-footer">
        <div className="container-shell footer-inner">
          <span>
            Portfolio Layout Demo ·{' '}
            <strong style={{ color: 'var(--mocha-sand)' }}>Mocha Sand</strong>,{' '}
            <strong style={{ color: 'var(--cream-white)' }}>Coffee Brown</strong> &amp;{' '}
            <strong style={{ color: 'var(--tangerine-orange)' }}>Tangerine Orange</strong>
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem' }}>
            REACT + VITE // READY FOR YOUR CONTENT
          </span>
        </div>
      </footer>

      <PaletteInspector
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        toneMode={toneMode}
        onChangeToneMode={setToneMode}
      />
    </div>
  );
}

export default App;
