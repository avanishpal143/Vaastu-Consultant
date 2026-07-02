import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, BookOpen, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const TIMELINE = [
  { year: '2009', title: 'Founded Practice',      desc: 'Began personalised Vastu consultations in Delhi NCR.' },
  { year: '2013', title: 'Pan-India Expansion',   desc: 'Extended across 20+ cities; first corporate clients.' },
  { year: '2017', title: 'International Reach',   desc: 'First consultations in UAE, UK, and Singapore.' },
  { year: '2021', title: 'Remote Framework',      desc: 'Launched structured digital consultation system.' },
  { year: '2024', title: '2500+ Projects',        desc: 'Milestone of 2500 transformations across all property types.' },
];

const CREDENTIALS = [
  { icon: Award,    label: 'Certified Vastu Expert', sub: 'Council of Architecture India' },
  { icon: BookOpen, label: 'Published Author',        sub: 'Vastu & Modern Living (2019)' },
  { icon: Users,    label: '2500+ Clients',           sub: 'Across 40+ cities worldwide' },
];

export default function AboutPreview() {
  const leftRef  = useScrollAnimation<HTMLDivElement>({ threshold: 0.12 });
  const rightRef = useScrollAnimation<HTMLDivElement>({ threshold: 0.12 });

  return (
    <section
      className="section-padding"
      style={{ background: 'var(--bg-primary)' }}
      aria-label="About Sonam Sandhu"
    >
      <div className="container-premium">
        <div style={{
          gap: '4rem',
          alignItems: 'center',
        }}
          className="grid grid-cols-1 lg:grid-cols-2 lg:gap-20"
        >

          {/* ── Left: Photo ─────────────────────────────────────────────── */}
          <div ref={leftRef} className="reveal-left">
            <div style={{ position: 'relative' }}>
              {/* Image */}
              <div
                className="img-zoom-wrap"
                style={{ borderRadius: '2rem', aspectRatio: '4/5', maxHeight: '580px', overflow: 'hidden' }}
              >
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80"
                  alt="Sonam Sandhu — Vastu Consultant"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  loading="lazy"
                />
                {/* Gradient overlay */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(30,52,43,0.6) 0%, transparent 55%)',
                }} />
                {/* Name tag overlay */}
                <div style={{
                  position: 'absolute', bottom: '1.5rem', left: '1.5rem', right: '1.5rem',
                }}>
                  <div className="card-glass" style={{ padding: '1rem 1.25rem' }}>
                    <p style={{
                      fontFamily: 'var(--font-head)', fontSize: '1.2rem',
                      fontWeight: 500, color: 'var(--text)',
                    }}>
                      Sonam Sandhu
                    </p>
                    <p style={{
                      fontFamily: 'var(--font-body)', fontSize: '0.8rem',
                      color: 'var(--text-muted)', letterSpacing: '0.06em', marginTop: '0.15rem',
                    }}>
                      Holistic Vastu Consultant · 15+ years
                    </p>
                  </div>
                </div>
              </div>

              {/* Background blob */}
              <div className="blob" style={{
                position: 'absolute', bottom: '-1.5rem', left: '-1.5rem',
                width: '14rem', height: '14rem',
                background: 'var(--beige)', opacity: 0.65, zIndex: -1,
              }} />

              {/* Floating credential cards — desktop only */}
              <div style={{ position: 'absolute', right: '-1.5rem', top: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
                className="hidden xl:flex">
                {CREDENTIALS.map(({ icon: Icon, label, sub }) => (
                  <motion.div
                    key={label}
                    whileHover={{ x: -4 }}
                    className="card-glass"
                    style={{ padding: '0.85rem 1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', width: '220px' }}
                  >
                    <div style={{
                      width: '2.25rem', height: '2.25rem', borderRadius: '0.65rem',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                      background: 'rgba(54,92,77,0.1)',
                    }}>
                      <Icon size={15} style={{ color: 'var(--green)' }} />
                    </div>
                    <div>
                      <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text)', lineHeight: 1.3 }}>{label}</p>
                      <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>{sub}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right: Story ────────────────────────────────────────────── */}
          <div ref={rightRef} className="reveal-right">
            <p className="section-label">Our Story</p>

            <h2 className="text-h2" style={{ color: 'var(--text)', marginBottom: '1.5rem' }}>
              Where Ancient Wisdom Meets{' '}
              <span className="gradient-text-green">Modern Science</span>
            </h2>

            <p className="text-lead" style={{ marginBottom: '1.25rem' }}>
              Sonam Sandhu founded this practice with a single conviction — that the spaces
              we inhabit profoundly shape the quality of our lives, relationships, and prosperity.
            </p>
            <p style={{
              fontFamily: 'var(--font-body)', fontSize: 'var(--font-size-body)',
              color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '2.5rem',
            }}>
              Drawing on 15+ years of dedicated practice, thousands of site analyses, and a
              rigorous scientific approach, Sonam blends the timeless principles of Vastu Shastra
              with contemporary spatial design — delivering practical, non-demolition solutions
              that genuinely transform lives.
            </p>

            {/* Mission / Vision */}
            <div style={{ gap: '1rem', marginBottom: '2.5rem' }} className="grid grid-cols-1 sm:grid-cols-2">
              {[
                { title: 'Mission', text: 'Make every building a sanctuary of health, harmony, and abundance.' },
                { title: 'Vision',  text: 'A world where every family and business thrives in Vastu-aligned spaces.' },
              ].map(({ title, text }) => (
                <div key={title} style={{
                  padding: '1.25rem',
                  borderRadius: '1rem',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border)',
                }}>
                  <p style={{
                    fontFamily: 'var(--font-body)', fontSize: '0.7rem',
                    fontWeight: 600, letterSpacing: '0.13em', textTransform: 'uppercase',
                    color: 'var(--gold)', marginBottom: '0.6rem',
                  }}>
                    {title}
                  </p>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', lineHeight: 1.65, color: 'var(--text-muted)' }}>
                    {text}
                  </p>
                </div>
              ))}
            </div>

            {/* Timeline */}
            <div style={{ position: 'relative', paddingLeft: '1.5rem', marginBottom: '2.5rem' }}>
              <div style={{
                position: 'absolute', left: 0, top: 0, bottom: 0, width: '1px',
                background: 'linear-gradient(to bottom, var(--green), var(--gold), transparent)',
              }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {TIMELINE.map(({ year, title, desc }, i) => (
                  <motion.div
                    key={year}
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.09, duration: 0.5 }}
                    style={{ position: 'relative' }}
                  >
                    {/* Dot */}
                    <div style={{
                      position: 'absolute', left: '-1.9rem', top: '0.3rem',
                      width: '0.65rem', height: '0.65rem', borderRadius: '50%',
                      background: 'var(--bg-primary)',
                      border: `2px solid ${i === TIMELINE.length - 1 ? 'var(--gold)' : 'var(--green)'}`,
                    }} />
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', marginBottom: '0.2rem' }}>
                      <span style={{
                        fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 700,
                        letterSpacing: '0.1em', color: 'var(--gold)',
                      }}>{year}</span>
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text)' }}>
                        {title}
                      </span>
                    </div>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.825rem', lineHeight: 1.6, color: 'var(--text-muted)' }}>
                      {desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            <Link to="/about" className="btn-secondary">
              Read Full Story
              <ArrowRight size={15} />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
