import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Globe, Star, Users, Heart } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { LogoMark } from '../components/logo/Logo';
import { Link } from 'react-router-dom';

const TIMELINE = [
  { year: '2009', title: 'Foundation',               desc: 'Began formal Vastu practice after years of study under master practitioners in Delhi. First 50 residential consultations in NCR.' },
  { year: '2011', title: 'First Corporate Client',   desc: 'Consulted for a major IT firm in Gurugram — a pivotal project demonstrating Vastu\'s measurable impact on workplace productivity.' },
  { year: '2013', title: 'Pan-India Operations',     desc: 'Expanded to 20+ cities including Mumbai, Bengaluru, Chennai, Hyderabad, and Pune with a travel-based consultation model.' },
  { year: '2016', title: 'International Projects',   desc: 'First consultations in Dubai, Singapore, and London — proving that Vastu principles transcend geography and culture.' },
  { year: '2019', title: 'Published Author',         desc: '"Vastu & Modern Living" released — a practical guide bridging ancient Vastu science with contemporary design.' },
  { year: '2021', title: 'Remote Consultation',      desc: 'Developed a comprehensive digital consultation system, making expert Vastu guidance accessible anywhere in the world.' },
  { year: '2024', title: '2500+ Transformations',    desc: 'Crossed the milestone of 2500 successful consultations with a 98%+ client satisfaction rate across all project types.' },
];

const VALUES = [
  { icon: Star,     title: 'Integrity',      desc: 'Honest, unbiased recommendations — remedies prescribed only when genuinely needed.' },
  { icon: BookOpen, title: 'Knowledge',      desc: 'Continuous research combining classical Vastu texts with modern spatial science.' },
  { icon: Heart,    title: 'Compassion',     desc: 'Every consultation is personal. We treat each client\'s space as if it were our own.' },
  { icon: Globe,    title: 'Accessibility',  desc: 'Premium expertise made accessible through remote consultations and transparent pricing.' },
];

const ACHIEVEMENTS = [
  { label: 'Years of Practice',    value: '15+' },
  { label: 'Projects Completed',   value: '2500+' },
  { label: 'Cities Served',        value: '40+' },
  { label: 'Countries Reached',    value: '8+' },
  { label: 'Client Satisfaction',  value: '98%' },
  { label: 'Corporate Clients',    value: '200+' },
];

export default function AboutPage() {
  const storyLeftRef = useScrollAnimation<HTMLDivElement>();
  const storyRightRef = useScrollAnimation<HTMLDivElement>();

  return (
    <main style={{ background: 'var(--bg-primary)' }}>

      {/* Hero */}
      <section className="page-hero">
        <div className="page-hero-overlay" />
        <motion.div
          style={{ position: 'absolute', right: '5%', top: '15%', opacity: 0.1, pointerEvents: 'none' }}
          className="hidden lg:block"
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
        >
          <LogoMark size={280} theme="gold" />
        </motion.div>
        <div className="container-premium" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ maxWidth: '640px' }}>
            <p className="section-label" style={{ color: 'rgba(183,138,58,0.88)' }}>Our Story</p>
            <h1 className="text-hero" style={{ color: '#FCFBF8', marginBottom: '1rem' }}>
              Meet Sonam Sandhu —<br />
              <span style={{ color: 'var(--gold)' }}>Vastu Consultant</span>
            </h1>
            <p className="text-lead" style={{ color: 'rgba(252,251,248,0.65)' }}>
              15 years. 2500+ transformations. One unwavering belief — the spaces we inhabit shape the lives we lead.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container-premium">
          <div style={{ display: 'grid', gap: '4rem', alignItems: 'center' }} className="lg:grid-cols-2 lg:gap-16">
            <div ref={storyLeftRef} className="reveal-left">
              <div className="img-zoom-wrap" style={{ borderRadius: '2rem', aspectRatio: '3/4', maxHeight: '580px', overflow: 'hidden' }}>
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80"
                  alt="Sonam Sandhu"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            </div>

            <div ref={storyRightRef} className="reveal-right">
              <p className="section-label">The Founder</p>
              <h2 className="text-h2" style={{ color: 'var(--text)', marginBottom: '1.5rem' }}>
                A Life Dedicated to{' '}
                <span className="gradient-text-green">Spatial Harmony</span>
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontFamily: 'var(--font-body)', fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--text-muted)' }}>
                <p>Sonam Sandhu's journey into Vastu Shastra began not in a classroom, but in her own childhood home — where she observed firsthand how changes in space arrangement brought tangible shifts in her family's wellbeing.</p>
                <p>That early intuition led to years of rigorous study under master practitioners, deep research into Vedic architecture texts, and eventually a formal practice that now spans 15 years, 40+ cities, and thousands of transformed spaces.</p>
                <p>What sets Sonam apart is her refusal to rely on superstition or ritual. Every recommendation is grounded in the physics of space — directional energy, elemental balance, natural light, and the psychology of human perception.</p>
                <p>Today, Sonam consults for homeowners, Fortune 500 companies, luxury hotels, and industrial groups across India and internationally — always with the same personal attention and scientific rigour.</p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '2rem' }}>
                {['Certified Vastu Expert', 'Published Author', 'Speaker & Educator', 'Corporate Consultant'].map(c => (
                  <span key={c} className="badge badge-green">{c}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container-premium">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <p className="section-label" style={{ justifyContent: 'center' }}>By the Numbers</p>
            <h2 className="text-h2" style={{ color: 'var(--text)' }}>
              15 Years of <span className="gradient-text-gold">Measurable Impact</span>
            </h2>
          </div>
          <div style={{ gap: '1rem' }} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {ACHIEVEMENTS.map(({ label, value }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                style={{
                  textAlign: 'center', padding: '1.5rem 1rem',
                  background: 'var(--bg-card)', border: '1px solid var(--border)',
                  borderRadius: '1.25rem',
                  boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                }}
              >
                <div className="stat-number" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'var(--green)', marginBottom: '0.4rem' }}>
                  {value}
                </div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                  {label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding">
        <div className="container-premium">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <p className="section-label" style={{ justifyContent: 'center' }}>The Journey</p>
            <h2 className="text-h2" style={{ color: 'var(--text)' }}>
              A Timeline of <span className="gradient-text-green">Growth</span>
            </h2>
          </div>

          <div style={{ position: 'relative', maxWidth: '760px', margin: '0 auto' }}>
            <div style={{
              position: 'absolute', left: '2rem', top: 0, bottom: 0, width: '1px',
              background: 'linear-gradient(to bottom, var(--green), var(--gold), transparent)',
              opacity: 0.28,
            }} className="hidden md:block" />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              {TIMELINE.map(({ year, title, desc }, i) => (
                <motion.div
                  key={year}
                  initial={{ opacity: 0, x: -22 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.55 }}
                  style={{ display: 'flex', gap: '1.5rem', paddingLeft: '0' }}
                  className="md:pl-20 relative"
                >
                  {/* Year node */}
                  <div className="hidden md:flex" style={{ position: 'absolute', left: 0, width: '4rem', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{
                      width: '2.5rem', height: '2.5rem', borderRadius: '50%',
                      border: `2px solid ${i % 2 === 0 ? 'var(--green)' : 'var(--gold)'}`,
                      background: 'var(--bg-primary)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      zIndex: 1,
                      fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 700,
                      color: i % 2 === 0 ? 'var(--green)' : 'var(--gold)',
                    }}>
                      {year.slice(2)}
                    </div>
                  </div>

                  <div style={{
                    flex: 1,
                    background: 'var(--bg-card)', border: '1px solid var(--border)',
                    borderRadius: '1.25rem', padding: '1.35rem 1.5rem',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                  }}>
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--gold)' }}>
                      {year}
                    </span>
                    <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.2rem', fontWeight: 500, color: 'var(--text)', margin: '0.2rem 0 0.4rem' }}>
                      {title}
                    </h3>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', lineHeight: 1.7, color: 'var(--text-muted)' }}>
                      {desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container-premium">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <p className="section-label" style={{ justifyContent: 'center' }}>What We Stand For</p>
            <h2 className="text-h2" style={{ color: 'var(--text)' }}>
              Our Core <span className="gradient-text-gold">Values</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.25rem' }}>
            {VALUES.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{
                  background: 'var(--bg-card)', border: '1px solid var(--border)',
                  borderRadius: '1.5rem', padding: '2rem 1.5rem',
                  textAlign: 'center',
                  boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                  transition: 'transform 0.35s, box-shadow 0.35s',
                }}
                whileHover={{ y: -5 }}
              >
                <div style={{
                  width: '3rem', height: '3rem', borderRadius: '0.875rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(54,92,77,0.08)', margin: '0 auto 1.25rem',
                }}>
                  <Icon size={22} style={{ color: 'var(--green)' }} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.25rem', fontWeight: 500, color: 'var(--text)', marginBottom: '0.75rem' }}>
                  {title}
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', lineHeight: 1.72, color: 'var(--text-muted)' }}>
                  {desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding" style={{ background: 'var(--green-dark)' }}>
        <div className="container-premium" style={{ textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-h2" style={{ color: '#FCFBF8', marginBottom: '1rem' }}>Ready to Work Together?</h2>
            <p className="text-lead" style={{ color: 'rgba(252,251,248,0.62)', marginBottom: '2rem' }}>
              Book a consultation and take the first step toward a space that truly works for you.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
              <Link to="/contact" className="btn-gold">Book Consultation</Link>
              <Link to="/services" className="btn-secondary" style={{ borderColor: 'rgba(255,255,255,0.28)', color: 'rgba(255,255,255,0.82)' }}>
                View Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
