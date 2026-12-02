import './Process.css';

interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

const steps: ProcessStep[] = [
  {
    step: '01',
    title: 'Define scope and fixed deliverables',
    description:
      'Pick a custom web app, Android utility, or Google Play closed testing track. We agree on the exact feature list, timeline, and fixed price before writing code.',
  },
  {
    step: '02',
    title: 'Build in typed TypeScript or Kotlin',
    description:
      'We write maintainable code with strict type boundaries, fast page loads, and automated checks—skipping bloated templates and third-party page builders.',
  },
  {
    step: '03',
    title: 'Ship with full repository ownership',
    description:
      'You receive the live deployment, full Git repository access, and commercial rights with zero recurring platform fees or vendor lock-in.',
  },
];

export function Process() {
  return (
    <section id="process" className="process section" aria-labelledby="process-heading">
      <div className="container">
        {/* Section Header */}
        <div className="process__header">
          <div className="process__title-wrap">
            <h2 id="process-heading" className="process__title">
              How we work
            </h2>
          </div>
          <p className="process__subtitle">
            Three straightforward stages from spec to production, with direct engineer updates at every milestone.
          </p>
        </div>

        {/* Process Cards Grid matching reference */}
        <div className="process__grid">
          {steps.map((item) => (
            <div key={item.step} className="process__card">
              <div className="process__card-header">
                <span className="process__card-number">{item.step}</span>
              </div>
              <h3 className="process__card-title">{item.title}</h3>
              <p className="process__card-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
