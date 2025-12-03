import { MainLayout } from "@/components/layout/MainLayout";
import { HeroSection } from "@/components/HeroSection";
import { ManifestoSection } from "@/components/ManifestoSection";
import { MembershipTiers } from "@/components/MembershipTiers";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { AccessForm } from "@/components/AccessForm";
import { NetworkStatus } from "@/components/NetworkStatus";
import { LiveMetricsTicker } from "@/components/LiveMetricsTicker";
import { DealTicker } from "@/components/DealTicker";
import { SecuritySection } from "@/components/SecuritySection";
import { ComplianceBadges } from "@/components/ComplianceBadges";
import { ROICalculator } from "@/components/ROICalculator";
import { UpcomingDeals } from "@/components/dashboard/UpcomingDeals";
import { GeographicHeatmap } from "@/components/dashboard/GeographicHeatmap";

const Home = () => {
  return (
    <MainLayout showParticles>
      <LiveMetricsTicker />
      <HeroSection />
      <DealTicker />
      <ManifestoSection />
      <MembershipTiers />
      <ROICalculator />
      <UpcomingDeals />
      <SecuritySection />
      <TestimonialsSection />
      <GeographicHeatmap />
      <NetworkStatus />
      <ComplianceBadges />
      <div id="access-form" className="py-20">
        <AccessForm />
      </div>
    </MainLayout>
  );
};

export default Home;
