import { Shield, Code2, Coins, Clock, TrendingDown, Calendar } from 'lucide-react';

const specs = [
  {
    icon: Shield,
    label: 'Consensus',
    value: 'Proof-of-Work (SHA-256)',
  },
  {
    icon: Code2,
    label: 'Language',
    value: 'Rust via Substrate',
  },
  {
    icon: Coins,
    label: 'Total Supply',
    value: '21,000,000 GEN1',
  },
  {
    icon: Clock,
    label: 'Block Time',
    value: '~10 seconds',
  },
  {
    icon: TrendingDown,
    label: 'Halving',
    value: 'Every 4 years',
  },
  {
    icon: Calendar,
    label: 'Launch',
    value: 'May 2026',
  },
];

export const TechSpecs = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Tech Specs
          </h2>
          <div className="w-16 h-0.5 bg-primary mx-auto" />
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-6xl mx-auto">
          {specs.map((spec) => (
            <div
              key={spec.label}
              className="p-6 rounded-lg border border-border bg-card/50 text-center hover:border-primary/30 transition-colors"
            >
              <spec.icon className="w-8 h-8 mx-auto mb-4 text-primary" />
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                {spec.label}
              </p>
              <p className="text-sm font-semibold text-foreground">
                {spec.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
