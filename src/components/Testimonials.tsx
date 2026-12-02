import './Testimonials.css';
import { useState } from 'react';

interface ProofAttachment {
  src: string;
  alt: string;
  caption: string;
}

interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  avatarText: string;
  verifiedDate?: string;
  proofs?: ProofAttachment[];
}

const testimonials: Testimonial[] = [
  {
    id: 't4',
    quote:
      'Our app stayed in production review for a few days after finishing the 14-day closed track, and went live on Google Play today at 12:57 PM. Paid the remaining ₹425 balance right after it published and booked our second app on the same testing group.',
    name: 'Vishal',
    role: 'Creator',
    company: 'VidoAI - AI Video Generator',
    avatarText: 'VS',
    verifiedDate: 'Production Access • Dec 2, 2026',
    proofs: [
      {
        src: '/proofs/vidoai-live-status.png',
        alt: 'WhatsApp confirmation showing app went live on Google Play at 12:57 PM',
        caption: 'Live on Play Store (12:57 PM)',
      },
      {
        src: '/proofs/vidoai-repeat-order.png',
        alt: 'Payment receipt of remaining ₹425 balance on Dec 2, 2026 and repeat booking for a second app',
        caption: '₹425 balance & 2nd app booking',
      },
    ],
  },
  {
    id: 't1',
    quote:
      'Evostackr has been an outstanding engineering partner for us. We have enjoyed working with the team on multiple Android and web projects. From day one, we have been impressed by their technical professionalism, code craftsmanship, and speed. Looking forward to our next build!',
    name: 'Nicola Silvia',
    role: 'CEO',
    company: 'Eder Technologies',
    avatarText: 'NS',
  },
  {
    id: 't2',
    quote:
      'The Google Play closed testing track ran without a hitch. They delivered 20 active testers for 14 continuous days without a single dropout, and our app got production approval on the first attempt.',
    name: 'Andreas Leo Ovi',
    role: 'Product Lead',
    company: 'Holding Yan Limited',
    avatarText: 'AO',
  },
  {
    id: 't3',
    quote:
      'SMS Campaign Manager replaced our manual dispatch workflow. Dual-SIM throttling and local SQLite deduplication cut out third-party gateway fees completely.',
    name: 'Devansh Verma',
    role: 'Engineering Director',
    company: 'Mobility Systems India',
    avatarText: 'DV',
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [activeProof, setActiveProof] = useState<ProofAttachment | null>(null);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="testimonials section" aria-labelledby="testimonials-heading">
      <div className="container">
        {/* Section Header with Navigation Arrows matching reference */}
        <div className="testimonials__header">
          <h2 id="testimonials-heading" className="testimonials__title">
            Kind words from our partners
          </h2>
          <div className="testimonials__nav">
            <button
              type="button"
              onClick={prevTestimonial}
              className="testimonials__arrow-btn"
              aria-label="Previous testimonial"
            >
              &larr;
            </button>
            <button
              type="button"
              onClick={nextTestimonial}
              className="testimonials__arrow-btn"
              aria-label="Next testimonial"
            >
              &rarr;
            </button>
          </div>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="testimonials__grid">
          {testimonials.map((t, idx) => (
            <div
              key={t.id}
              className={`testimonials__card ${idx === currentIndex ? 'testimonials__card--active' : ''}`}
            >
              <div className="testimonials__card-top">
                <div className="testimonials__quote-mark">&ldquo;</div>
                {t.verifiedDate && (
                  <span className="testimonials__verified-badge">{t.verifiedDate}</span>
                )}
              </div>
              <p className="testimonials__quote-text">{t.quote}</p>

              {t.proofs && t.proofs.length > 0 && (
                <div className="testimonials__proofs" aria-label="Verified client proof screenshots">
                  {t.proofs.map((proof) => (
                    <button
                      key={proof.src}
                      type="button"
                      className="testimonials__proof-btn"
                      onClick={() => setActiveProof(proof)}
                      aria-label={`View proof: ${proof.caption}`}
                    >
                      <img
                        src={proof.src}
                        alt={proof.alt}
                        className="testimonials__proof-thumb"
                        loading="lazy"
                      />
                      <span className="testimonials__proof-caption">{proof.caption}</span>
                    </button>
                  ))}
                </div>
              )}

              <div className="testimonials__author">
                <div className="testimonials__avatar">{t.avatarText}</div>
                <div className="testimonials__author-info">
                  <div className="testimonials__name">{t.name}</div>
                  <div className="testimonials__role">
                    {t.role}, {t.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeProof && (
        <div
          className="testimonials__modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeProof.caption}
          onClick={() => setActiveProof(null)}
        >
          <div className="testimonials__modal" onClick={(e) => e.stopPropagation()}>
            <div className="testimonials__modal-header">
              <span className="testimonials__modal-title">{activeProof.caption}</span>
              <button
                type="button"
                className="testimonials__modal-close"
                onClick={() => setActiveProof(null)}
                aria-label="Close proof preview"
              >
                &times;
              </button>
            </div>
            <img
              src={activeProof.src}
              alt={activeProof.alt}
              className="testimonials__modal-img"
            />
          </div>
        </div>
      )}
    </section>
  );
}
