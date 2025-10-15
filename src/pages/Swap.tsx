import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { ArrowRightLeft, TrendingUp, DollarSign } from "lucide-react";
import { SwapInterface } from "@/components/swap/SwapInterface";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";

const Swap = () => {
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
              <ArrowRightLeft className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-primary">Token Swaps</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Best Rates Guaranteed
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Swap tokens across multiple chains with aggregated liquidity, minimal slippage, and instant execution
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">$2.4B</p>
                  <p className="text-sm text-muted-foreground">24h Volume</p>
                </div>
              </div>
            </Card>
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <ArrowRightLeft className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">847K</p>
                  <p className="text-sm text-muted-foreground">Swaps Today</p>
                </div>
              </div>
            </Card>
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold">0.3%</p>
                  <p className="text-sm text-muted-foreground">Avg Fee</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Swap Interface */}
          <div className="max-w-2xl mx-auto">
            <SwapInterface userId={user.id} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Swap;
