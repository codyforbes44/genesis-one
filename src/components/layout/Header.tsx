import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { WalletConnect } from "@/components/WalletConnect";
import { 
  LogIn, 
  Shield, 
  Menu, 
  X, 
  Sparkles,
  Users,
  FileText,
  Layers,
  Home,
  MessageSquare,
  Rocket,
  ArrowRightLeft,
  Bot,
  TrendingUp,
  Wallet,
  Gift,
  Compass,
  BookOpen,
  LineChart
} from "lucide-react";

interface NavItem {
  path: string;
  label: string;
  icon: any;
  authRequired?: boolean;
}

export const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState<any>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) checkAdminStatus(session.user.id);
    });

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

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setIsAdmin(false);
    navigate("/");
  };

  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/dashboard", label: "Dashboard", icon: Layers, authRequired: true },
    { path: "/comparison", label: "Why Us?", icon: TrendingUp },
    { path: "/apply", label: "Apply", icon: FileText },
    { path: "/community", label: "Community", icon: Users },
    { path: "/referrals", label: "Referrals", icon: Gift, authRequired: true },
    { path: "/membership", label: "Membership", icon: Layers },
    { path: "/rewards", label: "Rewards", icon: Gift, authRequired: true },
    { path: "/wallet", label: "Wallet", icon: Wallet, authRequired: true },
    { path: "/trade", label: "Trade", icon: Bot, authRequired: true },
    { path: "/launchpad", label: "Launchpad", icon: Rocket, authRequired: true },
    { path: "/swap", label: "Swap", icon: ArrowRightLeft },
    { path: "/analyze", label: "Analyze", icon: LineChart },
    { path: "/library", label: "Library", icon: BookOpen },
    { path: "/discover", label: "Discover", icon: Compass },
    { path: "/grok", label: "SuperGrok", icon: Sparkles },
    { path: "/network", label: "Network", icon: MessageSquare },
    { path: "/insights", label: "Insights", icon: TrendingUp },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-primary/20 bg-background/95 backdrop-blur-xl shadow-lg shadow-primary/5">
      <div className="container mx-auto px-3 sm:px-4">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-secondary to-accent flex items-center justify-center shadow-[0_0_20px_rgba(255,215,0,0.3)]">
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-secondary-foreground" />
            </div>
            <div className="hidden sm:block">
              <span className="text-base sm:text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                רֵאשִׁית אֶחָד
              </span>
              <p className="text-xs text-muted-foreground">The First Society</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 overflow-x-auto max-w-3xl">
            {navItems.map((item) => {
              const isDisabled = item.authRequired && !user;
              return (
                <Link
                  key={item.path}
                  to={isDisabled ? "#" : item.path}
                  onClick={(e) => {
                    if (isDisabled) {
                      e.preventDefault();
                      navigate("/auth");
                    }
                  }}
                  className={`px-3 py-2 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 whitespace-nowrap ${
                    isActive(item.path)
                      ? "bg-primary/10 text-primary"
                      : isDisabled
                      ? "text-muted-foreground/50 hover:text-muted-foreground cursor-pointer"
                      : "text-muted-foreground hover:text-foreground hover:bg-primary/5"
                  }`}
                  title={isDisabled ? "Sign in required" : ""}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
            <WalletConnect />
            {!user ? (
              <Button
                onClick={() => navigate("/auth")}
                size="sm"
                className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-[0_0_20px_rgba(200,220,240,0.3)]"
              >
                <LogIn className="w-4 h-4 mr-2" />
                Sign In
              </Button>
            ) : (
              <>
                {isAdmin && (
                  <Button
                    onClick={() => navigate("/admin")}
                    size="sm"
                    className="bg-gradient-to-r from-secondary to-secondary/80 hover:from-secondary/90 hover:to-secondary/70"
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    Admin
                  </Button>
                )}
                <Button
                  onClick={handleSignOut}
                  size="sm"
                  variant="outline"
                  className="border-primary/30 hover:bg-primary/10"
                >
                  Sign Out
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden flex-shrink-0"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-primary/20 animate-fade-in max-h-[calc(100vh-4rem)] overflow-y-auto">
            <nav className="flex flex-col gap-1 mb-4 max-h-[60vh] overflow-y-auto">
              {navItems.map((item) => {
                const isDisabled = item.authRequired && !user;
                return (
                  <Link
                    key={item.path}
                    to={isDisabled ? "#" : item.path}
                    onClick={(e) => {
                      if (isDisabled) {
                        e.preventDefault();
                        navigate("/auth");
                      } else {
                        setMobileMenuOpen(false);
                      }
                    }}
                    className={`px-4 py-2.5 rounded-lg font-medium transition-all flex items-center gap-3 text-sm ${
                      isActive(item.path)
                        ? "bg-secondary/10 text-secondary border border-secondary/20"
                        : isDisabled
                        ? "text-muted-foreground/50 hover:text-muted-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-primary/5"
                    }`}
                  >
                    <item.icon className="w-4 h-4 flex-shrink-0" />
                    <span>{item.label}</span>
                    {isDisabled && (
                      <span className="ml-auto text-xs text-muted-foreground/70">Sign in</span>
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="flex flex-col gap-2 px-4 pt-4 border-t border-primary/20">
              <WalletConnect />
              {!user ? (
                <Button
                  onClick={() => {
                    navigate("/auth");
                    setMobileMenuOpen(false);
                  }}
                  size="sm"
                  className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  Sign In
                </Button>
              ) : (
                <>
                  {isAdmin && (
                    <Button
                      onClick={() => {
                        navigate("/admin");
                        setMobileMenuOpen(false);
                      }}
                      size="sm"
                      className="w-full bg-gradient-to-r from-secondary to-secondary/80 hover:from-secondary/90 hover:to-secondary/70"
                    >
                      <Shield className="w-4 h-4 mr-2" />
                      Admin
                    </Button>
                  )}
                  <Button
                    onClick={() => {
                      handleSignOut();
                      setMobileMenuOpen(false);
                    }}
                    size="sm"
                    variant="outline"
                    className="w-full border-primary/30"
                  >
                    Sign Out
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
