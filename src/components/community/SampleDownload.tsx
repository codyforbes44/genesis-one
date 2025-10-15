import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileText, Download } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export const SampleDownload = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const reports = [
    {
      title: "DeFi Market Analysis Q4 2024",
      description: "Deep dive into decentralized finance trends, top protocols, and emerging opportunities",
      type: "defi_analysis",
    },
    {
      title: "Layer 2 Scaling Solutions Report",
      description: "Comprehensive comparison of L2 technologies and investment thesis",
      type: "l2_report",
    },
    {
      title: "Token Launch Playbook",
      description: "Step-by-step guide to successful token generation events",
      type: "token_playbook",
    },
  ];

  const handleDownload = async (reportType: string) => {
    if (!email) {
      toast({
        title: "Email Required",
        description: "Please enter your email to download the report",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase.from("sample_downloads").insert({
        email,
        report_type: reportType,
      });

      if (error) throw error;

      toast({
        title: "Download Started",
        description: "Check your email for the download link.",
      });

      // In a real implementation, this would trigger an email with the report
      setTimeout(() => {
        toast({
          title: "Report Sent",
          description: `The ${reportType.replace(/_/g, " ")} has been sent to ${email}`,
        });
      }, 2000);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-background to-background/50">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Sample Research Reports
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get a taste of the premium market intelligence available to members
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {reports.map((report, index) => (
            <Card key={index} className="border-primary/20 hover:border-primary/40 transition-all">
              <CardHeader>
                <FileText className="w-12 h-12 text-primary mb-4" />
                <CardTitle className="text-lg">{report.title}</CardTitle>
                <CardDescription>{report.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => handleDownload(report.type)}
                  disabled={isSubmitting}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Sample
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="p-6">
            <div className="max-w-md mx-auto space-y-4">
              <Label htmlFor="email">Enter your email to access sample reports</Label>
              <div className="flex gap-2">
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1"
                />
                <Button
                  onClick={() => handleDownload("general")}
                  disabled={isSubmitting}
                >
                  Get Access
                </Button>
              </div>
              <p className="text-xs text-muted-foreground text-center">
                We respect your privacy. Unsubscribe anytime.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
