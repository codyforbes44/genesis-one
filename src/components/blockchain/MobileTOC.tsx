import { useState } from "react";
import { List, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

interface TOCItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface MobileTOCProps {
  items: TOCItem[];
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function MobileTOC({ items, activeSection, onNavigate }: MobileTOCProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavigate = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <div className="lg:hidden fixed bottom-20 left-4 z-40">
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button
            size="icon"
            className="h-12 w-12 rounded-full shadow-lg bg-card border border-border hover:bg-card/80"
            aria-label="Open table of contents"
          >
            <List className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-80 bg-background">
          <SheetHeader>
            <SheetTitle className="text-sm uppercase tracking-wider text-muted-foreground">
              Contents
            </SheetTitle>
          </SheetHeader>
          <nav className="mt-6" aria-label="Table of contents">
            <ul className="space-y-2">
              {items.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => handleNavigate(item.id)}
                      className={`flex items-center gap-3 text-sm w-full text-left py-2 px-3 rounded-lg transition-colors ${
                        isActive
                          ? "bg-primary/10 text-primary border-l-2 border-primary"
                          : "text-muted-foreground hover:text-foreground hover:bg-card/50"
                      }`}
                      aria-current={isActive ? "location" : undefined}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}
