import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import LogoHorizontal from '../logo/Logo';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  {
    label: 'Services',
    href: '/services',
    dropdown: [
      { label: 'Residential Vastu',   href: '/services/residential-vastu' },
      { label: 'Office & Corporate',  href: '/services/office-vastu' },
      { label: 'Industrial & Factory', href: '/services/factory-vastu' },
      { label: 'Hotels & Hospitality', href: '/services/hotel-vastu' },
      { label: 'Plot & Land Selection', href: '/services/plot-vastu' },
      { label: 'Commercial Spaces',   href: '/services/commercial-vastu' },
      { label: 'Showrooms & Retail',  href: '/services/showroom-vastu' },
      { label: 'Expansion Planning',  href: '/services/expansion-vastu' },
    ],
  },
  { label: 'About',   href: '/about' },
  { label: 'Blog',    href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled,       setScrolled]       = useState(false);
  const [mobileOpen,     setMobileOpen]     = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); setActiveDropdown(null); }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const openDropdown  = (label: string) => { if (dropdownTimer.current) clearTimeout(dropdownTimer.current); setActiveDropdown(label); };
  const closeDropdown = () => { dropdownTimer.current = setTimeout(() => setActiveDropdown(null), 160); };

  const isActive = (href: string) =>
    href === '/' ? location.pathname === '/' : location.pathname.startsWith(href);

  /* ── colours that flip between transparent and solid navbar ── */
  const textColor    = scrolled ? 'var(--text)'    : 'rgba(255,255,255,0.9)';
  const activeColor  = scrolled ? 'var(--green)'   : '#fff';
  const underlineBg  = scrolled ? 'var(--gold)'    : 'rgba(255,255,255,0.75)';

  return (
    <>
      {/* ════════════════════ DESKTOP ════════════════════ */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
          transition: 'all 0.45s ease',
        }}
        className="hidden md:flex"
      >
        <div
          style={{
            width: '100%',
            background: scrolled ? 'rgba(252,251,248,0.94)' : 'transparent',
            backdropFilter: scrolled ? 'blur(24px) saturate(1.6)' : 'none',
            WebkitBackdropFilter: scrolled ? 'blur(24px) saturate(1.6)' : 'none',
            borderBottom: scrolled ? '1px solid rgba(228,224,216,0.7)' : 'none',
            boxShadow: scrolled ? '0 2px 24px rgba(0,0,0,0.06)' : 'none',
            transition: 'all 0.45s ease',
          }}
        >
          <div
            className="container-premium"
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              height: scrolled ? '68px' : '80px',
              transition: 'height 0.4s ease',
            }}
          >
            {/* Logo */}
            <Link to="/" aria-label="Sonam Sandhu Vastu — Home">
              <LogoHorizontal theme={scrolled ? 'dark' : 'light'} size={38} />
            </Link>

            {/* Nav links */}
            <nav style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              {NAV_LINKS.map(link =>
                link.dropdown ? (
                  <div
                    key={link.label}
                    style={{ position: 'relative' }}
                    onMouseEnter={() => openDropdown(link.label)}
                    onMouseLeave={closeDropdown}
                  >
                    <button
                      style={{
                        display: 'flex', alignItems: 'center', gap: '0.3rem',
                        padding: '0.5rem 0.9rem', borderRadius: '100px',
                        fontFamily: "'Inter',sans-serif", fontSize: '0.85rem',
                        fontWeight: 500, letterSpacing: '0.02em',
                        color: isActive(link.href) ? activeColor : textColor,
                        background: 'none', border: 'none', cursor: 'pointer',
                        transition: 'color 0.2s',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {link.label}
                      <ChevronDown
                        size={13}
                        style={{
                          transition: 'transform 0.22s',
                          transform: activeDropdown === link.label ? 'rotate(180deg)' : 'none',
                        }}
                      />
                    </button>

                    <AnimatePresence>
                      {activeDropdown === link.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.97 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          style={{
                            position: 'absolute', top: '100%', left: '50%',
                            transform: 'translateX(-50%)',
                            marginTop: '0.5rem', width: '220px',
                            borderRadius: '1.25rem', overflow: 'hidden',
                            background: 'rgba(255,255,255,0.97)',
                            backdropFilter: 'blur(28px)',
                            border: '1px solid var(--border)',
                            boxShadow: '0 20px 60px rgba(0,0,0,0.14), 0 4px 16px rgba(0,0,0,0.06)',
                          }}
                        >
                          <div style={{ padding: '0.5rem 0' }}>
                            {link.dropdown!.map(item => (
                              <Link
                                key={item.href}
                                to={item.href}
                                style={{
                                  display: 'block',
                                  padding: '0.65rem 1.25rem',
                                  fontFamily: "'Inter',sans-serif",
                                  fontSize: '0.85rem',
                                  color: isActive(item.href) ? 'var(--green)' : 'var(--text)',
                                  fontWeight: isActive(item.href) ? 600 : 400,
                                  transition: 'background 0.15s, color 0.15s',
                                }}
                                onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-secondary)')}
                                onMouseLeave={e => (e.currentTarget.style.background = '')}
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    to={link.href}
                    style={{
                      position: 'relative',
                      display: 'inline-block',
                      padding: '0.5rem 0.9rem',
                      borderRadius: '100px',
                      fontFamily: "'Inter',sans-serif",
                      fontSize: '0.85rem',
                      fontWeight: 500,
                      letterSpacing: '0.02em',
                      color: isActive(link.href) ? activeColor : textColor,
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {link.label}
                    <span style={{
                      position: 'absolute', bottom: '0.25rem', left: '0.9rem', right: '0.9rem',
                      height: '1.5px', borderRadius: '1px',
                      background: underlineBg,
                      transform: isActive(link.href) ? 'scaleX(1)' : 'scaleX(0)',
                      transformOrigin: 'left',
                      transition: 'transform 0.3s var(--ease-out)',
                      display: 'block',
                    }} />
                  </Link>
                )
              )}
            </nav>

            {/* CTA */}
            <a
              href="https://wa.me/919999999999?text=Hello%2C%20I%20would%20like%20to%20book%20a%20Vastu%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ fontSize: '0.78rem', padding: '0.72rem 1.5rem' }}
            >
              <Phone size={13} />
              Book Consultation
            </a>
          </div>
        </div>
      </motion.header>

      {/* ════════════════════ MOBILE HEADER ════════════════════ */}
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
          padding: '0 1.25rem',
          height: '62px',
          background: scrolled || mobileOpen ? 'rgba(252,251,248,0.97)' : 'transparent',
          backdropFilter: scrolled || mobileOpen ? 'blur(20px)' : 'none',
          borderBottom: scrolled || mobileOpen ? '1px solid var(--border)' : 'none',
          boxShadow: scrolled || mobileOpen ? '0 2px 16px rgba(0,0,0,0.07)' : 'none',
          transition: 'all 0.35s ease',
        }}
        className="flex items-center justify-between md:hidden"
      >
        <Link to="/" aria-label="Home">
          <LogoHorizontal theme={scrolled || mobileOpen ? 'dark' : 'light'} size={32} />
        </Link>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          style={{
            color: scrolled || mobileOpen ? 'var(--text)' : '#fff',
            padding: '0.5rem',
            borderRadius: '0.5rem',
            transition: 'color 0.2s',
          }}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </motion.header>

      {/* ════════════════════ MOBILE MENU PANEL ════════════════════ */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed', inset: 0, zIndex: 40,
              background: 'var(--bg-primary)',
              paddingTop: '62px',
              display: 'flex', flexDirection: 'column',
            }}
            className="md:hidden"
          >
            <div style={{ flex: 1, overflowY: 'auto', padding: '2rem 1.5rem' }}>
              <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {link.dropdown ? (
                      <div>
                        <div style={{
                          fontFamily: "'Cormorant Garamond',Georgia,serif",
                          fontSize: '1.5rem', fontWeight: 500,
                          color: 'var(--text)',
                          padding: '0.85rem 0',
                          borderBottom: '1px solid var(--border)',
                        }}>
                          {link.label}
                        </div>
                        <div style={{ paddingLeft: '1rem', paddingTop: '0.5rem', paddingBottom: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                          {link.dropdown.map(sub => (
                            <Link
                              key={sub.href}
                              to={sub.href}
                              style={{
                                fontFamily: "'Inter',sans-serif",
                                fontSize: '0.9rem', padding: '0.55rem 0',
                                color: isActive(sub.href) ? 'var(--green)' : 'var(--text-muted)',
                                fontWeight: isActive(sub.href) ? 600 : 400,
                              }}
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <Link
                        to={link.href}
                        style={{
                          display: 'block',
                          fontFamily: "'Cormorant Garamond',Georgia,serif",
                          fontSize: '1.5rem', fontWeight: isActive(link.href) ? 600 : 400,
                          color: isActive(link.href) ? 'var(--green)' : 'var(--text)',
                          padding: '0.85rem 0',
                          borderBottom: '1px solid var(--border)',
                        }}
                      >
                        {link.label}
                      </Link>
                    )}
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38, duration: 0.4 }}
                style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
              >
                <a
                  href="https://wa.me/919999999999"
                  target="_blank" rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ justifyContent: 'center', fontSize: '0.85rem' }}
                >
                  Book Consultation
                </a>
                <a
                  href="tel:+919999999999"
                  className="btn-secondary"
                  style={{ justifyContent: 'center', fontSize: '0.85rem' }}
                >
                  <Phone size={15} />
                  Call Now
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
