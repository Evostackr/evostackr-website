import './Services.css';

interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  tags: string[];
  linkUrl: string;
  iconType: 'testing' | 'website' | 'code' | 'saas' | 'automation' | 'design';
}

const serviceItems: ServiceItem[] = [
  {
    id: 'google-play-testing',
    number: '01',
    title: 'Google Play Closed Testing',
    description:
      '12 verified opt-in human testers running your Android build for 14+ continuous days to satisfy Google Play Console requirements, including daily engagement logs and WhatsApp coordination.',
    tags: ['12 Active Testers', '14 Continuous Days', 'Console Compliance', '₹1,335 INR'],
    linkUrl: '/services/google-play-closed-testing',
    iconType: 'testing',
  },
  {
    id: 'custom-website-development',
    number: '02',
    title: 'Custom Website Development',
    description:
      'Purpose-built websites in React 19, TypeScript, and static-first setups engineered for fast first paint, Core Web Vitals, and technical SEO—with zero template bloat.',
    tags: ['React 19', 'TypeScript', 'Core Web Vitals', 'Technical SEO'],
    linkUrl: '/services/custom-website-development',
    iconType: 'website',
  },
  {
    id: 'web-application-development',
    number: '03',
    title: 'Web Application Development',
    description:
      'Interactive browser applications with real-time state, authentication, dashboards, and relational backends—built in TypeScript for daily team and customer use.',
    tags: ['React 19', 'Node.js', 'PostgreSQL', 'Real-Time State'],
    linkUrl: '/services/web-application-development',
    iconType: 'code',
  },
  {
    id: 'saas-platform-development',
    number: '04',
    title: 'SaaS Platform Development',
    description:
      'Multi-tenant subscription platforms with workspace isolation, role-based access control, webhook-verified billing, and admin consoles ready to scale.',
    tags: ['Multi-Tenant', 'RBAC', 'Billing Webhooks', 'Admin Console'],
    linkUrl: '/services/saas-platform-development',
    iconType: 'saas',
  },
  {
    id: 'business-software-automation',
    number: '05',
    title: 'Business Software & Automation',
    description:
      'Operational tools, scheduled workflows, data pipelines, and native Android utilities that replace repetitive manual work with deterministic, logged runs.',
    tags: ['Workflow Automation', 'Data Pipelines', 'Android Kotlin', 'SQLite'],
    linkUrl: '/services/business-software-automation',
    iconType: 'automation',
  },
  {
    id: 'api-integrations-custom-engineering',
    number: '06',
    title: 'API Integrations & Custom Engineering',
    description:
      'Custom REST and WebSocket APIs, HMAC-verified webhooks, payment connectors, and bidirectional data sync built with clear payload contracts.',
    tags: ['REST APIs', 'WebSockets', 'HMAC Webhooks', 'Cloudflare Workers'],
    linkUrl: '/services/api-integrations-custom-engineering',
    iconType: 'design',
  },
];

interface ServicesProps {
  onNavigate?: (path: string, hash?: string) => void;
}

export function Services({ onNavigate }: ServicesProps) {
  const handleClick = (e: React.MouseEvent, url: string) => {
    if (onNavigate && url.startsWith('/')) {
      e.preventDefault();
      if (url.includes('#')) {
        const [path, hash] = url.split('#');
        onNavigate(path || '/', `#${hash}`);
      } else {
        onNavigate(url);
      }
    }
  };

  return (
    <section id="services" className="services section" aria-labelledby="services-heading">
      <div className="container">
        {/* Centered Section Header matching reference */}
        <div className="services__header">
          <h2 id="services-heading" className="services__title">
            What we do
          </h2>
          <p className="services__subtitle">
            Custom software engineering, proprietary utilities, and Google Play testing—handled directly by the engineers writing your code.
          </p>
        </div>

        {/* Numbered Row Accordion-Style Rows */}
        <div className="services__list">
          {serviceItems.map((item) => (
            <a
              key={item.id}
              href={item.linkUrl}
              onClick={(e) => handleClick(e, item.linkUrl)}
              className="services__row"
            >
              <div className="services__row-left">
                <span className="services__row-number">{item.number}</span>
                <div className="services__row-info">
                  <h3 className="services__row-title">{item.title}</h3>
                  <p className="services__row-desc">{item.description}</p>
                  <div className="services__row-tags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="services__tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Graphic Illustration Column */}
              <div className="services__row-visual" aria-hidden="true">
                {item.iconType === 'website' && (
                  <div className="services__visual-badge">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                      <rect x="2" y="4" width="20" height="16" rx="2" stroke="#121316" strokeWidth="1.75" fill="#FEE2E2" />
                      <line x1="2" y1="9" x2="22" y2="9" stroke="#121316" strokeWidth="1.75" />
                      <circle cx="5.5" cy="6.5" r="0.8" fill="#EF4444" />
                      <circle cx="8.5" cy="6.5" r="0.8" fill="#121316" />
                      <rect x="5" y="12" width="6" height="5" rx="1" stroke="#121316" strokeWidth="1.5" fill="#FFFFFF" />
                      <line x1="13" y1="13" x2="19" y2="13" stroke="#EF4444" strokeWidth="1.75" strokeLinecap="round" />
                      <line x1="13" y1="16" x2="17" y2="16" stroke="#121316" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </div>
                )}
                {item.iconType === 'automation' && (
                  <div className="services__visual-badge">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="4" stroke="#121316" strokeWidth="1.75" fill="#FEE2E2" />
                      <path d="M12 2V5M12 19V22M2 12H5M19 12H22M4.93 4.93L7.05 7.05M16.95 16.95L19.07 19.07M4.93 19.07L7.05 16.95M16.95 7.05L19.07 4.93" stroke="#EF4444" strokeWidth="1.75" strokeLinecap="round" />
                    </svg>
                  </div>
                )}
                {item.iconType === 'code' && (
                  <div className="services__visual-badge">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                      <rect x="2" y="3" width="20" height="14" rx="2" stroke="#121316" strokeWidth="1.75" fill="#FEE2E2" />
                      <line x1="8" y1="21" x2="16" y2="21" stroke="#121316" strokeWidth="1.75" strokeLinecap="round" />
                      <line x1="12" y1="17" x2="12" y2="21" stroke="#121316" strokeWidth="1.75" />
                      <path d="M7 9 L10 12 L7 15" stroke="#EF4444" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                      <line x1="12" y1="15" x2="16" y2="15" stroke="#121316" strokeWidth="1.75" strokeLinecap="round" />
                    </svg>
                  </div>
                )}
                {item.iconType === 'saas' && (
                  <div className="services__visual-badge">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                      <rect x="5" y="2" width="14" height="20" rx="2" stroke="#121316" strokeWidth="1.75" fill="#FEE2E2" />
                      <circle cx="12" cy="18" r="1" fill="#121316" />
                      <line x1="9" y1="6" x2="15" y2="6" stroke="#121316" strokeWidth="1.75" strokeLinecap="round" />
                      <path d="M12 9 L14 11 L10 13 L12 15" stroke="#EF4444" strokeWidth="1.75" strokeLinecap="round" />
                    </svg>
                  </div>
                )}
                {item.iconType === 'testing' && (
                  <div className="services__visual-badge">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                      <path d="M5 3 L19 12 L5 21 Z" stroke="#121316" strokeWidth="1.75" fill="#FEE2E2" />
                      <circle cx="12" cy="12" r="3" fill="#EF4444" />
                    </svg>
                  </div>
                )}
                {item.iconType === 'design' && (
                  <div className="services__visual-badge">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="9" stroke="#121316" strokeWidth="1.75" fill="#FEE2E2" />
                      <path d="M12 3 A9 9 0 0 1 21 12 L12 12 Z" fill="#EF4444" stroke="#121316" strokeWidth="1.75" />
                    </svg>
                  </div>
                )}
                <span className="services__arrow">&rarr;</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
