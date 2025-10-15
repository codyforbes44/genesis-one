import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Wallet as WalletIcon, Send, Users, Coins } from "lucide-react";
import { WalletManager } from "@/components/wallet/WalletManager";
import { MultiSender } from "@/components/wallet/MultiSender";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";

const Wallet = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/auth");
      } else {
        setUser(session.user);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        navigate("/auth");
      } else {
        setUser(session.user);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background cyber-grid">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <WalletIcon className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-primary">Multi-Chain Wallet</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Unified Wallet Experience
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Manage assets across multiple chains, batch transactions, and optimize gas with SOL rent recovery
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Send className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Send & Receive</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Fast cross-chain transfers with minimal fees
              </p>
            </Card>
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Users className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-semibold text-lg">Multi-Sender</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Batch send tokens to multiple addresses at once
              </p>
            </Card>
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Coins className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-lg">Rent Recovery</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Reclaim SOL from closed accounts automatically
              </p>
            </Card>
          </div>

          {/* Main Content */}
          <Tabs defaultValue="wallet" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="wallet">Wallet</TabsTrigger>
              <TabsTrigger value="multisend">Multi-Sender</TabsTrigger>
            </TabsList>
            
            <TabsContent value="wallet">
              <WalletManager userId={user.id} />
            </TabsContent>
            
            <TabsContent value="multisend">
              <MultiSender userId={user.id} />
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Wallet;
