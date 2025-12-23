import { useState, useEffect, useCallback } from "react";
import { MemberLayout } from "@/components/layout/MemberLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  LayoutDashboard, 
  Wallet, 
  TrendingUp, 
  Users, 
  Trophy,
  FileText,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Zap
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { DashboardSkeleton, StatCardSkeleton } from "@/components/ui/loading-skeleton";
import { InlineError } from "@/components/ErrorBoundary";
import { useLoadingAnnounce } from "@/hooks/useAccessibility";

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [profile, setProfile] = useState<any>(null);
  const [rewards, setRewards] = useState<any>(null);
  const [applicationStatus, setApplicationStatus] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useLoadingAnnounce(loading, "Loading dashboard data", "Dashboard loaded successfully");

  const loadDashboardData = useCallback(async (userId: string) => {
    try {
      setLoading(true);
      setError(null);

      const [profileRes, rewardsRes, applicationRes] = await Promise.all([
        supabase.from("profiles").select("*").eq("user_id", userId).single(),
        supabase.from("user_rewards").select("*").eq("user_id", userId).single(),
        supabase.from("application_stages").select("*").eq("user_id", userId).order("created_at", { ascending: false }).limit(1).maybeSingle(),
      ]);

      if (profileRes.error && profileRes.error.code !== 'PGRST116') throw profileRes.error;
      if (rewardsRes.error && rewardsRes.error.code !== 'PGRST116') throw rewardsRes.error;
      if (applicationRes.error && applicationRes.error.code !== 'PGRST116') throw applicationRes.error;

      setProfile(profileRes.data);
      setRewards(rewardsRes.data);
      setApplicationStatus(applicationRes.data);
      setRetryCount(0);
    } catch (err: any) {
      console.error("Error loading dashboard:", err);
      setError(err);
      toast({
        title: "Error",
        description: "Failed to load dashboard data",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        loadDashboardData(session.user.id);
      }
    });
  }, [loadDashboardData]);

  const handleRetry = useCallback(() => {
    setRetryCount(prev => prev + 1);
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        loadDashboardData(session.user.id);
      }
    });
  }, [loadDashboardData]);

  const currentStage = applicationStatus?.current_stage || 0;
  const applicationProgress = (currentStage / 4) * 100;

  if (loading) {
    return (
      <MemberLayout title="Dashboard" description="Your Genesis account overview">
        <div className="max-w-7xl mx-auto">
          <DashboardSkeleton />
        </div>
      </MemberLayout>
    );
  }

  if (error) {
    return (
      <MemberLayout title="Dashboard" description="Your Genesis account overview">
        <div className="max-w-7xl mx-auto">
          <Card className="p-8">
            <InlineError 
              message="Failed to load dashboard data. Please try again."
              onRetry={handleRetry}
              retryCount={retryCount}
              maxRetries={3}
            />
          </Card>
        </div>
      </MemberLayout>
    );
  }

  return (
    <MemberLayout title="Dashboard" description="Your Genesis account overview">
      <div className="max-w-7xl mx-auto space-y-6" role="main" aria-label="Dashboard content">
        {/* Welcome Section */}
        <header className="flex items-center gap-3">
          <LayoutDashboard className="w-8 h-8 text-primary" aria-hidden="true" />
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">
              Welcome back, {profile?.display_name || 'Member'}
            </h1>
            <p className="text-muted-foreground text-sm">
              Here's what's happening with your Genesis account
            </p>
          </div>
        </header>

        {/* Quick Stats */}
        <section aria-labelledby="stats-heading" className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <h2 id="stats-heading" className="sr-only">Account Statistics</h2>
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Level</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl md:text-3xl font-bold text-primary" aria-label={`Level ${rewards?.level || 1}`}>
                  {rewards?.level || 1}
                </span>
                <Trophy className="w-5 h-5 text-primary" aria-hidden="true" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Points</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl md:text-3xl font-bold text-secondary" aria-label={`${rewards?.points || 0} points`}>
                  {rewards?.points || 0}
                </span>
                <Zap className="w-5 h-5 text-secondary" aria-hidden="true" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Referrals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl md:text-3xl font-bold text-accent" aria-label={`${rewards?.referral_count || 0} referrals`}>
                  {rewards?.referral_count || 0}
                </span>
                <Users className="w-5 h-5 text-accent" aria-hidden="true" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-primary/10 to-secondary/5 border-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Earned</CardTitle>
            </CardHeader>
            <CardContent>
              <span className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent" aria-label={`$${rewards?.total_earned || 0} earned`}>
                ${rewards?.total_earned || 0}
              </span>
            </CardContent>
          </Card>
        </section>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Application Status */}
            {applicationStatus && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" aria-hidden="true" />
                    Membership Application
                  </CardTitle>
                  <CardDescription>Track your application progress</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">Stage {currentStage} of 4</span>
                    </div>
                    <Progress 
                      value={applicationProgress} 
                      className="h-2" 
                      aria-label={`Application progress: ${currentStage} of 4 stages complete`}
                    />
                    
                    <div className="grid grid-cols-4 gap-2 mt-4" role="list" aria-label="Application stages">
                      {[1, 2, 3, 4].map((stage) => (
                        <div key={stage} className="text-center" role="listitem">
                          <div className={`w-8 h-8 rounded-full mx-auto mb-1 flex items-center justify-center ${
                            stage <= currentStage ? 'bg-primary text-primary-foreground' : 'bg-muted'
                          }`} aria-label={stage < currentStage ? `Stage ${stage} complete` : stage === currentStage ? `Stage ${stage} in progress` : `Stage ${stage} pending`}>
                            {stage < currentStage ? (
                              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                            ) : stage === currentStage ? (
                              <Clock className="w-4 h-4" aria-hidden="true" />
                            ) : (
                              <span className="text-xs">{stage}</span>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground">Stage {stage}</p>
                        </div>
                      ))}
                    </div>

                    {applicationStatus.committee_review_status === 'pending' && currentStage === 4 && (
                      <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4 mt-4" role="status">
                        <p className="text-sm font-medium text-secondary mb-1">Under Review</p>
                        <p className="text-xs text-muted-foreground">
                          Your application is being reviewed by our committee.
                        </p>
                      </div>
                    )}

                    {currentStage < 4 && (
                      <Button onClick={() => navigate("/apply")} className="w-full mt-4">
                        Continue Application
                        <ArrowUpRight className="w-4 h-4 ml-2" aria-hidden="true" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Navigate to key features</CardDescription>
              </CardHeader>
              <CardContent>
                <nav className="grid grid-cols-2 gap-4" aria-label="Quick actions">
                  <Button 
                    variant="outline" 
                    className="h-20 flex flex-col gap-2" 
                    onClick={() => navigate("/wallet")}
                    aria-label="Go to Wallet"
                  >
                    <Wallet className="w-6 h-6 text-primary" aria-hidden="true" />
                    <span className="text-sm">Wallet</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-20 flex flex-col gap-2" 
                    onClick={() => navigate("/swap")}
                    aria-label="Go to Swap"
                  >
                    <TrendingUp className="w-6 h-6 text-secondary" aria-hidden="true" />
                    <span className="text-sm">Swap</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-20 flex flex-col gap-2" 
                    onClick={() => navigate("/trade")}
                    aria-label="Go to Trade Bots"
                  >
                    <Zap className="w-6 h-6 text-accent" aria-hidden="true" />
                    <span className="text-sm">Trade Bots</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-20 flex flex-col gap-2" 
                    onClick={() => navigate("/referrals")}
                    aria-label="Go to Referrals"
                  >
                    <Users className="w-6 h-6 text-primary" aria-hidden="true" />
                    <span className="text-sm">Referrals</span>
                  </Button>
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <aside className="space-y-6" aria-label="Sidebar">
            {/* Profile Card */}
            <Card>
              <CardHeader>
                <CardTitle>Profile</CardTitle>
                <CardDescription>Your member information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Display Name</p>
                  <p className="font-medium">{profile?.display_name || 'Not set'}</p>
                </div>
                {profile?.wallet_address && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Wallet</p>
                    <p className="font-mono text-xs truncate" aria-label={`Wallet address: ${profile.wallet_address}`}>
                      {profile.wallet_address}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Rewards Summary */}
            <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-primary" aria-hidden="true" />
                  Rewards Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Next level</span>
                    <span className="font-medium">{rewards?.points || 0} / {((rewards?.level || 1) * 1000)}</span>
                  </div>
                  <Progress 
                    value={((rewards?.points || 0) / ((rewards?.level || 1) * 1000)) * 100} 
                    className="h-2"
                    aria-label={`Progress to next level: ${rewards?.points || 0} of ${(rewards?.level || 1) * 1000} points`}
                  />
                </div>
                <Button onClick={() => navigate("/rewards")} className="w-full" variant="outline">
                  View All Rewards
                  <ArrowUpRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </Button>
              </CardContent>
            </Card>

            {/* Referral Link */}
            {rewards?.referral_code && (
              <Card className="bg-gradient-to-br from-accent/5 to-primary/5 border-accent/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-accent" aria-hidden="true" />
                    Referral Code
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-background/50 rounded-lg p-3 mb-3">
                    <p className="font-mono text-sm text-center font-bold text-primary" aria-label={`Your referral code is ${rewards.referral_code}`}>
                      {rewards.referral_code}
                    </p>
                  </div>
                  <Button onClick={() => navigate("/referrals")} className="w-full" variant="outline">
                    Manage Referrals
                  </Button>
                </CardContent>
              </Card>
            )}
          </aside>
        </div>
      </div>
    </MemberLayout>
  );
};

export default Dashboard;
