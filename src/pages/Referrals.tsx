import { MemberLayout } from "@/components/layout/MemberLayout";
import { ReferralDashboard } from "@/components/referral/ReferralDashboard";
import { Gift } from "lucide-react";
import { CardSkeleton } from "@/components/ui/loading-skeleton";
import { InlineError } from "@/components/ErrorBoundary";
import { useLoadingAnnounce } from "@/hooks/useAccessibility";
import { useSession } from "@/hooks/useSession";
import { PageHero } from "@/components/layout/PageHero";

const Referrals = () => {
  const { userId, loading, error, retry } = useSession();

  useLoadingAnnounce(loading, "Referral dashboard loaded");

  if (error) {
    return (
      <MemberLayout title="Referrals" description="Invite & earn together">
        <div className="max-w-7xl mx-auto">
          <InlineError message={error.message} onRetry={retry} />
        </div>
      </MemberLayout>
    );
  }

  return (
    <MemberLayout title="Referrals" description="Invite & earn together">
      <main 
        className="max-w-7xl mx-auto space-y-6"
        role="main"
        aria-label="Referral program"
      >
        <PageHero
          icon={Gift}
          badgeText="Referral Program"
          title="Earn Together"
          description="Invite elite investors to join רֵאשִׁית אֶחָד and earn substantial rewards"
        />

        {loading ? (
          <div className="space-y-6">
            <div className="grid md:grid-cols-4 gap-4">
              <CardSkeleton className="h-24" />
              <CardSkeleton className="h-24" />
              <CardSkeleton className="h-24" />
              <CardSkeleton className="h-24" />
            </div>
            <CardSkeleton className="h-48" />
            <CardSkeleton className="h-40" />
          </div>
        ) : userId ? (
          <ReferralDashboard />
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            Please sign in to view your referral dashboard
          </div>
        )}
      </main>
    </MemberLayout>
  );
};

export default Referrals;
