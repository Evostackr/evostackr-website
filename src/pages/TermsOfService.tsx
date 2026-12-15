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
            <span className="text-meta">LEGAL AGREEMENT &amp; SERVICE TERMS</span>
          </div>
          <h1 id="terms-title" className="return-policy-page__title">
            Terms of <span className="text-editorial">Service</span>
          </h1>
          <p className="return-policy-page__description">
            These Terms of Service govern your access to and use of the EvoStackr website (<code>https://evostackr.in</code>), custom engineering and testing services, and affiliated product portals.
          </p>
          <div className="return-policy-page__meta-badge">
            <span>Last Updated: December 2026</span>
            <span>•</span>
            <span>Jurisdiction: India</span>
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
              <strong>EvoStackr</strong> (<code>https://evostackr.in</code>) is the parent technology brand and software development platform offering developer and business services, including:
            </p>
            <ul>
              <li>Google Play closed testing coordination;</li>
              <li>Custom SaaS development;</li>
              <li>Landing page and custom software development.</li>
            </ul>
            <p>
              EvoStackr also operates separate product portals, including{' '}
              <a href="https://rawlens.evostackr.in" target="_blank" rel="noopener noreferrer" className="link-underline">
                rawlens.evostackr.in
              </a>{' '}
              and{' '}
              <a href="https://evostackr.store" target="_blank" rel="noopener noreferrer" className="link-underline">
                evostackr.store
              </a>
              , which may present additional product-specific terms at checkout or sign-up.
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
              No direct payment checkout occurs on <code>https://evostackr.in</code>.
            </p>
            <p>
              SaaS subscriptions and digital software products are processed separately on their respective portals (such as <code>rawlens.evostackr.in</code> and <code>evostackr.store</code>) via third-party Merchant of Record providers.
            </p>
            <p>
              Client software development, landing page builds, and Google Play closed testing services are billed per agreed project scope, milestones, and direct invoicing terms confirmed prior to work starting.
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
              All EvoStackr proprietary source code, templates, UI systems, documentation, and branding remain the intellectual property of EvoStackr unless explicitly transferred or licensed under a written client agreement or product license tier.
            </p>
            <p>
              For custom client engagements, commercial ownership and repository rights are granted strictly within the agreed license boundaries upon full settlement of project invoices.
            </p>
            <p>
              You agree not to misuse EvoStackr services, attempt unauthorized access to servers, portals, or accounts, scrape or disrupt infrastructure, or redistribute licensed digital products outside permitted license terms.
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
              EvoStackr websites, portals, and services are provided on an <strong>&ldquo;as-is&rdquo;</strong> and <strong>&ldquo;as-available&rdquo;</strong> basis without warranties of any kind, whether express or implied, including fitness for a particular purpose or uninterrupted availability.
            </p>
            <p>
              To the maximum extent permitted by applicable law, EvoStackr shall not be liable for any indirect, incidental, special, or consequential damages, or for loss of profits, data, or business opportunities arising from your use of our website, portals, or services.
            </p>
            <p>
              These Terms of Service are governed by and construed in accordance with the <strong>laws of India</strong>.
            </p>
            <p>
              For questions regarding these terms, contact us at{' '}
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
            Reach out to our team directly for clarifications on project scope, licensing, or portal terms.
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
