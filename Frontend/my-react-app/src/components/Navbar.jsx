import { useEffect, useState } from 'react';
import { HERO_DATA } from '../data/portfolioData';
import { ArrowRightIcon, CloseIcon, MenuIcon } from './Icons';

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
      <header className={`site-nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container-shell nav-inner">
          <a href="#top" className="nav-brand" onClick={() => setMobileOpen(false)}>
            {HERO_DATA.brand}
            <sup>®</sup>
          </a>

          <div className="nav-right-group">
            <nav className="nav-links" aria-label="Primary navigation">
              {HERO_DATA.navLinks.map((link) => (
                <a key={link.href} href={link.href} className="nav-link">
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="nav-actions">
              <button
                type="button"
                className="nav-palette-btn"
                onClick={onTogglePalette}
                aria-expanded={paletteOpen}
              >
                <span className="swatch-dots" aria-hidden="true">
                  <span className="swatch-dot" style={{ background: '#C48B67' }} />
                  <span className="swatch-dot" style={{ background: '#593822' }} />
                  <span className="swatch-dot" style={{ background: '#FE4D03' }} />
                </span>
                Palette
              </button>

              <a href="#contact" className="nav-cta-btn">
                Let&apos;s Talk
                <ArrowRightIcon size={13} />
              </a>

              <button
                type="button"
                className="mobile-menu-btn"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              >
                {mobileOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
              </button>
            </div>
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
            className="btn-tangerine"
            style={{ justifyContent: 'center', marginTop: '0.5rem' }}
            onClick={() => setMobileOpen(false)}
          >
            Let&apos;s Talk
            <ArrowRightIcon size={15} />
          </a>
        </div>
      )}
    </>
  );
}
