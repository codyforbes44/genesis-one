import { useEffect, useState } from "react";
import { useNavigate, Routes, Route } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { LogOut, Home } from "lucide-react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/layout/AdminSidebar";
import { AdminOverview } from "@/pages/admin/AdminOverview";
import { AdminAccessRequests } from "@/components/admin/AdminAccessRequests";
import { AdminApplicationReviews } from "@/components/admin/AdminApplicationReviews";
import { AdminMembers } from "@/components/admin/AdminMembers";
import { AdminBlockchain } from "@/components/admin/AdminBlockchain";
import { AdminAPIKeys } from "@/components/admin/AdminAPIKeys";
import { AdminAnalytics } from "@/components/admin/AdminAnalytics";

const Admin = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    checkAdminAccess();
  }, []);

  const checkAdminAccess = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        toast.error("Please sign in to access admin panel");
        navigate("/auth");
        return;
      }

      setUser(session.user);

      const { data: roles, error } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', session.user.id)
        .eq('role', 'admin')
        .maybeSingle();

      if (error) throw error;

      if (!roles) {
        toast.error("Access denied: Admin privileges required");
        navigate("/");
        return;
      }

      setIsAdmin(true);
    } catch (error: any) {
      console.error('Error checking admin access:', error);
      toast.error("Failed to verify admin access");
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    toast.success("Signed out successfully");
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background cyber-grid flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-primary font-mono">Verifying Access...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) return null;

  return (
    <SidebarProvider>
      <div className="min-h-screen w-full flex bg-background cyber-grid">
        <AdminSidebar />
        
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="h-16 border-b border-primary/20 bg-card/50 backdrop-blur-sm flex items-center justify-between px-6 sticky top-0 z-40">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Genesis One Command Center
                </h1>
                <p className="text-xs text-muted-foreground">
                  Administrative Control Panel
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => navigate("/")}
                className="border-primary/30"
              >
                <Home className="w-4 h-4 mr-2" />
                Portal
              </Button>
              <Button
                variant="outline"
                onClick={handleSignOut}
                className="border-destructive/30 text-destructive hover:bg-destructive/10"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 p-6 overflow-auto">
            <Routes>
              <Route index element={<AdminOverview />} />
              <Route path="requests" element={<AdminAccessRequests />} />
              <Route path="applications" element={<AdminApplicationReviews />} />
              <Route path="members" element={<AdminMembers />} />
              <Route path="blockchain" element={<AdminBlockchain />} />
              <Route path="api-keys" element={<AdminAPIKeys />} />
              <Route path="analytics" element={<AdminAnalytics />} />
              <Route path="network" element={
                <div className="text-center py-12">
                  <p className="text-muted-foreground">Network monitoring coming soon...</p>
                </div>
              } />
              <Route path="settings" element={
                <div className="text-center py-12">
                  <p className="text-muted-foreground">Settings panel coming soon...</p>
                </div>
              } />
            </Routes>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Admin;
