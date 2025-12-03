import { useState, useEffect } from "react";
import { MemberLayout } from "@/components/layout/MemberLayout";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bot, TrendingUp, Zap, Activity } from "lucide-react";
import { BotManager } from "@/components/trade/BotManager";
import { BotCreator } from "@/components/trade/BotCreator";
import { supabase } from "@/integrations/supabase/client";

const Trade = () => {
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUserId(session.user.id);
      }
    });
  }, []);

  return (
    <MemberLayout title="Trade Bots" description="AI-powered automated trading">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Hero */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <Bot className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-primary">AI Trading Bots</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Automated Trading
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Deploy AI-powered trading bots with advanced strategies and 24/7 execution
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Bot className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xl font-bold">1,847</p>
                <p className="text-xs text-muted-foreground">Active Bots</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <p className="text-xl font-bold">67.3%</p>
                <p className="text-xs text-muted-foreground">Avg Success</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <Zap className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-xl font-bold">24/7</p>
                <p className="text-xs text-muted-foreground">Monitoring</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Activity className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xl font-bold">34.7K</p>
                <p className="text-xs text-muted-foreground">Trades Today</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content */}
        {userId && (
          <Tabs defaultValue="bots" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="bots">My Bots</TabsTrigger>
              <TabsTrigger value="create">Create Bot</TabsTrigger>
            </TabsList>
            
            <TabsContent value="bots">
              <BotManager userId={userId} />
            </TabsContent>
            
            <TabsContent value="create">
              <BotCreator userId={userId} />
            </TabsContent>
          </Tabs>
        )}
      </div>
    </MemberLayout>
  );
};

export default Trade;
