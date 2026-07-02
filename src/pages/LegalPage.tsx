import React from 'react';
import { Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

interface LegalSection { heading?: string; body: string; }
interface LegalContent  { title: string; subtitle: string; lastUpdated: string; sections: LegalSection[]; }

const CONTENT: Record<string, LegalContent> = {
  privacy: {
    title: 'Privacy Policy', subtitle: 'How we collect, use, and protect your information', lastUpdated: 'January 1, 2025',
    sections: [
      { heading: '1. Information We Collect', body: 'When you contact us through our website, WhatsApp, or email, we may collect your name, phone number, email address, property address, and the nature of your consultation inquiry. We also collect floor plans, photographs, and other property-related documents you voluntarily share for the purpose of conducting your Vastu assessment.' },
      { heading: '2. How We Use Your Information', body: 'We use the information you provide solely to conduct your Vastu consultation, prepare your assessment report, communicate with you regarding your project, and follow up on recommendations. We do not use your information for marketing purposes without your explicit consent.' },
      { heading: '3. Information Sharing', body: 'We do not sell, rent, or trade your personal information to any third parties. Your information is shared only with team members directly involved in your consultation, and only to the extent necessary to complete your assessment.' },
      { heading: '4. Data Security', body: 'Your data is stored securely using industry-standard encryption and access controls. Consultation documents and reports are shared via secure channels. We retain your data for the period necessary to provide our services, after which it is securely deleted upon your request.' },
      { heading: '5. Cookies and Analytics', body: 'Our website may use cookies and analytics tools to understand how visitors interact with our content. This data is anonymised and used only to improve our website. You can disable cookies in your browser settings without affecting your ability to use our services.' },
      { heading: '6. Your Rights', body: 'You have the right to request access to, correction of, or deletion of your personal data, or to withdraw consent for any ongoing processing. Contact us at contact@vastushastraconsultant.com.' },
      { heading: '7. Contact', body: 'For any questions related to this Privacy Policy, please contact us at: contact@vastushastraconsultant.com or +91 99999 99999.' },
    ],
  },
  terms: {
    title: 'Terms of Service', subtitle: 'Terms governing your use of our services', lastUpdated: 'January 1, 2025',
    sections: [
      { heading: '1. Services Provided', body: 'Sonam Sandhu Vastu Consultancy provides Vastu Shastra consulting services including residential, commercial, industrial, and hospitality assessments. All services are advisory in nature. Implementation of recommendations remains at the sole discretion of the client.' },
      { heading: '2. Consultation Agreement', body: 'By booking a consultation, you agree to provide accurate and complete information about your space, including floor plans, photographs, and compass readings as requested. Incomplete information may affect the quality of our recommendations.' },
      { heading: '3. Payment Terms', body: 'Consultation fees are due as agreed upon booking confirmation. For on-site consultations, a non-refundable booking deposit of 50% is required to confirm the appointment. The balance is due prior to delivery of the final report.' },
      { heading: '4. Cancellation and Rescheduling', body: 'Cancellations made more than 48 hours before a scheduled consultation are eligible for a full refund or rescheduling at no charge. Cancellations within 48 hours forfeit the booking deposit.' },
      { heading: '5. Results and Outcomes', body: 'We make no guarantee of specific outcomes in terms of health, financial performance, relationships, or any other life area. Results vary depending on factors including the accuracy of information provided, consistency of implementation, and individual circumstances.' },
      { heading: '6. Intellectual Property', body: 'All consultation reports and documents prepared by us are licensed to you for personal use only. Reproduction, resale, or distribution without written consent is prohibited.' },
      { heading: '7. Limitation of Liability', body: 'Our liability is limited to the amount you have paid for the specific service. We are not liable for any indirect, incidental, or consequential damages.' },
      { heading: '8. Governing Law', body: 'These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts of Delhi, India.' },
    ],
  },
  disclaimer: {
    title: 'Disclaimer', subtitle: 'Important information about the nature of our services', lastUpdated: 'January 1, 2025',
    sections: [
      { heading: 'Nature of Vastu Consulting', body: 'Vastu Shastra is an ancient Indian science of spatial alignment. The recommendations provided by Sonam Sandhu Vastu Consultancy are based on the practitioner\'s interpretation of Vastu Shastra principles as applied to your specific space and circumstances.' },
      { heading: 'Advisory Services Only', body: 'All information provided through our website, consultations, and reports is advisory in nature only. It does not constitute medical advice, financial advice, legal advice, or structural engineering guidance. Please consult qualified professionals in the respective fields for those matters.' },
      { heading: 'No Guarantee of Results', body: 'While many of our clients report positive changes following Vastu consultations, we make no representation or guarantee that implementation of our recommendations will produce any specific outcome. Individual results vary significantly.' },
      { heading: 'Website Content', body: 'The information published on this website is provided for educational and informational purposes only. It is not a substitute for a personalised consultation. Testimonials represent individual client experiences and are not necessarily indicative of results others may achieve.' },
      { heading: 'Third-Party Links', body: 'Our website may contain links to third-party websites for informational purposes. We do not endorse, control, or take responsibility for the content, privacy practices, or services of any linked external sites.' },
      { heading: 'Accuracy of Information', body: 'We strive to ensure all information on this website is current and accurate. However, we reserve the right to update, modify, or remove any content without notice.' },
    ],
  },
};

const OTHER: Record<string, { label: string; href: string }[]> = {
  privacy:    [{ label: 'Terms of Service', href: '/terms' }, { label: 'Disclaimer', href: '/disclaimer' }],
  terms:      [{ label: 'Privacy Policy', href: '/privacy' }, { label: 'Disclaimer', href: '/disclaimer' }],
  disclaimer: [{ label: 'Privacy Policy', href: '/privacy' }, { label: 'Terms of Service', href: '/terms' }],
};

export default function LegalPage({ type }: { type: string }) {
  const content = CONTENT[type];
  if (!content) return <Navigate to="/" replace />;

  return (
    <main style={{ background: 'var(--bg-primary)' }}>
      <section className="page-hero">
        <div className="page-hero-overlay" />
        <div className="container-premium" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} style={{ maxWidth: '640px' }}>
            <Link to="/" style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              fontFamily: 'var(--font-body)', fontSize: '0.85rem',
              color: 'rgba(252,251,248,0.56)', marginBottom: '1.75rem',
            }}>
              <ArrowLeft size={14} /> Back to Home
            </Link>
            <p className="section-label" style={{ color: 'rgba(183,138,58,0.88)' }}>Legal</p>
            <h1 className="text-hero" style={{ color: '#FCFBF8', marginBottom: '0.75rem' }}>{content.title}</h1>
            <p className="text-lead" style={{ color: 'rgba(252,251,248,0.62)' }}>{content.subtitle}</p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'rgba(252,251,248,0.38)', marginTop: '0.75rem' }}>
              Last updated: {content.lastUpdated}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-premium">
          <div style={{ maxWidth: '780px', margin: '0 auto' }}>
            <motion.div
              initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.2 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
            >
              {content.sections.map(({ heading, body }, i) => (
                <div key={i} style={{
                  padding: '1.5rem 1.75rem',
                  background: 'var(--bg-card)', border: '1px solid var(--border)',
                  borderRadius: '1.25rem',
                  boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                }}>
                  {heading && (
                    <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1.25rem', fontWeight: 500, color: 'var(--text)', marginBottom: '0.75rem' }}>
                      {heading}
                    </h2>
                  )}
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.925rem', lineHeight: 1.8, color: 'var(--text-muted)' }}>
                    {body}
                  </p>
                </div>
              ))}
            </motion.div>

            <div style={{ marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {OTHER[type]?.map(({ label, href }) => (
                <Link key={href} to={href} className="btn-secondary" style={{ fontSize: '0.82rem' }}>{label}</Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
