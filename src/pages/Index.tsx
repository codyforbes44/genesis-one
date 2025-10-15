import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { ParticleField } from "@/components/ParticleField";
import { HeroSection } from "@/components/HeroSection";
import { ManifestoSection } from "@/components/ManifestoSection";
import { NetworkStatus } from "@/components/NetworkStatus";
import { MembershipTiers } from "@/components/MembershipTiers";
import { AccessForm } from "@/components/AccessForm";
import { SuperGrokChat } from "@/components/SuperGrokChat";
import { WalletConnect } from "@/components/WalletConnect";
import { Footer } from "@/components/Footer";
import { LogIn, Shield } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Check current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        checkAdminStatus(session.user.id);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        checkAdminStatus(session.user.id);
      } else {
        setIsAdmin(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const checkAdminStatus = async (userId: string) => {
    const { data } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', userId)
      .eq('role', 'admin')
      .maybeSingle();
    
    setIsAdmin(!!data);
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <ParticleField />
      
      {/* Navigation */}
      <div className="fixed top-4 right-4 z-50 flex gap-2">
        <WalletConnect />
        {!user ? (
          <Button
            onClick={() => navigate("/auth")}
            className="bg-primary hover:bg-primary/90"
          >
            <LogIn className="w-4 h-4 mr-2" />
            Sign In
          </Button>
        ) : (
          <>
            {isAdmin && (
              <Button
                onClick={() => navigate("/admin")}
                className="bg-secondary hover:bg-secondary/90"
              >
                <Shield className="w-4 h-4 mr-2" />
                Admin
              </Button>
            )}
            <Button
              onClick={async () => {
                await supabase.auth.signOut();
                setUser(null);
                setIsAdmin(false);
              }}
              variant="outline"
              className="border-primary/30"
            >
              Sign Out
            </Button>
          </>
        )}
      </div>

      <HeroSection />
      <NetworkStatus />
      <ManifestoSection />
      <MembershipTiers />
      
      {/* SuperGrok Section */}
      <section className="py-32 relative">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Consult SuperGrok
            </h2>
            <p className="text-xl text-muted-foreground">
              AI-powered insights from the cryptographic frontier
            </p>
          </div>
          <SuperGrokChat />
        </div>
      </section>

      <AccessForm />
      <Footer />
    </div>
  );
};

export default Index;
