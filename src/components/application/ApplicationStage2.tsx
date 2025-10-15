import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Upload, FileText, CheckCircle2, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ApplicationStage2Props {
  applicationId: string;
  onComplete: () => void;
  onBack: () => void;
}

export const ApplicationStage2 = ({ applicationId, onComplete, onBack }: ApplicationStage2Props) => {
  const { toast } = useToast();
  const [uploading, setUploading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; url: string }[]>([]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const uploadedUrls: { name: string; url: string }[] = [];

      for (const file of Array.from(files)) {
        const fileExt = file.name.split(".").pop();
        const filePath = `${user.id}/${Date.now()}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from("application-documents")
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from("application-documents")
          .getPublicUrl(filePath);

        uploadedUrls.push({ name: file.name, url: publicUrl });
      }

      setUploadedFiles([...uploadedFiles, ...uploadedUrls]);

      toast({
        title: "Upload Successful",
        description: `${uploadedUrls.length} file(s) uploaded successfully.`,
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

  const handleRemoveFile = (index: number) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index));
  };

  const handleContinue = async () => {
    if (uploadedFiles.length === 0) {
      toast({
        title: "Documents Required",
        description: "Please upload at least one portfolio evidence document.",
        variant: "destructive",
      });
      return;
    }

    try {
      // Save uploaded files to application_stages
      const { error } = await supabase
        .from("application_stages")
        .update({
          portfolio_documents: uploadedFiles,
          stage_2_completed: true,
          current_stage: 3,
        })
        .eq("id", applicationId);

      if (error) throw error;

      toast({
        title: "Stage 2 Complete",
        description: "Your portfolio documents have been saved.",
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
        <CardTitle>Portfolio Evidence</CardTitle>
        <CardDescription>
          Upload documents to verify your investment portfolio and accredited investor status
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <Label>Required Documents (at least one)</Label>
          <div className="border-2 border-dashed border-border rounded-lg p-8 text-center space-y-4">
            <Upload className="w-12 h-12 mx-auto text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground mb-2">
                Upload portfolio statements, tax returns, or investment account screenshots
              </p>
              <p className="text-xs text-muted-foreground">
                Accepted formats: PDF, PNG, JPG, DOCX (max 10MB each)
              </p>
            </div>
            <Input
              type="file"
              multiple
              accept=".pdf,.png,.jpg,.jpeg,.docx"
              onChange={handleFileUpload}
              disabled={uploading}
              className="max-w-xs mx-auto"
            />
          </div>
        </div>

        {uploadedFiles.length > 0 && (
          <div className="space-y-3">
            <Label>Uploaded Documents ({uploadedFiles.length})</Label>
            {uploadedFiles.map((file, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 border border-border rounded-lg bg-card/50"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">{file.name}</p>
                    <Badge variant="outline" className="mt-1">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Uploaded
                    </Badge>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRemoveFile(index)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        )}

        <div className="flex gap-4">
          <Button variant="outline" onClick={onBack} className="flex-1">
            Back
          </Button>
          <Button
            onClick={handleContinue}
            disabled={uploading}
            className="flex-1"
          >
            {uploading ? "Uploading..." : "Continue to Video Introduction"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
