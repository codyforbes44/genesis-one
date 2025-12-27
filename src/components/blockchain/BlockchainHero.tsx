import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Play, ExternalLink } from 'lucide-react';
import { NodeSetupModal } from './NodeSetupModal';

export const BlockchainHero = () => {
  const [nodeModalOpen, setNodeModalOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <section className="min-h-screen flex items-center justify-center relative pt-24 pb-16">
      <div className="container mx-auto px-4 text-center relative z-10">
        {/* Main headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 opacity-0 animate-fade-in-up tracking-tight">
          No pre-mine. No admin keys. No lies.
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 opacity-0 animate-fade-in-up delay-200">
          Fair-launch Proof-of-Work chain. 21 million GEN1 total supply via block rewards only.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-in-up delay-300">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-medium gap-2 glow-pulse"
            onClick={() => setNodeModalOpen(true)}
          >
            <Play size={20} />
            Run a Node
          </Button>
          
          <Button
            size="lg"
            variant="outline"
            className="border-border text-foreground hover:bg-muted hover:text-foreground px-8 py-6 text-lg font-medium gap-2"
            onClick={() => navigate('/explorer')}
          >
            <ExternalLink size={20} />
            View Live Explorer
          </Button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 animate-fade-in-up delay-500">
          <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center">
            <div className="w-1.5 h-3 bg-primary rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </div>

      <NodeSetupModal open={nodeModalOpen} onOpenChange={setNodeModalOpen} />
    </section>
  );
};
