import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Search, Zap, FileText, Wrench, RefreshCw, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { CONSULTATION_STEPS } from '../../data';

const ICON_MAP: Record<string, React.FC<{ size?: number; style?: React.CSSProperties }>> = {
  Calendar, Search, Zap, FileText, Wrench, RefreshCw,
};

export default function ConsultationProcess() {
  const headerRef = useScrollAnimation<HTMLDivElement>();

  return (
    <section
      className="section-padding"
      style={{ background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }}
      aria-label="Consultation Process"
      id="process"
    >
      {/* Watermark */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        fontFamily: 'var(--font-head)', fontSize: 'clamp(5rem, 13vw, 13rem)',
        fontWeight: 700, color: 'rgba(54,92,77,0.028)',
        whiteSpace: 'nowrap', letterSpacing: '-0.02em',
        pointerEvents: 'none', userSelect: 'none',
      }}>
        PROCESS
      </div>

      <div className="container-premium" style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div ref={headerRef} className="reveal" style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <p className="section-label" style={{ justifyContent: 'center' }}>How It Works</p>
          <h2 className="text-h2" style={{ color: 'var(--text)', marginBottom: '1.25rem' }}>
            Your Path to a{' '}
            <span className="gradient-text-green">Harmonious Space</span>
          </h2>
          <p className="text-lead" style={{ maxWidth: '520px', margin: '0 auto' }}>
            A clear, structured process — from your first inquiry to a transformed,
            Vastu-aligned space that genuinely works for you.
          </p>
        </div>

        {/* Steps */}
        <div style={{ position: 'relative' }}>
          {/* Vertical connector — desktop only */}
          <div className="process-line hidden lg:block" />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {CONSULTATION_STEPS.map((step, i) => {
              const Icon = ICON_MAP[step.icon] || Calendar;
              const isLeft = i % 2 === 0;

              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: isLeft ? -28 : 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.65, delay: i * 0.08 }}
                  style={{
                    alignItems: 'center',
                    gap: '1.5rem',
                    position: 'relative',
                  }}
                  className={`flex flex-col lg:flex-row ${isLeft ? '' : 'lg:flex-row-reverse'}`}
                >
                  {/* Card */}
                  <div style={{ width: '100%' }} className="lg:w-5/12">
                    <div
                      style={{
                        paddingInlineEnd: isLeft ? undefined : undefined,
                      }}
                      className={isLeft ? 'lg:pr-16' : 'lg:pl-16'}
                    >
                      <div className="card-premium" style={{ padding: '1.75rem' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                          {/* Icon */}
                          <div style={{
                            width: '3rem', height: '3rem', borderRadius: '0.875rem',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            background: 'rgba(54,92,77,0.08)', flexShrink: 0,
                          }}>
                            <Icon size={20} style={{ color: 'var(--green)' }} />
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.6rem' }}>
                              <span style={{
                                fontFamily: 'var(--font-head)', fontSize: '2.25rem',
                                fontWeight: 300, color: 'rgba(183,138,58,0.3)', lineHeight: 1,
                              }}>
                                0{step.step}
                              </span>
                              <span style={{
                                fontFamily: 'var(--font-body)', fontSize: '0.72rem', fontWeight: 600,
                                padding: '0.28rem 0.75rem', borderRadius: '100px',
                                background: 'var(--bg-secondary)', color: 'var(--text-muted)',
                                letterSpacing: '0.06em',
                              }}>
                                {step.duration}
                              </span>
                            </div>
                            <h3 style={{
                              fontFamily: 'var(--font-head)', fontSize: '1.25rem',
                              fontWeight: 500, color: 'var(--text)', marginBottom: '0.5rem',
                            }}>
                              {step.title}
                            </h3>
                            <p style={{
                              fontFamily: 'var(--font-body)', fontSize: '0.875rem',
                              lineHeight: 1.72, color: 'var(--text-muted)',
                            }}>
                              {step.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Centre node — desktop */}
                  <div className="hidden lg:flex" style={{
                    width: '16.666%', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center',
                  }}>
                    <motion.div
                      whileInView={{ scale: [0.4, 1.15, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.55, delay: i * 0.1 }}
                      style={{
                        width: '2.75rem', height: '2.75rem', borderRadius: '50%',
                        border: `2px solid ${i % 2 === 0 ? 'var(--green)' : 'var(--gold)'}`,
                        background: 'var(--bg-primary)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        position: 'relative', zIndex: 1,
                        boxShadow: `0 0 0 5px ${i % 2 === 0 ? 'rgba(54,92,77,0.09)' : 'rgba(183,138,58,0.09)'}`,
                      }}
                    >
                      <span style={{
                        fontFamily: 'var(--font-body)', fontSize: '0.78rem', fontWeight: 700,
                        color: i % 2 === 0 ? 'var(--green)' : 'var(--gold)',
                      }}>
                        {step.step}
                      </span>
                    </motion.div>
                  </div>

                  {/* Spacer */}
                  <div className="hidden lg:block" style={{ width: '41.666%' }} />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{ textAlign: 'center', marginTop: '4rem' }}
        >
          <p className="text-lead" style={{ marginBottom: '1.5rem' }}>
            Ready to start your transformation?
          </p>
          <Link to="/contact" className="btn-primary">
            Begin Your Consultation
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
