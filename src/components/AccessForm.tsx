import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Send, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const AccessForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    expertise: "",
    tier: "Initiate",
    message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const { error } = await supabase.from('access_requests').insert([{
        name: formData.name,
        email: formData.email,
        expertise: formData.expertise,
        message: formData.message,
        tier: formData.tier,
        status: 'pending' as any
      }]);
      
      if (error) throw error;
      
      toast.success("Application Submitted", {
        description: "Our investment committee will review your application within 5-7 business days.",
        duration: 5000,
      });

      setFormData({ name: "", email: "", expertise: "", tier: "Initiate", message: "" });
    } catch (error: any) {
      toast.error(error.message || "Failed to submit application");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="access-form" className="py-16 md:py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background" />
      
      <div className="container mx-auto px-4 max-w-3xl relative z-10">
        <div className="text-center mb-8 md:mb-12 animate-fade-in">
          <Badge className="mb-6 px-4 md:px-6 py-2 text-xs md:text-sm font-semibold bg-secondary/10 text-secondary border-secondary/30">
            <Shield className="w-3 h-3 md:w-4 md:h-4 mr-2" />
            MEMBERSHIP APPLICATION
          </Badge>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              Apply for Membership
            </span>
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto">
            Join the world's most exclusive blockchain investment syndicate
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 animate-scale-in">
          <div className="p-6 md:p-8 lg:p-10 rounded-2xl border-2 border-secondary/20 bg-card/80 backdrop-blur-xl shadow-[0_0_40px_rgba(255,215,0,0.1)]">
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-foreground font-semibold text-sm md:text-base">
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Smith"
                    className="bg-input/50 border-secondary/30 focus:border-secondary focus:ring-secondary/20 text-foreground placeholder:text-muted-foreground h-11 md:h-12"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground font-semibold text-sm md:text-base">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="bg-input/50 border-secondary/30 focus:border-secondary focus:ring-secondary/20 text-foreground placeholder:text-muted-foreground h-11 md:h-12"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="expertise" className="text-foreground font-semibold text-sm md:text-base">
                    Area of Expertise *
                  </Label>
                  <Input
                    id="expertise"
                    name="expertise"
                    value={formData.expertise}
                    onChange={handleChange}
                    required
                    placeholder="e.g., DeFi, Layer 2, Infrastructure"
                    className="bg-input/50 border-secondary/30 focus:border-secondary focus:ring-secondary/20 text-foreground placeholder:text-muted-foreground h-11 md:h-12"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tier" className="text-foreground font-semibold text-sm md:text-base">
                    Desired Tier *
                  </Label>
                  <Select value={formData.tier} onValueChange={(value) => setFormData(prev => ({ ...prev, tier: value }))}>
                    <SelectTrigger className="bg-input/50 border-secondary/30 h-11 md:h-12">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-secondary/30 z-50">
                      <SelectItem value="Initiate">Initiate ($25K/year)</SelectItem>
                      <SelectItem value="Pioneer">Pioneer ($100K/year)</SelectItem>
                      <SelectItem value="Architect">Architect ($500K/year)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-foreground font-semibold text-sm md:text-base">
                  Why join Genesis One? *
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Share your investment thesis and what value you bring to the community..."
                  className="bg-input/50 border-secondary/30 focus:border-secondary focus:ring-secondary/20 text-foreground placeholder:text-muted-foreground resize-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-gradient-to-r from-secondary to-secondary/80 hover:from-secondary/90 hover:to-secondary/70 text-secondary-foreground font-bold py-5 md:py-6 text-base md:text-lg shadow-[0_0_40px_rgba(255,215,0,0.3)] hover:shadow-[0_0_60px_rgba(255,215,0,0.5)] transition-all duration-300 border-2 border-secondary/20"
              >
                <Send className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                Submit Application
              </Button>

              <p className="text-xs md:text-sm text-muted-foreground text-center pt-4">
                Applications reviewed quarterly. All information confidential and encrypted.
              </p>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};
