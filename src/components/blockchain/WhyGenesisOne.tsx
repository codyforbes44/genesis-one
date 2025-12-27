import { Code, Users, Vote } from 'lucide-react';

const features = [
  {
    icon: Code,
    title: 'Fully Open Source',
    description: 'Every line audited and public from day one.',
  },
  {
    icon: Users,
    title: 'No Founder Allocation',
    description: 'Coins only enter existence through mining.',
  },
  {
    icon: Vote,
    title: 'Community Governance',
    description: 'On-chain votes. No central control.',
  },
];

export const WhyGenesisOne = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Genesis One
          </h2>
          <div className="w-16 h-0.5 bg-primary mx-auto" />
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="text-center p-8 rounded-lg border border-border bg-card/50 hover:bg-card/80 transition-all duration-300 hover:border-primary/50 group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
