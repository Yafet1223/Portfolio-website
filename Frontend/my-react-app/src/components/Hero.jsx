import { useState } from 'react';
import heroCutout from '../assets/hero-cutout.png';
import { HERO_DATA } from '../data/portfolioData';
import { ArrowRightIcon } from './Icons';
import { ScrollReveal, TextReveal } from './Reveal';

export default function Hero({ toneMode }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: relX * 14, y: relY * 10 });
  };

  return (
    <section
      id="top"
      className="hero-poster"
      data-tone={toneMode}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
    >
      <div className="hero-poster-vignette" aria-hidden="true" />

      <div className="container-shell hero-poster-stage">
        {/* Giant Masthead Behind the Portrait */}
        <div className="hero-masthead-wrap">
          <h1 className="hero-masthead">
            <TextReveal
              text={HERO_DATA.masthead}
              mode="chars"
              trigger="mount"
              delay={60}
              stagger={55}
              duration={820}
            />
            <sup>®</sup>
          </h1>
        </div>

        {/* Left Mid-Height Editorial Stamp */}
        <ScrollReveal variant="fade-left" delay={420} className="hero-mid-stamp">
          <span className="stamp-label">{HERO_DATA.leftStampTop}</span>
          <span className="stamp-sub">{HERO_DATA.leftStampSub}</span>
        </ScrollReveal>

        {/* Centered Cutout Portrait Overlapping the Giant Masthead */}
        <div className="hero-cutout-layer" aria-hidden="true">
          <div
            className="hero-cutout-frame hero-cutout-entrance"
            style={{
              transform: `translate3d(${tilt.x * -0.75}px, ${tilt.y * -0.5}px, 0)`,
            }}
          >
            <img src={heroCutout} alt="" className="hero-cutout-img" />
          </div>
        </div>

        {/* Bottom Poster Row: Edition Number | Stacked Headline + Tangerine CTA | Tilted Serif */}
        <div className="hero-bottom-grid">
          <ScrollReveal variant="fade-up" delay={480} className="hero-edition-box">
            <span className="hero-edition-num">{HERO_DATA.editionNumber}</span>
            <span className="hero-edition-tag">{HERO_DATA.editionTag}</span>
          </ScrollReveal>

          <div className="hero-center-stack">
            <div className="hero-stacked-words">
              {HERO_DATA.stackedHeadline.map((line, index) => (
                <span key={line} className="hero-stacked-line">
                  <TextReveal
                    text={line}
                    mode="line"
                    trigger="mount"
                    delay={260 + index * 110}
                    duration={720}
                  />
                  {index === HERO_DATA.stackedHeadline.length - 1 && <sup>®</sup>}
                </span>
              ))}
            </div>

            <ScrollReveal variant="scale-in" delay={560}>
              <a href="#work" className="btn-tangerine">
                {HERO_DATA.primaryCta}
                <ArrowRightIcon size={14} />
              </a>
            </ScrollReveal>
          </div>

          <ScrollReveal variant="fade-right" delay={500} className="hero-right-corner">
            <div>
              <span className="stamp-label">{HERO_DATA.rightStampTop}</span>
              <span className="stamp-sub">{HERO_DATA.rightStampSub}</span>
            </div>
            <span className="hero-corner-serif" aria-hidden="true">
              <TextReveal
                text={HERO_DATA.cornerSerif}
                mode="line"
                trigger="mount"
                delay={580}
                duration={780}
              />
            </span>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
