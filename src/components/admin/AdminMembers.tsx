import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { User, Wallet, Calendar, Shield } from "lucide-react";

export const AdminMembers = () => {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select(`
          *,
          user_roles(role)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setMembers(data || []);
    } catch (error: any) {
      toast.error("Failed to fetch members");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const updateMemberRole = async (userId: string, newRole: string) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();

      // Delete existing roles for user
      await supabase
        .from('user_roles')
        .delete()
        .eq('user_id', userId);

      // Insert new role
      const { error } = await supabase
        .from('user_roles')
        .insert({ user_id: userId, role: newRole as any });

      if (error) throw error;

      // Log admin action
      await supabase.from('admin_actions').insert({
        admin_user_id: session?.user.id,
        action_type: 'role_change',
        target_user_id: userId,
        details: { new_role: newRole }
      });

      toast.success("Member role updated");
      fetchMembers();
    } catch (error: any) {
      toast.error("Failed to update role");
      console.error(error);
    }
  };

  const getRoleBadgeColor = (role: string) => {
    const colors: Record<string, string> = {
      admin: "bg-destructive text-destructive-foreground",
      architect: "bg-accent text-accent-foreground",
      pioneer: "bg-secondary text-secondary-foreground",
      initiate: "bg-primary/20 text-primary",
    };
    return colors[role] || colors.initiate;
  };

  if (loading) {
    return <div className="text-center py-8 text-muted-foreground">Loading members...</div>;
  }

  return (
    <div className="space-y-4">
      <Card className="border-primary/20 bg-card/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            Total Members: {members.length}
          </CardTitle>
        </CardHeader>
      </Card>

      {members.map((member) => (
        <Card key={member.id} className="border-primary/20 bg-card/50 backdrop-blur-sm">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  <span className="font-semibold">{member.display_name || 'Anonymous'}</span>
                  {member.user_roles?.[0] && (
                    <Badge className={getRoleBadgeColor(member.user_roles[0].role)}>
                      {member.user_roles[0].role.toUpperCase()}
                    </Badge>
                  )}
                </div>

                {member.wallet_address && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Wallet className="w-4 h-4" />
                    <span className="font-mono">{member.wallet_address}</span>
                  </div>
                )}

                {member.x_handle && (
                  <div className="text-sm text-muted-foreground">
                    𝕏 @{member.x_handle}
                  </div>
                )}

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  Joined: {new Date(member.created_at).toLocaleDateString()}
                </div>
              </div>

              <div className="w-48">
                <Select
                  defaultValue={member.user_roles?.[0]?.role || 'initiate'}
                  onValueChange={(value) => updateMemberRole(member.user_id, value)}
                >
                  <SelectTrigger className="border-primary/20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="initiate">Initiate</SelectItem>
                    <SelectItem value="pioneer">Pioneer</SelectItem>
                    <SelectItem value="architect">Architect</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
