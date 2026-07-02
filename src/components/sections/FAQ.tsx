import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Search } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { FAQ_ITEMS } from '../../data';

const CATS = ['All', 'General', 'Process', 'Consultation', 'Results'];

export default function FAQ() {
  const [open, setOpen]           = useState<string | null>(null);
  const [category, setCategory]   = useState('All');
  const [query, setQuery]         = useState('');
  const headerRef = useScrollAnimation<HTMLDivElement>();

  const filtered = FAQ_ITEMS.filter(item => {
    const catOk = category === 'All' || item.category === category;
    const qOk   = !query || item.question.toLowerCase().includes(query.toLowerCase()) || item.answer.toLowerCase().includes(query.toLowerCase());
    return catOk && qOk;
  });

  return (
    <section
      className="section-padding"
      style={{ background: 'var(--bg-primary)' }}
      aria-label="FAQ"
      id="faq"
    >
      <div className="container-premium">
        {/* Header */}
        <div ref={headerRef} className="reveal" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p className="section-label" style={{ justifyContent: 'center' }}>Got Questions?</p>
          <h2 className="text-h2" style={{ color: 'var(--text)', marginBottom: '1rem' }}>
            Frequently Asked{' '}
            <span className="gradient-text-green">Questions</span>
          </h2>
          <p className="text-lead" style={{ maxWidth: '500px', margin: '0 auto' }}>
            Clear, honest answers to the questions we hear most.
          </p>
        </div>

        {/* Search + Filter */}
        <div style={{
          maxWidth: '680px', margin: '0 auto 2.5rem',
          display: 'flex', flexWrap: 'wrap', gap: '0.875rem',
        }}>
          <div style={{ position: 'relative', flex: '1 1 220px' }}>
            <Search size={15} style={{
              position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)',
              color: 'var(--text-muted)', pointerEvents: 'none',
            }} />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search questions…"
              className="input-premium"
              style={{ paddingLeft: '2.75rem' }}
              aria-label="Search FAQ"
            />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            {CATS.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                style={{
                  padding: '0.5rem 1rem', borderRadius: '100px',
                  fontFamily: 'var(--font-body)', fontSize: '0.78rem', fontWeight: 600,
                  letterSpacing: '0.04em', cursor: 'pointer',
                  background: category === cat ? 'var(--green)' : 'var(--bg-secondary)',
                  color: category === cat ? '#fff' : 'var(--text-muted)',
                  border: `1.5px solid ${category === cat ? 'var(--green)' : 'var(--border)'}`,
                  transition: 'all 0.2s',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion */}
        <div style={{ maxWidth: '720px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {filtered.length === 0 && (
            <p style={{ textAlign: 'center', padding: '3rem 0', fontFamily: 'var(--font-body)', color: 'var(--text-muted)', fontSize: '0.925rem' }}>
              No results found. Try a different search term.
            </p>
          )}

          {filtered.map((item, i) => {
            const isOpen = open === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04, duration: 0.35 }}
                style={{
                  borderRadius: '1rem', overflow: 'hidden',
                  border: `1.5px solid ${isOpen ? 'var(--green)' : 'var(--border)'}`,
                  background: isOpen ? 'rgba(54,92,77,0.03)' : 'var(--bg-card)',
                  transition: 'border-color 0.25s, background 0.25s',
                }}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center',
                    justifyContent: 'space-between', gap: '1rem',
                    padding: '1.35rem 1.5rem', textAlign: 'left',
                    background: 'none', border: 'none', cursor: 'pointer',
                  }}
                >
                  <span style={{
                    fontFamily: 'var(--font-head)', fontSize: '1.1rem',
                    fontWeight: 500, color: 'var(--text)', lineHeight: 1.35, flex: 1,
                  }}>
                    {item.question}
                  </span>
                  <span style={{
                    width: '2rem', height: '2rem', borderRadius: '50%', flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: isOpen ? 'var(--green)' : 'var(--bg-secondary)',
                    transition: 'background 0.25s',
                  }}>
                    {isOpen
                      ? <Minus size={14} style={{ color: '#fff' }} />
                      : <Plus size={14} style={{ color: 'var(--text-muted)' }} />
                    }
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p style={{
                        padding: '0 1.5rem 1.5rem',
                        fontFamily: 'var(--font-body)', fontSize: '0.9rem',
                        lineHeight: 1.78, color: 'var(--text-muted)',
                      }}>
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Still have questions */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          style={{ textAlign: 'center', marginTop: '3.5rem' }}
        >
          <p className="text-lead" style={{ marginBottom: '1.25rem' }}>
            Still have questions?
          </p>
          <a
            href="https://wa.me/919999999999?text=Hello%20Sonam%2C%20I%20have%20a%20question."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Ask on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
