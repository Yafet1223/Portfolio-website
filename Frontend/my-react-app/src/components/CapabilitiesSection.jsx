import { CAPABILITIES } from '../data/portfolioData';
import { LayersIcon } from './Icons';
import { ScrollReveal, TextReveal } from './Reveal';

export default function CapabilitiesSection() {
  return (
    <section id="stack" className="section-block">
      <div className="container-shell">
        <div className="section-header-row">
          <div>
            <ScrollReveal variant="fade-up" delay={0}>
              <div className="section-eyebrow">
                <span className="section-eyebrow-tag">03 // TOOLKIT</span>
                <span>CAPABILITIES</span>
              </div>
            </ScrollReveal>
            <h2 className="section-title">
              <TextReveal text="How I" mode="words" delay={60} />{' '}
              <span className="section-title-serif">
                <TextReveal text="build" mode="words" delay={140} />
              </span>
            </h2>
          </div>
        </div>

        <div className="capabilities-grid">
          {CAPABILITIES.map((cap, index) => (
            <ScrollReveal key={cap.id} variant="fade-up" delay={index * 120}>
              <div className="capability-card" style={{ height: '100%' }}>
                <div className="capability-index">
                  <span>{cap.index} // CORE</span>
                  <LayersIcon size={16} />
                </div>
                <h3 className="capability-title">{cap.title}</h3>
                <p className="capability-subtitle">{cap.subtitle}</p>
                <div className="capability-skills">
                  {cap.skills.map((skill) => (
                    <span key={skill} className="skill-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
