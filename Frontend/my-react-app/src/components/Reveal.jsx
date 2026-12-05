import { useEffect, useState } from 'react';
import { useInViewOnce } from '../hooks/useInViewOnce';

export function ScrollReveal({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 760,
  className = '',
  style = {},
  as: Tag = 'div',
}) {
  const [ref, visible] = useInViewOnce();

  return (
    <Tag
      ref={ref}
      className={`scroll-reveal sr-${variant} ${visible ? 'is-visible' : ''} ${className}`}
      style={{
        '--sr-delay': `${delay}ms`,
        '--sr-duration': `${duration}ms`,
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}

export function TextReveal({
  text,
  mode = 'words',
  trigger = 'scroll',
  delay = 0,
  stagger = 55,
  duration = 720,
  className = '',
  style = {},
}) {
  const [ref, inView] = useInViewOnce({ threshold: 0.18, rootMargin: '0px 0px -30px 0px' });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (trigger !== 'mount') return;
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, [trigger]);

  const active = trigger === 'mount' ? mounted : inView;
  const tokens =
    mode === 'chars'
      ? Array.from(text)
      : mode === 'line'
        ? [text]
        : text.split(' ');

  return (
    <span
      ref={trigger === 'scroll' ? ref : undefined}
      className={`text-reveal ${active ? 'is-visible' : ''} ${className}`}
      style={style}
      aria-label={text}
    >
      {tokens.map((token, index) => (
        <span key={`${token}-${index}`} className="tr-mask" aria-hidden="true">
          <span
            className="tr-unit"
            style={{
              '--tr-delay': `${delay + index * stagger}ms`,
              '--tr-duration': `${duration}ms`,
            }}
          >
            {token === ' ' ? '\u00A0' : token}
          </span>
          {mode === 'words' && index < tokens.length - 1 ? '\u00A0' : null}
        </span>
      ))}
    </span>
  );
}

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
    };

    const rafId = requestAnimationFrame(updateProgress);
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <div
        className="scroll-progress-fill"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
