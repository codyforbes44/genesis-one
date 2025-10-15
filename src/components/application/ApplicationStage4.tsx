import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, Users, FileCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface ApplicationStage4Props {
  applicationId: string;
  onComplete: () => void;
  onBack: () => void;
}

export const ApplicationStage4 = ({ applicationId, onComplete, onBack }: ApplicationStage4Props) => {
  const { toast } = useToast();
  const reviewTimeline = [
    {
      stage: "Application Submitted",
      description: "Your application is in the queue",
      estimatedTime: "Immediate",
      status: "current",
    },
    {
      stage: "Initial Review",
      description: "Investment committee preliminary screening",
      estimatedTime: "24-48 hours",
      status: "pending",
    },
    {
      stage: "Background Verification",
      description: "Portfolio and accreditation verification",
      estimatedTime: "3-5 days",
      status: "pending",
    },
    {
      stage: "Committee Vote",
      description: "Final approval decision by founding partners",
      estimatedTime: "5-7 days",
      status: "pending",
    },
    {
      stage: "Onboarding",
      description: "Welcome package and platform access",
      estimatedTime: "Upon approval",
      status: "pending",
    },
  ];

  const handleSubmit = async () => {
    try {
      // Calculate estimated review date (7 days from now)
      const estimatedDate = new Date();
      estimatedDate.setDate(estimatedDate.getDate() + 7);

      // Update application stages - mark as complete
      const { error } = await supabase
        .from("application_stages")
        .update({
          stage_4_completed: true,
          payment_status: "pending", // Will be updated when payment integration is complete
          estimated_review_date: estimatedDate.toISOString(),
          committee_review_status: "pending",
        })
        .eq("id", applicationId);

      if (error) throw error;

      toast({
        title: "Application Submitted!",
        description: "Your application has been submitted for review. You'll receive updates via email.",
      });

      onComplete();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle>Application Review & Timeline</CardTitle>
          <CardDescription>
            Your application is complete. Here's what happens next.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-green-500 mb-1">Application Complete</h4>
                <p className="text-sm text-muted-foreground">
                  You've successfully completed all application stages. Your submission will be
                  reviewed by our investment committee.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Review Process Timeline
            </h4>
            
            <div className="space-y-3">
              {reviewTimeline.map((item, index) => (
                <div
                  key={index}
                  className={`flex gap-4 p-4 rounded-lg border ${
                    item.status === "current"
                      ? "border-primary bg-primary/5"
                      : "border-border/40"
                  }`}
                >
                  <div className="flex-shrink-0 mt-1">
                    {item.status === "current" ? (
                      <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    ) : (
                      <div className="w-2 h-2 rounded-full bg-muted-foreground/40" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <h5 className="font-medium">{item.stage}</h5>
                      <Badge variant="outline" className="text-xs">
                        {item.estimatedTime}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-border/40 rounded-lg p-4 space-y-3">
            <h4 className="font-semibold flex items-center gap-2">
              <Users className="w-5 h-5 text-secondary" />
              Investment Committee
            </h4>
            <p className="text-sm text-muted-foreground">
              Your application will be reviewed by our committee of founding partners, each with
              10+ years of experience in blockchain and venture capital. We evaluate applications
              based on portfolio quality, industry expertise, and alignment with our community values.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <FileCheck className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Acceptance Rate: ~35% (highly selective)
              </span>
            </div>
          </div>

          <div className="bg-muted/50 border border-border/40 rounded-lg p-4">
            <h4 className="font-semibold mb-2">What to Expect</h4>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>You'll receive email updates at each stage of the review process</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>A committee member may reach out for additional information</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Final decision typically within 7-10 business days</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>If approved, you'll receive onboarding instructions immediately</span>
              </li>
            </ul>
          </div>

          <div className="flex gap-4">
            <Button variant="outline" onClick={onBack} className="flex-1">
              Back
            </Button>
            <Button onClick={handleSubmit} className="flex-1">
              Submit Application
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
