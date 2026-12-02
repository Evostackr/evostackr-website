import './UniqueApproach.css';

interface Pillar {
  id: string;
  title: string;
  description: string;
  icon: 'hourglass' | 'target' | 'sparkle';
}

const pillars: Pillar[] = [
  {
    id: 'value-proposition',
    title: 'Clear Scope & Deadlines',
    description:
      'We review technical requirements upfront and ship production software on committed dates without mid-project scope creep.',
    icon: 'hourglass',
  },
  {
    id: 'business-first',
    title: 'Operational Impact First',
    description:
      'We prioritize features that reduce manual work, speed up checkout, or unblock Play Store approval over cosmetic filler.',
    icon: 'target',
  },
  {
    id: 'follow-goal',
    title: 'Built for Speed & Longevity',
    description:
      'Fast page loads, clean database schemas, and readable TypeScript so your team can maintain or extend the codebase later.',
    icon: 'sparkle',
  },
];

export function UniqueApproach() {
  return (
    <section className="approach section" aria-labelledby="approach-heading">
      <div className="container">
        {/* Section Header */}
        <div className="approach__header">
          <h2 id="approach-heading" className="approach__title">
            How we build
          </h2>
          <p className="approach__subtitle">
            Direct engineering from specification to production—written cleanly so your team owns and understands every file.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="approach__grid">
          {pillars.map((p) => (
            <div key={p.id} className="approach__card">
              <div className="approach__icon-wrap">
                {p.icon === 'hourglass' && (
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 22h14M5 2h14M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"
                      stroke="#EF4444"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="12" cy="17" r="1" fill="#EF4444" />
                  </svg>
                )}
                {p.icon === 'target' && (
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="9" stroke="#EF4444" strokeWidth="1.75" />
                    <circle cx="12" cy="12" r="5" stroke="#121316" strokeWidth="1.5" />
                    <circle cx="12" cy="12" r="2" fill="#EF4444" />
                  </svg>
                )}
                {p.icon === 'sparkle' && (
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="4" width="18" height="16" rx="2" stroke="#121316" strokeWidth="1.75" />
                    <path d="M8 10l3 2-3 2M13 14h3" stroke="#EF4444" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
              <h3 className="approach__card-title">{p.title}</h3>
              <p className="approach__card-desc">{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
