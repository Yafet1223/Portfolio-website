import { useMemo, useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { ArrowRightIcon, ArrowUpRightIcon, CloseIcon } from './Icons';
import { ScrollReveal, TextReveal } from './Reveal';

const CATEGORIES = ['All', 'Creative Dev', 'Web Apps', 'Design Systems'];

export default function SelectedWork() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const featured = filtered.find((p) => p.featured) || filtered[0];
  const rest = filtered.filter((p) => p.id !== featured?.id);

  return (
    <section id="work" className="section-block">
      <div className="container-shell">
        <div className="section-header-row">
          <div>
            <ScrollReveal variant="fade-up" delay={0}>
              <div className="section-eyebrow">
                <span className="section-eyebrow-tag">01 // ARCHIVE</span>
                <span>SELECTED WORK</span>
              </div>
            </ScrollReveal>
            <h2 className="section-title">
              <TextReveal text="Featured" mode="words" delay={60} />{' '}
              <span className="section-title-serif">
                <TextReveal text="projects" mode="words" delay={140} />
              </span>
            </h2>
          </div>

          <ScrollReveal variant="fade-up" delay={140}>
            <div className="filter-pills" role="tablist" aria-label="Filter projects by category">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`filter-pill ${activeCategory === category ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {featured && (
          <ScrollReveal key={`featured-${activeCategory}-${featured.id}`} variant="scale-in" delay={120}>
            <article className="featured-project-card">
              <div className="project-visual-mock">
                <div className="mock-topbar">
                  <span className="mock-index">{featured.index}</span>
                  <span className="mock-badge">ISSUE {featured.year}</span>
                </div>

                <div>
                  <div className="mock-canvas-bars">
                    {featured.metrics.map((metric) => (
                      <div key={metric.label} className="mock-stat-tile">
                        <strong>{metric.value}</strong>
                        <span>{metric.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mock-code-bar">
                    <span>palette = [&apos;mocha&apos;, &apos;coffee&apos;, &apos;tangerine&apos;]</span>
                    <em>LIVE</em>
                  </div>
                </div>
              </div>

              <div className="project-content">
                <div>
                  <div className="project-meta-line">
                    <span>{featured.category.toUpperCase()}</span>
                    <span>•</span>
                    <span className="project-impact-tag">{featured.impact}</span>
                  </div>
                  <h3 className="project-title">
                    <TextReveal text={featured.title} mode="words" delay={140} stagger={45} />
                  </h3>
                  <p className="project-desc">{featured.summary}</p>
                </div>

                <div>
                  <div className="tech-pill-list" style={{ marginBottom: '1.35rem' }}>
                    {featured.stack.map((tech) => (
                      <span key={tech} className="tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                    <button
                      type="button"
                      className="btn-tangerine"
                      onClick={() => setSelectedProject(featured)}
                    >
                      Case Study
                      <ArrowRightIcon size={14} />
                    </button>
                    <a href={featured.liveUrl} className="btn-outline-mocha">
                      Inquire
                      <ArrowUpRightIcon size={14} />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </ScrollReveal>
        )}

        {rest.length > 0 && (
          <div className="projects-grid">
            {rest.map((project, index) => (
              <ScrollReveal
                key={`${activeCategory}-${project.id}`}
                variant="fade-up"
                delay={index * 110}
              >
                <button
                  type="button"
                  className="project-card"
                  style={{ height: '100%', width: '100%' }}
                  onClick={() => setSelectedProject(project)}
                >
                  <div>
                    <div className="project-card-top">
                      <span className="project-card-index">{project.index}</span>
                      <span className="tech-pill">{project.category}</span>
                    </div>
                    <h3 className="project-card-title">{project.title}</h3>
                    <p className="project-card-tagline">{project.tagline}</p>
                  </div>

                  <div>
                    <div className="tech-pill-list" style={{ marginBottom: '1rem' }}>
                      {project.stack.slice(0, 3).map((tech) => (
                        <span key={tech} className="tech-pill">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="project-card-footer">
                      <span>{project.impact}</span>
                      <ArrowUpRightIcon size={15} />
                    </div>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
              <span className="section-eyebrow-tag" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem' }}>
                {selectedProject.index} · {selectedProject.category.toUpperCase()}
              </span>
              <button
                type="button"
                className="mobile-menu-btn"
                style={{ display: 'inline-flex' }}
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <CloseIcon size={18} />
              </button>
            </div>

            <h3 className="project-title" style={{ marginTop: '1rem' }}>
              {selectedProject.title}
            </h3>
            <p className="project-desc" style={{ marginBottom: '1.35rem' }}>
              {selectedProject.summary}
            </p>

            <div className="mock-canvas-bars" style={{ marginBottom: '1.5rem' }}>
              {selectedProject.metrics.map((metric) => (
                <div key={metric.label} className="mock-stat-tile">
                  <strong style={{ color: 'var(--tangerine-orange)' }}>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>

            <div className="tech-pill-list" style={{ marginBottom: '1.5rem' }}>
              {selectedProject.stack.map((tech) => (
                <span key={tech} className="tech-pill">
                  {tech}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
              <a
                href="#contact"
                className="btn-tangerine"
                onClick={() => setSelectedProject(null)}
              >
                Discuss This Build
                <ArrowRightIcon size={14} />
              </a>
              <button
                type="button"
                className="btn-outline-mocha"
                onClick={() => setSelectedProject(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
