import { useState, useEffect, useCallback } from "react";
import { MemberLayout } from "@/components/layout/MemberLayout";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Wallet as WalletIcon, Send, Users, Coins } from "lucide-react";
import { WalletManager } from "@/components/wallet/WalletManager";
import { MultiSender } from "@/components/wallet/MultiSender";
import { supabase } from "@/integrations/supabase/client";
import { StatsGridSkeleton, CardSkeleton } from "@/components/ui/loading-skeleton";
import { InlineError } from "@/components/ErrorBoundary";
import { useLoadingAnnounce } from "@/hooks/useAccessibility";

const Wallet = () => {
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

  useLoadingAnnounce(loading, "Wallet loaded");

  if (error) {
    return (
      <MemberLayout title="Wallet" description="Multi-chain asset management">
        <div className="max-w-7xl mx-auto">
          <InlineError message={error.message} onRetry={loadUser} />
        </div>
      </MemberLayout>
    );
  }

  return (
    <MemberLayout title="Wallet" description="Multi-chain asset management">
      <main 
        className="max-w-7xl mx-auto space-y-6"
        role="main"
        aria-label="Wallet management"
      >
        {/* Hero */}
        <header className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <WalletIcon className="w-5 h-5 text-primary" aria-hidden="true" />
            <span className="text-sm font-medium text-primary">Multi-Chain Wallet</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Unified Wallet Experience
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Manage assets across multiple chains, batch transactions, and optimize gas
          </p>
        </header>

        {/* Features */}
        {loading ? (
          <StatsGridSkeleton count={3} />
        ) : (
          <section 
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
            aria-label="Wallet features"
          >
            <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Send className="w-5 h-5 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-semibold">Send & Receive</h2>
                  <p className="text-xs text-muted-foreground">Fast cross-chain transfers</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Users className="w-5 h-5 text-secondary" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-semibold">Multi-Sender</h2>
                  <p className="text-xs text-muted-foreground">Batch send to many addresses</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Coins className="w-5 h-5 text-accent" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-semibold">Rent Recovery</h2>
                  <p className="text-xs text-muted-foreground">Reclaim SOL from closed accounts</p>
                </div>
              </div>
            </Card>
          </section>
        )}

        {/* Main Content */}
        {loading ? (
          <div className="space-y-4">
            <div className="h-10 bg-muted rounded animate-pulse" />
            <CardSkeleton className="h-64" />
          </div>
        ) : userId ? (
          <Tabs defaultValue="wallet" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="wallet">Wallet</TabsTrigger>
              <TabsTrigger value="multisend">Multi-Sender</TabsTrigger>
            </TabsList>
            
            <TabsContent value="wallet" role="tabpanel" aria-label="Wallet management">
              <WalletManager userId={userId} />
            </TabsContent>
            
            <TabsContent value="multisend" role="tabpanel" aria-label="Multi-sender tool">
              <MultiSender userId={userId} />
            </TabsContent>
          </Tabs>
        ) : (
          <Card className="p-12 text-center bg-card/50 backdrop-blur-sm border-primary/20">
            <p className="text-muted-foreground">Please sign in to access your wallet</p>
          </Card>
        )}
      </main>
    </MemberLayout>
  );
};

export default Wallet;
