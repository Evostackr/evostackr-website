import './GooglePlayClosedTesting.css';
import type { ServicePageData } from '../data/servicePages';

interface ServiceDetailPageProps {
  data: ServicePageData;
  onNavigateHome: () => void;
  onNavigate?: (path: string, hash?: string) => void;
  onRequestQuote?: () => void;
}

export function ServiceDetailPage({
  data,
  onNavigateHome,
  onNavigate,
  onRequestQuote,
}: ServiceDetailPageProps) {
  const handleQuote = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onRequestQuote) {
      onRequestQuote();
    } else {
      window.dispatchEvent(new CustomEvent('open-contact-widget'));
    }
  };

  return (
    <div className="service-page">
      {/* Breadcrumbs Navigation */}
      <nav className="service-page__breadcrumbs container" aria-label="Breadcrumb">
        <ol className="breadcrumbs-list">
          <li className="breadcrumbs-item">
            <button
              type="button"
              onClick={onNavigateHome}
              className="breadcrumbs-link"
              aria-label="Return to Evostackr homepage"
            >
              Home
            </button>
          </li>
          <li className="breadcrumbs-separator" aria-hidden="true">/</li>
          <li className="breadcrumbs-item">
            <button
              type="button"
              onClick={() => {
                if (onNavigate) {
                  onNavigate('/services');
                } else {
                  onNavigateHome();
                }
              }}
              className="breadcrumbs-link"
              aria-label="Return to Services catalogue"
            >
              Services
            </button>
          </li>
          <li className="breadcrumbs-separator" aria-hidden="true">/</li>
          <li className="breadcrumbs-item breadcrumbs-item--active" aria-current="page">
            {data.title}
          </li>
        </ol>
      </nav>

      {/* Hero Section */}
      <section className="service-hero section" aria-labelledby="service-hero-heading">
        <div className="container">
          <div className="service-hero__layout">
            <div className="service-hero__content">
              <div className="section-label">
                <span className="section-label__line" />
                <span className="section-label__text">{data.eyebrow}</span>
              </div>

              <h1 id="service-hero-heading" className="service-hero__title">
                {data.h1Main} <span className="text-editorial">{data.h1Accent}</span>
              </h1>

              <p className="service-hero__lead">{data.lead}</p>

              <div className="service-hero__actions">
                <button
                  type="button"
                  onClick={handleQuote}
                  className="btn btn--primary"
                  data-contact-trigger="true"
                  aria-label={`Request quote for ${data.title}`}
                  aria-haspopup="dialog"
                >
                  Discuss your project <span className="arrow" aria-hidden="true">→</span>
                </button>
                <a href="#how-it-works" className="btn btn--secondary">
                  How it works <span className="arrow" aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            {/* Project Summary Card */}
            <div className="service-hero__pricing">
              <aside className="price-card" aria-label="Service overview card">
                <div className="price-card__header">
                  <span className="price-card__eyebrow text-meta">{data.summaryEyebrow}</span>
                  <span className="price-card__label">Custom Quote</span>
                </div>

                <div className="price-card__figures">
                  <div className="price-card__primary">
                    <span className="price-card__usd-value" style={{ fontSize: 'clamp(1.9rem, 3vw, 2.45rem)' }}>
                      {data.summaryHeadline}
                    </span>
                  </div>
                  <div className="price-card__secondary">
                    <span className="price-card__ref-label text-meta">{data.summarySub}</span>
                  </div>
                </div>

                <div className="price-card__meta">
                  <ul
                    style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.6rem',
                      fontSize: '0.875rem',
                      lineHeight: 1.45,
                    }}
                  >
                    {data.summaryBullets.map((item) => (
                      <li key={item.label}>
                        <strong style={{ color: 'var(--color-text)' }}>{item.label}:</strong>{' '}
                        <span style={{ color: 'var(--color-text-secondary)' }}>{item.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="price-card__cta">
                  <button
                    type="button"
                    onClick={handleQuote}
                    className="btn btn--secondary btn--full"
                    data-contact-trigger="true"
                    aria-label={`Get a quote for ${data.title}`}
                    aria-haspopup="dialog"
                  >
                    Request a quote <span className="arrow" aria-hidden="true">→</span>
                  </button>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* Scope / What the Service Covers */}
      <section className="service-scope section" aria-labelledby="scope-heading">
        <div className="container">
          <div className="service-scope__header">
            <div className="section-label">
              <span className="section-label__line" />
              <span className="section-label__text">Service Scope</span>
            </div>
            <h2 id="scope-heading" className="service-scope__title">
              What the service <span className="text-editorial">covers.</span>
            </h2>
            <p className="service-scope__subtitle">{data.scopeSubtitle}</p>
          </div>

          <div className="service-scope__grid">
            {data.scopeItems.map((item) => (
              <article key={item.number} className="scope-card">
                <span className="scope-card__num text-meta">{item.number}</span>
                <h3 className="scope-card__title">{item.title}</h3>
                <p className="scope-card__text">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="service-process section" aria-labelledby="process-heading">
        <div className="container">
          <div className="service-process__header">
            <div className="section-label section-label--dark">
              <span className="section-label__line" />
              <span className="section-label__text">Delivery Workflow</span>
            </div>
            <h2 id="process-heading" className="service-process__title">
              How it <span className="text-editorial">works.</span>
            </h2>
            <p className="service-process__subtitle">{data.processSubtitle}</p>
          </div>

          <div className="service-process__steps">
            {data.processSteps.map((step) => (
              <div key={step.number} className="process-step">
                <div className="process-step__number text-meta">{step.number}</div>
                <div className="process-step__content">
                  <h3 className="process-step__title">{step.title}</h3>
                  <p className="process-step__text">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables & Tech Stack */}
      <section className="service-pricing-info section" aria-labelledby="deliverables-heading">
        <div className="container">
          <div className="pricing-info__layout">
            <div className="pricing-info__left">
              <div className="section-label">
                <span className="section-label__line" />
                <span className="section-label__text">Deliverables &amp; Stack</span>
              </div>
              <h2 id="deliverables-heading" className="pricing-info__title">
                {data.deliverablesTitle}
              </h2>
              <p className="pricing-info__text">{data.deliverablesLead}</p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  marginTop: '1.25rem',
                }}
                aria-label="Technologies used"
              >
                {data.techStack.map((tech) => (
                  <span key={tech} className="portfolio-card__track-badge text-meta">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pricing-info__details">
              {data.deliverables.map((item) => (
                <div key={item.title} className="pricing-detail-item">
                  <h3 className="pricing-detail-title">{item.title}</h3>
                  <p className="pricing-detail-desc">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technical FAQ (GEO/AEO) */}
      <section className="service-portfolio section" aria-labelledby="faq-heading">
        <div className="container">
          <div className="service-portfolio__header">
            <div className="section-label">
              <span className="section-label__line" />
              <span className="section-label__text">TECHNICAL FAQ</span>
            </div>
            <h2 id="faq-heading" className="service-portfolio__title">
              Common <span className="text-editorial">questions.</span>
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {data.faqs.map((faq) => (
              <article key={faq.question} className="scope-card">
                <h3 className="scope-card__title">{faq.question}</h3>
                <p className="scope-card__text">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry / Contact CTA Section */}
      <section id="inquiry" className="service-contact section" aria-labelledby="inquiry-heading">
        <div className="container">
          <div className="service-contact__box">
            <div className="section-label section-label--dark">
              <span className="section-label__line" />
              <span className="section-label__text">Start a Project</span>
            </div>

            <h2 id="inquiry-heading" className="service-contact__title">
              {data.ctaHeadlineMain}{' '}
              <span className="text-editorial">{data.ctaHeadlineAccent}</span>
            </h2>

            <p className="service-contact__lead">{data.ctaLead}</p>

            <div className="service-contact__actions">
              <a
                href={`mailto:support@evostackr.in?subject=${data.emailSubject}`}
                className="btn btn--dark"
              >
                support@evostackr.in <span className="arrow" aria-hidden="true">→</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  if (onNavigate) {
                    onNavigate('/services');
                  } else {
                    onNavigateHome();
                  }
                }}
                className="btn btn--secondary service-contact__back-btn"
              >
                Explore other services <span className="arrow" aria-hidden="true">→</span>
              </button>
            </div>

            <p className="service-contact__subnote text-meta">
              Official inquiry channel: support@evostackr.in • Response typically within 24 business hours.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
