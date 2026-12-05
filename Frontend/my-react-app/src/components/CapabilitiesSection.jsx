import { MARQUEE_ITEMS, STACK_TIERS } from '../data/portfolioData';
import { ScrollReveal, TextReveal } from './Reveal';

export default function CapabilitiesSection() {
  return (
    <section id="stack" className="section-modern">
      <div className="container-shell">
        <div className="modern-section-header">
          <div>
            <ScrollReveal variant="fade-up" delay={0}>
              <span className="modern-eyebrow">TECH STACK</span>
            </ScrollReveal>
            <h2 className="modern-section-title">
              <TextReveal text="Tools &" mode="words" delay={60} />{' '}
              <span className="modern-title-serif warm-sand">
                <TextReveal text="architecture" mode="words" delay={140} />
              </span>
            </h2>
          </div>
        </div>

        <div className="stack-bento-grid">
          {STACK_TIERS.map((tier, index) => (
            <ScrollReveal
              key={tier.id}
              variant="fade-up"
              delay={index * 100}
              className={`bento-tile stack-tier-card tone-${tier.tone}`}
            >
              <span className="mini-card-eyebrow">{tier.badge}</span>
              <h3 className="stack-tier-title">{tier.title}</h3>
              <p className="stack-tier-sub">{tier.subtitle}</p>
              <div className="explorer-tags">
                {tier.items.map((item) => (
                  <span key={item} className="stack-tier-chip">
                    {item}
                  </span>
                ))}
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Modern Marquee Ribbon */}
        <ScrollReveal variant="fade-up" delay={180}>
          <div className="stack-marquee-wrap" aria-hidden="true">
            <div className="stack-marquee-track">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <span key={`${item}-${idx}`} className="marquee-item">
                  <span className="marquee-dot" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
