import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, Camera, Video, Globe, AtSign } from 'lucide-react';
import LogoHorizontal from '../logo/Logo';

const LINKS = {
  Services: [
    { label: 'Residential Vastu',   href: '/services/residential-vastu' },
    { label: 'Office Vastu',        href: '/services/office-vastu' },
    { label: 'Industrial Vastu',    href: '/services/factory-vastu' },
    { label: 'Hotels & Hospitality', href: '/services/hotel-vastu' },
    { label: 'Plot Selection',      href: '/services/plot-vastu' },
    { label: 'Commercial Vastu',    href: '/services/commercial-vastu' },
  ],
  Company: [
    { label: 'About Sonam',         href: '/about' },
    { label: 'Blog & Insights',     href: '/blog' },
    { label: 'Vastu Tips',          href: '/#tips' },
    { label: 'Consultation Process', href: '/#process' },
    { label: 'FAQ',                 href: '/#faq' },
    { label: 'Contact',             href: '/contact' },
  ],
  Legal: [
    { label: 'Privacy Policy',      href: '/privacy' },
    { label: 'Terms of Service',    href: '/terms' },
    { label: 'Disclaimer',          href: '/disclaimer' },
  ],
};

const SOCIAL = [
  { Icon: Camera, href: 'https://instagram.com', label: 'Instagram' },
  { Icon: Video,  href: 'https://youtube.com',   label: 'YouTube' },
  { Icon: Globe,  href: 'https://facebook.com',  label: 'Facebook' },
  { Icon: AtSign, href: 'https://twitter.com',   label: 'Twitter/X' },
];

export default function Footer() {
  return (
    <footer style={{ background: 'var(--green-dark)', color: '#FCFBF8' }}>

      {/* Newsletter strip */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div className="container-premium" style={{ paddingTop: '2.75rem', paddingBottom: '2.75rem' }}>
          <div style={{
            display: 'flex', flexWrap: 'wrap',
            alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem',
          }}>
            <div>
              <p style={{
                fontFamily: 'var(--font-head)', fontSize: '1.5rem', fontWeight: 500,
                color: '#FCFBF8', marginBottom: '0.3rem',
              }}>
                Vastu Wisdom in Your Inbox
              </p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'rgba(252,251,248,0.52)' }}>
                Monthly tips, case studies, and exclusive guides — no spam, ever.
              </p>
            </div>
            <form
              onSubmit={e => e.preventDefault()}
              aria-label="Newsletter signup"
              style={{ display: 'flex', gap: '0.5rem', width: '100%', maxWidth: '420px' }}
            >
              <input
                type="email"
                placeholder="Your email address"
                required
                className="input-premium"
                style={{
                  flex: 1,
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  color: '#FCFBF8',
                }}
                aria-label="Email for newsletter"
              />
              <button
                type="submit"
                className="btn-gold"
                style={{ padding: '0.9rem 1.1rem', flexShrink: 0 }}
                aria-label="Subscribe"
              >
                <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="container-premium" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
        <div style={{
          gap: '2.5rem',
        }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5"
        >
          {/* Brand */}
          <div style={{ gridColumn: 'span 1' }} className="lg:col-span-2">
            <LogoHorizontal theme="light" size={36} />
            <p style={{
              fontFamily: 'var(--font-body)', fontSize: '0.875rem',
              lineHeight: 1.75, color: 'rgba(252,251,248,0.55)',
              maxWidth: '280px', marginTop: '1.25rem',
            }}>
              Holistic Vastu consulting that brings harmony, health, and prosperity
              to homes and businesses — grounded in ancient wisdom, delivered with
              modern precision.
            </p>
            {/* Social */}
            <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1.75rem' }}>
              {SOCIAL.map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ y: -2, scale: 1.1 }}
                  style={{
                    width: '2.25rem', height: '2.25rem', borderRadius: '0.65rem',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.11)',
                    color: 'rgba(255,255,255,0.65)',
                    transition: 'background 0.2s, color 0.2s',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLAnchorElement).style.background = 'var(--gold)';
                    (e.currentTarget as HTMLAnchorElement).style.color = '#fff';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.07)';
                    (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.65)';
                  }}
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([heading, links]) => (
            <div key={heading}>
              <p style={{
                fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 700,
                letterSpacing: '0.14em', textTransform: 'uppercase',
                color: 'var(--gold)', marginBottom: '1.25rem',
              }}>
                {heading}
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      to={href}
                      className="footer-link"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container-premium" style={{
          paddingTop: '1.25rem', paddingBottom: '1.25rem',
          display: 'flex', flexWrap: 'wrap',
          alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem',
        }}>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'rgba(252,251,248,0.35)' }}>
            © {new Date().getFullYear()} Sonam Sandhu Vastu Consultant. All rights reserved.
          </p>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '0.78rem',
            color: 'rgba(252,251,248,0.35)',
            display: 'flex', alignItems: 'center', gap: '0.4rem',
          }}>
            Crafted with <Heart size={11} style={{ color: 'var(--gold)' }} fill="var(--gold)" /> for harmonious living
          </p>
        </div>
      </div>
    </footer>
  );
}
