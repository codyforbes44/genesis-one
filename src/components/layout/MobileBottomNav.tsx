import { Link, useLocation } from "react-router-dom";
import { Home, Layers, Wallet, Sparkles, LineChart, Menu } from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { mobileNavCategories } from "@/config/navigation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const MobileBottomNav = () => {
  const location = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsAuthenticated(!!session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(!!session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Dynamic nav items based on auth state
  const navItems = isAuthenticated
    ? [
        { path: "/", label: "Home", icon: Home },
        { path: "/dashboard", label: "Dashboard", icon: Layers },
        { path: "/analyze", label: "Analyze", icon: LineChart },
        { path: "/grok", label: "Grok", icon: Sparkles },
      ]
    : [
        { path: "/", label: "Home", icon: Home },
        { path: "/analyze", label: "Analyze", icon: LineChart },
        { path: "/grok", label: "Grok", icon: Sparkles },
        { path: "/wallet", label: "Wallet", icon: Wallet },
      ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-background/95 backdrop-blur-xl border-t border-border safe-area-bottom">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all min-w-[60px]",
              isActive(item.path)
                ? "text-primary bg-primary/10"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            )}
          >
            <item.icon className={cn("w-5 h-5", isActive(item.path) && "text-primary")} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </Link>
        ))}

        {/* More Menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <button
              className={cn(
                "flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all min-w-[60px]",
                "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              )}
            >
              <Menu className="w-5 h-5" />
              <span className="text-[10px] font-medium">More</span>
            </button>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[75vh] rounded-t-3xl">
            <div className="pt-4 pb-8 overflow-y-auto h-full">
              <div className="w-12 h-1 bg-muted rounded-full mx-auto mb-6" />
              <h3 className="text-lg font-semibold mb-4 px-2">Navigation</h3>
              
              <Accordion type="single" collapsible className="w-full" defaultValue="Main">
                {mobileNavCategories.map((category) => (
                  <AccordionItem key={category.label} value={category.label}>
                    <AccordionTrigger className="text-sm font-medium px-2">
                      {category.label}
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="grid grid-cols-3 gap-2 p-2">
                        {category.items
                          .filter(item => !item.authRequired || isAuthenticated)
                          .map((item) => (
                            <Link
                              key={item.path}
                              to={item.path}
                              onClick={() => setIsOpen(false)}
                              className={cn(
                                "flex flex-col items-center gap-2 p-3 rounded-xl transition-all",
                                isActive(item.path)
                                  ? "bg-primary/10 text-primary"
                                  : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground"
                              )}
                            >
                              <item.icon className="w-5 h-5" />
                              <span className="text-xs font-medium text-center">{item.label}</span>
                            </Link>
                          ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
};

export default MobileBottomNav;
