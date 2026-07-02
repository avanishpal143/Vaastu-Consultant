import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Building2, Factory, Hotel, MapPin, ShoppingBag, Store, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../data';

const ICON_MAP: Record<string, React.FC<{ size?: number; style?: React.CSSProperties }>> = {
  Home, Building2, Factory, Hotel, MapPin, ShoppingBag, Store, TrendingUp,
};

export default function ServicesPage() {
  const [active, setActive] = useState(SERVICES[0].id);
  const svc = SERVICES.find(s => s.id === active) || SERVICES[0];

  return (
    <main style={{ background: 'var(--bg-primary)' }}>

      {/* Hero */}
      <section className="page-hero">
        <div className="page-hero-overlay" />
        <div className="container-premium" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} style={{ maxWidth: '640px' }}>
            <p className="section-label" style={{ color: 'rgba(183,138,58,0.88)' }}>What We Offer</p>
            <h1 className="text-hero" style={{ color: '#FCFBF8', marginBottom: '1rem' }}>
              Complete Vastu{' '}
              <span style={{ color: 'var(--gold)' }}>Consulting Services</span>
            </h1>
            <p className="text-lead" style={{ color: 'rgba(252,251,248,0.62)' }}>
              From residential homes to industrial complexes — every space aligned for harmony, health, and prosperity.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Interactive Explorer */}
      <section className="section-padding">
        <div className="container-premium">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <p className="section-label" style={{ justifyContent: 'center' }}>Explore</p>
            <h2 className="text-h2" style={{ color: 'var(--text)' }}>
              Our <span className="gradient-text-green">Service Portfolio</span>
            </h2>
          </div>

          <div style={{ display: 'grid', gap: '2rem' }} className="lg:grid-cols-3">
            {/* Tabs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {SERVICES.map(s => {
                const Icon = ICON_MAP[s.icon] || Home;
                const isA  = s.id === active;
                return (
                  <button
                    key={s.id}
                    onClick={() => setActive(s.id)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '0.875rem',
                      padding: '0.875rem 1.1rem', borderRadius: '1rem', textAlign: 'left',
                      background: isA ? 'var(--green)' : 'var(--bg-card)',
                      border: `1.5px solid ${isA ? 'var(--green)' : 'var(--border)'}`,
                      boxShadow: isA ? '0 6px 20px rgba(54,92,77,0.22)' : 'none',
                      cursor: 'pointer', transition: 'all 0.25s',
                    }}
                  >
                    <div style={{
                      width: '2.25rem', height: '2.25rem', borderRadius: '0.625rem', flexShrink: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: isA ? 'rgba(255,255,255,0.14)' : 'rgba(54,92,77,0.07)',
                    }}>
                      <Icon size={16} style={{ color: isA ? '#fff' : 'var(--green)' }} />
                    </div>
                    <div>
                      <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 600, color: isA ? '#fff' : 'var(--text)' }}>
                        {s.title}
                      </p>
                      <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: isA ? 'rgba(255,255,255,0.68)' : 'var(--text-muted)' }}>
                        {s.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Detail panel */}
            <div className="col-span-1 lg:col-span-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.35 }}
                  style={{
                    background: 'var(--bg-card)', border: '1px solid var(--border)',
                    borderRadius: '1.75rem', overflow: 'hidden',
                    boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
                  }}
                >
                  <div className="img-zoom-wrap" style={{ height: '260px' }}>
                    <img src={svc.image} alt={svc.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ padding: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.4rem' }}>
                      {svc.subtitle}
                    </p>
                    <h3 className="text-h3" style={{ color: 'var(--text)', marginBottom: '1rem' }}>{svc.title}</h3>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.925rem', lineHeight: 1.76, color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                      {svc.description}
                    </p>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text)', marginBottom: '0.875rem' }}>
                      Key Benefits
                    </p>
                    <div style={{ gap: '0.55rem', marginBottom: '1.75rem' }} className="grid grid-cols-1 sm:grid-cols-2">
                      {svc.benefits.map(b => (
                        <div key={b} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <CheckCircle size={14} style={{ color: 'var(--green)', flexShrink: 0 }} />
                          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--text-muted)' }}>{b}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                      <Link to={`/services/${svc.slug}`} className="btn-secondary" style={{ fontSize: '0.82rem' }}>
                        Learn More <ArrowRight size={14} />
                      </Link>
                      <Link to="/contact" className="btn-primary" style={{ fontSize: '0.82rem' }}>
                        Book This Consultation <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container-premium">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <p className="section-label" style={{ justifyContent: 'center' }}>Compare</p>
            <h2 className="text-h2" style={{ color: 'var(--text)' }}>
              Consultation <span className="gradient-text-green">Packages</span>
            </h2>
          </div>

          <div style={{ display: 'grid', gap: '1.5rem' }} className="md:grid-cols-3">
            {[
              { name: 'Essentials', price: 'Starting ₹5,000', tag: '', highlight: false,
                features: ['Single zone analysis', 'Digital floor plan review', 'Written report', 'Email support', '1 follow-up call'],
                cta: 'Book Essentials' },
              { name: 'Comprehensive', price: 'Starting ₹15,000', tag: 'Most Popular', highlight: true,
                features: ['Full property analysis', 'On-site OR detailed virtual', 'Illustrated PDF report', 'WhatsApp support', '30-day follow-up', 'Occupant energy matching'],
                cta: 'Book Comprehensive' },
              { name: 'Premium', price: 'Starting ₹35,000', tag: 'Best Value', highlight: false,
                features: ['Complete property + expansion', 'On-site visit included', 'Premium illustrated report', 'Dedicated 3-month support', '3 follow-up reviews', 'Astro-Vastu analysis', 'Interior colour consultation'],
                cta: 'Book Premium' },
            ].map((pkg, i) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{
                  position: 'relative',
                  background: 'var(--bg-card)',
                  border: `${pkg.highlight ? '2px' : '1px'} solid ${pkg.highlight ? 'var(--green)' : 'var(--border)'}`,
                  borderRadius: '1.5rem',
                  padding: '2rem',
                  boxShadow: pkg.highlight ? '0 8px 40px rgba(54,92,77,0.14)' : '0 2px 16px rgba(0,0,0,0.04)',
                }}
              >
                {pkg.tag && (
                  <div style={{
                    position: 'absolute', top: '-0.85rem', left: '50%', transform: 'translateX(-50%)',
                    fontFamily: 'var(--font-body)', fontSize: '0.68rem', fontWeight: 700,
                    letterSpacing: '0.08em', textTransform: 'uppercase',
                    padding: '0.3rem 1rem', borderRadius: '100px',
                    background: 'var(--green)', color: '#fff',
                    whiteSpace: 'nowrap',
                  }}>
                    {pkg.tag}
                  </div>
                )}
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.4rem' }}>
                  {pkg.name}
                </p>
                <p style={{ fontFamily: 'var(--font-head)', fontSize: '1.6rem', fontWeight: 500, color: 'var(--text)', marginBottom: '1.5rem' }}>
                  {pkg.price}
                </p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '2rem' }}>
                  {pkg.features.map(f => (
                    <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                      <CheckCircle size={14} style={{ color: 'var(--green)', flexShrink: 0, marginTop: '0.15rem' }} />
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--text-muted)' }}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={pkg.highlight ? 'btn-primary' : 'btn-secondary'}
                  style={{ width: '100%', justifyContent: 'center', fontSize: '0.82rem' }}
                >
                  {pkg.cta}
                </Link>
              </motion.div>
            ))}
          </div>
          <p style={{ textAlign: 'center', fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '1.5rem' }}>
            * Pricing varies by property size and complexity. Contact us for a custom quote.
          </p>
        </div>
      </section>
    </main>
  );
}
