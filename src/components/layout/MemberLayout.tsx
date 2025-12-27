import { ReactNode } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { MemberSidebar } from "./MemberSidebar";
import { MemberHeader } from "./MemberHeader";
import { Footer } from "@/components/Footer";
import { useIsMobile } from "@/hooks/use-mobile";
import { useSession } from "@/hooks/useSession";

interface MemberLayoutProps {
  children: ReactNode;
  title?: string;
  description?: string;
}

export const MemberLayout = ({ children, title, description }: MemberLayoutProps) => {
  const isMobile = useIsMobile();
  const { user, loading } = useSession({ redirectOnUnauthenticated: "/auth" });

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <SidebarProvider defaultOpen={!isMobile}>
      <div className="min-h-screen flex w-full bg-background">
        <MemberSidebar />
        <div className="flex-1 flex flex-col min-h-screen">
          <MemberHeader user={user} title={title} description={description} />
          <main className="flex-1 p-4 md:p-6 overflow-auto">
            {children}
          </main>
          <Footer />
        </div>
      </div>
    </SidebarProvider>
  );
};
