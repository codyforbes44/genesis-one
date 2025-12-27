import { MemberLayout } from "@/components/layout/MemberLayout";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Wallet as WalletIcon, Send, Users, Coins } from "lucide-react";
import { WalletManager } from "@/components/wallet/WalletManager";
import { MultiSender } from "@/components/wallet/MultiSender";
import { StatsGridSkeleton, CardSkeleton } from "@/components/ui/loading-skeleton";
import { InlineError } from "@/components/ErrorBoundary";
import { useLoadingAnnounce } from "@/hooks/useAccessibility";
import { useSession } from "@/hooks/useSession";
import { PageHero } from "@/components/layout/PageHero";

const Wallet = () => {
  const { userId, loading, error, retry } = useSession();

  useLoadingAnnounce(loading, "Wallet loaded");

  if (error) {
    return (
      <MemberLayout title="Wallet" description="Multi-chain asset management">
        <div className="max-w-7xl mx-auto">
          <InlineError message={error.message} onRetry={retry} />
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
        <PageHero
          icon={WalletIcon}
          badgeText="Multi-Chain Wallet"
          title="Unified Wallet Experience"
          description="Manage assets across multiple chains, batch transactions, and optimize gas"
        />

        {/* Features */}
        {loading ? (
          <StatsGridSkeleton count={3} columns={3} />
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
