import './ReturnPolicy.css';

interface TermsOfServiceProps {
  onNavigateHome: () => void;
  onNavigate: (path: string, hash?: string) => void;
}

export function TermsOfService({ onNavigateHome, onNavigate }: TermsOfServiceProps) {
  return (
    <div className="return-policy-page">
      {/* Breadcrumbs Navigation */}
      <nav className="return-policy-page__breadcrumbs container" aria-label="Breadcrumb">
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
          <li className="breadcrumbs-item breadcrumbs-item--active" aria-current="page">
            Terms of Service
          </li>
        </ol>
      </nav>

      {/* Page Hero Header */}
      <header className="return-policy-page__hero container" aria-labelledby="terms-title">
        <div className="return-policy-page__layout">
          <div className="section-label">
            <span className="section-label__line" />
            <span className="text-meta">PLAIN-ENGLISH SERVICE TERMS</span>
          </div>
          <h1 id="terms-title" className="return-policy-page__title">
            Terms of <span className="text-editorial">Service</span>
          </h1>
          <p className="return-policy-page__description">
            Here is how working with EvoStackr (<code>https://evostackr.in</code>) works—covering our engineering services, separate product portals, billing, and code ownership.
          </p>
          <div className="return-policy-page__meta-badge">
            <span>Last Updated: December 2026</span>
            <span>•</span>
            <span>Governing Law: India</span>
          </div>
        </div>
      </header>

      {/* Terms Sections */}
      <section className="return-policy-page__content container" aria-label="Terms of Service Provisions">
        {/* 01: Brand & Scope */}
        <article className="return-policy-card">
          <div className="return-policy-card__header">
            <span className="return-policy-card__num">01</span>
            <h2 className="return-policy-card__title">Brand &amp; Scope</h2>
          </div>
          <div className="return-policy-card__body">
            <p>
              <strong>EvoStackr</strong> (<code>https://evostackr.in</code>) is our main technology brand and software studio. Through this site, we offer developer and business services:
            </p>
            <ul>
              <li>Google Play closed testing coordination;</li>
              <li>Custom SaaS development;</li>
              <li>Landing page and custom software development.</li>
            </ul>
            <p>
              We also run separate product portals at{' '}
              <a href="https://rawlens.evostackr.in" target="_blank" rel="noopener noreferrer" className="link-underline">
                rawlens.evostackr.in
              </a>{' '}
              and{' '}
              <a href="https://evostackr.store" target="_blank" rel="noopener noreferrer" className="link-underline">
                evostackr.store
              </a>
              . Those portals handle their own accounts and may include product-specific terms when you sign up or buy.
            </p>
          </div>
        </article>

        {/* 02: Payments & Billing */}
        <article className="return-policy-card">
          <div className="return-policy-card__header">
            <span className="return-policy-card__num">02</span>
            <h2 className="return-policy-card__title">Payments &amp; Billing</h2>
          </div>
          <div className="return-policy-card__body">
            <p>
              You cannot check out or pay directly on <code>https://evostackr.in</code>.
            </p>
            <p>
              SaaS subscriptions and digital products are billed separately on their own portals (<code>rawlens.evostackr.in</code> and <code>evostackr.store</code>) through third-party Merchant of Record providers.
            </p>
            <p>
              For custom development, landing pages, and Google Play closed testing, we agree on the scope, milestones, and price upfront and invoice directly.
            </p>
          </div>
        </article>

        {/* 03: Intellectual Property & Acceptable Use */}
        <article className="return-policy-card">
          <div className="return-policy-card__header">
            <span className="return-policy-card__num">03</span>
            <h2 className="return-policy-card__title">Intellectual Property &amp; Acceptable Use</h2>
          </div>
          <div className="return-policy-card__body">
            <p>
              EvoStackr keeps ownership of its own source code, templates, UI systems, and branding unless we transfer rights in writing.
            </p>
            <p>
              When you hire us for a custom build, you receive commercial ownership and repository access within the agreed license scope once invoices are settled.
            </p>
            <p>
              Please use our sites and portals fairly: do not attempt unauthorized access, scrape or disrupt our servers, or redistribute licensed digital products outside your license terms.
            </p>
          </div>
        </article>

        {/* 04: Liability, Governing Law & Contact */}
        <article className="return-policy-card">
          <div className="return-policy-card__header">
            <span className="return-policy-card__num">04</span>
            <h2 className="return-policy-card__title">Liability, Governing Law &amp; Contact</h2>
          </div>
          <div className="return-policy-card__body">
            <p>
              Our websites, portals, and services are provided <strong>&ldquo;as-is&rdquo;</strong> and <strong>&ldquo;as-available&rdquo;</strong> without guarantees of uninterrupted uptime or fitness for a specific purpose.
            </p>
            <p>
              As far as applicable law allows, EvoStackr is not liable for indirect or consequential damages, or for lost profits, data, or business opportunities tied to using our site, portals, or services.
            </p>
            <p>
              These terms are governed by the <strong>laws of India</strong>.
            </p>
            <p>
              Questions? Email us at{' '}
              <a href="mailto:support@evostackr.in" className="link-underline">
                support@evostackr.in
              </a>
              .
            </p>
          </div>
        </article>
      </section>

      {/* Bottom Action Bar */}
      <section className="return-policy-page__footer-cta container" aria-label="Support and Navigation">
        <div className="return-policy-page__cta-box">
          <h2>Questions About These Terms?</h2>
          <p>
            Write to our team directly if anything about project scope, licensing, or portal terms is unclear.
          </p>
          <div className="return-policy-page__actions">
            <a href="mailto:support@evostackr.in" className="btn btn--dark">
              Email Support: support@evostackr.in
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/privacy')}
              className="btn btn--secondary"
            >
              Privacy Policy <span className="arrow" aria-hidden="true">→</span>
            </button>
            <button
              type="button"
              onClick={onNavigateHome}
              className="btn btn--secondary"
            >
              Return to Homepage <span className="arrow" aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
