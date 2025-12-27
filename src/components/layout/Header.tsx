import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { WalletConnect } from "@/components/WalletConnect";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { 
  LogIn, 
  Shield, 
  Menu, 
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  primaryNavItems,
  toolsNavItems,
  resourcesNavItems,
  mobileNavCategories,
} from "@/config/navigation";
import type { User } from "@supabase/supabase-js";

export const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState<User | null>(null);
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
          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList className="gap-1">
              {/* Primary Nav Items */}
              {primaryNavItems.map((item) => (
                <NavigationMenuItem key={item.path}>
                  <Link
                    to={item.path}
                    className={cn(
                      "px-3 py-2 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 text-sm",
                      isActive(item.path)
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-primary/5"
                    )}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                </NavigationMenuItem>
              ))}

              {/* Tools Dropdown */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent text-muted-foreground hover:text-foreground hover:bg-primary/5">
                  Tools
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[300px] gap-1 p-2">
                    {toolsNavItems.map((item) => (
                      <li key={item.path}>
                        <NavigationMenuLink asChild>
                          <Link
                            to={item.path}
                            className={cn(
                              "flex items-center gap-3 rounded-lg p-3 transition-all hover:bg-primary/5",
                              isActive(item.path) && "bg-primary/10"
                            )}
                          >
                            <item.icon className="w-5 h-5 text-primary" />
                            <div>
                              <div className="font-medium text-sm">{item.label}</div>
                              {item.description && (
                                <p className="text-xs text-muted-foreground">
                                  {item.description}
                                </p>
                              )}
                            </div>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Resources Dropdown */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent text-muted-foreground hover:text-foreground hover:bg-primary/5">
                  Resources
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[300px] gap-1 p-2">
                    {resourcesNavItems.map((item) => (
                      <li key={item.path}>
                        <NavigationMenuLink asChild>
                          <Link
                            to={item.path}
                            className={cn(
                              "flex items-center gap-3 rounded-lg p-3 transition-all hover:bg-primary/5",
                              isActive(item.path) && "bg-primary/10"
                            )}
                          >
                            <item.icon className="w-5 h-5 text-secondary" />
                            <div>
                              <div className="font-medium text-sm">{item.label}</div>
                              {item.description && (
                                <p className="text-xs text-muted-foreground">
                                  {item.description}
                                </p>
                              )}
                            </div>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Apply Link */}
              <NavigationMenuItem>
                <Link
                  to="/apply"
                  className={cn(
                    "px-3 py-2 rounded-lg font-medium transition-all duration-200 text-sm",
                    isActive("/apply")
                      ? "bg-secondary/10 text-secondary"
                      : "text-secondary hover:bg-secondary/10"
                  )}
                >
                  Apply
                </Link>
              </NavigationMenuItem>

              {/* Member Dashboard Link (auth users only) */}
              {user && (
                <NavigationMenuItem>
                  <Link
                    to="/dashboard"
                    className={cn(
                      "px-3 py-2 rounded-lg font-medium transition-all duration-200 text-sm",
                      isActive("/dashboard")
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-primary/5"
                    )}
                  >
                    Dashboard
                  </Link>
                </NavigationMenuItem>
              )}
            </NavigationMenuList>
          </NavigationMenu>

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

          {/* Mobile Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden flex-shrink-0"
                aria-label="Toggle menu"
              >
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[350px] p-0">
              <SheetHeader className="p-4 border-b border-primary/10">
                <SheetTitle className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-secondary to-accent flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-secondary-foreground" />
                  </div>
                  <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Menu
                  </span>
                </SheetTitle>
              </SheetHeader>

              <div className="flex flex-col h-[calc(100vh-5rem)]">
                <div className="flex-1 overflow-y-auto py-4">
                  <Accordion type="multiple" className="px-4">
                    {mobileNavCategories.map((category) => (
                      <AccordionItem key={category.label} value={category.label}>
                        <AccordionTrigger className="text-sm font-medium text-muted-foreground hover:text-foreground">
                          {category.label}
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="flex flex-col gap-1 py-1">
                            {category.items.map((item) => {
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
                                    setMobileMenuOpen(false);
                                  }}
                                  className={cn(
                                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all",
                                    isActive(item.path)
                                      ? "bg-primary/10 text-primary font-medium"
                                      : isDisabled
                                      ? "text-muted-foreground/50"
                                      : "text-muted-foreground hover:text-foreground hover:bg-primary/5"
                                  )}
                                >
                                  <item.icon className="w-4 h-4 flex-shrink-0" />
                                  <span>{item.label}</span>
                                  {isDisabled && (
                                    <span className="ml-auto text-xs">Sign in</span>
                                  )}
                                  {isActive(item.path) && (
                                    <ChevronRight className="w-4 h-4 ml-auto" />
                                  )}
                                </Link>
                              );
                            })}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>

                {/* Mobile Actions */}
                <div className="p-4 border-t border-primary/10 space-y-2">
                  <WalletConnect />
                  {!user ? (
                    <Button
                      onClick={() => {
                        navigate("/auth");
                        setMobileMenuOpen(false);
                      }}
                      className="w-full bg-gradient-to-r from-primary to-primary/80"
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
                          className="w-full bg-gradient-to-r from-secondary to-secondary/80"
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
                        variant="outline"
                        className="w-full border-primary/30"
                      >
                        Sign Out
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};
