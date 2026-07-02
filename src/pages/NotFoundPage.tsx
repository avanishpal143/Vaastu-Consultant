import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Phone } from 'lucide-react';
import { LogoMark } from '../components/logo/Logo';

export default function NotFoundPage() {
  return (
    <main style={{
      minHeight: '100svh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'var(--green-dark)', position: 'relative', overflow: 'hidden',
    }}>
      {/* Glow */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 50% 40%, rgba(183,138,58,0.16) 0%, transparent 62%)',
      }} />

      {/* Rotating mark */}
      <motion.div
        style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          opacity: 0.07, pointerEvents: 'none',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
      >
        <LogoMark size={540} theme="gold" />
      </motion.div>

      <div className="container-premium" style={{ position: 'relative', zIndex: 1, textAlign: 'center', paddingTop: '6rem', paddingBottom: '6rem' }}>
        <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>

          {/* 404 */}
          <motion.p
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              fontFamily: 'var(--font-head)',
              fontSize: 'clamp(7rem, 22vw, 15rem)',
              fontWeight: 300, lineHeight: 1,
              background: 'linear-gradient(135deg, rgba(212,168,83,0.4), rgba(183,138,58,0.65))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '-0.04em',
              marginBottom: '0.25rem',
            }}
          >
            404
          </motion.p>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.55, delay: 0.3 }}
            style={{ width: '5rem', height: '1px', background: 'rgba(183,138,58,0.45)', margin: '0 auto 1.75rem' }}
          />

          <h1 style={{
            fontFamily: 'var(--font-head)', fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
            fontWeight: 400, color: '#FCFBF8', marginBottom: '1rem',
          }}>
            This Path Leads Nowhere
          </h1>

          <p className="text-lead" style={{ color: 'rgba(252,251,248,0.58)', maxWidth: '420px', margin: '0 auto 2.5rem' }}>
            Like a misaligned space, this page carries no energy. Let us guide you
            back to somewhere that does.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/" className="btn-gold">
              <Home size={16} /> Return Home
            </Link>
            <Link to="/contact" style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.55rem',
              padding: '0.9rem 2rem', borderRadius: '100px',
              border: '1.5px solid rgba(255,255,255,0.28)',
              color: 'rgba(255,255,255,0.82)',
              fontFamily: 'var(--font-body)', fontSize: '0.825rem',
              fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase',
              transition: 'all 0.25s',
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.08)'; (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.5)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = ''; (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.28)'; }}
            >
              <Phone size={15} /> Book a Consultation
            </Link>
          </div>

          {/* Quick nav */}
          <motion.div
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.5 }}
            style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem', marginTop: '3.5rem' }}
          >
            {[
              { label: 'Services', href: '/services' },
              { label: 'About',    href: '/about' },
              { label: 'Blog',     href: '/blog' },
              { label: 'Contact',  href: '/contact' },
            ].map(({ label, href }) => (
              <Link key={label} to={href} style={{
                fontFamily: 'var(--font-body)', fontSize: '0.875rem',
                color: 'rgba(252,251,248,0.38)', transition: 'color 0.2s',
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(252,251,248,0.82)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(252,251,248,0.38)'; }}
              >
                {label}
              </Link>
            ))}
          </motion.div>

        </motion.div>
      </div>
    </main>
  );
}
