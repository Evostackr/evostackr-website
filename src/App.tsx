import { useState, useEffect, useCallback } from 'react';
import './App.css';
import { SEOHead } from './components/SEOHead';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { MarqueeBanner } from './components/MarqueeBanner';
import { Process } from './components/Process';
import { Services } from './components/Services';
import { BudgetCallout } from './components/BudgetCallout';
import { BrandProof } from './components/BrandProof';
import { UniqueApproach } from './components/UniqueApproach';
import { InstantQuote } from './components/InstantQuote';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { WhatsAppContactWidget } from './components/WhatsAppContactWidget';
import { GooglePlayClosedTesting } from './pages/GooglePlayClosedTesting';
import { ClosedTestingOfferPolicy } from './pages/ClosedTestingOfferPolicy';
import { OptimizationSuite } from './pages/OptimizationSuite';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { servicePages } from './data/servicePages';
import { ReturnPolicy } from './pages/ReturnPolicy';
import { TermsOfService } from './pages/TermsOfService';
import { PrivacyPolicy } from './pages/PrivacyPolicy';

function getInitialPath(): string {
  if (typeof window === 'undefined') return '/';
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  return path;
}

function App() {
  const [currentPath, setCurrentPath] = useState<string>(getInitialPath);

  const navigate = useCallback((path: string, hash?: string) => {
    const normalizedPath = path.replace(/\/$/, '') || '/';
    window.history.pushState({}, '', normalizedPath + (hash || ''));
    setCurrentPath(normalizedPath);
    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash.replace('#', ''));
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname.replace(/\/$/, '') || '/';
      setCurrentPath(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (currentPath === '/products') {
      window.location.href = 'https://blog.evostackr.in/product-launches';
    } else if (currentPath === '/store' || currentPath.startsWith('/store/')) {
      window.location.href = 'https://evostackr.store/';
    } else if (currentPath === '/blog' || currentPath.startsWith('/blog/')) {
      navigate('/');
    }
  }, [currentPath, navigate]);

  const isHomePage = currentPath === '/' || currentPath === '';
  const isSeoSuite =
    currentPath === '/admin/seo' ||
    currentPath === '/system/seo' ||
    currentPath === '/optimization';

  const isClosedTestingPage = currentPath === '/services/google-play-closed-testing';
  const isOfferPolicyPage =
    currentPath === '/services/google-play-closed-testing/offer-policy';
  const isReturnPolicyPage =
    currentPath === '/return-policy' || currentPath === '/refund-policy';
  const isTermsPage = currentPath === '/terms';
  const isPrivacyPage = currentPath === '/privacy';
  const isServicesPage = currentPath === '/services';
  const serviceDetailSlug = currentPath.startsWith('/services/')
    ? currentPath.slice('/services/'.length)
    : '';
  const activeServicePage = serviceDetailSlug ? servicePages[serviceDetailSlug] : undefined;

  return (
    <div className="app-container app-loaded">
      <SEOHead currentPath={currentPath} />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navigation currentPath={currentPath} onNavigate={navigate} />
      <main id="main-content">
        {isClosedTestingPage ? (
          <GooglePlayClosedTesting
            onNavigateHome={() => navigate('/')}
            onNavigate={navigate}
            onRequestQuote={() => window.dispatchEvent(new CustomEvent('open-contact-widget'))}
          />
        ) : isOfferPolicyPage ? (
          <ClosedTestingOfferPolicy
            onNavigateHome={() => navigate('/')}
            onNavigate={navigate}
          />
        ) : activeServicePage ? (
          <ServiceDetailPage
            data={activeServicePage}
            onNavigateHome={() => navigate('/')}
            onNavigate={navigate}
            onRequestQuote={() => window.dispatchEvent(new CustomEvent('open-contact-widget'))}
          />
        ) : isServicesPage ? (
          <ServicesPage
            onNavigateHome={() => navigate('/')}
            onNavigate={navigate}
          />
        ) : isReturnPolicyPage ? (
          <ReturnPolicy onNavigateHome={() => navigate('/')} onNavigate={navigate} />
        ) : isTermsPage ? (
          <TermsOfService onNavigateHome={() => navigate('/')} onNavigate={navigate} />
        ) : isPrivacyPage ? (
          <PrivacyPolicy onNavigateHome={() => navigate('/')} onNavigate={navigate} />
        ) : isSeoSuite ? (
          <OptimizationSuite onNavigateHome={() => navigate('/')} />
        ) : isHomePage ? (
          <>
            <Hero />
            <MarqueeBanner />
            <Process />
            <Services onNavigate={navigate} />
            <BudgetCallout />
            <BrandProof />
            <UniqueApproach />
            <InstantQuote />
            <Testimonials />
            <FAQ />
            <Contact />
          </>
        ) : (
          <section className="section" aria-labelledby="not-found-heading" style={{ paddingTop: '7rem', paddingBottom: '5rem' }}>
            <div className="container" style={{ maxWidth: '640px' }}>
              <p className="text-meta" style={{ color: '#EF4444', fontWeight: 700, marginBottom: '0.5rem' }}>
                HTTP 404 • PAGE NOT FOUND
              </p>
              <h1 id="not-found-heading" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '1rem' }}>
                Page not found
              </h1>
              <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.75rem', lineHeight: 1.6 }}>
                The page you requested does not exist on Evostackr. Return to the homepage or explore our services and software store.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/');
                  }}
                  className="btn btn--primary"
                >
                  Go to Homepage
                </a>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services');
                  }}
                  className="btn btn--secondary"
                >
                  Services
                </a>
                <a
                  href="https://evostackr.store/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary"
                >
                  Software Store
                </a>
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer onNavigate={navigate} />
      <WhatsAppContactWidget />
    </div>
  );
}

export default App;
