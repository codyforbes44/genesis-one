import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  User,
  Mail,
  Calendar,
  FileText,
  Video,
  Download,
  ExternalLink,
  CheckCircle,
  XCircle,
  Clock,
  Briefcase,
} from "lucide-react";
import type { Tables, Json } from "@/integrations/supabase/types";

type ApplicationStage = Tables<"application_stages">;
type AccessRequest = Tables<"access_requests">;

interface PortfolioDocument {
  name: string;
  url: string;
  type?: string;
  uploadedAt?: string;
}

interface ApplicationDetailsModalProps {
  application: ApplicationStage | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ApplicationDetailsModal = ({
  application,
  open,
  onOpenChange,
}: ApplicationDetailsModalProps) => {
  const [accessRequest, setAccessRequest] = useState<AccessRequest | null>(null);
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  useEffect(() => {
    if (open && application) {
      fetchDetails();
    }
  }, [open, application]);

  const fetchDetails = async () => {
    if (!application) return;
    
    setLoading(true);
    try {
      // Fetch full access request details
      if (application.access_request_id) {
        const { data, error } = await supabase
          .from("access_requests")
          .select("*")
          .eq("id", application.access_request_id)
          .maybeSingle();

        if (!error && data) {
          setAccessRequest(data);
        }
      }

      // Generate signed URL for video intro if exists
      if (application.video_intro_url) {
        const { data } = await supabase.storage
          .from("video-intros")
          .createSignedUrl(application.video_intro_url, 3600);
        
        if (data?.signedUrl) {
          setVideoUrl(data.signedUrl);
        }
      } else {
        setVideoUrl(null);
      }
    } catch (error) {
      console.error("Error fetching application details:", error);
    } finally {
      setLoading(false);
    }
  };

  const getDocumentUrl = async (path: string) => {
    const { data } = await supabase.storage
      .from("application-documents")
      .createSignedUrl(path, 3600);
    
    if (data?.signedUrl) {
      window.open(data.signedUrl, "_blank");
    }
  };

  const parsePortfolioDocuments = (docs: Json | null): PortfolioDocument[] => {
    if (!docs) return [];
    if (Array.isArray(docs)) {
      return docs.map((doc) => {
        if (typeof doc === "object" && doc !== null) {
          return {
            name: (doc as Record<string, unknown>).name as string || "Document",
            url: (doc as Record<string, unknown>).url as string || "",
            type: (doc as Record<string, unknown>).type as string | undefined,
            uploadedAt: (doc as Record<string, unknown>).uploadedAt as string | undefined,
          };
        }
        return { name: "Document", url: String(doc) };
      });
    }
    return [];
  };

  const getStageStatus = (completed: boolean) => {
    return completed ? (
      <CheckCircle className="w-4 h-4 text-primary" />
    ) : (
      <Clock className="w-4 h-4 text-muted-foreground" />
    );
  };

  if (!application) return null;

  const documents = parsePortfolioDocuments(application.portfolio_documents);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <User className="w-5 h-5 text-primary" />
            Application Details
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="max-h-[70vh] pr-4">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <div className="space-y-6">
              {/* Applicant Info */}
              <section className="space-y-3">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  Applicant Information
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-2 text-sm">
                    <User className="w-4 h-4 text-primary" />
                    <span className="font-medium">{accessRequest?.name || "Unknown"}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <span>{accessRequest?.email || "No email"}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Briefcase className="w-4 h-4 text-muted-foreground" />
                    <span>{accessRequest?.expertise || "Not specified"}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span>Applied: {new Date(application.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
                {accessRequest?.tier && (
                  <Badge variant="outline" className="mt-2">
                    {accessRequest.tier} Tier
                  </Badge>
                )}
                {accessRequest?.message && (
                  <div className="mt-3 p-3 bg-muted/30 rounded-lg">
                    <p className="text-sm font-medium mb-1">Application Message:</p>
                    <p className="text-sm text-muted-foreground">{accessRequest.message}</p>
                  </div>
                )}
              </section>

              <Separator />

              {/* Application Progress */}
              <section className="space-y-3">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  Application Progress
                </h3>
                <div className="grid gap-2">
                  <div className="flex items-center justify-between p-2 bg-muted/20 rounded">
                    <span className="text-sm">Stage 1: Basic Information</span>
                    {getStageStatus(application.stage_1_completed)}
                  </div>
                  <div className="flex items-center justify-between p-2 bg-muted/20 rounded">
                    <span className="text-sm">Stage 2: Portfolio Documents</span>
                    {getStageStatus(application.stage_2_completed)}
                  </div>
                  <div className="flex items-center justify-between p-2 bg-muted/20 rounded">
                    <span className="text-sm">Stage 3: Video Introduction</span>
                    {getStageStatus(application.stage_3_completed)}
                  </div>
                  <div className="flex items-center justify-between p-2 bg-muted/20 rounded">
                    <span className="text-sm">Stage 4: Final Submission</span>
                    {getStageStatus(application.stage_4_completed)}
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-sm text-muted-foreground">Review Status:</span>
                  <Badge variant={
                    application.committee_review_status === "approved" ? "default" :
                    application.committee_review_status === "rejected" ? "destructive" : "outline"
                  }>
                    {(application.committee_review_status || "pending").toUpperCase()}
                  </Badge>
                </div>
              </section>

              <Separator />

              {/* Portfolio Documents */}
              <section className="space-y-3">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Portfolio Documents ({documents.length})
                </h3>
                {documents.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No documents uploaded</p>
                ) : (
                  <div className="grid gap-2">
                    {documents.map((doc, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-muted/20 rounded-lg border border-primary/10"
                      >
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-primary" />
                          <div>
                            <p className="text-sm font-medium">{doc.name}</p>
                            {doc.type && (
                              <p className="text-xs text-muted-foreground">{doc.type}</p>
                            )}
                          </div>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => getDocumentUrl(doc.url)}
                          className="gap-1"
                        >
                          <Download className="w-4 h-4" />
                          View
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              <Separator />

              {/* Video Introduction */}
              <section className="space-y-3">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                  <Video className="w-4 h-4" />
                  Video Introduction
                </h3>
                {videoUrl ? (
                  <div className="space-y-3">
                    <video
                      controls
                      className="w-full rounded-lg border border-primary/20 bg-black"
                      src={videoUrl}
                    >
                      Your browser does not support the video tag.
                    </video>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => window.open(videoUrl, "_blank")}
                      className="gap-1"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Open in New Tab
                    </Button>
                  </div>
                ) : application.video_intro_url ? (
                  <p className="text-sm text-muted-foreground">
                    Video available but could not be loaded
                  </p>
                ) : (
                  <p className="text-sm text-muted-foreground">No video uploaded</p>
                )}
              </section>

              {/* Estimated Review Date */}
              {application.estimated_review_date && (
                <>
                  <Separator />
                  <section className="space-y-2">
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                      Review Timeline
                    </h3>
                    <p className="text-sm">
                      <span className="text-muted-foreground">Estimated Review Date: </span>
                      <span className="font-medium">
                        {new Date(application.estimated_review_date).toLocaleDateString()}
                      </span>
                    </p>
                  </section>
                </>
              )}
            </div>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};
