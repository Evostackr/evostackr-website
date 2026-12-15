import './ReturnPolicy.css';

interface PrivacyPolicyProps {
  onNavigateHome: () => void;
  onNavigate: (path: string, hash?: string) => void;
}

export function PrivacyPolicy({ onNavigateHome, onNavigate }: PrivacyPolicyProps) {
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
            Privacy Policy
          </li>
        </ol>
      </nav>

      {/* Page Hero Header */}
      <header className="return-policy-page__hero container" aria-labelledby="privacy-title">
        <div className="return-policy-page__layout">
          <div className="section-label">
            <span className="section-label__line" />
            <span className="text-meta">DATA PROTECTION &amp; PRIVACY NOTICE</span>
          </div>
          <h1 id="privacy-title" className="return-policy-page__title">
            Privacy <span className="text-editorial">Policy</span>
          </h1>
          <p className="return-policy-page__description">
            This Privacy Policy explains how EvoStackr (<code>https://evostackr.in</code>) collects, uses, and protects information when you browse our website, submit service inquiries, or use our affiliated product portals.
          </p>
          <div className="return-policy-page__meta-badge">
            <span>Last Updated: December 2026</span>
            <span>•</span>
            <span>Contact: support@evostackr.in</span>
          </div>
        </div>
      </header>

      {/* Privacy Sections */}
      <section className="return-policy-page__content container" aria-label="Privacy Policy Provisions">
        {/* 01: Data Collected */}
        <article className="return-policy-card">
          <div className="return-policy-card__header">
            <span className="return-policy-card__num">01</span>
            <h2 className="return-policy-card__title">Data Collected</h2>
          </div>
          <div className="return-policy-card__body">
            <p>We collect only the information needed to operate our services and communicate with you:</p>
            <ul>
              <li>
                <strong>Service Inquiries:</strong> Name, email address, and project or app details submitted when requesting custom development, SaaS builds, or Google Play closed testing coordination.
              </li>
              <li>
                <strong>Portal Authentication:</strong> Email address used for signing in and managing access on affiliated EvoStackr portals.
              </li>
              <li>
                <strong>Analytics &amp; Server Logs:</strong> Standard technical telemetry such as IP address, browser type, and device information collected for performance, diagnostics, and security.
              </li>
            </ul>
          </div>
        </article>

        {/* 02: Payment Data Security */}
        <article className="return-policy-card">
          <div className="return-policy-card__header">
            <span className="return-policy-card__num">02</span>
            <h2 className="return-policy-card__title">Payment Data Security</h2>
          </div>
          <div className="return-policy-card__body">
            <p>
              <strong>EvoStackr does not collect or store credit/debit card numbers or bank account details.</strong>
            </p>
            <p>
              All payments on affiliated portals (such as <code>rawlens.evostackr.in</code> and <code>evostackr.store</code>) are handled directly by third-party Merchant of Record processors. EvoStackr only receives order status and billing confirmation metadata required to fulfill access and support.
            </p>
          </div>
        </article>

        {/* 03: Data Usage & Sharing */}
        <article className="return-policy-card">
          <div className="return-policy-card__header">
            <span className="return-policy-card__num">03</span>
            <h2 className="return-policy-card__title">Data Usage &amp; Sharing</h2>
          </div>
          <div className="return-policy-card__body">
            <p>
              Information is used solely to deliver requested services, manage portal access, send transactional or support emails, and maintain platform security.
            </p>
            <p>
              <strong>We do not sell your personal data.</strong> Data is shared only with essential cloud hosting, email delivery, and payment infrastructure providers required to operate the service, or when legally required by applicable law.
            </p>
          </div>
        </article>

        {/* 04: User Rights & Contact */}
        <article className="return-policy-card">
          <div className="return-policy-card__header">
            <span className="return-policy-card__num">04</span>
            <h2 className="return-policy-card__title">User Rights &amp; Contact</h2>
          </div>
          <div className="return-policy-card__body">
            <p>
              You may request access to, correction of, or deletion of your personal data at any time.
            </p>
            <p>
              To submit a privacy request or ask questions about how your data is handled, email us at{' '}
              <a href="mailto:support@evostackr.in" className="link-underline">
                support@evostackr.in
              </a>
              .
            </p>
          </div>
        </article>
      </section>

      {/* Bottom Action Bar */}
      <section className="return-policy-page__footer-cta container" aria-label="Privacy Support and Navigation">
        <div className="return-policy-page__cta-box">
          <h2>Privacy &amp; Data Requests</h2>
          <p>
            Contact our support team anytime to review, update, or remove your submitted information.
          </p>
          <div className="return-policy-page__actions">
            <a href="mailto:support@evostackr.in" className="btn btn--dark">
              Email Support: support@evostackr.in
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/terms')}
              className="btn btn--secondary"
            >
              Terms of Service <span className="arrow" aria-hidden="true">→</span>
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
