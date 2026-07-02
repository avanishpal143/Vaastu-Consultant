import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { TESTIMONIALS } from '../../data';

const StarRating: React.FC<{ rating: number }> = ({ rating }) => (
  <div style={{ display: 'flex', gap: '0.2rem' }} aria-label={`${rating} out of 5`}>
    {Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={13}
        fill={i < rating ? 'var(--gold)' : 'transparent'}
        style={{ color: i < rating ? 'var(--gold)' : 'rgba(255,255,255,0.25)' }}
      />
    ))}
  </div>
);

const variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 56 : -56, scale: 0.97 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -56 : 56, scale: 0.97 }),
};

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const headerRef = useScrollAnimation<HTMLDivElement>();

  const paginate = useCallback((dir: number) => {
    setDirection(dir);
    setActive(prev => (prev + dir + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    const t = setInterval(() => paginate(1), 5800);
    return () => clearInterval(t);
  }, [paginate]);

  const t = TESTIMONIALS[active];

  return (
    <section
      className="section-padding"
      style={{ background: 'var(--green-dark)', position: 'relative', overflow: 'hidden' }}
      aria-label="Testimonials"
    >
      {/* Background texture */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 18% 50%, rgba(183,138,58,0.08) 0%, transparent 52%), radial-gradient(ellipse at 82% 20%, rgba(168,183,154,0.06) 0%, transparent 52%)',
      }} />

      <div className="container-premium" style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div ref={headerRef} className="reveal" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <p className="section-label" style={{ justifyContent: 'center', color: 'rgba(183,138,58,0.88)' }}>
            Client Stories
          </p>
          <h2 className="text-h2" style={{ color: '#FCFBF8', marginBottom: '0.85rem' }}>
            Lives Transformed by{' '}
            <span style={{ color: 'var(--gold)' }}>Vastu</span>
          </h2>
          <p className="text-lead" style={{ color: 'rgba(252,251,248,0.58)' }}>
            Real results from real people — across India and around the world.
          </p>
        </div>

        {/* Main carousel */}
        <div style={{ maxWidth: '780px', margin: '0 auto' }}>
          <div style={{ position: 'relative', minHeight: '340px' }}>
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={active}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                style={{ position: 'absolute', inset: 0 }}
              >
                <div style={{
                  height: '100%', borderRadius: '1.75rem',
                  padding: 'clamp(2rem, 4vw, 3rem)',
                  display: 'flex', flexDirection: 'column',
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.11)',
                  backdropFilter: 'blur(18px)',
                }}>
                  <Quote size={34} style={{ color: 'var(--gold)', opacity: 0.45, marginBottom: '1.5rem', flexShrink: 0 }} />

                  <blockquote style={{
                    fontFamily: 'var(--font-head)', fontSize: 'clamp(1.1rem, 2.2vw, 1.5rem)',
                    fontWeight: 300, fontStyle: 'italic',
                    lineHeight: 1.62, color: 'rgba(252,251,248,0.92)',
                    flex: 1,
                  }}>
                    "{t.quote}"
                  </blockquote>

                  <div style={{
                    display: 'flex', alignItems: 'center', gap: '1rem',
                    marginTop: '2rem', paddingTop: '1.5rem',
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                  }}>
                    <div style={{
                      width: '3rem', height: '3rem', borderRadius: '50%',
                      overflow: 'hidden', flexShrink: 0,
                      outline: '2px solid var(--gold)', outlineOffset: '2px',
                    }}>
                      <img src={t.avatar} alt={t.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 600, color: '#FCFBF8' }}>
                        {t.name}
                      </p>
                      <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'rgba(252,251,248,0.5)', marginTop: '0.1rem' }}>
                        {t.location} · {t.service}
                      </p>
                    </div>
                    <StarRating rating={t.rating} />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1.75rem' }}>
            {/* Dots */}
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > active ? 1 : -1); setActive(i); }}
                  aria-label={`Testimonial ${i + 1}`}
                  style={{
                    width: i === active ? '2rem' : '0.45rem',
                    height: '0.45rem',
                    borderRadius: '100px',
                    background: i === active ? 'var(--gold)' : 'rgba(255,255,255,0.22)',
                    border: 'none', cursor: 'pointer',
                    transition: 'all 0.3s',
                    padding: 0,
                  }}
                />
              ))}
            </div>
            {/* Arrow buttons */}
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {[{ dir: -1, label: 'Previous', Icon: ChevronLeft }, { dir: 1, label: 'Next', Icon: ChevronRight }].map(({ dir, label, Icon: Ic }) => (
                <button
                  key={label}
                  onClick={() => paginate(dir)}
                  aria-label={label}
                  style={{
                    width: '2.5rem', height: '2.5rem', borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.13)',
                    color: 'rgba(255,255,255,0.72)',
                    cursor: 'pointer', transition: 'background 0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.15)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.07)')}
                >
                  <Ic size={17} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mini grid of other testimonials */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '1rem',
          marginTop: '3rem',
        }}>
          {TESTIMONIALS.filter((_, i) => i !== active).slice(0, 3).map(item => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{
                padding: '1.25rem 1.5rem',
                borderRadius: '1.25rem',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <StarRating rating={item.rating} />
              <p style={{
                fontFamily: 'var(--font-body)', fontSize: '0.86rem',
                lineHeight: 1.68, color: 'rgba(252,251,248,0.62)',
                fontStyle: 'italic', marginTop: '0.75rem',
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}>
                "{item.quote}"
              </p>
              <p style={{
                fontFamily: 'var(--font-body)', fontSize: '0.76rem',
                color: 'rgba(252,251,248,0.4)', marginTop: '0.75rem',
              }}>
                — {item.name}, {item.location}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Rating badge */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ display: 'flex', justifyContent: 'center', marginTop: '2.75rem' }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.75rem',
            padding: '0.75rem 1.5rem', borderRadius: '100px',
            background: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(255,255,255,0.11)',
          }}>
            <div style={{ display: 'flex', gap: '0.2rem' }}>
              {[1,2,3,4,5].map(i => <Star key={i} size={12} fill="var(--gold)" style={{ color: 'var(--gold)' }} />)}
            </div>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'rgba(252,251,248,0.78)' }}>
              4.9 · 200+ Google Reviews
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
