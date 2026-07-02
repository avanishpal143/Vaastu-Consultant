import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, CheckCircle, Phone, MessageCircle,
  Home, Building2, Factory, Hotel, MapPin, ShoppingBag, Store, TrendingUp,
} from 'lucide-react';
import { SERVICES } from '../data';

const ICON_MAP: Record<string, React.FC<{ size?: number; style?: React.CSSProperties }>> = {
  Home, Building2, Factory, Hotel, MapPin, ShoppingBag, Store, TrendingUp,
};

const PROCESS = [
  { step: 1, title: 'Initial Consultation',   desc: 'A brief discovery call to understand your space, goals, and specific challenges.' },
  { step: 2, title: 'Site or Remote Analysis', desc: 'Comprehensive assessment using floor plans, photographs, and directional readings.' },
  { step: 3, title: 'Energy Zone Mapping',    desc: 'Detailed mapping of all Vastu zones, defects, and elemental imbalances.' },
  { step: 4, title: 'Illustrated PDF Report', desc: 'Beautifully designed report with annotated floor plans and prioritised action list.' },
  { step: 5, title: 'Implementation Support', desc: 'Step-by-step guidance as you apply remedies — furniture, colour, décor, elements.' },
  { step: 6, title: '30-Day Follow-Up',        desc: 'Complimentary review session to fine-tune recommendations and assess progress.' },
];

const DETAIL: Record<string, { intro: string; sections: { heading: string; body: string }[] }> = {
  'residential-vastu': {
    intro: 'Your home is more than four walls — it is the environment where your family\'s health, relationships, finances, and happiness unfold. When a home\'s energy is aligned, every aspect of family life begins to flow.',
    sections: [
      { heading: 'What We Assess', body: 'Every room is evaluated: entrance, kitchen and fire zone, master and children\'s bedrooms, living and study areas, toilets, and the Brahmasthan (centre). Each zone is mapped against Vastu principles and your family\'s specific needs.' },
      { heading: 'Our Approach', body: 'We never prescribe demolition. Over 95% of residential corrections require only furniture repositioning, elemental additions, colour suggestions, and a few simple décor changes — explained clearly in your illustrated report.' },
      { heading: 'What Clients Experience', body: 'Most clients notice a shift in the feeling of their home within days. Tangible improvements in health, sleep quality, relationships, and financial flow typically manifest within 30–90 days of consistent implementation.' },
    ],
  },
  'office-vastu': {
    intro: 'The office environment directly shapes the productivity, creativity, financial performance, and culture of every organisation. A Vastu-aligned workplace creates an invisible but powerful competitive advantage.',
    sections: [
      { heading: 'Leadership Placement', body: 'The MD, CEO, or decision-maker\'s seat position is the single most impactful office Vastu factor. We ensure leadership sits in the south-west zone, facing north or east — the orientation of authority and clear judgment.' },
      { heading: 'Department Zoning', body: 'Finance, marketing, operations, IT — each department has an optimal directional zone. Our zone map ensures every team is positioned for peak performance and minimal internal friction.' },
      { heading: 'Client & Revenue Zones', body: 'Reception, client meeting rooms, and the main entrance collectively form the commercial energy of your office. We optimise these to attract, welcome, and retain clients naturally.' },
    ],
  },
  'factory-vastu': {
    intro: 'Industrial facilities present unique Vastu challenges: heavy machinery, fire-intensive processes, large workforces, and complex layouts. Our industrial Vastu framework addresses each systematically.',
    sections: [
      { heading: 'Machinery Placement', body: 'Heavy machinery should occupy the south or south-west zones to leverage earth energy\'s stabilising influence. Incorrect placement leads to vibration issues, breakdowns, and elevated accident risk.' },
      { heading: 'Worker Safety & Morale', body: 'Worker break areas, locker rooms, and entrances in the north or east zones improve staff wellbeing, reduce friction, and measurably cut attrition rates.' },
      { heading: 'Fire & Production Zones', body: 'Furnaces, boilers, and high-heat production processes belong in the south-east — the natural fire zone. Misplaced fire elements create persistent operational challenges.' },
    ],
  },
  'hotel-vastu': {
    intro: 'Hospitality businesses live and die by guest experience. When your hotel\'s energy is aligned, guests feel it instinctively — they feel welcome, comfortable, and reluctant to leave.',
    sections: [
      { heading: 'Lobby & Reception Design', body: 'The lobby sets the entire energetic tone. A north or east-facing entrance, open and well-lit reception, and welcoming spatial flow creates an immediate sense of arrival and comfort.' },
      { heading: 'Room Configuration', body: 'Suite layouts, bed orientations, bathroom placements, and in-room directional elements all affect guest sleep quality, mood, and overall satisfaction.' },
      { heading: 'Dining & Spa Zones', body: 'Restaurant areas benefit from south-east placement enhancing appetite and sociability. Spa zones thrive in the north-east — promoting calm, healing, and sensory restoration.' },
    ],
  },
  'plot-vastu': {
    intro: 'No correction for a completed building can fully compensate for foundational plot defects. Plot selection is the highest-leverage Vastu decision you will ever make — invest in getting it right.',
    sections: [
      { heading: 'Shape & Proportions', body: 'Square and north-south rectangular plots are optimal. We evaluate every shape irregularity, cut, or extension for its directional impact before you commit to purchase.' },
      { heading: 'Slope & Drainage', body: 'The natural topography and drainage direction of a plot reveals its dominant elemental energy. We use compass readings and site data to assess slope impact comprehensively.' },
      { heading: 'Surroundings & Context', body: 'Roads, water bodies, trees, neighbouring structures, and the plot\'s previous history all influence its Vastu quality. Our assessment covers everything within impact range.' },
    ],
  },
  'commercial-vastu': {
    intro: 'Commercial establishments compete fiercely for footfall and customer loyalty. A Vastu-aligned shop, clinic, or office creates an invisible pull that draws customers in and makes them comfortable enough to buy and return.',
    sections: [
      { heading: 'Entrance & Shopfront', body: 'North or east-facing entrances are ideal for maximum customer flow. The entrance must be obstacle-free, well-lit, and welcoming. Even a slight directional shift in shopfront orientation can transform footfall.' },
      { heading: 'Product & Display Zoning', body: 'Cash counter placement, product display zones aligned with elemental energy, and correct positioning of your highest-value items all influence purchase behaviour.' },
      { heading: 'Staff Placement', body: 'Where your sales team sits and operates affects their energy, confidence, and conversion rate. We provide specific staff positioning recommendations for every establishment type.' },
    ],
  },
  'showroom-vastu': {
    intro: 'Showrooms are spaces of desire, decision, and transaction. The physical environment must do active selling work — creating the right mood, guiding the customer journey, and making purchase feel natural.',
    sections: [
      { heading: 'Customer Flow Design', body: 'Vastu-compliant showroom layouts guide customers naturally from general browsing zones (north and east) to featured showcase areas to trial and payment (north).' },
      { heading: 'Lighting & Element Balance', body: 'Lighting direction and intensity interact with Vastu zones to create distinct moods. We provide specific lighting recommendations by zone to enhance product appeal.' },
      { heading: 'Payment Counter Placement', body: 'The cash counter should face north — the direction of financial accumulation. This single placement consistently correlates with improved transaction completion rates.' },
    ],
  },
  'expansion-vastu': {
    intro: 'Expansion is one of the most delicate moments in any property\'s energy life. A poorly planned addition can disrupt an existing balanced energy ecosystem.',
    sections: [
      { heading: 'Directional Expansion Rules', body: 'Certain directions support expansion (north, east, north-east) while others require careful management. We provide a detailed framework before any design or construction begins.' },
      { heading: 'Energy Continuity', body: 'New additions must maintain energetic continuity with the existing structure. We assess how proposed expansions will affect the Brahmasthan, elemental balance, and directional proportions.' },
      { heading: 'Pre-Construction Planning', body: 'The optimal time to apply Vastu is before construction begins. Our service includes Vastu-compliant layout recommendations for architects and engineers to incorporate from the outset.' },
    ],
  },
};

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find(s => s.slug === slug);
  if (!service) return <Navigate to="/services" replace />;

  const Icon    = ICON_MAP[service.icon] || Home;
  const detail  = DETAIL[service.slug];
  const related = SERVICES.filter(s => s.id !== service.id).slice(0, 3);

  return (
    <main style={{ background: 'var(--bg-primary)' }}>

      {/* Hero */}
      <section style={{ background: 'var(--green-dark)', paddingTop: '9rem', paddingBottom: 0, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse at 75% 30%, rgba(183,138,58,0.17) 0%, transparent 58%)' }} />
        <div className="container-premium" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <Link to="/services" style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              fontFamily: 'var(--font-body)', fontSize: '0.85rem',
              color: 'rgba(252,251,248,0.56)', marginBottom: '1.75rem',
              transition: 'color 0.2s',
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(252,251,248,0.9)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(252,251,248,0.56)'; }}
            >
              <ArrowLeft size={14} /> All Services
            </Link>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.25rem', marginBottom: '1.25rem' }}>
              <div style={{
                width: '3.5rem', height: '3.5rem', borderRadius: '1rem', flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'rgba(183,138,58,0.18)', border: '1px solid rgba(183,138,58,0.28)',
              }}>
                <Icon size={22} style={{ color: 'var(--gold)' }} />
              </div>
              <div>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(183,138,58,0.8)', marginBottom: '0.3rem' }}>
                  {service.subtitle}
                </p>
                <h1 className="text-hero" style={{ color: '#FCFBF8' }}>{service.title}</h1>
              </div>
            </div>

            <p className="text-lead" style={{ color: 'rgba(252,251,248,0.68)', maxWidth: '680px', paddingBottom: '2.5rem' }}>
              {service.description}
            </p>
          </motion.div>
        </div>

        {/* Hero image */}
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="container-premium">
          <div style={{ borderRadius: '1.5rem 1.5rem 0 0', overflow: 'hidden', height: 'clamp(240px, 40vw, 460px)' }}>
            <img src={service.image} alt={service.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} fetchPriority="high" />
          </div>
        </motion.div>
      </section>

      {/* Body */}
      <section className="section-padding">
        <div className="container-premium">
          <div style={{ display: 'grid', gap: '3rem', alignItems: 'start' }} className="lg:grid-cols-3">

            {/* Main */}
            <div className="lg:col-span-2">
              {detail && (
                <>
                  <motion.p
                    initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                    style={{
                      fontFamily: 'var(--font-body)', fontSize: '1.05rem', lineHeight: 1.82,
                      color: 'var(--text)', marginBottom: '2.5rem',
                      borderLeft: '3px solid var(--gold)', paddingLeft: '1.25rem',
                    }}
                  >
                    {detail.intro}
                  </motion.p>

                  {detail.sections.map(({ heading, body }, i) => (
                    <motion.div key={heading} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} style={{ marginBottom: '2rem' }}>
                      <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.35rem', fontWeight: 500, color: 'var(--text)', marginBottom: '0.75rem' }}>
                        {heading}
                      </h3>
                      <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.975rem', lineHeight: 1.82, color: 'var(--text-muted)' }}>
                        {body}
                      </p>
                    </motion.div>
                  ))}
                </>
              )}

              {/* Benefits */}
              <motion.div
                initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                style={{ marginTop: '2.5rem', padding: '2rem', borderRadius: '1.5rem', background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}
              >
                <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.35rem', fontWeight: 500, color: 'var(--text)', marginBottom: '1.25rem' }}>
                  Key Benefits
                </h3>
                <div style={{ gap: '0.75rem' }} className="grid grid-cols-1 sm:grid-cols-2">
                  {service.benefits.map(b => (
                    <div key={b} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <CheckCircle size={15} style={{ color: 'var(--green)', flexShrink: 0 }} />
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--text)' }}>{b}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Process */}
              <div style={{ marginTop: '3.5rem' }}>
                <h2 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(1.5rem, 2.5vw, 1.9rem)', fontWeight: 500, color: 'var(--text)', marginBottom: '2rem' }}>
                  How the Consultation Works
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {PROCESS.map(({ step, title, desc }, i) => (
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                      style={{ display: 'flex', gap: '1.25rem' }}
                    >
                      <div style={{
                        width: '2.25rem', height: '2.25rem', borderRadius: '50%', flexShrink: 0,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: i % 2 === 0 ? 'var(--green)' : 'var(--gold)',
                        fontFamily: 'var(--font-body)', fontSize: '0.82rem', fontWeight: 700, color: '#fff',
                        marginTop: '0.1rem',
                      }}>
                        {step}
                      </div>
                      <div style={{ flex: 1, paddingBottom: '1.25rem', borderBottom: i < PROCESS.length - 1 ? '1px dashed var(--border)' : 'none' }}>
                        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.3rem' }}>{title}</p>
                        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', lineHeight: 1.72, color: 'var(--text-muted)' }}>{desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside>
              <div style={{ position: 'sticky', top: '5.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

                {/* Book CTA */}
                <motion.div
                  initial={{ opacity: 0, x: 22 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.3 }}
                  style={{ padding: '1.5rem', borderRadius: '1.5rem', background: 'var(--green-dark)' }}
                >
                  <p style={{ fontFamily: 'var(--font-head)', fontSize: '1.25rem', fontWeight: 500, color: '#FCFBF8', marginBottom: '0.4rem' }}>
                    Book This Consultation
                  </p>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'rgba(252,251,248,0.6)', marginBottom: '1.25rem' }}>
                    Get a personalised {service.title} assessment.
                  </p>
                  <Link to="/contact" className="btn-gold" style={{ width: '100%', justifyContent: 'center', fontSize: '0.82rem', marginBottom: '0.75rem' }}>
                    Book Now <ArrowRight size={14} />
                  </Link>
                  <a
                    href="https://wa.me/919999999999"
                    target="_blank" rel="noopener noreferrer"
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                      padding: '0.75rem', borderRadius: '0.875rem', width: '100%',
                      fontFamily: 'var(--font-body)', fontSize: '0.82rem', fontWeight: 500,
                      color: 'rgba(252,251,248,0.82)',
                      background: 'rgba(255,255,255,0.07)',
                      border: '1px solid rgba(255,255,255,0.14)',
                      transition: 'background 0.2s',
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.13)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.07)'; }}
                  >
                    <MessageCircle size={15} /> WhatsApp Us
                  </a>
                </motion.div>

                {/* Quick contact */}
                <motion.div
                  initial={{ opacity: 0, x: 22 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.4 }}
                  style={{ padding: '1.25rem', borderRadius: '1.25rem', background: 'var(--bg-card)', border: '1px solid var(--border)' }}
                >
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                    Quick Contact
                  </p>
                  <a href="tel:+919999999999" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', padding: '0.4rem 0', fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 500, color: 'var(--text)' }}>
                    <Phone size={14} style={{ color: 'var(--green)' }} /> +91 99999 99999
                  </a>
                  <a href="mailto:contact@vastushastraconsultant.com" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', padding: '0.4rem 0', fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    <span style={{ color: 'var(--green)', fontSize: '14px' }}>✉</span> contact@vastushastraconsultant.com
                  </a>
                </motion.div>

                {/* Related services */}
                <motion.div
                  initial={{ opacity: 0, x: 22 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.5 }}
                >
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.875rem' }}>
                    Other Services
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {related.map(s => {
                      const RelIcon = ICON_MAP[s.icon] || Home;
                      return (
                        <Link key={s.id} to={`/services/${s.slug}`} style={{
                          display: 'flex', alignItems: 'center', gap: '0.75rem',
                          padding: '0.75rem 1rem', borderRadius: '0.875rem',
                          background: 'var(--bg-card)', border: '1px solid var(--border)',
                          transition: 'border-color 0.2s, box-shadow 0.2s',
                        }}
                          onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--green)'; }}
                          onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--border)'; }}
                        >
                          <div style={{ width: '2rem', height: '2rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(54,92,77,0.08)', flexShrink: 0 }}>
                            <RelIcon size={13} style={{ color: 'var(--green)' }} />
                          </div>
                          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 500, color: 'var(--text)', flex: 1 }}>{s.title}</span>
                          <ArrowRight size={13} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                        </Link>
                      );
                    })}
                    <Link to="/services" style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', fontWeight: 600, color: 'var(--green)', display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.35rem' }}>
                      View all services <ArrowRight size={13} />
                    </Link>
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
