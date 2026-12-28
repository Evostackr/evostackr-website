import './Skeleton.css';

export function SkeletonLine({
  width = '100%',
  height = '12px',
  className = '',
}: {
  width?: string;
  height?: string;
  className?: string;
}) {
  return (
    <div
      className={`sk-line sk-shimmer ${className}`}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
}

export function SkeletonBox({
  width = '100%',
  height = '100px',
  className = '',
}: {
  width?: string;
  height?: string;
  className?: string;
}) {
  return (
    <div
      className={`sk-box sk-shimmer ${className}`}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
}

/**
 * Full page branded skeleton matching the current cream & alert-red Evostackr layout:
 * - Top Announcement Bar (#FEE2E2)
 * - Sticky Navbar (logo mark, wordmark, 6 links, pill CTA)
 * - 2-Column Hero (red eyebrow, 3-line headline, description, 2 pill CTAs, 3 badges, layered isometric windows)
 * - Bottom Dark Marquee Strip
 */
export function PageSkeleton() {
  return (
    <div className="skeleton-shell" aria-busy="true" aria-label="Loading Evostackr...">
      {/* 1. Top Announcement Bar Skeleton */}
      <div className="sk-topbar" aria-hidden="true">
        <div className="sk-topbar__pill" />
      </div>

      {/* 2. Sticky Header Skeleton */}
      <header className="sk-nav" role="banner" aria-hidden="true">
        <div className="skeleton-container sk-nav__inner">
          <div className="sk-nav__brand">
            <div className="sk-nav__logo" />
            <div className="sk-nav__name sk-shimmer" />
          </div>

          <div className="sk-nav__links">
            <div className="sk-nav__link sk-shimmer" style={{ width: '58px' }} />
            <div className="sk-nav__link sk-shimmer" style={{ width: '52px' }} />
            <div className="sk-nav__link sk-shimmer" style={{ width: '82px' }} />
            <div className="sk-nav__link sk-shimmer" style={{ width: '60px' }} />
            <div className="sk-nav__link sk-shimmer" style={{ width: '40px' }} />
            <div className="sk-nav__link sk-shimmer" style={{ width: '34px' }} />
          </div>

          <div className="sk-nav__cta" />

          <div className="sk-nav__burger" aria-hidden="true">
            <span className="sk-nav__burger-bar" />
            <span className="sk-nav__burger-bar" />
            <span className="sk-nav__burger-bar" />
          </div>
        </div>
      </header>

      {/* 3. Hero Section Skeleton */}
      <section className="sk-hero" aria-hidden="true">
        <div className="skeleton-container sk-hero__grid">
          <div className="sk-hero__content">
            <div className="sk-eyebrow sk-shimmer--red" />

            <div className="sk-headline">
              <div className="sk-headline__l1 sk-shimmer" />
              <div className="sk-headline__l2 sk-shimmer--red" />
              <div className="sk-headline__l3 sk-shimmer" />
            </div>

            <div className="sk-description">
              <div className="sk-description__l1 sk-shimmer" />
              <div className="sk-description__l2 sk-shimmer" />
            </div>

            <div className="sk-actions">
              <div className="sk-btn--primary" />
              <div className="sk-btn--secondary" />
            </div>

            <div className="sk-badges">
              <div className="sk-badge sk-shimmer" />
              <div className="sk-badge sk-shimmer" />
              <div className="sk-badge sk-shimmer" />
            </div>
          </div>

          {/* Layered Isometric Browser Windows Skeleton */}
          <div className="sk-hero__visual">
            <div className="sk-iso-stage">
              <div className="sk-iso-shadow" />
              <div className="sk-iso-win sk-iso-win--back">
                <div className="sk-iso-bar">
                  <span className="sk-iso-dot" />
                  <span className="sk-iso-dot" />
                  <span className="sk-iso-dot" />
                </div>
              </div>
              <div className="sk-iso-win sk-iso-win--dark">
                <div className="sk-iso-bar">
                  <span className="sk-iso-dot sk-iso-dot--r" />
                  <span className="sk-iso-dot sk-iso-dot--y" />
                  <span className="sk-iso-dot sk-iso-dot--g" />
                </div>
                <div className="sk-iso-code">&lt;/&gt;</div>
              </div>
              <div className="sk-iso-win sk-iso-win--front">
                <div className="sk-iso-bar">
                  <span className="sk-iso-dot" />
                  <span className="sk-iso-dot" />
                  <span className="sk-iso-dot" />
                </div>
                <div className="sk-iso-body">
                  <div className="sk-iso-pill" />
                  <div className="sk-iso-line" style={{ width: '90%' }} />
                  <div className="sk-iso-line" style={{ width: '68%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Bottom Marquee Strip Skeleton */}
      <div className="sk-marquee" aria-hidden="true">
        <div className="sk-marquee__item" />
        <div className="sk-marquee__item" />
        <div className="sk-marquee__item" />
        <div className="sk-marquee__item" />
        <div className="sk-marquee__item" />
      </div>
    </div>
  );
}

export default PageSkeleton;
