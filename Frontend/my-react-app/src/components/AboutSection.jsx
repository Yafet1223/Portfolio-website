import { ABOUT_DATA } from '../data/portfolioData';
import { ScrollReveal, TextReveal } from './Reveal';

export default function AboutSection() {
  return (
    <section id="about" className="section-block about-mocha-band">
      <div className="container-shell about-grid">
        <div>
          <ScrollReveal variant="fade-up" delay={0}>
            <div className="section-eyebrow">
              <span className="section-eyebrow-tag">{ABOUT_DATA.eyebrow}</span>
              <span>BACKGROUND</span>
            </div>
          </ScrollReveal>

          <h2 className="section-title" style={{ marginBottom: '1.35rem' }}>
            <TextReveal text={ABOUT_DATA.headingLead} mode="words" delay={60} stagger={45} />{' '}
            <span className="section-title-serif">
              <TextReveal text={ABOUT_DATA.headingItalic} mode="words" delay={240} stagger={55} />
            </span>
          </h2>

          <div className="about-copy">
            {ABOUT_DATA.paragraphs.map((paragraph, index) => (
              <ScrollReveal key={paragraph} variant="fade-up" delay={140 + index * 110}>
                <p>{paragraph}</p>
              </ScrollReveal>
            ))}
          </div>

          <div className="about-stats-row">
            {ABOUT_DATA.stats.map((stat, index) => (
              <ScrollReveal key={stat.label} variant="scale-in" delay={240 + index * 90}>
                <div className="about-stat-card" style={{ height: '100%' }}>
                  <span className="about-stat-value">{stat.value}</span>
                  <span className="about-stat-label">{stat.label}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <div className="timeline-stack" aria-label="Experience timeline">
          {ABOUT_DATA.timeline.map((item, index) => (
            <ScrollReveal key={item.period} variant="fade-right" delay={120 + index * 120}>
              <div className="timeline-card">
                <div className="timeline-period">{item.period}</div>
                <h3 className="timeline-role">{item.role}</h3>
                <div className="timeline-org">{item.org}</div>
                <p className="timeline-detail">{item.detail}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
