import { useEffect } from 'react';
import { products } from '../data/products';
import { services } from '../data/services';
import { servicePages } from '../data/servicePages';

interface SEOHeadProps {
  currentPath: string;
}

export function SEOHead({ currentPath }: SEOHeadProps) {
  useEffect(() => {
    const isHome = currentPath === '/' || currentPath === '';
    const isProducts = currentPath === '/products';
    const isServices = currentPath === '/services';
    const isClosedTesting = currentPath === '/services/google-play-closed-testing';
    const isOfferPolicy =
      currentPath === '/services/google-play-closed-testing/offer-policy';
    const serviceDetailSlug = currentPath.startsWith('/services/')
      ? currentPath.slice('/services/'.length)
      : '';
    const activeServicePage = serviceDetailSlug ? servicePages[serviceDetailSlug] : undefined;
    const isReturnPolicy =
      currentPath === '/return-policy' || currentPath === '/refund-policy';
    const isTerms = currentPath === '/terms';
    const isPrivacy = currentPath === '/privacy';
    const isSeoSuite =
      currentPath === '/admin/seo' ||
      currentPath === '/system/seo' ||
      currentPath === '/optimization';

    const baseUrl = 'https://evostackr.in';
    const defaultImage = `${baseUrl}/evostackr-logo.png`;

    let title = 'Evostackr — Independent Software Products & Custom Engineering';
    let description =
      'Evostackr is an independent software company building proprietary products and delivering custom web, SaaS, and automation engineering.';
    let canonical: string | null = `${baseUrl}/`;
    let ogType = 'website';
    let ogImage = defaultImage;
    let schemaJson: object | null = null;
    let robotsDirective = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    if (isHome) {
      title = 'Evostackr — Independent Software Products & Custom Engineering';
      description =
        'Evostackr is an independent software company building proprietary products and delivering custom web, SaaS, and automation engineering.';
      canonical = `${baseUrl}/`;
      ogType = 'website';
    } else if (isProducts) {
      title = 'Products — Independent Software Portfolio | Evostackr';
      description =
        'Explore independent software products built by Evostackr, designed to solve specific problems across mobile, privacy, utilities, and developer tools.';
      canonical = `${baseUrl}/products`;
      ogType = 'website';
      schemaJson = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': `${baseUrl}/products#collection`,
        name: 'Evostackr Software Products',
        url: `${baseUrl}/products`,
        description,
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Products', item: `${baseUrl}/products` },
          ],
        },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: products
            .filter((p) => p.published)
            .map((p, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              item: {
                '@type': 'SoftwareApplication',
                name: p.name,
                description: p.description,
                applicationCategory: p.category || 'UtilitiesApplication',
                url: p.url || `${baseUrl}/products#${p.slug}`,
                image: p.image ? `${baseUrl}${p.image}` : defaultImage,
                operatingSystem: p.category === 'Mobile System' ? 'Android' : 'Web / Cross-platform',
              },
            })),
        },
      };
    } else if (isServices) {
      title = 'Services — Software Development & Publishing Support | Evostackr';
      description =
        "Explore Evostackr's software development, digital engineering, and Google Play publishing support services.";
      canonical = `${baseUrl}/services`;
      ogType = 'website';
      schemaJson = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': `${baseUrl}/services#collection`,
        name: 'Evostackr Engineering Services',
        url: `${baseUrl}/services`,
        description,
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Services', item: `${baseUrl}/services` },
          ],
        },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: services
            .filter((s) => s.published)
            .map((s, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              item: {
                '@type': 'Service',
                name: s.title,
                description: s.description || s.shortDescription,
                provider: {
                  '@type': 'Organization',
                  name: 'Evostackr',
                  url: `${baseUrl}/`,
                },
                url: `${baseUrl}/services#${s.id}`,
              },
            })),
        },
      };
    } else if (isClosedTesting) {
      title = 'Google Play Closed Testing Services — 12 Testers Track | Evostackr';
      description =
        "Evostackr provides dedicated Google Play closed testing support with 12 verified opt-in human testers across 14 consecutive days to meet Play Console publishing standards.";
      canonical = `${baseUrl}/services/google-play-closed-testing`;
      ogType = 'service';
        schemaJson = {
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${baseUrl}/services/google-play-closed-testing#service`,
          name: 'Google Play Closed Testing Support',
          serviceType: 'Mobile App Testing & Compliance Support',
          description,
          provider: {
            '@type': 'Organization',
            name: 'Evostackr',
            url: `${baseUrl}/`,
          },
          url: `${baseUrl}/services/google-play-closed-testing`,
          offers: {
            '@type': 'Offer',
            price: '1335',
            priceCurrency: 'INR',
            availability: 'https://schema.org/InStock',
            url: `${baseUrl}/services/google-play-closed-testing`,
          },
          breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
              { '@type': 'ListItem', position: 2, name: 'Services', item: `${baseUrl}/services` },
              {
                '@type': 'ListItem',
                position: 3,
                name: 'Google Play Closed Testing',
                item: `${baseUrl}/services/google-play-closed-testing`,
              },
            ],
          },
        };
    } else if (isOfferPolicy) {
      title = 'Closed Testing Offer Policy — 15% First App & 20% Bulk Discount | Evostackr';
      description =
        'Permanent discount policy for Evostackr Google Play closed testing: 15% off your first app (₹1,134.75 INR) or 20% off every app on 5+ bulk orders (₹1,068 INR/app) from the ₹1,335 INR base fee.';
      canonical = `${baseUrl}/services/google-play-closed-testing/offer-policy`;
      ogType = 'website';
      schemaJson = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            '@id': `${baseUrl}/services/google-play-closed-testing/offer-policy#webpage`,
            url: `${baseUrl}/services/google-play-closed-testing/offer-policy`,
            name: 'Evostackr Closed Testing Offer Policy',
            description,
            publisher: {
              '@type': 'Organization',
              name: 'Evostackr',
              url: `${baseUrl}/`,
            },
            breadcrumb: {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Closed Testing',
                  item: `${baseUrl}/services/google-play-closed-testing`,
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: 'Offer Policy',
                  item: `${baseUrl}/services/google-play-closed-testing/offer-policy`,
                },
              ],
            },
          },
          {
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'Does the 15% or 20% closed testing discount expire?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'No. Both discounts are permanent pricing tiers offered by Evostackr for Google Play closed testing services.',
                },
              },
              {
                '@type': 'Question',
                name: 'If I submit 5 apps on my very first order, do I get 35% off?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'No. Discounts do not stack. A first order with 5 or more apps qualifies for the 20% bulk discount on every app (₹1,068 INR per app instead of ₹1,335 INR).',
                },
              },
              {
                '@type': 'Question',
                name: 'Can I add apps one by one over several weeks to unlock the 20% bulk discount?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'The 20% bulk rate applies when 5 or more apps are submitted together under one order and invoice.',
                },
              },
            ],
          },
        ],
      };
    } else if (activeServicePage) {
      title = activeServicePage.metaTitle;
      description = activeServicePage.metaDescription;
      canonical = `${baseUrl}/services/${activeServicePage.slug}`;
      ogType = 'website';
      schemaJson = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Service',
            '@id': `${baseUrl}/services/${activeServicePage.slug}#service`,
            name: activeServicePage.title,
            serviceType: activeServicePage.serviceType,
            description: activeServicePage.metaDescription,
            provider: {
              '@type': 'Organization',
              name: 'Evostackr',
              url: `${baseUrl}/`,
            },
            url: `${baseUrl}/services/${activeServicePage.slug}`,
            breadcrumb: {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
                { '@type': 'ListItem', position: 2, name: 'Services', item: `${baseUrl}/services` },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: activeServicePage.title,
                  item: `${baseUrl}/services/${activeServicePage.slug}`,
                },
              ],
            },
          },
          {
            '@type': 'FAQPage',
            mainEntity: activeServicePage.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
        ],
      };
    } else if (isReturnPolicy) {
      title = 'Merchant Return & Refund Policy | Evostackr';
      description =
        'Official merchant return and refund policies for digital software downloads, unencrypted source code packages, and custom software services from Evostackr.';
      canonical = `${baseUrl}/return-policy`;
      ogType = 'website';
      schemaJson = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${baseUrl}/return-policy#webpage`,
        url: `${baseUrl}/return-policy`,
        name: 'Evostackr Merchant Return & Refund Policy',
        description,
        publisher: {
          '@type': 'Organization',
          name: 'Evostackr',
          url: `${baseUrl}/`,
        },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Return Policy', item: `${baseUrl}/return-policy` },
          ],
        },
        mainEntity: {
          '@type': 'MerchantReturnPolicy',
          '@id': `${baseUrl}/return-policy#policy`,
          name: 'Evostackr Digital Goods Return Policy',
          applicableCountry: 'IN',
          returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
          merchantReturnLink: `${baseUrl}/return-policy`,
        },
      };
    } else if (isTerms) {
      title = 'Terms of Service | Evostackr';
      description =
        'Terms of Service governing Evostackr (https://evostackr.in), custom software and SaaS engineering, Google Play closed testing coordination, and affiliated portals.';
      canonical = `${baseUrl}/terms`;
      ogType = 'website';
      schemaJson = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${baseUrl}/terms#webpage`,
        url: `${baseUrl}/terms`,
        name: 'Evostackr Terms of Service',
        description,
        publisher: {
          '@type': 'Organization',
          name: 'Evostackr',
          url: `${baseUrl}/`,
        },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Terms of Service', item: `${baseUrl}/terms` },
          ],
        },
      };
    } else if (isPrivacy) {
      title = 'Privacy Policy | Evostackr';
      description =
        'Privacy Policy explaining how Evostackr (https://evostackr.in) collects, uses, and protects inquiry, portal, and telemetry data.';
      canonical = `${baseUrl}/privacy`;
      ogType = 'website';
      schemaJson = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${baseUrl}/privacy#webpage`,
        url: `${baseUrl}/privacy`,
        name: 'Evostackr Privacy Policy',
        description,
        publisher: {
          '@type': 'Organization',
          name: 'Evostackr',
          url: `${baseUrl}/`,
        },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: `${baseUrl}/privacy` },
          ],
        },
      };
    } else if (isSeoSuite) {
      title = 'Optimization Suite & Search Intelligence | Evostackr';
      description =
        'Evostackr Unified Optimization Suite: Technical SEO, AEO, GEO, SXO, and AI Search Intelligence Architecture.';
      canonical = `${baseUrl}/admin/seo`;
      ogType = 'website';
      robotsDirective = 'noindex, nofollow';
    } else {
      // Unmatched route (client-side 404)
      title = '404 — Page Not Found | Evostackr';
      description = 'The requested page could not be found on Evostackr.';
      canonical = null;
      robotsDirective = 'noindex, nofollow';
    }

    // 1. Update Title
    document.title = title;

    // 2. Helper to set/update meta tag
    const setMeta = (attrName: string, attrVal: string, contentVal: string) => {
      let el = document.querySelector(`meta[${attrName}="${attrVal}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', contentVal);
    };

    // 3. Update Standard & Robots Meta
    setMeta('name', 'description', description);
    setMeta('name', 'robots', robotsDirective);
    setMeta('name', 'googlebot', robotsDirective);
    setMeta('name', 'bingbot', robotsDirective);

    // 4. Update or Remove Canonical
    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      if (!canonicalEl) {
        canonicalEl = document.createElement('link');
        canonicalEl.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalEl);
      }
      canonicalEl.setAttribute('href', canonical);
    } else if (canonicalEl) {
      canonicalEl.remove();
    }

    const effectiveUrl = canonical || `${baseUrl}${currentPath}`;

    // 5. Update Open Graph
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', effectiveUrl);
    setMeta('property', 'og:type', ogType);
    setMeta('property', 'og:image', ogImage);

    // 6. Update Twitter Cards
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:url', effectiveUrl);
    setMeta('name', 'twitter:image', ogImage);

    // 7. Dynamic JSON-LD Injection
    const schemaTagId = 'dynamic-seo-schema';
    let scriptEl = document.getElementById(schemaTagId) as HTMLScriptElement | null;

    if (schemaJson) {
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = schemaTagId;
        scriptEl.type = 'application/ld+json';
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(schemaJson, null, 2);
    } else if (scriptEl) {
      scriptEl.remove();
    }
  }, [currentPath]);

  return null;
}
