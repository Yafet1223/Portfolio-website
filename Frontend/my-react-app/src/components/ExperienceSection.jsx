import { EXPERIENCE, EXPERIENCE_INTRO } from '../data/portfolioData';
import { ScrollReveal, TextReveal } from './Reveal';

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-modern">
      <div className="container-shell">
        <div className="modern-section-header experience-heading">
          <div className="experience-intro">
            <ScrollReveal variant="fade-up">
              <span className="modern-eyebrow">PROFESSIONAL EXPERIENCE</span>
            </ScrollReveal>
            <h2 className="modern-section-title">
              <TextReveal text="A path shaped by" mode="words" />{' '}
              <span className="modern-title-serif warm-sand">
                <TextReveal text="building." mode="words" delay={160} />
              </span>
            </h2>
            <ScrollReveal variant="fade-up" delay={100}>
              <p className="explorer-desc">{EXPERIENCE_INTRO}</p>
            </ScrollReveal>
          </div>
          <span className="experience-count" aria-label={`${EXPERIENCE.length} experience entries`}>
            03 <span>CHAPTERS</span>
          </span>
        </div>

        <div className="experience-list">
          {EXPERIENCE.map((item, index) => (
            <ScrollReveal key={item.index} variant="fade-up" delay={index * 90}>
              <article className="experience-card">
                <div className="experience-card-index">{item.index}</div>
                <div className="experience-card-main">
                  <div className="experience-card-heading">
                    <div>
                      <p className="experience-organization">{item.organization}</p>
                      <h3>{item.role}</h3>
                    </div>
                    <span className="experience-period">{item.period}</span>
                  </div>
                  <p className="experience-description">{item.description}</p>
                  <div className="explorer-tags" aria-label="Focus areas">
                    {item.focus.map((focus) => (
                      <span className="modern-chip" key={focus}>{focus}</span>
                    ))}
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
