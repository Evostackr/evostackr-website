import './BrandProof.css';

interface BrandItem {
  name: string;
  category: string;
  url?: string;
}

const brands: BrandItem[] = [
  { name: 'SMS Campaign Manager', category: 'Android Dual-SIM Engine' },
  { name: 'Evostackr Store', category: 'Digital Software Store', url: 'https://evostackr.store/' },
  { name: 'TempEmailFree', category: 'Privacy Utility & OTP' },
  { name: 'Google Play Console', category: 'Closed Testing Track' },
];

export function BrandProof() {
  return (
    <section className="brand-proof section--compact" aria-label="Brands and products built">
      <div className="container">
        <div className="brand-proof__card">
          <h3 className="brand-proof__title">
            Brands, Products &amp; Platforms we've engineered
          </h3>
          <div className="brand-proof__grid">
            {brands.map((b) =>
              b.url ? (
                <a
                  key={b.name}
                  href={b.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brand-proof__item brand-proof__item--link"
                >
                  <span className="brand-proof__name">{b.name}</span>
                  <span className="brand-proof__category">{b.category}</span>
                </a>
              ) : (
                <div key={b.name} className="brand-proof__item">
                  <span className="brand-proof__name">{b.name}</span>
                  <span className="brand-proof__category">{b.category}</span>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
