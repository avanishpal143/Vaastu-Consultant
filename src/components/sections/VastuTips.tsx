import React from 'react';
import { motion } from 'framer-motion';
import { Compass, DoorOpen, Flame, Moon, Square, Wind, ArrowRight, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { VASTU_TIPS } from '../../data';

const ICON_MAP: Record<string, React.FC<{ size?: number; style?: React.CSSProperties }>> = {
  Compass, DoorOpen, Flame, Moon, Square, Wind,
};

const DIR_COLOR: Record<string, string> = {
  'North-East': '#365C4D',
  'North / East': '#4A7A65',
  'South-East': '#B78A3A',
  'South-West': '#7A5A14',
  'All Zones': '#A8B79A',
};

export default function VastuTips() {
  const headerRef = useScrollAnimation<HTMLDivElement>();

  return (
    <section
      className="section-padding"
      style={{ background: 'var(--bg-secondary)' }}
      aria-label="Vastu Tips"
      id="tips"
    >
      <div className="container-premium">
        {/* Header */}
        <div ref={headerRef} className="reveal" style={{
          display: 'flex', flexWrap: 'wrap',
          alignItems: 'flex-end', justifyContent: 'space-between',
          gap: '1.5rem', marginBottom: '3.5rem',
        }}>
          <div>
            <p className="section-label">Weekly Wisdom</p>
            <h2 className="text-h2" style={{ color: 'var(--text)' }}>
              Essential Vastu{' '}
              <span className="gradient-text-gold">Tips for You</span>
            </h2>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <a
              href="#"
              className="btn-secondary"
              style={{ fontSize: '0.78rem', padding: '0.72rem 1.4rem' }}
              onClick={e => e.preventDefault()}
            >
              <Download size={14} />
              Download PDF Guide
            </a>
            <Link
              to="/blog"
              className="btn-primary"
              style={{ fontSize: '0.78rem', padding: '0.72rem 1.4rem' }}
            >
              All Articles
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}>
          {VASTU_TIPS.map((tip, i) => {
            const Icon = ICON_MAP[tip.icon] || Compass;
            const color = DIR_COLOR[tip.direction.trim()] || 'var(--green)';

            return (
              <motion.article
                key={tip.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: i * 0.07 }}
                className="card-premium"
                style={{ padding: '1.75rem' }}
              >
                {/* Top row */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                  <div style={{
                    width: '2.75rem', height: '2.75rem', borderRadius: '0.875rem',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: `${color}14`, flexShrink: 0,
                  }}>
                    <Icon size={19} style={{ color }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.35rem' }}>
                    <span style={{
                      fontFamily: 'var(--font-body)', fontSize: '0.67rem', fontWeight: 600,
                      letterSpacing: '0.06em', textTransform: 'uppercase',
                      padding: '0.25rem 0.7rem', borderRadius: '100px',
                      background: `${color}12`, color, border: `1px solid ${color}24`,
                    }}>
                      {tip.direction}
                    </span>
                    <span className="badge badge-green" style={{ fontSize: '0.64rem' }}>
                      {tip.category}
                    </span>
                  </div>
                </div>

                <h3 style={{
                  fontFamily: 'var(--font-head)', fontSize: '1.2rem',
                  fontWeight: 500, color: 'var(--text)',
                  marginBottom: '0.75rem', lineHeight: 1.28,
                }}>
                  {tip.title}
                </h3>
                <p style={{
                  fontFamily: 'var(--font-body)', fontSize: '0.875rem',
                  lineHeight: 1.72, color: 'var(--text-muted)',
                }}>
                  {tip.description}
                </p>

                {/* Hover accent */}
                <div style={{
                  marginTop: '1.25rem', height: '2px', borderRadius: '2px',
                  width: '0', background: `linear-gradient(90deg, ${color}, transparent)`,
                  transition: 'width 0.5s var(--ease-out)',
                }}
                  onMouseEnter={e => (e.currentTarget.style.width = '4rem')}
                  onMouseLeave={e => (e.currentTarget.style.width = '0')}
                />
              </motion.article>
            );
          })}
        </div>

        {/* CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            marginTop: '3.5rem',
            borderRadius: '1.75rem',
            overflow: 'hidden',
            background: 'linear-gradient(135deg, var(--green) 0%, var(--green-dark) 100%)',
            position: 'relative',
          }}
        >
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'radial-gradient(ellipse at 80% 50%, rgba(183,138,58,0.22) 0%, transparent 58%)',
          }} />
          <div style={{
            position: 'relative', zIndex: 1,
            display: 'flex', flexWrap: 'wrap',
            alignItems: 'center', justifyContent: 'space-between',
            gap: '1.5rem',
            padding: 'clamp(2rem, 4vw, 2.5rem) clamp(1.5rem, 5vw, 3rem)',
          }}>
            <div>
              <p style={{
                fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 600,
                letterSpacing: '0.14em', textTransform: 'uppercase',
                color: 'rgba(212,168,83,0.88)', marginBottom: '0.5rem',
              }}>
                Personalised Analysis
              </p>
              <h3 style={{
                fontFamily: 'var(--font-head)',
                fontSize: 'clamp(1.4rem, 3vw, 1.9rem)', fontWeight: 500,
                color: '#FCFBF8', marginBottom: '0.4rem',
              }}>
                Get a Free 15-Minute Vastu Checkup
              </h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'rgba(252,251,248,0.62)' }}>
                Share your floor plan and get personalised insights — no obligation.
              </p>
            </div>
            <Link to="/contact" className="btn-gold" style={{ flexShrink: 0 }}>
              Claim Free Checkup
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
