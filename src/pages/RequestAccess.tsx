import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Send, Shield, CheckCircle2, FileText, DollarSign, Users } from "lucide-react";

const RequestAccess = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    portfolioSize: "",
    experience: "",
    expertise: "",
    tier: "Initiate",
    linkedin: "",
    referral: "",
    message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const { error } = await supabase.from('access_requests').insert([{
        name: formData.name,
        email: formData.email,
        expertise: `${formData.expertise} | Portfolio: ${formData.portfolioSize} | Experience: ${formData.experience}`,
        message: `Tier: ${formData.tier}\n\nPhone: ${formData.phone}\nLinkedIn: ${formData.linkedin}\nReferral: ${formData.referral}\n\n${formData.message}`,
        tier: formData.tier,
        status: 'pending' as any
      }]);
      
      if (error) throw error;
      
      toast.success("Application Submitted Successfully", {
        description: "Our investment committee will review your application within 5-7 business days.",
        duration: 5000,
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        portfolioSize: "",
        experience: "",
        expertise: "",
        tier: "Initiate",
        linkedin: "",
        referral: "",
        message: ""
      });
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

  const requirements = [
    {
      icon: DollarSign,
      title: "Portfolio Minimum",
      description: "Minimum $50K investable crypto assets"
    },
    {
      icon: Shield,
      title: "Accredited Investor",
      description: "Must meet SEC accredited investor requirements"
    },
    {
      icon: Users,
      title: "Professional Network",
      description: "Established connections in crypto/finance"
    },
    {
      icon: FileText,
      title: "Due Diligence",
      description: "Background check and verification required"
    }
  ];

  const process = [
    { step: "1", title: "Submit Application", description: "Complete detailed membership form" },
    { step: "2", title: "Initial Review", description: "Investment committee reviews within 5-7 days" },
    { step: "3", title: "Interview", description: "Video call with founding partners (30 min)" },
    { step: "4", title: "Due Diligence", description: "Background verification and reference checks" },
    { step: "5", title: "Decision", description: "Formal acceptance or rejection notification" },
    { step: "6", title: "Onboarding", description: "Payment processing and platform access" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(45_90%_60%/0.08),transparent_50%)]" />
      <Header />
      
      <main className="container mx-auto px-4 py-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-12 pt-16">
            <Badge className="mb-6 px-6 py-2 text-sm font-semibold bg-secondary/10 text-secondary border-secondary/30">
              <Shield className="w-4 h-4 mr-2" />
              MEMBERSHIP APPLICATION
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Request Access
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join 127 elite investors deploying $2.8B+ in blockchain opportunities
            </p>
          </div>

          {/* Requirements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {requirements.map((req, i) => (
              <Card key={i} className="p-6 bg-card/80 backdrop-blur-xl border-2 border-primary/20">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 border-2 border-secondary/30 flex items-center justify-center flex-shrink-0">
                    <req.icon className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">{req.title}</h3>
                    <p className="text-sm text-muted-foreground">{req.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Application Form */}
          <Card className="p-8 md:p-12 mb-12 bg-card/80 backdrop-blur-xl border-2 border-secondary/20">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Legal Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Smith"
                    className="bg-input/50 border-primary/30"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="bg-input/50 border-primary/30"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+1 (555) 000-0000"
                    className="bg-input/50 border-primary/30"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="portfolioSize">Portfolio Size *</Label>
                  <Select value={formData.portfolioSize} onValueChange={(value) => setFormData(prev => ({ ...prev, portfolioSize: value }))}>
                    <SelectTrigger className="bg-input/50 border-primary/30">
                      <SelectValue placeholder="Select range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="$50K-$250K">$50K - $250K</SelectItem>
                      <SelectItem value="$250K-$1M">$250K - $1M</SelectItem>
                      <SelectItem value="$1M-$5M">$1M - $5M</SelectItem>
                      <SelectItem value="$5M-$25M">$5M - $25M</SelectItem>
                      <SelectItem value="$25M+">$25M+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience">Crypto Experience *</Label>
                  <Select value={formData.experience} onValueChange={(value) => setFormData(prev => ({ ...prev, experience: value }))}>
                    <SelectTrigger className="bg-input/50 border-primary/30">
                      <SelectValue placeholder="Select experience" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="<1 year">Less than 1 year</SelectItem>
                      <SelectItem value="1-3 years">1-3 years</SelectItem>
                      <SelectItem value="3-5 years">3-5 years</SelectItem>
                      <SelectItem value="5+ years">5+ years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="expertise">Primary Expertise *</Label>
                  <Input
                    id="expertise"
                    name="expertise"
                    value={formData.expertise}
                    onChange={handleChange}
                    required
                    placeholder="e.g., DeFi, Infrastructure, Layer 2"
                    className="bg-input/50 border-primary/30"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tier">Desired Tier *</Label>
                  <Select value={formData.tier} onValueChange={(value) => setFormData(prev => ({ ...prev, tier: value }))}>
                    <SelectTrigger className="bg-input/50 border-primary/30">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Initiate">Initiate ($25K/year)</SelectItem>
                      <SelectItem value="Pioneer">Pioneer ($100K/year)</SelectItem>
                      <SelectItem value="Architect">Architect ($500K/year)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="linkedin">LinkedIn Profile</Label>
                  <Input
                    id="linkedin"
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleChange}
                    placeholder="linkedin.com/in/yourprofile"
                    className="bg-input/50 border-primary/30"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="referral">Referral Source</Label>
                <Input
                  id="referral"
                  name="referral"
                  value={formData.referral}
                  onChange={handleChange}
                  placeholder="How did you hear about Genesis One?"
                  className="bg-input/50 border-primary/30"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Investment Thesis *</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  placeholder="Describe your investment strategy, why you want to join Genesis One, and what value you can bring to the community..."
                  className="bg-input/50 border-primary/30 resize-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-gradient-to-r from-secondary to-secondary/80 hover:from-secondary/90 hover:to-secondary/70 text-secondary-foreground font-bold py-6 text-lg shadow-[0_0_30px_rgba(255,215,0,0.3)] border-2 border-secondary/20"
              >
                <Send className="w-5 h-5 mr-2" />
                Submit Application
              </Button>

              <p className="text-sm text-muted-foreground text-center">
                By submitting, you agree to our due diligence process and background verification. 
                All information is kept strictly confidential.
              </p>
            </form>
          </Card>

          {/* Application Process */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center mb-8 text-foreground">
              Application Process
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {process.map((item, i) => (
                <Card key={i} className="p-6 bg-card/80 backdrop-blur-xl border-2 border-primary/20 relative">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-secondary/10 border-2 border-secondary/30 flex items-center justify-center flex-shrink-0 font-bold text-secondary text-xl">
                      {item.step}
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                  {i < process.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-secondary/30" />
                  )}
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default RequestAccess;
