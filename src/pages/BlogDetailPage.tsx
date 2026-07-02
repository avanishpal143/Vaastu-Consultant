import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Calendar, Tag, User, ArrowRight } from 'lucide-react';
import { BLOG_POSTS_FULL } from '../data';
import type { BlogSection } from '../data';

const fmt = (d: string) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

function RenderSection({ section }: { section: BlogSection }) {
  switch (section.type) {
    case 'intro':
      return (
        <p style={{
          fontFamily: 'var(--font-body)', fontSize: '1.1rem', lineHeight: 1.82,
          color: 'var(--text)', marginBottom: '2rem',
          borderLeft: '3px solid var(--gold)', paddingLeft: '1.25rem',
          fontWeight: 300,
        }}>
          {section.text}
        </p>
      );
    case 'h2':
      return (
        <h2 style={{
          fontFamily: 'var(--font-head)', fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
          fontWeight: 500, color: 'var(--text)', marginTop: '2.75rem', marginBottom: '1rem',
        }}>
          {section.text}
        </h2>
      );
    case 'h3':
      return (
        <h3 style={{
          fontFamily: 'var(--font-head)', fontSize: '1.3rem',
          fontWeight: 500, color: 'var(--text)', marginTop: '2rem', marginBottom: '0.75rem',
        }}>
          {section.text}
        </h3>
      );
    case 'p':
      return (
        <p style={{
          fontFamily: 'var(--font-body)', fontSize: '1rem', lineHeight: 1.82,
          color: 'var(--text-muted)', marginBottom: '1.25rem',
        }}>
          {section.text}
        </p>
      );
    case 'ul':
      return (
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
          {section.items?.map((item, i) => (
            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontFamily: 'var(--font-body)', fontSize: '0.975rem', lineHeight: 1.75, color: 'var(--text-muted)' }}>
              <span style={{ width: '0.5rem', height: '0.5rem', borderRadius: '50%', background: 'var(--gold)', flexShrink: 0, marginTop: '0.55rem' }} />
              {item}
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
          {section.items?.map((item, i) => (
            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
              <span style={{
                width: '1.6rem', height: '1.6rem', borderRadius: '50%', flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'rgba(54,92,77,0.09)', color: 'var(--green)',
                fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 700,
              }}>
                {i + 1}
              </span>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.975rem', lineHeight: 1.75, color: 'var(--text-muted)' }}>{item}</span>
            </li>
          ))}
        </ol>
      );
    case 'quote':
      return (
        <blockquote style={{
          margin: '2rem 0',
          padding: '1.5rem 1.75rem',
          borderRadius: '1.25rem',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: '0.5rem', left: '1rem',
            fontFamily: 'Georgia, serif', fontSize: '4rem', lineHeight: 1,
            color: 'var(--gold)', opacity: 0.3, pointerEvents: 'none',
          }}>"</div>
          <p style={{
            fontFamily: 'var(--font-head)', fontSize: '1.2rem', fontStyle: 'italic',
            fontWeight: 300, lineHeight: 1.65, color: 'var(--text)',
            position: 'relative', zIndex: 1, paddingTop: '1.25rem',
          }}>
            {section.text}
          </p>
        </blockquote>
      );
    case 'callout':
      return (
        <div style={{
          margin: '2rem 0', padding: '1.25rem 1.5rem',
          borderRadius: '1.25rem', display: 'flex', gap: '1rem',
          background: 'rgba(54,92,77,0.05)',
          border: '1px solid rgba(54,92,77,0.13)',
        }}>
          <div style={{ width: '3px', borderRadius: '2px', background: 'var(--green)', flexShrink: 0 }} />
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', lineHeight: 1.75, color: 'var(--text)' }}>
            {section.text}
          </p>
        </div>
      );
    default:
      return null;
  }
}

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS_FULL.find(p => p.slug === slug);
  if (!post) return <Navigate to="/blog" replace />;

  const others = BLOG_POSTS_FULL.filter(p => p.id !== post.id).slice(0, 3);

  return (
    <main style={{ background: 'var(--bg-primary)' }}>

      {/* Hero */}
      <section style={{ background: 'var(--green-dark)', paddingTop: '8rem', paddingBottom: 0, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse at 60% 20%, rgba(183,138,58,0.14) 0%, transparent 58%)' }} />
        <div className="container-premium" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <Link to="/blog" style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'rgba(252,251,248,0.58)',
              marginBottom: '1.75rem', transition: 'gap 0.2s, color 0.2s',
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(252,251,248,0.9)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(252,251,248,0.58)'; }}
            >
              <ArrowLeft size={14} /> Back to Blog
            </Link>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <span className="badge badge-gold" style={{ fontSize: '0.67rem' }}>{post.category}</span>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'rgba(252,251,248,0.5)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Clock size={12} /> {post.readTime} min read
              </span>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'rgba(252,251,248,0.5)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Calendar size={12} /> {fmt(post.date)}
              </span>
            </div>

            <h1 className="text-h1" style={{ color: '#FCFBF8', marginBottom: '1.5rem', maxWidth: '800px' }}>
              {post.title}
            </h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingBottom: '2.5rem' }}>
              <div style={{
                width: '2.25rem', height: '2.25rem', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'rgba(183,138,58,0.2)', border: '1px solid rgba(183,138,58,0.35)',
              }}>
                <User size={15} style={{ color: 'var(--gold)' }} />
              </div>
              <div>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 600, color: 'rgba(252,251,248,0.88)' }}>
                  {post.author}
                </p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.76rem', color: 'rgba(252,251,248,0.42)' }}>
                  Vastu Consultant
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Hero image bleeding out */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2 }}
          className="container-premium"
        >
          <div style={{ borderRadius: '1.5rem 1.5rem 0 0', overflow: 'hidden', height: 'clamp(240px, 42vw, 500px)' }}>
            <img src={post.image} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} fetchPriority="high" />
          </div>
        </motion.div>
      </section>

      {/* Article */}
      <section className="section-padding">
        <div className="container-premium">
          <div style={{ display: 'grid', gap: '3rem', alignItems: 'start' }} className="lg:grid-cols-3">

            {/* Body */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:col-span-2"
            >
              {post.content.map((s, i) => <RenderSection key={i} section={s} />)}

              {/* Tags */}
              <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
                <Tag size={14} style={{ color: 'var(--text-muted)' }} />
                {post.tags.map(t => <span key={t} className="badge badge-green" style={{ fontSize: '0.67rem' }}>{t}</span>)}
              </div>

              {/* Author card */}
              <div style={{
                marginTop: '2.5rem', padding: '1.5rem',
                background: 'var(--bg-secondary)', border: '1px solid var(--border)',
                borderRadius: '1.25rem', display: 'flex', gap: '1.25rem', alignItems: 'flex-start',
              }}>
                <div style={{ width: '3.5rem', height: '3.5rem', borderRadius: '1rem', overflow: 'hidden', flexShrink: 0 }}>
                  <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80" alt="Sonam Sandhu" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.25rem' }}>Written by</p>
                  <p style={{ fontFamily: 'var(--font-head)', fontSize: '1.15rem', fontWeight: 500, color: 'var(--text)', marginBottom: '0.4rem' }}>Sonam Sandhu</p>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', lineHeight: 1.7, color: 'var(--text-muted)' }}>
                    Certified Vastu consultant with 15+ years of practice. Author of "Vastu & Modern Living."
                  </p>
                </div>
              </div>
            </motion.article>

            {/* Sidebar */}
            <aside>
              <div style={{ position: 'sticky', top: '5.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <motion.div
                  initial={{ opacity: 0, x: 22 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.65, delay: 0.4 }}
                  style={{ padding: '1.5rem', borderRadius: '1.5rem', background: 'var(--green-dark)', textAlign: 'center' }}
                >
                  <p style={{ fontFamily: 'var(--font-head)', fontSize: '1.25rem', fontWeight: 500, color: '#FCFBF8', marginBottom: '0.5rem' }}>
                    Ready to Transform Your Space?
                  </p>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'rgba(252,251,248,0.6)', marginBottom: '1.25rem' }}>
                    Book a consultation with Sonam.
                  </p>
                  <Link to="/contact" className="btn-gold" style={{ width: '100%', justifyContent: 'center', fontSize: '0.82rem' }}>
                    Book Consultation <ArrowRight size={14} />
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 22 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.65, delay: 0.5 }}
                >
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                    More Articles
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                    {others.map(p => (
                      <Link key={p.id} to={`/blog/${p.slug}`} style={{ display: 'flex', gap: '0.875rem', alignItems: 'flex-start' }}>
                        <div style={{ width: '3.75rem', height: '3.75rem', borderRadius: '0.75rem', overflow: 'hidden', flexShrink: 0 }}>
                          <img src={p.image} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.35s', display: 'block' }}
                            onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.1)')}
                            onMouseLeave={e => (e.currentTarget.style.transform = '')}
                          />
                        </div>
                        <div>
                          <p style={{
                            fontFamily: 'var(--font-head)', fontSize: '1rem', fontWeight: 500,
                            color: 'var(--text)', lineHeight: 1.3, marginBottom: '0.25rem',
                            transition: 'color 0.2s',
                          }}
                            onMouseEnter={e => (e.currentTarget.style.color = 'var(--green)')}
                            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text)')}
                          >
                            {p.title}
                          </p>
                          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.76rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                            <Clock size={10} /> {p.readTime} min
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
