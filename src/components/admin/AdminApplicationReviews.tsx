import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Star, 
  Save,
  User,
  Calendar,
  Eye
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ApplicationDetailsModal } from "./ApplicationDetailsModal";
import type { Tables } from "@/integrations/supabase/types";

type ApplicationStage = Tables<"application_stages">;
type CommitteeReview = Tables<"application_committee_reviews">;

interface ApplicationWithReview extends ApplicationStage {
  committee_review?: CommitteeReview | null;
  access_request?: {
    name: string;
    email: string;
    tier: string;
  } | null;
}

export const AdminApplicationReviews = () => {
  const [applications, setApplications] = useState<ApplicationWithReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedApp, setSelectedApp] = useState<ApplicationWithReview | null>(null);
  const [reviewNotes, setReviewNotes] = useState("");
  const [internalScore, setInternalScore] = useState<number | "">("");
  const [saving, setSaving] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [detailsApp, setDetailsApp] = useState<ApplicationWithReview | null>(null);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      // Fetch application stages with access request info
      const { data: stages, error: stagesError } = await supabase
        .from("application_stages")
        .select(`
          *,
          access_request:access_requests(name, email, tier)
        `)
        .order("created_at", { ascending: false });

      if (stagesError) throw stagesError;

      // Fetch committee reviews separately
      const { data: reviews, error: reviewsError } = await supabase
        .from("application_committee_reviews")
        .select("*");

      if (reviewsError) throw reviewsError;

      // Merge reviews with stages
      const applicationsWithReviews: ApplicationWithReview[] = (stages || []).map((stage) => ({
        ...stage,
        committee_review: reviews?.find((r) => r.application_stage_id === stage.id) || null,
      }));

      setApplications(applicationsWithReviews);
    } catch (error) {
      toast.error("Failed to fetch applications");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const openReviewDialog = (app: ApplicationWithReview) => {
    setSelectedApp(app);
    setReviewNotes(app.committee_review?.committee_notes || "");
    setInternalScore(app.committee_review?.internal_score ?? "");
    setDialogOpen(true);
  };

  const saveReview = async () => {
    if (!selectedApp) return;

    setSaving(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      const reviewData = {
        application_stage_id: selectedApp.id,
        committee_notes: reviewNotes || null,
        internal_score: internalScore === "" ? null : Number(internalScore),
        reviewed_by: session?.user.id,
        reviewed_at: new Date().toISOString(),
      };

      if (selectedApp.committee_review) {
        // Update existing review
        const { error } = await supabase
          .from("application_committee_reviews")
          .update(reviewData)
          .eq("id", selectedApp.committee_review.id);

        if (error) throw error;
      } else {
        // Create new review
        const { error } = await supabase
          .from("application_committee_reviews")
          .insert(reviewData);

        if (error) throw error;
      }

      // Log admin action
      await supabase.from("admin_actions").insert({
        admin_user_id: session?.user.id ?? "",
        action_type: "application_review",
        details: { 
          application_id: selectedApp.id,
          score: internalScore === "" ? null : Number(internalScore),
        },
      });

      toast.success("Review saved successfully");
      setDialogOpen(false);
      fetchApplications();
    } catch (error) {
      toast.error("Failed to save review");
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  const updateApplicationStatus = async (appId: string, status: string) => {
    try {
      const { error } = await supabase
        .from("application_stages")
        .update({ committee_review_status: status })
        .eq("id", appId);

      if (error) throw error;

      toast.success(`Application ${status}`);
      fetchApplications();
    } catch (error) {
      toast.error("Failed to update status");
      console.error(error);
    }
  };

  const getStatusBadge = (status: string | null) => {
    const variants: Record<string, { variant: "outline" | "default" | "destructive"; icon: typeof Clock; color: string }> = {
      pending: { variant: "outline", icon: Clock, color: "text-secondary" },
      approved: { variant: "default", icon: CheckCircle, color: "text-primary" },
      rejected: { variant: "destructive", icon: XCircle, color: "text-destructive" },
    };

    const config = variants[status || "pending"] || variants.pending;
    const Icon = config.icon;

    return (
      <Badge variant={config.variant} className="gap-1">
        <Icon className={`w-3 h-3 ${config.color}`} />
        {(status || "pending").toUpperCase()}
      </Badge>
    );
  };

  const getProgressPercentage = (app: ApplicationStage) => {
    const stages = [app.stage_1_completed, app.stage_2_completed, app.stage_3_completed, app.stage_4_completed];
    return Math.round((stages.filter(Boolean).length / 4) * 100);
  };

  if (loading) {
    return <div className="text-center py-8 text-muted-foreground">Loading applications...</div>;
  }

  return (
    <div className="space-y-4">
      <Card className="border-primary/20 bg-card/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            Application Reviews ({applications.length})
          </CardTitle>
        </CardHeader>
      </Card>

      {applications.length === 0 ? (
        <Card className="border-primary/20">
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No applications to review</p>
          </CardContent>
        </Card>
      ) : (
        applications.map((app) => (
          <Card key={app.id} className="border-primary/20 bg-card/50 backdrop-blur-sm">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <User className="w-4 h-4 text-primary" />
                    <span className="font-semibold">
                      {app.access_request?.name || "Unknown Applicant"}
                    </span>
                    {getStatusBadge(app.committee_review_status)}
                    {app.access_request?.tier && (
                      <Badge variant="outline">{app.access_request.tier}</Badge>
                    )}
                  </div>

                  {app.access_request?.email && (
                    <p className="text-sm text-muted-foreground">{app.access_request.email}</p>
                  )}

                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {new Date(app.created_at).toLocaleDateString()}
                    </div>
                    <span className="text-muted-foreground">
                      Progress: {getProgressPercentage(app)}%
                    </span>
                    {app.committee_review?.internal_score !== null && app.committee_review?.internal_score !== undefined && (
                      <div className="flex items-center gap-1 text-accent">
                        <Star className="w-4 h-4" />
                        Score: {app.committee_review.internal_score}/100
                      </div>
                    )}
                  </div>

                  {app.committee_review?.committee_notes && (
                    <p className="text-sm text-muted-foreground bg-muted/30 p-2 rounded mt-2">
                      <span className="font-medium">Notes: </span>
                      {app.committee_review.committee_notes.slice(0, 100)}
                      {app.committee_review.committee_notes.length > 100 && "..."}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setDetailsApp(app);
                      setDetailsOpen(true);
                    }}
                    className="border-accent/30"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Details
                  </Button>

                  <Dialog open={dialogOpen && selectedApp?.id === app.id} onOpenChange={setDialogOpen}>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openReviewDialog(app)}
                        className="border-primary/30"
                      >
                        <FileText className="w-4 h-4 mr-2" />
                        Review
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-lg">
                      <DialogHeader>
                        <DialogTitle>Committee Review</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="score">Internal Score (0-100)</Label>
                          <Input
                            id="score"
                            type="number"
                            min={0}
                            max={100}
                            value={internalScore}
                            onChange={(e) => setInternalScore(e.target.value === "" ? "" : Number(e.target.value))}
                            placeholder="Enter score..."
                            className="border-primary/20"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="notes">Committee Notes</Label>
                          <Textarea
                            id="notes"
                            value={reviewNotes}
                            onChange={(e) => setReviewNotes(e.target.value)}
                            placeholder="Enter review notes..."
                            className="min-h-32 border-primary/20"
                          />
                        </div>
                        <Button onClick={saveReview} disabled={saving} className="w-full">
                          <Save className="w-4 h-4 mr-2" />
                          {saving ? "Saving..." : "Save Review"}
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>

                  {app.committee_review_status === "pending" && app.stage_4_completed && (
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => updateApplicationStatus(app.id, "approved")}
                        className="bg-primary hover:bg-primary/90"
                      >
                        <CheckCircle className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => updateApplicationStatus(app.id, "rejected")}
                      >
                        <XCircle className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))
      )}

      <ApplicationDetailsModal
        application={detailsApp}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
      />
    </div>
  );
};
