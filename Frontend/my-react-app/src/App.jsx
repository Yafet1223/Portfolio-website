import { useState } from 'react';
import './App.css';
import AboutSection from './components/AboutSection';
import CapabilitiesSection from './components/CapabilitiesSection';
import ContactSection from './components/ContactSection';
import ExperienceSection from './components/ExperienceSection';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import PaletteInspector from './components/PaletteInspector';
import { ScrollProgressBar } from './components/Reveal';
import SelectedWork from './components/SelectedWork';
import { SOCIAL_LINKS } from './data/portfolioData';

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
        <AboutSection />
        <SelectedWork />
        <ExperienceSection />
        <CapabilitiesSection />
        <ContactSection />
      </main>

      <footer className="site-footer">
        <div className="container-shell footer-inner">
          <span>
            Yafet Getachew · <strong style={{ color: 'var(--mocha-sand)' }}>AI Agents</strong> &amp;{' '}
            <strong style={{ color: 'var(--cream-white)' }}>Backend Systems</strong>
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.15rem', fontFamily: 'var(--font-mono)', fontSize: '0.72rem' }}>
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${SOCIAL_LINKS.email}`}>{SOCIAL_LINKS.email}</a>
          </div>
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
