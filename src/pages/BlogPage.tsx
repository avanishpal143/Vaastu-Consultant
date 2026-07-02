import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Clock, ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../data';

const CATS = ['All', 'Foundations', 'Home Tips', 'Office & Business', 'Zone Analysis', 'Property'];
const fmt  = (d: string) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export default function BlogPage() {
  const [query,    setQuery]    = useState('');
  const [category, setCategory] = useState('All');

  const filtered = BLOG_POSTS.filter(p => {
    const cat = category === 'All' || p.category === category;
    const q   = !query || p.title.toLowerCase().includes(query.toLowerCase()) || p.excerpt.toLowerCase().includes(query.toLowerCase());
    return cat && q;
  });

  const [featured, ...rest] = filtered;

  return (
    <main style={{ background: 'var(--bg-primary)' }}>

      {/* Hero */}
      <section className="page-hero">
        <div className="page-hero-overlay" />
        <div className="container-premium" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} style={{ maxWidth: '640px' }}>
            <p className="section-label" style={{ color: 'rgba(183,138,58,0.88)' }}>Knowledge Hub</p>
            <h1 className="text-hero" style={{ color: '#FCFBF8', marginBottom: '1rem' }}>
              Vastu Insights &amp;{' '}
              <span style={{ color: 'var(--gold)' }}>Wisdom</span>
            </h1>
            <p className="text-lead" style={{ color: 'rgba(252,251,248,0.62)' }}>
              Practical guides, zone analysis, and the science behind every recommendation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sticky search + filter */}
      <div style={{
        position: 'sticky', top: '62px', zIndex: 30,
        background: 'rgba(252,251,248,0.97)', backdropFilter: 'blur(18px)',
        borderBottom: '1px solid var(--border)',
      }}>
        <div className="container-premium" style={{ paddingTop: '0.875rem', paddingBottom: '0.875rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: '1 1 200px', maxWidth: '320px' }}>
            <Search size={14} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />
            <input
              type="text" value={query} onChange={e => setQuery(e.target.value)}
              placeholder="Search articles…" aria-label="Search blog"
              className="input-premium"
              style={{ paddingLeft: '2.6rem', height: '42px', fontSize: '0.875rem' }}
            />
          </div>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {CATS.map(cat => (
              <button key={cat} onClick={() => setCategory(cat)} style={{
                padding: '0.4rem 0.9rem', borderRadius: '100px',
                fontFamily: 'var(--font-body)', fontSize: '0.76rem', fontWeight: 600,
                letterSpacing: '0.04em', cursor: 'pointer',
                background: category === cat ? 'var(--green)' : 'var(--bg-secondary)',
                color: category === cat ? '#fff' : 'var(--text-muted)',
                border: `1.5px solid ${category === cat ? 'var(--green)' : 'var(--border)'}`,
                transition: 'all 0.2s',
              }}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <section className="section-padding">
        <div className="container-premium">
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '5rem 0' }}>
              <BookOpen size={36} style={{ color: 'var(--text-muted)', margin: '0 auto 1rem' }} />
              <p className="text-lead">No articles found.</p>
            </div>
          ) : (
            <>
              {/* Featured */}
              {featured && (
                <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{ marginBottom: '2.5rem' }}>
                  <Link to={`/blog/${featured.slug}`} style={{ display: 'block' }} className="group">
                    <div style={{
                      display: 'grid', borderRadius: '1.75rem', overflow: 'hidden',
                      background: 'var(--bg-card)', border: '1px solid var(--border)',
                      boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
                      minHeight: '340px',
                    }}
                      className="md:grid-cols-2"
                    >
                      <div className="img-zoom-wrap" style={{ minHeight: '240px' }}>
                        <img src={featured.image} alt={featured.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <div style={{ padding: 'clamp(1.5rem, 3vw, 2.25rem)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                        <div>
                          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                            <span className="badge badge-gold" style={{ fontSize: '0.67rem' }}>{featured.category}</span>
                            <span className="badge badge-green" style={{ fontSize: '0.67rem' }}>Featured</span>
                          </div>
                          <h2 style={{
                            fontFamily: 'var(--font-head)', fontSize: 'clamp(1.3rem, 2.5vw, 1.75rem)',
                            fontWeight: 500, color: 'var(--text)', lineHeight: 1.25, marginBottom: '0.75rem',
                          }}>
                            {featured.title}
                          </h2>
                          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', lineHeight: 1.7, color: 'var(--text-muted)' }}>
                            {featured.excerpt}
                          </p>
                        </div>
                        <div style={{
                          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                          marginTop: '1.5rem', paddingTop: '1.25rem',
                          borderTop: '1px solid var(--border)',
                        }}>
                          <div style={{ display: 'flex', gap: '1rem' }}>
                            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                              <Clock size={12} /> {featured.readTime} min
                            </span>
                            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                              {fmt(featured.date)}
                            </span>
                          </div>
                          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', fontWeight: 600, color: 'var(--green)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                            Read <ArrowRight size={13} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )}

              {/* Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '1.25rem' }}>
                {rest.map((post, i) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07, duration: 0.55 }}
                    className="card-premium"
                    style={{ overflow: 'hidden' }}
                  >
                    <Link to={`/blog/${post.slug}`} style={{ display: 'block' }}>
                      <div className="img-zoom-wrap" style={{ height: '195px' }}>
                        <img src={post.image} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                      </div>
                    </Link>
                    <div style={{ padding: '1.35rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                        <span className="badge badge-green" style={{ fontSize: '0.64rem' }}>{post.category}</span>
                        <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.76rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                          <Clock size={11} /> {post.readTime} min
                        </span>
                      </div>
                      <Link to={`/blog/${post.slug}`}>
                        <h3 style={{
                          fontFamily: 'var(--font-head)', fontSize: '1.15rem', fontWeight: 500,
                          color: 'var(--text)', marginBottom: '0.6rem', lineHeight: 1.28,
                          transition: 'color 0.2s',
                        }}
                          onMouseEnter={e => (e.currentTarget.style.color = 'var(--green)')}
                          onMouseLeave={e => (e.currentTarget.style.color = 'var(--text)')}
                        >
                          {post.title}
                        </h3>
                      </Link>
                      <p style={{
                        fontFamily: 'var(--font-body)', fontSize: '0.875rem', lineHeight: 1.68,
                        color: 'var(--text-muted)', marginBottom: '1rem',
                        display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
                      }}>
                        {post.excerpt}
                      </p>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'var(--text-muted)' }}>{fmt(post.date)}</span>
                        <Link to={`/blog/${post.slug}`} style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 600, color: 'var(--green)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                          Read More <ArrowRight size={12} />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
