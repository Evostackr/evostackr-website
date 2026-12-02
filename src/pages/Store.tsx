import './Store.css';
import { storeProducts } from '../data/storeProducts';
import { StoreProductCard } from '../components/StoreProductCard';

interface StoreProps {
  onNavigateHome: () => void;
  onNavigate?: (path: string, hash?: string) => void;
}

export function Store({ onNavigateHome, onNavigate }: StoreProps) {
  const hasProducts = storeProducts.length > 0;

  return (
    <div className="store-page">
      {/* Breadcrumbs Navigation */}
      <nav className="store-page__breadcrumbs container" aria-label="Breadcrumb">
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
            Store
          </li>
        </ol>
      </nav>

      {/* Header Section */}
      <header
        className={`store-hero ${hasProducts ? 'store-hero--has-products' : ''}`}
        aria-labelledby="store-hero-heading"
      >
        <div className="container">
          <div className="store-hero__layout">
            <div className="section-label">
              <span className="section-label__line" />
              <span className="text-meta">DIGITAL SOFTWARE CATALOGUE</span>
            </div>
            <h1 id="store-hero-heading" className="store-hero__title">
              Software <span className="text-editorial">Store</span>
            </h1>
            <p className="store-hero__description">
              Discover software built to make digital work simpler. Explore premium tools and digital products from Evostackr.
            </p>
          </div>
        </div>
      </header>

      {/* Product Catalogue Section (rendered when products are present) */}
      {hasProducts && (
        <section className="store-catalogue section" aria-label="Software Products">
          <div className="container">
            <div className="store-catalogue__grid">
              {storeProducts.map((product) => (
                <StoreProductCard key={product.id} product={product} onNavigate={onNavigate} />
              ))}

              {/* Verified Codester Marketplace Item */}
              <article className="store-marketplace-card" aria-label="ShieldGuard React and Capacitor App">
                <div className="store-marketplace-card__badge">
                  <span className="text-meta">VERIFIED CODESTER ITEM</span>
                </div>
                <div className="store-marketplace-card__header">
                  <div className="store-marketplace-card__icon" aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  </div>
                  <div>
                    <span className="store-marketplace-card__type text-meta">Mobile App Source Code • React &amp; Capacitor</span>
                    <h3 className="store-marketplace-card__title">ShieldGuard</h3>
                  </div>
                </div>
                <p className="store-marketplace-card__desc">
                  Production-grade cross-platform mobile security application built with React and Capacitor. Complete unencrypted source code package.
                </p>
                <div className="store-marketplace-card__footer">
                  <a
                    href="https://www.codester.com/items/76731/shieldguard-react-and-capacitor-app-source-code?ref=Evostackr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary store-marketplace-card__btn"
                  >
                    View this product on Codester
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
