import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Server, Pickaxe, Hammer, MessageCircle } from 'lucide-react';
import { NodeSetupModal } from './NodeSetupModal';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const cards = [
  {
    icon: Server,
    title: 'Run a Node',
    description: 'Strengthen the network by running your own full node.',
    action: 'node-modal',
    buttonText: 'Get Started',
  },
  {
    icon: Pickaxe,
    title: 'Mine GEN1',
    description: 'Earn block rewards through honest proof-of-work mining.',
    action: 'https://docs.genesis-one.io/mining',
    buttonText: 'Mining Docs',
  },
  {
    icon: Hammer,
    title: 'Build on It',
    description: 'Create applications using our developer-friendly toolkit.',
    action: 'https://kernel.cool',
    buttonText: 'Developer Portal',
  },
  {
    icon: MessageCircle,
    title: 'Join Community',
    description: 'Connect with builders and contributors worldwide.',
    action: 'https://discord.gg/genesis-one',
    buttonText: 'Join Discord',
  },
];

export const GetInvolved = () => {
  const [nodeModalOpen, setNodeModalOpen] = useState(false);
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  const handleAction = (action: string) => {
    if (action === 'node-modal') {
      setNodeModalOpen(true);
    } else {
      window.open(action, '_blank');
    }
  };

  return (
    <section ref={ref} className="py-24 bg-muted/20 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Get Involved
          </h2>
          <div className="w-16 h-0.5 bg-primary mx-auto" />
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {cards.map((card, index) => (
            <div
              key={card.title}
              className={`p-6 rounded-lg border border-border bg-card hover:border-primary/50 transition-all duration-500 group flex flex-col ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <card.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {card.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-6 flex-1">
                {card.description}
              </p>
              <Button
                variant="outline"
                className="w-full border-border hover:border-primary hover:text-primary"
                onClick={() => handleAction(card.action)}
              >
                {card.buttonText}
              </Button>
            </div>
          ))}
        </div>
      </div>

      <NodeSetupModal open={nodeModalOpen} onOpenChange={setNodeModalOpen} />
    </section>
  );
};
