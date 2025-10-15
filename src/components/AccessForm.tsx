import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Send, Terminal } from "lucide-react";

export const AccessForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    expertise: "",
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
        tier: 'Initiate',
        status: 'pending' as any
      }]);
      
      if (error) throw error;
      
      toast.success("Access Request Submitted", {
        description: "Your request is being processed. We'll contact you via encrypted channels.",
        duration: 5000,
      });

      setFormData({ name: "", email: "", expertise: "", message: "" });
    } catch (error: any) {
      toast.error(error.message || "Failed to submit request");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="access-form" className="py-32 relative cyber-grid">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background" />
      
      <div className="container mx-auto px-4 max-w-3xl relative z-10">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm mb-6">
            <Terminal className="w-4 h-4 text-primary" />
            <span className="text-sm font-mono text-primary">SECURE CHANNEL</span>
          </div>
          
          <h2 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Request Access
            </span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Join the ranks of cryptographic pioneers
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 animate-scale-in">
          <div className="p-8 rounded-2xl border border-primary/20 bg-card/50 backdrop-blur-xl shadow-[0_0_30px_rgba(0,255,229,0.1)]">
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground font-semibold">
                  Full Name *
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your name"
                  className="bg-input/50 border-primary/30 focus:border-primary focus:ring-primary/20 text-foreground placeholder:text-muted-foreground"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground font-semibold">
                  Email Address *
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  className="bg-input/50 border-primary/30 focus:border-primary focus:ring-primary/20 text-foreground placeholder:text-muted-foreground"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="expertise" className="text-foreground font-semibold">
                  Area of Expertise *
                </Label>
                <Input
                  id="expertise"
                  name="expertise"
                  value={formData.expertise}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Cryptography, Blockchain Development, DeFi"
                  className="bg-input/50 border-primary/30 focus:border-primary focus:ring-primary/20 text-foreground placeholder:text-muted-foreground"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-foreground font-semibold">
                  Why do you want to join Genesis One? *
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Share your vision for decentralized future..."
                  className="bg-input/50 border-primary/30 focus:border-primary focus:ring-primary/20 text-foreground placeholder:text-muted-foreground resize-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-6 text-lg shadow-[0_0_30px_rgba(0,255,229,0.3)] hover:shadow-[0_0_50px_rgba(0,255,229,0.5)] transition-all duration-300"
              >
                <Send className="w-5 h-5 mr-2" />
                Submit Access Request
              </Button>

              <p className="text-sm text-muted-foreground text-center pt-4">
                All communications are encrypted and reviewed by our founding members
              </p>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};
