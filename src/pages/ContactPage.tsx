import React from 'react';
import { motion } from 'framer-motion';
import Contact from '../components/sections/Contact';

export default function ContactPage() {
  return (
    <main style={{ background: 'var(--bg-primary)' }}>
      <section className="page-hero">
        <div className="page-hero-overlay" />
        <div className="container-premium" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} style={{ maxWidth: '580px' }}>
            <p className="section-label" style={{ color: 'rgba(183,138,58,0.88)' }}>Get In Touch</p>
            <h1 className="text-hero" style={{ color: '#FCFBF8', marginBottom: '1rem' }}>
              Let's Transform{' '}
              <span style={{ color: 'var(--gold)' }}>Your Space</span>
            </h1>
            <p className="text-lead" style={{ color: 'rgba(252,251,248,0.62)' }}>
              Ready to experience the difference a Vastu-aligned space can make?
              Reach out and we'll respond within 2 business hours.
            </p>
          </motion.div>
        </div>
      </section>
      <Contact />
    </main>
  );
}
