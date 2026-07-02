import React from 'react';
import { useScrollAnimation, useCountUp } from '../../hooks/useScrollAnimation';
import { STATS } from '../../data';

const StatItem: React.FC<{ value: number; suffix: string; label: string; delay: number }> = ({ value, suffix, label, delay }) => {
  const countRef = useCountUp(value, 2000);
  const revealRef = useScrollAnimation<HTMLDivElement>({ threshold: 0.3 });

  return (
    <div
      ref={revealRef}
      className={`reveal delay-${delay}`}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
    >
      <div
        className="stat-number"
        style={{ fontSize: 'clamp(2.75rem, 5vw, 4.25rem)', marginBottom: '0.6rem' }}
      >
        <span ref={countRef} style={{ color: 'var(--green)' }}>0</span>
        <span style={{ color: 'var(--gold)' }}>{suffix}</span>
      </div>
      <div style={{
        fontFamily: 'var(--font-body)',
        fontSize: '0.72rem', fontWeight: 600,
        letterSpacing: '0.14em', textTransform: 'uppercase',
        color: 'var(--text-muted)',
      }}>
        {label}
      </div>
    </div>
  );
};

export default function Stats() {
  return (
    <section style={{ background: 'var(--bg-secondary)', position: 'relative' }}>
      {/* Top accent */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, var(--gold), var(--sage), var(--gold), transparent)',
        opacity: 0.35,
      }} />

      <div className="container-premium" style={{ paddingTop: '4.5rem', paddingBottom: '4.5rem' }}>
        {/* Media logos */}
        <div style={{
          display: 'flex', flexWrap: 'wrap',
          justifyContent: 'center', alignItems: 'center',
          gap: '2rem', marginBottom: '3rem', opacity: 0.38,
        }}>
          {['NDTV', 'Times of India', 'Hindustan Times', 'Aaj Tak', 'Zee News'].map(b => (
            <span key={b} style={{
              fontFamily: 'var(--font-body)', fontSize: '0.72rem',
              fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase',
              color: 'var(--text)',
            }}>{b}</span>
          ))}
        </div>

        {/* Divider with label */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '3.5rem' }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
          <span style={{
            fontFamily: 'var(--font-body)', fontSize: '0.7rem',
            fontWeight: 600, letterSpacing: '0.13em', textTransform: 'uppercase',
            color: 'var(--gold)', whiteSpace: 'nowrap', padding: '0 0.5rem',
          }}>
            Trusted by families &amp; businesses across India
          </span>
          <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
        </div>

        {/* Stats */}
        <div style={{
          gap: '2.5rem',
        }}
          className="grid grid-cols-2 md:grid-cols-4"
        >
          {STATS.map((s, i) => (
            <StatItem key={s.label} value={s.value} suffix={s.suffix} label={s.label} delay={(i + 1) * 100} />
          ))}
        </div>
      </div>

      {/* Bottom accent */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, var(--sage), var(--gold), var(--sage), transparent)',
        opacity: 0.25,
      }} />
    </section>
  );
}
