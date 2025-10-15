import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface ApplicationStage1Props {
  onComplete: (accessRequestId: string, applicationId: string) => void;
}

export const ApplicationStage1 = ({ onComplete }: ApplicationStage1Props) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    portfolioSize: "",
    expertise: "",
    tier: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast({
          title: "Authentication Required",
          description: "Please sign in to continue with your application.",
          variant: "destructive",
        });
        return;
      }

      // Create access request
      const { data: accessRequest, error: accessError } = await supabase
        .from("access_requests")
        .insert({
          name: formData.name,
          email: formData.email,
          expertise: formData.expertise,
          tier: formData.tier,
          message: formData.message,
        })
        .select()
        .single();

      if (accessError) throw accessError;

      // Create application stages record
      const { data: appStages, error: appError } = await supabase
        .from("application_stages")
        .insert({
          user_id: user.id,
          access_request_id: accessRequest.id,
          current_stage: 1,
          stage_1_completed: true,
        })
        .select()
        .single();

      if (appError) throw appError;

      toast({
        title: "Stage 1 Complete",
        description: "Your basic information has been saved.",
      });

      onComplete(accessRequest.id, appStages.id);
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
        <CardTitle>Basic Information</CardTitle>
        <CardDescription>
          Provide your contact details and investment background
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                placeholder="John Smith"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                placeholder="john@example.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+1 (555) 000-0000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="portfolioSize">Portfolio Size *</Label>
              <Select
                value={formData.portfolioSize}
                onValueChange={(value) => setFormData({ ...formData, portfolioSize: value })}
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="$50K-$250K">$50K - $250K</SelectItem>
                  <SelectItem value="$250K-$1M">$250K - $1M</SelectItem>
                  <SelectItem value="$1M-$5M">$1M - $5M</SelectItem>
                  <SelectItem value="$5M-$10M">$5M - $10M</SelectItem>
                  <SelectItem value="$10M+">$10M+</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="expertise">Areas of Expertise *</Label>
            <Input
              id="expertise"
              value={formData.expertise}
              onChange={(e) => setFormData({ ...formData, expertise: e.target.value })}
              required
              placeholder="DeFi, NFTs, Infrastructure, etc."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="tier">Desired Membership Tier *</Label>
            <Select
              value={formData.tier}
              onValueChange={(value) => setFormData({ ...formData, tier: value })}
              required
            >
              <SelectTrigger>
                <SelectValue placeholder="Select tier" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Initiate">Initiate - $25K/year</SelectItem>
                <SelectItem value="Pioneer">Pioneer - $100K/year</SelectItem>
                <SelectItem value="Architect">Architect - $500K/year</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Why do you want to join? *</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
              placeholder="Tell us about your investment goals and what you hope to achieve as a member..."
              rows={5}
            />
          </div>

          <Button type="submit" size="lg" className="w-full">
            Continue to Portfolio Evidence
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
