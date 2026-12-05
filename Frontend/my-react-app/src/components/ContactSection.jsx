import { useState } from 'react';
import { SOCIAL_LINKS } from '../data/portfolioData';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from './Icons';
import { ScrollReveal, TextReveal } from './Reveal';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.email);
    } catch {
      // Ignore if clipboard API is unavailable
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `From: ${form.name.trim()} (${form.email.trim()})\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${SOCIAL_LINKS.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section-modern" style={{ paddingBottom: '4rem' }}>
      <div className="container-shell">
        <ScrollReveal variant="scale-in" delay={60}>
          <div className="bento-tile contact-bento-card">
            <div className="contact-left">
              <span className="modern-eyebrow">GET IN TOUCH</span>
              <h2 className="modern-section-title" style={{ marginBottom: '0.9rem' }}>
                <TextReveal text="Let's build" mode="words" delay={80} />{' '}
                <span className="modern-title-serif warm-sand">
                  <TextReveal text="together." mode="words" delay={170} />
                </span>
              </h2>
              <p className="explorer-desc" style={{ maxWidth: '420px' }}>
                Interested in collaborating on AI-powered applications, Python backend systems, or
                real-world engineering challenges? Connect with me directly.
              </p>

              <div className="contact-social-row">
                <button type="button" className="btn-glass-pill" onClick={handleCopyEmail}>
                  {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
                  <span>{copied ? 'Copied!' : SOCIAL_LINKS.email}</span>
                </button>

                <a
                  href={`mailto:${SOCIAL_LINKS.email}`}
                  className="btn-glass-pill"
                  aria-label="Send email"
                >
                  <MailIcon size={15} />
                  <span>Email</span>
                </a>

                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass-pill"
                >
                  <GitHubIcon size={15} />
                  <span>GitHub</span>
                  <ArrowUpRightIcon size={13} />
                </a>

                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass-pill"
                >
                  <LinkedInIcon size={15} />
                  <span>LinkedIn</span>
                  <ArrowUpRightIcon size={13} />
                </a>
              </div>
            </div>

            <form className="contact-glass-form" onSubmit={handleSubmit}>
              <div className="form-two-col">
                <label className="field-label">
                  Name
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    className="modern-input"
                    value={form.name}
                    onChange={(e) => {
                      setSubmitted(false);
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                    }}
                  />
                </label>

                <label className="field-label">
                  Email
                  <input
                    type="email"
                    required
                    placeholder="you@domain.com"
                    className="modern-input"
                    value={form.email}
                    onChange={(e) => {
                      setSubmitted(false);
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                    }}
                  />
                </label>
              </div>

              <label className="field-label">
                Message
                <textarea
                  rows={3}
                  placeholder="Share what we're building..."
                  className="modern-input"
                  style={{ resize: 'vertical' }}
                  value={form.message}
                  onChange={(e) => {
                    setSubmitted(false);
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                  }}
                />
              </label>

              <button
                type="submit"
                className="btn-tangerine-pill"
                style={{ justifyContent: 'center', marginTop: '0.25rem' }}
              >
                {submitted ? (
                  <>
                    <CheckIcon size={15} />
                    Email Draft Opened
                  </>
                ) : (
                  <>
                    Send Message
                    <ArrowRightIcon size={15} />
                  </>
                )}
              </button>
            </form>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
