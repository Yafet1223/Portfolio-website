import { useEffect, useState } from 'react';
import { HERO_DATA } from '../data/portfolioData';
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from './Icons';

export default function Navbar({ onTogglePalette, paletteOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`floating-dock-wrap ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="floating-dock">
          <a href="#top" className="dock-brand" onClick={() => setMobileOpen(false)}>
            <span className="dock-brand-name">{HERO_DATA.name}</span>
          </a>

          <nav className="dock-links" aria-label="Primary navigation">
            {HERO_DATA.navLinks.map((link) => (
              <a key={link.href} href={link.href} className="dock-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="dock-actions">
            <button
              type="button"
              className="dock-palette-btn"
              onClick={onTogglePalette}
              aria-expanded={paletteOpen}
              title="Inspect color palette"
            >
              <span className="swatch-dots" aria-hidden="true">
                <span className="swatch-dot" style={{ background: '#C48B67' }} />
                <span className="swatch-dot" style={{ background: '#593822' }} />
                <span className="swatch-dot" style={{ background: '#FE4D03' }} />
              </span>
              <span className="dock-palette-label">Colors</span>
            </button>

            <a href="#contact" className="dock-cta-btn">
              Contact
              <ArrowUpRightIcon size={13} />
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-drawer">
          {HERO_DATA.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-drawer-link"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn-tangerine-pill"
            style={{ justifyContent: 'center', marginTop: '0.5rem' }}
            onClick={() => setMobileOpen(false)}
          >
            Contact
            <ArrowUpRightIcon size={15} />
          </a>
        </div>
      )}
    </>
  );
}
