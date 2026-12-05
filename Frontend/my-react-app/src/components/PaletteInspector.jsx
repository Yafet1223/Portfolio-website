import { useState } from 'react';
import { PALETTE_TOKENS } from '../data/portfolioData';
import { CheckIcon, CloseIcon, CopyIcon } from './Icons';

export default function PaletteInspector({ open, onClose, toneMode, onChangeToneMode }) {
  const [copiedHex, setCopiedHex] = useState('');

  if (!open) return null;

  const copyHex = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      // Ignore if clipboard blocked
    }
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(''), 1500);
  };

  return (
    <aside className="palette-drawer" aria-label="Color palette preview">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.66rem',
              letterSpacing: '0.14em',
              color: 'var(--tangerine-bright)',
              textTransform: 'uppercase',
            }}
          >
            LIVE PALETTE TOKENS
          </span>
          <h4 style={{ margin: '0.2rem 0 0', fontSize: '0.96rem', fontWeight: 700 }}>
            Mocha · Coffee · Tangerine
          </h4>
        </div>
        <button
          type="button"
          className="mobile-menu-btn"
          style={{ display: 'inline-flex', width: '32px', height: '32px' }}
          onClick={onClose}
          aria-label="Close palette drawer"
        >
          <CloseIcon size={16} />
        </button>
      </div>

      {PALETTE_TOKENS.map((token) => (
        <div key={token.hex} className="swatch-row">
          <div className="swatch-chip" style={{ background: token.hex }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '0.84rem', fontWeight: 700 }}>{token.name}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{token.role}</div>
          </div>
          <button
            type="button"
            className="tech-pill"
            onClick={() => copyHex(token.hex)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              color: 'var(--cream-white)',
            }}
          >
            {copiedHex === token.hex ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
            {token.hex}
          </button>
        </div>
      ))}

      <div style={{ marginTop: '0.95rem', paddingTop: '0.85rem', borderTop: '1px solid var(--border-subtle)' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.66rem',
            color: 'var(--text-secondary)',
            marginBottom: '0.5rem',
          }}
        >
          <span>HERO STUDIO TONE</span>
          <span style={{ color: 'var(--tangerine-bright)' }}>{toneMode.toUpperCase()}</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
          <button
            type="button"
            className={`filter-pill ${toneMode === 'roasted' ? 'is-active' : ''}`}
            onClick={() => onChangeToneMode('roasted')}
          >
            Roasted
          </button>
          <button
            type="button"
            className={`filter-pill ${toneMode === 'sunlit' ? 'is-active' : ''}`}
            onClick={() => onChangeToneMode('sunlit')}
          >
            Sunlit
          </button>
        </div>
      </div>
    </aside>
  );
}
