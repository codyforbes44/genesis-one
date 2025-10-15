import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Compass, Zap, Shield, TrendingUp } from "lucide-react";
import { AppBrowser } from "@/components/discover/AppBrowser";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";

const Discover = () => {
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
              <Compass className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-primary">App Discovery</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Explore Web3 Apps
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Connect to verified third-party applications with secure wallet integration and permission management
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Verified Apps</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                All apps are audited and verified for security
              </p>
            </Card>
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-semibold text-lg">One-Click Connect</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Seamless wallet connection across all apps
              </p>
            </Card>
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-lg">Trending Apps</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Discover the most popular dApps in Web3
              </p>
            </Card>
          </div>

          {/* App Browser */}
          <AppBrowser userId={user.id} />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Discover;
