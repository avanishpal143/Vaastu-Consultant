import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const SERVICES_OPTIONS = [
  'Residential Vastu', 'Office & Corporate', 'Industrial & Factory',
  'Hotels & Hospitality', 'Plot Selection', 'Commercial Spaces',
  'Showroom & Retail', 'Expansion Planning', 'General Enquiry',
];

const INFO = [
  { icon: Phone,  label: 'Phone / WhatsApp', value: '+91 99999 99999',                         href: 'tel:+919999999999' },
  { icon: Mail,   label: 'Email',             value: 'contact@vastushastraconsultant.com',       href: 'mailto:contact@vastushastraconsultant.com' },
  { icon: MapPin, label: 'Location',          value: 'Delhi NCR, India · Pan-India & Remote',    href: null },
  { icon: Clock,  label: 'Working Hours',     value: 'Mon–Sat: 9 AM – 7 PM IST',                href: null },
];

const Label: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <label style={{
    display: 'block', fontFamily: 'var(--font-body)',
    fontSize: '0.72rem', fontWeight: 600,
    letterSpacing: '0.1em', textTransform: 'uppercase',
    color: 'var(--text-muted)', marginBottom: '0.5rem',
  }}>
    {children}
  </label>
);

export default function Contact() {
  const headerRef = useScrollAnimation<HTMLDivElement>();
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>();

  const onSubmit = async (_data: FormData) => {
    await new Promise(r => setTimeout(r, 1100));
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section
      className="section-padding"
      style={{ background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }}
      aria-label="Contact"
      id="contact"
    >
      {/* Bg blob */}
      <div className="blob" style={{
        position: 'absolute', top: 0, right: '-5rem',
        width: '28rem', height: '28rem',
        background: 'rgba(168,183,154,0.07)', pointerEvents: 'none',
      }} />

      <div className="container-premium" style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div ref={headerRef} className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p className="section-label" style={{ justifyContent: 'center' }}>Get In Touch</p>
          <h2 className="text-h2" style={{ color: 'var(--text)', marginBottom: '1rem' }}>
            Begin Your{' '}
            <span className="gradient-text-green">Vastu Journey</span>
          </h2>
          <p className="text-lead" style={{ maxWidth: '480px', margin: '0 auto' }}>
            Book a consultation, ask a question, or simply say hello. We respond within 2 business hours.
          </p>
        </div>

        <div style={{ display: 'grid', gap: '3rem', alignItems: 'start' }}
          className="lg:grid-cols-5">

          {/* Info column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
            className="lg:col-span-2"
          >
            {INFO.map(({ icon: Icon, label, value, href }) => (
              <div key={label} style={{
                display: 'flex', alignItems: 'flex-start', gap: '1rem',
                padding: '1.25rem',
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: '1.25rem',
              }}>
                <div style={{
                  width: '2.5rem', height: '2.5rem', borderRadius: '0.75rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(54,92,77,0.08)', flexShrink: 0,
                }}>
                  <Icon size={17} style={{ color: 'var(--green)' }} />
                </div>
                <div>
                  <p style={{
                    fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 600,
                    letterSpacing: '0.1em', textTransform: 'uppercase',
                    color: 'var(--text-muted)', marginBottom: '0.25rem',
                  }}>
                    {label}
                  </p>
                  {href ? (
                    <a href={href} className="link-underline" style={{
                      fontFamily: 'var(--font-body)', fontSize: '0.9rem',
                      fontWeight: 500, color: 'var(--text)',
                    }}>
                      {value}
                    </a>
                  ) : (
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 500, color: 'var(--text)' }}>
                      {value}
                    </p>
                  )}
                </div>
              </div>
            ))}

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/919999999999?text=Hello%20Sonam%2C%20I%20would%20like%20to%20book%20a%20Vastu%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex', alignItems: 'center', gap: '0.875rem',
                padding: '1.25rem',
                borderRadius: '1.25rem',
                background: 'linear-gradient(135deg, #25D366, #128C7E)',
                color: '#fff', textDecoration: 'none',
                transition: 'transform 0.25s, box-shadow 0.25s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 8px 28px rgba(37,211,102,0.32)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.transform = '';
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = '';
              }}
            >
              <MessageCircle size={22} />
              <div>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 600 }}>
                  Chat on WhatsApp
                </p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', opacity: 0.82, marginTop: '0.1rem' }}>
                  Fastest response — usually within 30 min
                </p>
              </div>
            </a>

            {/* Map */}
            <div style={{
              borderRadius: '1.25rem', overflow: 'hidden', height: '200px',
              border: '1px solid var(--border)',
            }}>
              <iframe
                title="Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83923192776!2d76.76357273533788!3d28.52252836044098!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x52c2b7494e204dce!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%" height="200"
                style={{ border: 0, display: 'block' }}
                allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div style={{
              padding: 'clamp(1.5rem, 4vw, 2.5rem)',
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '1.75rem',
              boxShadow: '0 8px 48px rgba(0,0,0,0.06)',
            }}>
              <h3 className="text-h3" style={{ color: 'var(--text)', marginBottom: '0.4rem' }}>
                Book a Consultation
              </h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
                Fill in the form and we will get back to you within 2 hours.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '3.5rem 1rem', textAlign: 'center' }}
                >
                  <div style={{
                    width: '4rem', height: '4rem', borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(54,92,77,0.1)', marginBottom: '1.25rem',
                  }}>
                    <CheckCircle size={30} style={{ color: 'var(--green)' }} />
                  </div>
                  <h4 className="text-h4" style={{ color: 'var(--text)', marginBottom: '0.5rem' }}>
                    Message Received!
                  </h4>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    Thank you for reaching out. Sonam will personally respond within 2 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div style={{ display: 'grid', gap: '1.25rem' }} className="md:grid-cols-2">
                    <div>
                      <Label>Full Name *</Label>
                      <input
                        {...register('name', { required: 'Name is required' })}
                        type="text" placeholder="Your full name"
                        className="input-premium"
                        style={{ borderColor: errors.name ? '#E53E3E' : undefined }}
                      />
                      {errors.name && <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: '#E53E3E', marginTop: '0.35rem' }}>{errors.name.message}</p>}
                    </div>
                    <div>
                      <Label>Phone Number *</Label>
                      <input
                        {...register('phone', {
                          required: 'Phone is required',
                          pattern: { value: /^[+\d\s\-]{7,15}$/, message: 'Enter a valid phone number' },
                        })}
                        type="tel" placeholder="+91 00000 00000"
                        className="input-premium"
                        style={{ borderColor: errors.phone ? '#E53E3E' : undefined }}
                      />
                      {errors.phone && <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: '#E53E3E', marginTop: '0.35rem' }}>{errors.phone.message}</p>}
                    </div>
                  </div>

                  <div>
                    <Label>Email Address *</Label>
                    <input
                      {...register('email', {
                        required: 'Email is required',
                        pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
                      })}
                      type="email" placeholder="your@email.com"
                      className="input-premium"
                      style={{ borderColor: errors.email ? '#E53E3E' : undefined }}
                    />
                    {errors.email && <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: '#E53E3E', marginTop: '0.35rem' }}>{errors.email.message}</p>}
                  </div>

                  <div>
                    <Label>Service Interested In</Label>
                    <select {...register('service')} className="input-premium" style={{ cursor: 'pointer' }}>
                      <option value="">Select a service…</option>
                      {SERVICES_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  <div>
                    <Label>Your Message</Label>
                    <textarea
                      {...register('message')}
                      rows={4}
                      placeholder="Tell us about your space and what you'd like to achieve…"
                      className="input-premium"
                      style={{ resize: 'none' }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary"
                    style={{ justifyContent: 'center', opacity: isSubmitting ? 0.72 : 1 }}
                  >
                    {isSubmitting ? (
                      <>
                        <svg style={{ animation: 'spin 1s linear infinite' }} width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <circle opacity="0.25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path opacity="0.75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending…
                      </>
                    ) : (
                      <><Send size={15} />Send Message</>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
