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
            <span className="text-meta">PLAIN-ENGLISH PRIVACY NOTICE</span>
          </div>
          <h1 id="privacy-title" className="return-policy-page__title">
            Privacy <span className="text-editorial">Policy</span>
          </h1>
          <p className="return-policy-page__description">
            Here is what data EvoStackr (<code>https://evostackr.in</code>) collects when you contact us or use our portals, how we use it, and how you can ask us to delete it.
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
            <p>We keep data collection minimal and tied to running our services:</p>
            <ul>
              <li>
                <strong>Service Inquiries:</strong> Your name, email address, and project or app details when you reach out for custom development, SaaS work, or Google Play closed testing.
              </li>
              <li>
                <strong>Portal Authentication:</strong> Your email address when you sign in to affiliated EvoStackr portals.
              </li>
              <li>
                <strong>Analytics &amp; Server Logs:</strong> Basic technical logs—IP address, browser type, and device info—used for uptime, diagnostics, and security.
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
              <strong>EvoStackr never collects or stores your credit card, debit card, or bank account details.</strong>
            </p>
            <p>
              Payments on affiliated portals (<code>rawlens.evostackr.in</code> and <code>evostackr.store</code>) go directly through third-party Merchant of Record processors. We only receive order status and billing confirmation metadata so we can unlock your access and support your account.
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
              We use your information only to deliver requested work, manage portal access, send transactional or support emails, and keep our systems secure.
            </p>
            <p>
              <strong>We do not sell personal data.</strong> Information is shared only with the cloud hosting, email delivery, and payment infrastructure providers needed to run the service, or when required by law.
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
              You can ask to see, correct, or delete your personal data at any time.
            </p>
            <p>
              Send any privacy request or question to{' '}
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
            Email our team anytime to review, update, or remove your information.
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
