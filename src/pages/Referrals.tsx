import { useState, useEffect, useCallback } from "react";
import { MemberLayout } from "@/components/layout/MemberLayout";
import { ReferralDashboard } from "@/components/referral/ReferralDashboard";
import { Badge } from "@/components/ui/badge";
import { Gift } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { CardSkeleton } from "@/components/ui/loading-skeleton";
import { InlineError } from "@/components/ErrorBoundary";
import { useLoadingAnnounce } from "@/hooks/useAccessibility";

const Referrals = () => {
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const loadUser = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      if (session?.user) {
        setUserId(session.user.id);
      }
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Failed to load session"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  useLoadingAnnounce(loading, "Referral dashboard loaded");

  if (error) {
    return (
      <MemberLayout title="Referrals" description="Invite & earn together">
        <div className="max-w-7xl mx-auto">
          <InlineError message={error.message} onRetry={loadUser} />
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
        <header className="text-center mb-8">
          <Badge className="mb-4 px-6 py-2">
            <Gift className="w-4 h-4 mr-2" aria-hidden="true" />
            Referral Program
          </Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Earn Together
            </span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Invite elite investors to join רֵאשִׁית אֶחָד and earn substantial rewards
          </p>
        </header>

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
