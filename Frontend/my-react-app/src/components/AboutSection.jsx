import { useState } from 'react';
import { ABOUT_DATA } from '../data/portfolioData';
import { ArrowRightIcon } from './Icons';
import { ScrollReveal, TextReveal } from './Reveal';

export default function AboutSection() {
  const [activePillar, setActivePillar] = useState(ABOUT_DATA.pillars[0].id);
  const current = ABOUT_DATA.pillars.find((p) => p.id === activePillar) || ABOUT_DATA.pillars[0];

  return (
    <section id="about" className="section-modern">
      <div className="container-shell about-bento-grid">
        {/* Left: Warm Mocha Sand Story Bento Card */}
        <ScrollReveal variant="fade-up" delay={40} className="bento-tile about-story-card">
          <span className="about-pill-badge">{ABOUT_DATA.eyebrow}</span>

          <h2 className="modern-section-title dark-ink">
            <TextReveal text={ABOUT_DATA.headingLead} mode="words" delay={60} stagger={45} />{' '}
            <span className="modern-title-serif">
              <TextReveal text={ABOUT_DATA.headingItalic} mode="words" delay={210} stagger={50} />
            </span>
          </h2>

          <div className="about-story-paragraphs">
            {ABOUT_DATA.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <a href="#work" className="about-scroll-pill">
            <span className="status-pulse-dot" />
            <span>{ABOUT_DATA.scrollPrompt}</span>
            <ArrowRightIcon size={14} />
          </a>
        </ScrollReveal>

        {/* Right: Interactive Domain Explorer + Philosophy */}
        <div className="about-right-stack">
          <ScrollReveal variant="fade-up" delay={140} className="bento-tile about-explorer-card">
            <div className="explorer-header">
              <span className="mini-card-eyebrow">HOW I WORK</span>
              <div className="explorer-tabs" role="tablist" aria-label="Focus areas">
                {ABOUT_DATA.pillars.map((pillar) => (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={activePillar === pillar.id}
                    className={`explorer-tab ${activePillar === pillar.id ? 'is-active' : ''}`}
                    onClick={() => setActivePillar(pillar.id)}
                  >
                    {pillar.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="explorer-body">
              <h3 className="explorer-title">{current.headline}</h3>
              <p className="explorer-desc">{current.description}</p>
              <div className="explorer-tags">
                {current.tags.map((tag) => (
                  <span key={tag} className="modern-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="fade-up" delay={220} className="bento-tile about-principle-card">
            <span className="mini-card-eyebrow" style={{ color: 'var(--tangerine-bright)' }}>
              ENGINEERING PRINCIPLE
            </span>
            <p className="principle-quote">
              “Start from the real-world problem, architect a clean Python backend, and pair AI
              agents with focused tooling that stays dependable.”
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
