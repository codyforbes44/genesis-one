import { useState, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Video, Upload, PlayCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ApplicationStage3Props {
  applicationId: string;
  onComplete: () => void;
  onBack: () => void;
}

export const ApplicationStage3 = ({ applicationId, onComplete, onBack }: ApplicationStage3Props) => {
  const { toast } = useToast();
  const [uploading, setUploading] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 50 * 1024 * 1024) {
      toast({
        title: "File Too Large",
        description: "Video must be under 50MB. Consider compressing your video.",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const fileExt = file.name.split(".").pop();
      const filePath = `${user.id}/intro-${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("video-intros")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from("video-intros")
        .getPublicUrl(filePath);

      setVideoUrl(publicUrl);

      toast({
        title: "Upload Successful",
        description: "Your video introduction has been uploaded.",
      });
    } catch (error: any) {
      toast({
        title: "Upload Failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleContinue = async () => {
    if (!videoUrl) {
      toast({
        title: "Video Required",
        description: "Please upload a video introduction to continue.",
        variant: "destructive",
      });
      return;
    }

    try {
      // Save video URL to application_stages
      const { error } = await supabase
        .from("application_stages")
        .update({
          video_intro_url: videoUrl,
          stage_3_completed: true,
          current_stage: 4,
        })
        .eq("id", applicationId);

      if (error) throw error;

      toast({
        title: "Stage 3 Complete",
        description: "Your video introduction has been saved.",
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
    <Card className="border-primary/20">
      <CardHeader>
        <CardTitle>Video Introduction</CardTitle>
        <CardDescription>
          Record a 1-2 minute video introducing yourself and your investment philosophy
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="bg-muted/50 border border-border rounded-lg p-6 space-y-4">
            <Video className="w-12 h-12 text-primary" />
            <div>
              <h4 className="font-semibold mb-2">What to Include</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Your background in crypto/blockchain investing</li>
                <li>• Notable investments or projects you've been involved with</li>
                <li>• What you hope to gain from membership</li>
                <li>• How you can contribute to the community</li>
              </ul>
            </div>
            <Badge variant="secondary">1-2 minutes recommended</Badge>
          </div>

          {!videoUrl ? (
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center space-y-4">
              <Upload className="w-12 h-12 mx-auto text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground mb-2">
                  Upload your pre-recorded video introduction
                </p>
                <p className="text-xs text-muted-foreground">
                  Accepted formats: MP4, MOV, AVI (max 50MB)
                </p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="video/mp4,video/quicktime,video/x-msvideo"
                onChange={handleVideoUpload}
                disabled={uploading}
                className="hidden"
              />
              <Button
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
              >
                {uploading ? "Uploading..." : "Select Video File"}
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="border border-border rounded-lg overflow-hidden bg-black">
                <video
                  src={videoUrl}
                  controls
                  className="w-full max-h-96"
                >
                  Your browser does not support the video tag.
                </video>
              </div>
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="gap-2">
                  <PlayCircle className="w-4 h-4" />
                  Video Uploaded
                </Badge>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setVideoUrl(null);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                  }}
                >
                  Replace Video
                </Button>
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-4">
          <Button variant="outline" onClick={onBack} className="flex-1">
            Back
          </Button>
          <Button
            onClick={handleContinue}
            disabled={uploading || !videoUrl}
            className="flex-1"
          >
            Continue to Review & Payment
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
