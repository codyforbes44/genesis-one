import { CheckCircle, Circle } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const milestones = [
  {
    date: 'Q4 2025',
    title: 'Testnet Live',
    description: 'Public testnet launch with full node participation.',
    completed: true,
  },
  {
    date: 'Q1 2026',
    title: 'Public Node Bootstrap',
    description: 'Community nodes onboarding and network stabilization.',
    completed: false,
  },
  {
    date: 'Q2 2026',
    title: 'Mainnet Launch — Block 0 mined',
    description: 'Genesis block creation and fair mining begins.',
    completed: false,
  },
  {
    date: '2026+',
    title: 'Ecosystem Expansion',
    description: 'Restitution Layer, AI Dev Tools, Cross-chain Bridges.',
    completed: false,
  },
];

export const Roadmap = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-24 bg-muted/20 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Roadmap
          </h2>
          <div className="w-16 h-0.5 bg-primary mx-auto" />
        </div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-border" />

          {milestones.map((milestone, index) => (
            <div
              key={milestone.date}
              className={`relative flex items-start gap-6 mb-12 last:mb-0 transition-all duration-500 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Timeline dot */}
              <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 z-10">
                {milestone.completed ? (
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-primary-foreground" />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full border-2 border-border bg-background flex items-center justify-center">
                    <Circle className="w-4 h-4 text-muted-foreground" />
                  </div>
                )}
              </div>

              {/* Content card */}
              <div
                className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${
                  index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'
                }`}
              >
                <div
                  className={`p-6 rounded-lg border bg-card ${
                    milestone.completed
                      ? 'border-primary/50 bg-primary/5'
                      : 'border-border'
                  }`}
                >
                  <span
                    className={`inline-block px-3 py-1 text-xs font-mono rounded-full mb-3 ${
                      milestone.completed
                        ? 'bg-primary/20 text-primary'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {milestone.date}
                  </span>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {milestone.description}
                  </p>
                </div>
              </div>

              {/* Spacer for alternating layout */}
              <div className="hidden md:block md:w-[calc(50%-2rem)]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
