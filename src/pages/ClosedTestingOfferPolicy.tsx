import './ReturnPolicy.css';
import { CONTACT_CONFIG, getWhatsAppMessageUrl } from '../config/contact';

interface ClosedTestingOfferPolicyProps {
  onNavigateHome: () => void;
  onNavigate: (path: string, hash?: string) => void;
}

export function ClosedTestingOfferPolicy({
  onNavigateHome,
  onNavigate,
}: ClosedTestingOfferPolicyProps) {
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
          <li className="breadcrumbs-item">
            <button
              type="button"
              onClick={() => onNavigate('/services/google-play-closed-testing')}
              className="breadcrumbs-link"
              aria-label="Return to Google Play Closed Testing page"
            >
              Closed Testing
            </button>
          </li>
          <li className="breadcrumbs-separator" aria-hidden="true">/</li>
          <li className="breadcrumbs-item breadcrumbs-item--active" aria-current="page">
            Offer Policy
          </li>
        </ol>
      </nav>

      {/* Page Hero Header */}
      <header className="return-policy-page__hero container" aria-labelledby="offer-policy-title">
        <div className="return-policy-page__layout">
          <div className="section-label">
            <span className="section-label__line" />
            <span className="text-meta">PERMANENT PRICING POLICY</span>
          </div>
          <h1 id="offer-policy-title" className="return-policy-page__title">
            Closed Testing <span className="text-editorial">Offer Policy</span>
          </h1>
          <p className="return-policy-page__description">
            Evostackr offers two permanent discounts on Google Play closed testing coordination: 15% off your first app, or 20% off every app when you submit 5 or more apps together in one bulk order. Both discounts calculate directly from the standard ₹1,335 INR base rate with no promo code required.
          </p>
          <div className="return-policy-page__meta-badge">
            <span>Status: Permanent Offer</span>
            <span>•</span>
            <span>Base Rate: ₹1,335 INR / app</span>
            <span>•</span>
            <span>Last Updated: December 2026</span>
          </div>
        </div>
      </header>

      {/* Policy Content Sections */}
      <section className="return-policy-page__content container" aria-label="Offer Policy Terms">
        {/* Section 01: Discount Tiers & Exact Rates */}
        <article className="return-policy-card">
          <div className="return-policy-card__header">
            <span className="return-policy-card__num">01</span>
            <h2 className="return-policy-card__title">
              Discount Tiers &amp; Exact INR Pricing
            </h2>
          </div>
          <div className="return-policy-card__body">
            <p>
              All closed testing discounts apply directly to Evostackr&apos;s standard per-app coordination fee. USD equivalents displayed on the service page reflect live exchange rates at the time you view the quote.
            </p>
            <ul>
              <li>
                <strong>Standard Base Rate (Single App):</strong> ₹1,335 INR per app for 12 verified opt-in testers across 14 continuous days.
              </li>
              <li>
                <strong>First App Offer (15% Off):</strong> ₹1,134.75 INR for your first app with Evostackr (a discount of ₹200.25 INR).
              </li>
              <li>
                <strong>Bulk Order Offer (5+ Apps, 20% Off Per App):</strong> ₹1,068 INR per app when 5 or more apps are submitted together in a single order (a discount of ₹267 INR per app).
              </li>
              <li>
                <strong>5-App Bulk Example:</strong> ₹5,340 INR total instead of ₹6,675 INR—saving ₹1,335 INR (the cost of one standard app).
              </li>
            </ul>
            <div className="return-policy-card__highlight">
              <strong>Permanent Pricing Notice</strong>
              These discounts are permanent and have no expiry date. If Evostackr ever updates its base rate or discount terms, this page will reflect the revised terms before any new quote is issued.
            </div>
          </div>
        </article>

        {/* Section 02: Eligibility & Rules */}
        <article className="return-policy-card">
          <div className="return-policy-card__header">
            <span className="return-policy-card__num">02</span>
            <h2 className="return-policy-card__title">
              Eligibility &amp; Discount Rules
            </h2>
          </div>
          <div className="return-policy-card__body">
            <ul>
              <li>
                <strong>First-App Qualification:</strong> The 15% discount applies once per new client or developer account on their initial closed testing order with Evostackr.
              </li>
              <li>
                <strong>Bulk Qualification (5+ Apps):</strong> You must confirm at least 5 Android apps together under a single order and invoice to receive 20% off every app in that batch.
              </li>
              <li>
                <strong>No Stacking on the Same App:</strong> The 15% first-app discount and 20% bulk discount do not stack. If your first order includes 5 or more apps, you receive the higher 20% discount on every app.
              </li>
              <li>
                <strong>Covered Scope:</strong> Discounts apply to the standard Google Play closed testing coordination track (12 testers, 14+ days). Custom enterprise testing or add-on engineering work is quoted separately.
              </li>
              <li>
                <strong>Google Play Compliance:</strong> Evostackr follows Google Play Developer policies using genuine human testers. Final production access approval is decided solely by Google Play.
              </li>
            </ul>
          </div>
        </article>

        {/* Section 03: How to Claim */}
        <article className="return-policy-card">
          <div className="return-policy-card__header">
            <span className="return-policy-card__num">03</span>
            <h2 className="return-policy-card__title">
              How to Claim Your Discount
            </h2>
          </div>
          <div className="return-policy-card__body">
            <p>
              No coupon code is needed. Share your Android package ID(s), current Google Play Console track status, and app count when you reach out.
            </p>
            <ul>
              <li>
                <strong>Email:</strong>{' '}
                <a
                  href="mailto:support@evostackr.in?subject=Closed%20Testing%20Offer%20Inquiry"
                  className="link-underline"
                >
                  support@evostackr.in
                </a>
              </li>
              <li>
                <strong>WhatsApp:</strong>{' '}
                <a
                  href={getWhatsAppMessageUrl(
                    false,
                    'Hello Evostackr, I would like to claim the Google Play closed testing offer.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline"
                >
                  {CONTACT_CONFIG.whatsAppDisplay}
                </a>
              </li>
              <li>
                <strong>Direct Quote:</strong> Our team confirms your eligibility (first app or 5+ bulk order) and applies the discounted rate directly in your written quote before you pay.
              </li>
              <li>
                <strong>Service Details:</strong>{' '}
                <a
                  href="/services/google-play-closed-testing"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/services/google-play-closed-testing');
                  }}
                  className="link-underline"
                >
                  Return to Google Play Closed Testing →
                </a>
              </li>
            </ul>
          </div>
        </article>

        {/* Section 04: Technical FAQ (GEO/AEO) */}
        <article className="return-policy-card">
          <div className="return-policy-card__header">
            <span className="return-policy-card__num">04</span>
            <h2 className="return-policy-card__title">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="return-policy-card__body">
            <h3>Does the 15% or 20% closed testing discount expire?</h3>
            <p>
              No. Both discounts are permanent pricing tiers offered by Evostackr for Google Play closed testing services.
            </p>

            <h3>If I submit 5 apps on my very first order, do I get 35% off?</h3>
            <p>
              No. Discounts do not stack. A first order with 5 or more apps qualifies for the 20% bulk discount on every app (₹1,068 INR per app instead of ₹1,335 INR).
            </p>

            <h3>Can I add apps one by one over several weeks to unlock the 20% bulk discount?</h3>
            <p>
              The 20% bulk rate applies when 5 or more apps are submitted together under one order and invoice. Separate single-app orders placed later are billed at the standard ₹1,335 INR rate unless submitted as a new 5+ app batch.
            </p>
          </div>
        </article>
      </section>
    </div>
  );
}
