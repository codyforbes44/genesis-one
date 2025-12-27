import { BlockchainHeader } from '@/components/blockchain/BlockchainHeader';
import { NodeBackground } from '@/components/blockchain/NodeBackground';
import { BlockchainHero } from '@/components/blockchain/BlockchainHero';
import { WhyGenesisOne } from '@/components/blockchain/WhyGenesisOne';
import { Roadmap } from '@/components/blockchain/Roadmap';
import { TechSpecs } from '@/components/blockchain/TechSpecs';
import { GetInvolved } from '@/components/blockchain/GetInvolved';
import { BlockchainFooter } from '@/components/blockchain/BlockchainFooter';

const BlockchainHome = () => {
  return (
    <div className="min-h-screen bg-background relative">
      {/* Animated node background */}
      <NodeBackground />
      
      {/* Fixed header */}
      <BlockchainHeader />
      
      {/* Main content */}
      <main className="relative z-10">
        <BlockchainHero />
        <WhyGenesisOne />
        <Roadmap />
        <TechSpecs />
        <GetInvolved />
      </main>
      
      {/* Footer */}
      <BlockchainFooter />
    </div>
  );
};

export default BlockchainHome;
