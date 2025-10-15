import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Lock, FileCheck, Building2 } from "lucide-react";

export const SecuritySection = () => {
  const securityFeatures = [
    {
      icon: Shield,
      title: "Multi-Sig Custody",
      description: "Assets secured with institutional-grade multi-signature wallets through Fireblocks",
    },
    {
      icon: Lock,
      title: "Portfolio Insurance",
      description: "$100M coverage through Lloyd's of London for digital asset holdings",
    },
    {
      icon: FileCheck,
      title: "Independent Audits",
      description: "Quarterly audits by Big Four accounting firms with public attestations",
    },
    {
      icon: Building2,
      title: "Legal Structure",
      description: "Delaware-based LLC with transparent fund structures and investor protections",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-background/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Security & Risk Mitigation
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your capital security is our paramount concern. We've implemented institutional-grade safeguards.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {securityFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="border-primary/20 hover:border-primary/40 transition-all">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
