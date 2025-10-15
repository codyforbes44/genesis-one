import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Mail, TrendingUp, Shield, Zap } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export const NewsletterSignup = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const interestOptions = [
    { id: "defi", label: "DeFi & Yield Farming", icon: TrendingUp },
    { id: "nft", label: "NFTs & Digital Assets", icon: Zap },
    { id: "security", label: "Security & Audits", icon: Shield },
    { id: "market", label: "Market Analysis", icon: TrendingUp },
  ];

  const handleInterestToggle = (interestId: string) => {
    setInterests((prev) =>
      prev.includes(interestId)
        ? prev.filter((i) => i !== interestId)
        : [...prev, interestId]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase.from("newsletter_subscribers").insert({
        email,
        name: name || null,
        interests: interests.length > 0 ? interests : null,
      });

      if (error) {
        if (error.code === "23505") {
          toast({
            title: "Already Subscribed",
            description: "This email is already subscribed to our newsletter.",
            variant: "destructive",
          });
        } else {
          throw error;
        }
      } else {
        toast({
          title: "Successfully Subscribed!",
          description: "You'll receive our next newsletter soon.",
        });
        setEmail("");
        setName("");
        setInterests([]);
      }
    } catch (error: any) {
      toast({
        title: "Subscription Failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 max-w-4xl">
        <Card className="border-primary/20">
          <CardHeader className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-3xl">Join Our Newsletter</CardTitle>
            <CardDescription className="text-lg">
              Get exclusive market insights, early deal alerts, and member-only content delivered weekly
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="newsletter-name">Name (Optional)</Label>
                  <Input
                    id="newsletter-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Smith"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="newsletter-email">Email *</Label>
                  <Input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label>Interests (Select all that apply)</Label>
                <div className="grid md:grid-cols-2 gap-3">
                  {interestOptions.map((option) => {
                    const Icon = option.icon;
                    return (
                      <div
                        key={option.id}
                        className="flex items-center space-x-3 border border-border rounded-lg p-3 hover:bg-accent/50 transition-colors cursor-pointer"
                        onClick={() => handleInterestToggle(option.id)}
                      >
                        <Checkbox
                          id={option.id}
                          checked={interests.includes(option.id)}
                          onCheckedChange={() => handleInterestToggle(option.id)}
                        />
                        <Icon className="w-4 h-4 text-primary" />
                        <Label
                          htmlFor={option.id}
                          className="cursor-pointer flex-1"
                        >
                          {option.label}
                        </Label>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-muted/50 border border-border/40 rounded-lg p-4">
                <h4 className="font-semibold mb-2">What You'll Get:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Weekly market analysis and trend reports</li>
                  <li>• Early access to token launch announcements</li>
                  <li>• Exclusive member success stories and case studies</li>
                  <li>• Educational content on blockchain investing</li>
                </ul>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Subscribing..." : "Subscribe to Newsletter"}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                By subscribing, you agree to receive marketing emails from רֵאשִׁית אֶחָד. 
                You can unsubscribe at any time.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
