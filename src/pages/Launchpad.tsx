import { useState, useEffect } from "react";
import { MemberLayout } from "@/components/layout/MemberLayout";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Rocket, TrendingUp, Users, Zap } from "lucide-react";
import { LaunchpadForm } from "@/components/launchpad/LaunchpadForm";
import { LaunchList } from "@/components/launchpad/LaunchList";
import { supabase } from "@/integrations/supabase/client";

const Launchpad = () => {
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUserId(session.user.id);
      }
    });
  }, []);

  return (
    <MemberLayout title="Launchpad" description="Deploy tokens across chains">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Hero */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <Rocket className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-primary">Token Launchpad</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Launch Your Token
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Deploy tokens with instant liquidity, fair launch, and advanced security
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xl font-bold">1,247</p>
                <p className="text-xs text-muted-foreground">Tokens Launched</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <p className="text-xl font-bold">45.2K</p>
                <p className="text-xs text-muted-foreground">Active Traders</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <Zap className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-xl font-bold">$127M</p>
                <p className="text-xs text-muted-foreground">Total Liquidity</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content */}
        {userId && (
          <Tabs defaultValue="explore" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="explore">Explore Launches</TabsTrigger>
              <TabsTrigger value="create">Create Launch</TabsTrigger>
            </TabsList>
            
            <TabsContent value="explore">
              <LaunchList />
            </TabsContent>
            
            <TabsContent value="create">
              <LaunchpadForm userId={userId} />
            </TabsContent>
          </Tabs>
        )}
      </div>
    </MemberLayout>
  );
};

export default Launchpad;
