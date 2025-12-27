import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { CheckCircle, XCircle, Clock, Mail, User, Briefcase } from "lucide-react";
import type { Tables, Enums } from "@/integrations/supabase/types";

type AccessRequest = Tables<"access_requests">;
type MembershipStatus = Enums<"membership_status">;

interface StatusBadgeConfig {
  variant: "outline" | "default" | "destructive";
  icon: typeof Clock | typeof CheckCircle | typeof XCircle;
  color: string;
}

export const AdminAccessRequests = () => {
  const [requests, setRequests] = useState<AccessRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const { data, error } = await supabase
        .from('access_requests')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setRequests(data || []);
    } catch (error) {
      toast.error("Failed to fetch requests");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const updateRequestStatus = async (id: string, status: MembershipStatus) => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      const { error } = await supabase
        .from('access_requests')
        .update({
          status,
          reviewed_by: session?.user.id,
          reviewed_at: new Date().toISOString(),
        })
        .eq('id', id);

      if (error) throw error;

      // Log admin action
      await supabase.from('admin_actions').insert({
        admin_user_id: session?.user.id ?? '',
        action_type: 'access_request_review',
        details: { request_id: id, status }
      });

      toast.success(`Request ${status}`);
      fetchRequests();
    } catch (error) {
      toast.error("Failed to update request");
      console.error(error);
    }
  };

  const getStatusBadge = (status: MembershipStatus) => {
    const variants: Record<MembershipStatus, StatusBadgeConfig> = {
      pending: { variant: "outline", icon: Clock, color: "text-secondary" },
      approved: { variant: "default", icon: CheckCircle, color: "text-primary" },
      rejected: { variant: "destructive", icon: XCircle, color: "text-destructive" },
      suspended: { variant: "destructive", icon: XCircle, color: "text-destructive" },
    };

    const config = variants[status] || variants.pending;
    const Icon = config.icon;

    return (
      <Badge variant={config.variant} className="gap-1">
        <Icon className={`w-3 h-3 ${config.color}`} />
        {status.toUpperCase()}
      </Badge>
    );
  };

  if (loading) {
    return <div className="text-center py-8 text-muted-foreground">Loading requests...</div>;
  }

  return (
    <div className="space-y-4">
      {requests.length === 0 ? (
        <Card className="border-primary/20">
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No access requests yet</p>
          </CardContent>
        </Card>
      ) : (
        requests.map((request) => (
          <Card key={request.id} className="border-primary/20 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <User className="w-5 h-5 text-primary" />
                    {request.name}
                  </CardTitle>
                  <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      {request.email}
                    </div>
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4" />
                      {request.expertise}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  {getStatusBadge(request.status)}
                  <Badge variant="outline" className="text-xs">
                    {request.tier}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium mb-1">Message:</p>
                  <p className="text-sm text-muted-foreground">{request.message}</p>
                </div>

                <div className="text-xs text-muted-foreground">
                  Submitted: {new Date(request.created_at).toLocaleString()}
                </div>

                {request.status === 'pending' && (
                  <div className="flex gap-2 pt-2">
                    <Button
                      onClick={() => updateRequestStatus(request.id, 'approved')}
                      className="flex-1 bg-primary hover:bg-primary/90"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Approve
                    </Button>
                    <Button
                      onClick={() => updateRequestStatus(request.id, 'rejected')}
                      variant="destructive"
                      className="flex-1"
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Reject
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
};
