import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [rewards, setRewards] = useState<any>(null);
  const [applicationStatus, setApplicationStatus] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/auth");
      } else {
        setUser(session.user);
        loadDashboardData(session.user.id);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        navigate("/auth");
      } else {
        setUser(session.user);
        loadDashboardData(session.user.id);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const loadDashboardData = async (userId: string) => {
    try {
      setLoading(true);

      // Load profile
      const { data: profileData } = await supabase
        .from("profiles")
        .select("*")
        .eq("user_id", userId)
        .single();

      setProfile(profileData);

      // Load rewards
      const { data: rewardsData } = await supabase
        .from("user_rewards")
        .select("*")
        .eq("user_id", userId)
        .single();

      setRewards(rewardsData);

      // Load application status
      const { data: applicationData } = await supabase
        .from("application_stages")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      setApplicationStatus(applicationData);
    } catch (error: any) {
      console.error("Error loading dashboard:", error);
      toast({
        title: "Error",
        description: "Failed to load dashboard data",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (!user || loading) {
    return (
      <div className="min-h-screen bg-background cyber-grid">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
              <p className="text-muted-foreground">Loading dashboard...</p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const currentStage = applicationStatus?.current_stage || 0;
  const applicationProgress = (currentStage / 4) * 100;

  return (
    <div className="min-h-screen bg-background cyber-grid">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <LayoutDashboard className="w-8 h-8 text-primary" />
              <h1 className="text-3xl md:text-4xl font-bold">
                Welcome back, {profile?.display_name || 'Member'}
              </h1>
            </div>
            <p className="text-muted-foreground">
              Here's what's happening with your Genesis account
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Level</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-primary">{rewards?.level || 1}</span>
                  <Trophy className="w-5 h-5 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Points</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-secondary">{rewards?.points || 0}</span>
                  <Zap className="w-5 h-5 text-secondary" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Referrals</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-accent">{rewards?.referral_count || 0}</span>
                  <Users className="w-5 h-5 text-accent" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-primary/10 to-secondary/5 border-primary/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Earned</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    ${rewards?.total_earned || 0}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Application Status & Quick Actions */}
            <div className="lg:col-span-2 space-y-6">
              {/* Application Status */}
              {applicationStatus && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5 text-primary" />
                      Membership Application
                    </CardTitle>
                    <CardDescription>
                      Track your application progress
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">Stage {currentStage} of 4</span>
                      </div>
                      <Progress value={applicationProgress} className="h-2" />
                      
                      <div className="grid grid-cols-4 gap-2 mt-4">
                        {[1, 2, 3, 4].map((stage) => (
                          <div key={stage} className="text-center">
                            <div className={`w-8 h-8 rounded-full mx-auto mb-1 flex items-center justify-center ${
                              stage <= currentStage ? 'bg-primary text-primary-foreground' : 'bg-muted'
                            }`}>
                              {stage < currentStage ? (
                                <CheckCircle2 className="w-4 h-4" />
                              ) : stage === currentStage ? (
                                <Clock className="w-4 h-4" />
                              ) : (
                                <span className="text-xs">{stage}</span>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground">Stage {stage}</p>
                          </div>
                        ))}
                      </div>

                      {applicationStatus.committee_review_status === 'pending' && currentStage === 4 && (
                        <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4 mt-4">
                          <p className="text-sm font-medium text-secondary mb-1">Under Review</p>
                          <p className="text-xs text-muted-foreground">
                            Your application is being reviewed by our committee. 
                            Expected decision by {new Date(applicationStatus.estimated_review_date).toLocaleDateString()}
                          </p>
                        </div>
                      )}

                      {currentStage < 4 && (
                        <Button 
                          onClick={() => navigate("/apply")} 
                          className="w-full mt-4"
                        >
                          Continue Application
                          <ArrowUpRight className="w-4 h-4 ml-2" />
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
                  <CardDescription>Navigate to key platform features</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <Button
                      variant="outline"
                      className="h-24 flex flex-col gap-2"
                      onClick={() => navigate("/wallet")}
                    >
                      <Wallet className="w-6 h-6 text-primary" />
                      <span className="text-sm font-medium">Wallet</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-24 flex flex-col gap-2"
                      onClick={() => navigate("/swap")}
                    >
                      <TrendingUp className="w-6 h-6 text-secondary" />
                      <span className="text-sm font-medium">Swap</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-24 flex flex-col gap-2"
                      onClick={() => navigate("/trade")}
                    >
                      <Zap className="w-6 h-6 text-accent" />
                      <span className="text-sm font-medium">Trade Bots</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-24 flex flex-col gap-2"
                      onClick={() => navigate("/referrals")}
                    >
                      <Users className="w-6 h-6 text-primary" />
                      <span className="text-sm font-medium">Referrals</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Profile & Rewards Overview */}
            <div className="space-y-6">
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
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Email</p>
                    <p className="font-medium text-sm truncate">{user?.email}</p>
                  </div>
                  {profile?.wallet_address && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Wallet</p>
                      <p className="font-mono text-xs truncate">{profile.wallet_address}</p>
                    </div>
                  )}
                  {profile?.x_handle && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">X Handle</p>
                      <p className="font-medium">@{profile.x_handle}</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Rewards Summary */}
              <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-primary" />
                    Rewards Progress
                  </CardTitle>
                  <CardDescription>Level {rewards?.level || 1}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Points to next level</span>
                      <span className="font-medium">{rewards?.points || 0} / {((rewards?.level || 1) * 1000)}</span>
                    </div>
                    <Progress 
                      value={((rewards?.points || 0) / ((rewards?.level || 1) * 1000)) * 100} 
                      className="h-2"
                    />
                  </div>
                  <Button 
                    onClick={() => navigate("/rewards")} 
                    className="w-full"
                    variant="outline"
                  >
                    View All Rewards
                    <ArrowUpRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>

              {/* Referral Link */}
              {rewards?.referral_code && (
                <Card className="bg-gradient-to-br from-accent/5 to-primary/5 border-accent/20">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-accent" />
                      Your Referral Code
                    </CardTitle>
                    <CardDescription>{rewards.referral_count} referrals</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-background/50 rounded-lg p-3 mb-3">
                      <p className="font-mono text-sm text-center font-bold text-primary">
                        {rewards.referral_code}
                      </p>
                    </div>
                    <Button 
                      onClick={() => navigate("/referrals")} 
                      className="w-full"
                      variant="outline"
                    >
                      Manage Referrals
                      <ArrowUpRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
