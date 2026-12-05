import heroPortrait from '../assets/yafet-portrait.jpg';
import { HERO_DATA } from '../data/portfolioData';
import { ArrowRightIcon } from './Icons';
import { ScrollReveal, TextReveal } from './Reveal';

export default function Hero({ toneMode }) {
  return (
    <section id="top" className="bento-hero portfolio-hero" data-tone={toneMode}>
      <div className="hero-ambient-mesh" aria-hidden="true" />

      <div className="container-shell portfolio-hero-grid">
        <div className="portfolio-hero-copy">
          <ScrollReveal variant="fade-up" delay={30}>
            <p className="portfolio-hero-kicker">
              <span className="portfolio-status-dot" aria-hidden="true" />
              AI &amp; Backend Engineer
              <span className="portfolio-kicker-divider" aria-hidden="true">/</span>
              Yafet Getachew
            </p>
          </ScrollReveal>

          <h1 className="portfolio-hero-title">
            <TextReveal text="Engineering" mode="words" trigger="mount" delay={70} stagger={50} />{' '}
            <span className="portfolio-hero-accent">
              <TextReveal text="AI-powered" mode="words" trigger="mount" delay={160} stagger={50} />
            </span>{' '}
            <TextReveal text="apps & backends." mode="words" trigger="mount" delay={250} stagger={45} />
          </h1>

          <ScrollReveal variant="fade-up" delay={100}>
            <p className="portfolio-hero-summary">{HERO_DATA.summary}</p>
            <div className="portfolio-hero-actions">
              <a href="#work" className="btn-tangerine-pill">
                View selected work
                <ArrowRightIcon size={14} />
              </a>
              <a href="#about" className="btn-glass-pill">More about me</a>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="fade-up" delay={170}>
            <div className="portfolio-hero-focus">
              <span>FOCUS</span>
              <p>AI systems <i>·</i> Backend engineering <i>·</i> Product development</p>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal variant="scale-in" delay={120} className="portfolio-portrait-column">
          <figure className="portfolio-portrait-card">
            <img
              src={heroPortrait}
              alt="Yafet Getachew wearing a brown hoodie"
              className="portfolio-portrait-image"
            />
            <figcaption className="portfolio-portrait-caption">
              <span>Yafet Getachew</span>
              <span>AI · Backend · Full-stack</span>
            </figcaption>
          </figure>
          <div className="portfolio-portrait-index" aria-hidden="true">
            <span>01</span>
            <span>PROFILE</span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
