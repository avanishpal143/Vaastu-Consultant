import React, { useEffect, useRef } from 'react';
import { motion, type Variants } from 'framer-motion';
import { ArrowRight, ChevronDown, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LogoMark } from '../logo/Logo';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1800&q=85&auto=format&fit=crop';

const FloatingPetal: React.FC<{
  x: string; y: string; size: number; delay: number; rotation: number; opacity: number;
}> = ({ x, y, size, delay, rotation, opacity }) => (
  <motion.div
    className="absolute pointer-events-none"
    style={{ left: x, top: y, opacity }}
    animate={{
      y: [0, -16, -7, -20, 0],
      x: [0, 5, -3, 7, 0],
      rotate: [rotation, rotation + 10, rotation - 5, rotation + 15, rotation],
    }}
    transition={{ duration: 10 + delay * 2, repeat: Infinity, ease: 'easeInOut', delay }}
  >
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <ellipse cx="12" cy="12" rx="4" ry="10" fill="rgba(168,183,154,0.4)" transform={`rotate(${rotation} 12 12)`} />
    </svg>
  </motion.div>
);

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13, delayChildren: 0.35 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] } },
};

export default function Hero() {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!parallaxRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 18;
      const y = (e.clientY / window.innerHeight - 0.5) * 10;
      parallaxRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section
      className="hero-section"
      aria-label="Hero"
    >
      {/* ── Background ───────────────────────────────────────────────────── */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <div
          ref={parallaxRef}
          style={{ position: 'absolute', inset: '-5%', transition: 'transform 0.08s linear' }}
        >
          <img
            src={HERO_IMAGE}
            alt="Luxury modern interior"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            fetchPriority="high"
          />
        </div>
        {/* Dark overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(30,52,43,0.92) 0%, rgba(26,48,38,0.78) 45%, rgba(18,36,28,0.65) 100%)',
        }} />
        {/* Gold glow top-right */}
        <motion.div
          style={{
            position: 'absolute', top: 0, right: 0, width: '55vw', height: '55vw', pointerEvents: 'none',
            background: 'radial-gradient(ellipse at 85% 10%, rgba(183,138,58,0.2) 0%, transparent 62%)',
          }}
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Bottom vignette */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '14rem', pointerEvents: 'none',
          background: 'linear-gradient(to top, rgba(30,52,43,0.65), transparent)',
        }} />
      </div>

      {/* ── Decorations ──────────────────────────────────────────────────── */}
      <FloatingPetal x="7%"  y="16%" size={34} delay={0}   rotation={15}  opacity={0.55} />
      <FloatingPetal x="11%" y="64%" size={20} delay={1.3} rotation={40}  opacity={0.38} />
      <FloatingPetal x="87%" y="20%" size={28} delay={0.7} rotation={-20} opacity={0.45} />
      <FloatingPetal x="83%" y="68%" size={18} delay={2.1} rotation={60}  opacity={0.32} />

      {/* Rotating sacred geometry ring */}
      <motion.div
        style={{
          position: 'absolute', top: '50%', left: '50%',
          width: 480, height: 480,
          marginLeft: -240, marginTop: -240,
          pointerEvents: 'none', opacity: 0.06,
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
      >
        <svg width="480" height="480" viewBox="0 0 480 480" fill="none">
          <circle cx="240" cy="240" r="238" stroke="rgba(183,138,58,1)" strokeWidth="1" strokeDasharray="8 14" />
        </svg>
      </motion.div>

      {/* Logo mark top-right */}
      <motion.div
        style={{ position: 'absolute', top: '10%', right: '6%', opacity: 0.12, pointerEvents: 'none', zIndex: 1 }}
        className="hidden lg:block"
        animate={{ rotate: [-8, 8, -8], scale: [1, 1.03, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      >
        <LogoMark size={130} theme="gold" />
      </motion.div>

      {/* ── Content ──────────────────────────────────────────────────────── */}
      <div className="container-premium hero-content" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ maxWidth: '720px' }}>
          <motion.div variants={container} initial="hidden" animate="show" style={{ display: 'flex', flexDirection: 'column' }}>

            {/* Overline label */}
            <motion.div variants={item} style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1.75rem' }}>
              <div style={{ height: '1px', width: '2.5rem', background: 'rgba(183,138,58,0.7)' }} />
              <span style={{
                fontFamily: "'Inter', sans-serif", fontSize: '0.72rem', fontWeight: 600,
                letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(183,138,58,0.92)',
              }}>
                Holistic Vastu Consulting
              </span>
              <div style={{ height: '1px', width: '2.5rem', background: 'rgba(183,138,58,0.7)' }} />
            </motion.div>

            {/* Headline */}
            <motion.h1 variants={item} className="text-hero" style={{ color: '#FCFBF8', marginBottom: '1.5rem' }}>
              Bring Harmony &amp;{' '}
              <em style={{
                fontStyle: 'italic',
                background: 'linear-gradient(135deg, #D4A853, #B78A3A)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                Prosperity
              </em>
              <br />
              to Every Space You Inhabit
            </motion.h1>

            {/* Sub-text */}
            <motion.p variants={item} className="text-lead" style={{
              color: 'rgba(252,251,248,0.76)',
              marginBottom: '2.5rem',
              maxWidth: '560px',
            }}>
              Personalised Vastu Shastra consultations grounded in ancient wisdom and
              modern spatial science — transforming homes, offices, and businesses
              across India and worldwide.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={item} style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', marginBottom: '2.5rem' }}>
              <Link to="/contact" className="btn-gold" style={{ fontSize: '0.82rem', padding: '1rem 2.25rem' }}>
                Book Free Consultation
                <ArrowRight size={16} />
              </Link>
              <a
                href="https://wa.me/919999999999?text=Hello%20Sonam%2C%20I%20would%20like%20to%20know%20more."
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                  padding: '1rem 2rem', borderRadius: '100px',
                  border: '1.5px solid rgba(255,255,255,0.32)',
                  color: 'rgba(255,255,255,0.88)',
                  fontFamily: "'Inter',sans-serif", fontSize: '0.82rem',
                  fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase',
                  transition: 'all 0.3s',
                  textDecoration: 'none',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.1)';
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.55)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLAnchorElement).style.background = '';
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.32)';
                }}
              >
                <MessageCircle size={16} />
                WhatsApp Us
              </a>
            </motion.div>

            {/* Trust pills */}
            <motion.div variants={item} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {['15+ Years Experience', '2500+ Projects', 'Zero Demolition', 'Pan-India & Global'].map(pill => (
                <span key={pill} className="hero-trust-pill">{pill}</span>
              ))}
            </motion.div>

          </motion.div>
        </div>
      </div>

      {/* ── Scroll indicator ─────────────────────────────────────────────── */}
      <motion.button
        style={{
          position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
          background: 'none', border: 'none', cursor: 'pointer', zIndex: 10,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        aria-label="Scroll down"
      >
        <span style={{
          fontFamily: "'Inter',sans-serif", fontSize: '0.68rem',
          letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)',
        }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} style={{ color: 'rgba(255,255,255,0.45)' }} />
        </motion.div>
      </motion.button>
    </section>
  );
}
