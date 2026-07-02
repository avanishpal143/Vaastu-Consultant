import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { BLOG_POSTS } from '../../data';

const fmt = (d: string) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export default function BlogPreview() {
  const headerRef = useScrollAnimation<HTMLDivElement>();
  const [featured, ...rest] = BLOG_POSTS;

  return (
    <section
      className="section-padding"
      style={{ background: 'var(--bg-secondary)' }}
      aria-label="Latest Articles"
      id="blog"
    >
      <div className="container-premium">
        {/* Header */}
        <div ref={headerRef} className="reveal" style={{
          display: 'flex', flexWrap: 'wrap',
          alignItems: 'flex-end', justifyContent: 'space-between',
          gap: '1.5rem', marginBottom: '3rem',
        }}>
          <div>
            <p className="section-label">Knowledge Hub</p>
            <h2 className="text-h2" style={{ color: 'var(--text)' }}>
              Insights &amp;{' '}
              <span className="gradient-text-gold">Vastu Wisdom</span>
            </h2>
          </div>
          <Link to="/blog" className="btn-secondary" style={{ fontSize: '0.82rem' }}>
            <BookOpen size={15} />
            All Articles
          </Link>
        </div>

        {/* Featured */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: '1.5rem' }}
        >
          <Link to={`/blog/${featured.slug}`} style={{ display: 'block' }} className="group">
            <div style={{
              position: 'relative', borderRadius: '1.75rem', overflow: 'hidden',
            }}
              className="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]"
            >
              <img
                src={featured.image}
                alt={featured.title}
                style={{
                  width: '100%', height: '100%', objectFit: 'cover', display: 'block',
                  transition: 'transform 0.75s var(--ease-luxury)',
                }}
                className="group-hover:scale-105"
                loading="lazy"
              />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(20,20,20,0.88) 0%, rgba(20,20,20,0.3) 50%, transparent 100%)',
              }} />

              {/* Badges */}
              <div style={{ position: 'absolute', top: '1.25rem', left: '1.25rem', display: 'flex', gap: '0.5rem' }}>
                <span className="badge badge-gold" style={{ backdropFilter: 'blur(10px)', background: 'rgba(183,138,58,0.82)', color: '#fff', border: 'none' }}>
                  {featured.category}
                </span>
                <span style={{
                  fontFamily: 'var(--font-body)', fontSize: '0.68rem', fontWeight: 600,
                  letterSpacing: '0.06em', textTransform: 'uppercase',
                  padding: '0.3rem 0.85rem', borderRadius: '100px',
                  background: 'rgba(255,255,255,0.14)', color: '#fff',
                  border: '1px solid rgba(255,255,255,0.22)',
                  backdropFilter: 'blur(8px)',
                }}>
                  Featured
                </span>
              </div>

              {/* Content */}
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 'clamp(1.25rem, 3vw, 2rem)' }}>
                <h3 style={{
                  fontFamily: 'var(--font-head)',
                  fontSize: 'clamp(1.35rem, 3vw, 2rem)',
                  fontWeight: 500, lineHeight: 1.22, color: '#FCFBF8',
                  marginBottom: '0.75rem',
                }}>
                  {featured.title}
                </h3>
                <p style={{
                  fontFamily: 'var(--font-body)', fontSize: '0.9rem',
                  color: 'rgba(252,251,248,0.68)', marginBottom: '1rem',
                  display: '-webkit-box', WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical', overflow: 'hidden',
                }}>
                  {featured.excerpt}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'rgba(255,255,255,0.55)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Clock size={12} /> {featured.readTime} min read
                  </span>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'rgba(255,255,255,0.55)' }}>
                    {fmt(featured.date)}
                  </span>
                  <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-body)', fontSize: '0.82rem', fontWeight: 600, color: 'var(--gold)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    Read Article <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1.25rem',
        }}>
          {rest.slice(0, 3).map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.09 }}
              className="card-premium"
              style={{ overflow: 'hidden' }}
            >
              <Link to={`/blog/${post.slug}`} style={{ display: 'block' }}>
                <div className="img-zoom-wrap" style={{ height: '200px' }}>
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
                    fontFamily: 'var(--font-head)', fontSize: '1.15rem',
                    fontWeight: 500, color: 'var(--text)',
                    marginBottom: '0.6rem', lineHeight: 1.28,
                    transition: 'color 0.2s',
                  }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--green)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--text)')}
                  >
                    {post.title}
                  </h3>
                </Link>
                <p style={{
                  fontFamily: 'var(--font-body)', fontSize: '0.86rem',
                  lineHeight: 1.68, color: 'var(--text-muted)',
                  marginBottom: '1rem',
                  display: '-webkit-box', WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical', overflow: 'hidden',
                }}>
                  {post.excerpt}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'var(--text-muted)' }}>{fmt(post.date)}</span>
                  <Link to={`/blog/${post.slug}`} style={{
                    fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 600,
                    color: 'var(--green)', display: 'flex', alignItems: 'center', gap: '0.35rem',
                  }}>
                    Read More <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
