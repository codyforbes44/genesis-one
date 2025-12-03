import { useState, useEffect } from "react";
import { MemberLayout } from "@/components/layout/MemberLayout";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Wallet as WalletIcon, Send, Users, Coins } from "lucide-react";
import { WalletManager } from "@/components/wallet/WalletManager";
import { MultiSender } from "@/components/wallet/MultiSender";
import { supabase } from "@/integrations/supabase/client";

const Wallet = () => {
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUserId(session.user.id);
      }
    });
  }, []);

  return (
    <MemberLayout title="Wallet" description="Multi-chain asset management">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Hero */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <WalletIcon className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-primary">Multi-Chain Wallet</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Unified Wallet Experience
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Manage assets across multiple chains, batch transactions, and optimize gas
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Send className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Send & Receive</h3>
                <p className="text-xs text-muted-foreground">Fast cross-chain transfers</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <h3 className="font-semibold">Multi-Sender</h3>
                <p className="text-xs text-muted-foreground">Batch send to many addresses</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <Coins className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold">Rent Recovery</h3>
                <p className="text-xs text-muted-foreground">Reclaim SOL from closed accounts</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content */}
        {userId && (
          <Tabs defaultValue="wallet" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="wallet">Wallet</TabsTrigger>
              <TabsTrigger value="multisend">Multi-Sender</TabsTrigger>
            </TabsList>
            
            <TabsContent value="wallet">
              <WalletManager userId={userId} />
            </TabsContent>
            
            <TabsContent value="multisend">
              <MultiSender userId={userId} />
            </TabsContent>
          </Tabs>
        )}
      </div>
    </MemberLayout>
  );
};

export default Wallet;
