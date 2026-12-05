import { useMemo, useState } from 'react';
import { FEATURED_INTRO, PROJECTS, SOCIAL_LINKS } from '../data/portfolioData';
import { ArrowUpRightIcon, CloseIcon, GitHubIcon } from './Icons';
import { ScrollReveal, TextReveal } from './Reveal';

const CATEGORIES = ['All', 'AI & Agents', 'Backend & Data', 'Apps & Product'];

function SchematicPreview({ nodes }) {
  return (
    <div className="schematic-box">
      <div className="schematic-nodes">
        {nodes.map((node, index) => (
          <div key={node} style={{ display: 'contents' }}>
            <span className={`node-pill ${index === 1 ? 'is-hot' : ''}`}>{node}</span>
            {index < nodes.length - 1 && <span className="node-line" aria-hidden="true" />}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SelectedWork() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="work" className="section-modern">
      <div className="container-shell">
        <div className="modern-section-header">
          <div style={{ maxWidth: '640px' }}>
            <ScrollReveal variant="fade-up" delay={0}>
              <span className="modern-eyebrow">FEATURED PROJECTS</span>
            </ScrollReveal>
            <h2 className="modern-section-title" style={{ marginBottom: '0.75rem' }}>
              <TextReveal text="Things I've been" mode="words" delay={60} stagger={45} />{' '}
              <span className="modern-title-serif warm-sand">
                <TextReveal text="building." mode="words" delay={180} />
              </span>
            </h2>
            <ScrollReveal variant="fade-up" delay={140}>
              <p className="explorer-desc" style={{ marginBottom: 0 }}>
                {FEATURED_INTRO}
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal variant="fade-up" delay={140}>
            <div className="modern-filter-row" role="tablist" aria-label="Filter projects">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`modern-filter-pill ${activeCategory === category ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>

        <div className="work-bento-grid">
          {filtered.map((project, index) => (
            <ScrollReveal
              key={`${activeCategory}-${project.id}`}
              variant="fade-up"
              delay={index * 75}
              className={`work-bento-slot span-${project.span}`}
            >
              <article className="bento-tile work-bento-card">
                <div className="work-card-head">
                  <span className="work-card-cat">
                    {project.index} · {project.category}
                  </span>
                  <span className="work-card-year">{project.subtitle}</span>
                </div>

                <div>
                  <h3 className="work-card-title">{project.title}</h3>
                  <p className="work-card-tagline">{project.summary}</p>
                </div>

                <SchematicPreview nodes={project.diagramNodes} />

                <div className="work-card-bottom">
                  <div className="explorer-tags">
                    {project.stack.map((tech) => (
                      <span key={tech} className="modern-chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="work-card-actions">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-action-link"
                      aria-label={`View ${project.title} on GitHub`}
                      title="View repository on GitHub"
                    >
                      <GitHubIcon size={15} />
                      <span>Repo</span>
                    </a>
                    <button
                      type="button"
                      className="work-open-circle"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Inspect ${project.title} details`}
                      title="Inspect details"
                    >
                      <ArrowUpRightIcon size={15} />
                    </button>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal variant="fade-up" delay={120}>
          <div style={{ marginTop: '1.75rem', display: 'flex', justifyContent: 'center' }}>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass-pill"
            >
              <GitHubIcon size={16} />
              <span>Explore more repositories on GitHub</span>
              <ArrowUpRightIcon size={14} />
            </a>
          </div>
        </ScrollReveal>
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
              <span className="about-pill-badge">
                {selectedProject.index} · {selectedProject.subtitle}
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

            <h3 className="work-card-title" style={{ fontSize: '1.85rem', marginTop: '1rem' }}>
              {selectedProject.title}
            </h3>
            <p className="explorer-desc" style={{ marginBottom: '1.25rem' }}>
              {selectedProject.summary}
            </p>

            <div style={{ marginBottom: '1.35rem' }}>
              <SchematicPreview nodes={selectedProject.diagramNodes} />
            </div>

            <div className="explorer-tags" style={{ marginBottom: '1.5rem' }}>
              {selectedProject.stack.map((tech) => (
                <span key={tech} className="modern-chip">
                  {tech}
                </span>
              ))}
            </div>

            <div className="bento-hero-actions">
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tangerine-pill"
              >
                <GitHubIcon size={15} />
                View on GitHub
                <ArrowUpRightIcon size={14} />
              </a>
              <button
                type="button"
                className="btn-glass-pill"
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
