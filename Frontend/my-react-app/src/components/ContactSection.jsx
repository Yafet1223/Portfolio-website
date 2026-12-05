import { useState } from 'react';
import { ArrowRightIcon, CheckIcon, CopyIcon } from './Icons';
import { ScrollReveal, TextReveal } from './Reveal';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const email = 'hello@yafet.dev';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Ignore if clipboard API is unavailable
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section-block" style={{ paddingTop: '2rem' }}>
      <div className="container-shell">
        <ScrollReveal variant="scale-in" delay={60}>
          <div className="contact-card">
            <div>
              <div className="section-eyebrow">
                <span className="section-eyebrow-tag">04 // INQUIRIES</span>
                <span>CONTACT</span>
              </div>
              <h2 className="section-title" style={{ marginBottom: '1rem' }}>
                <TextReveal text="Let's ship something" mode="words" delay={80} stagger={50} />{' '}
                <span className="section-title-serif">
                  <TextReveal text="bold." mode="words" delay={240} />
                </span>
              </h2>
              <p className="project-desc" style={{ maxWidth: '460px' }}>
                Share your real bio, project descriptions, links, and role focus next and I&apos;ll
                tailor every piece of this Mocha, Coffee &amp; Tangerine layout to you.
              </p>

              <button
                type="button"
                className="contact-email-pill"
                onClick={handleCopyEmail}
              >
                {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
                <span>{copied ? 'Copied to clipboard!' : email}</span>
              </button>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <label className="field-label">
                Your Name
                <input
                  type="text"
                  required
                  placeholder="Alex Rivera"
                  className="field-input"
                  value={form.name}
                  onChange={(e) => {
                    setSubmitted(false);
                    setForm((prev) => ({ ...prev, name: e.target.value }));
                  }}
                />
              </label>

              <label className="field-label">
                Email Address
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  className="field-input"
                  value={form.email}
                  onChange={(e) => {
                    setSubmitted(false);
                    setForm((prev) => ({ ...prev, email: e.target.value }));
                  }}
                />
              </label>

              <label className="field-label">
                Project Brief
                <textarea
                  rows={3}
                  placeholder="Tell me what we're building..."
                  className="field-input"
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
                className="btn-tangerine"
                style={{ justifyContent: 'center', marginTop: '0.35rem' }}
              >
                {submitted ? (
                  <>
                    <CheckIcon size={15} />
                    Message Preview Sent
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
