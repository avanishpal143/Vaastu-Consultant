import React from 'react';
import { motion } from 'framer-motion';
import { Microscope, ShieldCheck, FileText, Globe, Layers, HeartHandshake } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { WHY_CHOOSE_US } from '../../data';

const ICON_MAP: Record<string, React.FC<{ size?: number; style?: React.CSSProperties }>> = {
  Microscope, ShieldCheck, FileText, Globe, Layers, HeartHandshake,
};

export default function WhyChooseUs() {
  const headerRef = useScrollAnimation<HTMLDivElement>();

  return (
    <section
      className="section-padding"
      style={{ background: 'var(--bg-secondary)', position: 'relative', overflow: 'hidden' }}
      aria-label="Why Choose Us"
    >
      {/* Decoration blobs */}
      <div className="blob" style={{
        position: 'absolute', top: '-8rem', right: '-8rem',
        width: '28rem', height: '28rem',
        background: 'rgba(168,183,154,0.1)', pointerEvents: 'none',
      }} />
      <div className="blob" style={{
        position: 'absolute', bottom: '-8rem', left: '-8rem',
        width: '24rem', height: '24rem',
        background: 'rgba(183,138,58,0.06)', pointerEvents: 'none',
      }} />

      <div className="container-premium" style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div ref={headerRef} className="reveal lg:grid-cols-2" style={{
          display: 'grid', gap: '2.5rem', marginBottom: '3.5rem', alignItems: 'end',
        }}>
          <div>
            <p className="section-label">The Difference</p>
            <h2 className="text-h2" style={{ color: 'var(--text)' }}>
              Why Families &amp; Businesses{' '}
              <span className="gradient-text-green">Trust Us</span>
            </h2>
          </div>
          <p className="text-lead">
            Our approach goes far beyond surface-level remedies. Every consultation
            is a thorough, science-backed analysis personalised to your space, your
            goals, and your life.
          </p>
        </div>

        {/* Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}>
          {WHY_CHOOSE_US.map(({ title, description, icon }, i) => {
            const Icon = ICON_MAP[icon] || ShieldCheck;
            return (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                whileHover={{ y: -5 }}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: '1.5rem',
                  padding: '1.75rem',
                  boxShadow: '0 2px 16px rgba(0,0,0,0.04)',
                  transition: 'box-shadow 0.35s, transform 0.35s',
                  cursor: 'default',
                }}
                className="group"
              >
                <div style={{
                  width: '3rem', height: '3rem', borderRadius: '0.875rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(54,92,77,0.08)', marginBottom: '1.25rem',
                  transition: 'transform 0.3s',
                }}>
                  <Icon size={22} style={{ color: 'var(--green)' }} />
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-head)', fontSize: '1.25rem',
                  fontWeight: 500, color: 'var(--text)', marginBottom: '0.75rem',
                }}>
                  {title}
                </h3>
                <p style={{
                  fontFamily: 'var(--font-body)', fontSize: '0.9rem',
                  lineHeight: 1.72, color: 'var(--text-muted)',
                }}>
                  {description}
                </p>
                {/* Animated underline */}
                <div style={{
                  marginTop: '1.5rem', height: '2px', borderRadius: '2px',
                  width: '0', background: 'linear-gradient(90deg, var(--green), var(--gold))',
                  transition: 'width 0.5s var(--ease-out)',
                }}
                  onMouseEnter={e => (e.currentTarget.style.width = '3rem')}
                  onMouseLeave={e => (e.currentTarget.style.width = '0')}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{ textAlign: 'center', marginTop: '4rem' }}
        >
          <blockquote style={{
            fontFamily: 'var(--font-head)', fontSize: 'clamp(1.4rem, 3vw, 2.1rem)',
            fontWeight: 300, fontStyle: 'italic', lineHeight: 1.45,
            color: 'var(--text)', maxWidth: '680px', margin: '0 auto',
          }}>
            "The space you live in speaks to your soul every day.{' '}
            <span className="gradient-text-gold" style={{ fontStyle: 'normal', fontWeight: 500 }}>
              Make it say the right things.
            </span>"
          </blockquote>
          <cite style={{
            display: 'block', marginTop: '1rem', fontFamily: 'var(--font-body)',
            fontSize: '0.825rem', fontStyle: 'normal', letterSpacing: '0.1em',
            color: 'var(--text-muted)',
          }}>
            — Sonam Sandhu
          </cite>
        </motion.div>
      </div>
    </section>
  );
}
