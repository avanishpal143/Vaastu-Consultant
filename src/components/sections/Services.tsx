import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Home, Building2, Factory, Hotel, MapPin, ShoppingBag, Store, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { SERVICES } from '../../data';

const ICON_MAP: Record<string, React.FC<{ size?: number; style?: React.CSSProperties }>> = {
  Home, Building2, Factory, Hotel, MapPin, ShoppingBag, Store, TrendingUp,
};

const ServiceCard: React.FC<{ service: typeof SERVICES[0]; index: number }> = ({ service, index }) => {
  const [hovered, setHovered] = useState(false);
  const Icon = ICON_MAP[service.icon] || Home;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.65, delay: (index % 4) * 0.09, ease: [0.16, 1, 0.3, 1] }}
      className="card-premium"
      style={{ overflow: 'hidden' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="img-zoom-wrap" style={{ height: '210px', position: 'relative' }}>
        <img
          src={service.image}
          alt={service.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          loading="lazy"
        />
        {/* Overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: hovered
            ? 'linear-gradient(to top, rgba(30,52,43,0.88) 0%, rgba(30,52,43,0.4) 55%, transparent 100%)'
            : 'linear-gradient(to top, rgba(20,20,20,0.55) 0%, transparent 60%)',
          transition: 'background 0.5s',
        }} />
        {/* Icon badge */}
        <div style={{
          position: 'absolute', top: '1rem', left: '1rem',
          width: '2.5rem', height: '2.5rem', borderRadius: '0.75rem',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: hovered ? 'var(--gold)' : 'rgba(255,255,255,0.94)',
          boxShadow: '0 4px 14px rgba(0,0,0,0.14)',
          transition: 'background 0.3s',
        }}>
          <Icon size={17} style={{ color: hovered ? '#fff' : 'var(--green)' }} />
        </div>
        {/* Hover benefits */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.22 }}
              style={{ position: 'absolute', bottom: '1rem', left: '1rem', right: '1rem' }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {service.benefits.slice(0, 3).map(b => (
                  <span key={b} style={{
                    fontFamily: 'var(--font-body)', fontSize: '0.7rem',
                    padding: '0.3rem 0.7rem', borderRadius: '100px',
                    background: 'rgba(255,255,255,0.15)', color: '#fff',
                    border: '1px solid rgba(255,255,255,0.22)',
                    backdropFilter: 'blur(8px)',
                  }}>{b}</span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Content */}
      <div style={{ padding: '1.5rem' }}>
        <p style={{
          fontFamily: 'var(--font-body)', fontSize: '0.68rem',
          fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase',
          color: 'var(--gold)', marginBottom: '0.4rem',
        }}>{service.subtitle}</p>
        <h3 style={{
          fontFamily: 'var(--font-head)', fontSize: '1.2rem',
          fontWeight: 500, color: 'var(--text)', marginBottom: '0.75rem', lineHeight: 1.25,
        }}>{service.title}</h3>
        <p style={{
          fontFamily: 'var(--font-body)', fontSize: '0.875rem',
          lineHeight: 1.7, color: 'var(--text-muted)', marginBottom: '1.25rem',
        }}>
          {service.description.slice(0, 105)}…
        </p>
        <Link
          to={`/services/${service.slug}`}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
            fontFamily: 'var(--font-body)', fontSize: '0.82rem',
            fontWeight: 600, color: 'var(--green)',
            transition: 'gap 0.2s',
          }}
        >
          Explore Service
          <ArrowRight size={14} />
        </Link>
      </div>
    </motion.div>
  );
};

export default function Services() {
  const headerRef = useScrollAnimation<HTMLDivElement>();

  return (
    <section
      className="section-padding"
      style={{ background: 'var(--bg-primary)' }}
      aria-label="Services"
      id="services"
    >
      <div className="container-premium">
        {/* Header */}
        <div ref={headerRef} className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p className="section-label" style={{ justifyContent: 'center' }}>What We Offer</p>
          <h2 className="text-h2" style={{ color: 'var(--text)', marginBottom: '1.25rem' }}>
            Comprehensive Vastu{' '}
            <span className="gradient-text-gold">Consulting Services</span>
          </h2>
          <p className="text-lead" style={{ maxWidth: '580px', margin: '0 auto' }}>
            From selecting the perfect plot to transforming an existing commercial complex —
            every space aligned with nature, direction, and purpose.
          </p>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1.5rem',
        }}>
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
          style={{ textAlign: 'center', marginTop: '3rem' }}
        >
          <Link to="/services" className="btn-secondary">
            View All Services
            <ArrowRight size={15} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
