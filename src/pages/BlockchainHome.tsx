import { BlockchainHeader } from '@/components/blockchain/BlockchainHeader';
import { NodeBackground } from '@/components/blockchain/NodeBackground';
import { BlockchainHero } from '@/components/blockchain/BlockchainHero';
import { WhyGenesisOne } from '@/components/blockchain/WhyGenesisOne';
import { Roadmap } from '@/components/blockchain/Roadmap';
import { TechSpecs } from '@/components/blockchain/TechSpecs';
import { GetInvolved } from '@/components/blockchain/GetInvolved';
import { BlockchainFooter } from '@/components/blockchain/BlockchainFooter';
import { ScrollToTop } from '@/components/blockchain/ScrollToTop';
import { PageLoader } from '@/components/blockchain/PageLoader';
import { SEO, organizationSchema } from '@/components/SEO';

const BlockchainHome = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <SEO
        title="Genesis One — The First Honest Chain"
        description="Fair-launch Proof-of-Work Layer-1 blockchain. No pre-mine. No admin keys. No lies. 21 million GEN1 total supply via block rewards only."
        keywords="blockchain, cryptocurrency, proof of work, fair launch, no premine, decentralized, layer 1, GEN1"
        canonicalUrl="https://genesis-one.io"
        structuredData={organizationSchema}
      />
      
      {/* Page loader */}
      <PageLoader />
      
      {/* Animated node background */}
      <NodeBackground />
      
      {/* Fixed header */}
      <BlockchainHeader />
      
      {/* Main content */}
      <main className="relative z-10">
        <section id="hero">
          <BlockchainHero />
        </section>
        <section id="why">
          <WhyGenesisOne />
        </section>
        <section id="roadmap">
          <Roadmap />
        </section>
        <section id="specs">
          <TechSpecs />
        </section>
        <section id="involved">
          <GetInvolved />
        </section>
      </main>
      
      {/* Footer */}
      <BlockchainFooter />
      
      {/* Scroll to top */}
      <ScrollToTop />
    </div>
  );
};

export default BlockchainHome;
