import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Lock, Key, Eye, Database, Server, AlertTriangle, CheckCircle2 } from "lucide-react";

const Security = () => {
  const securityMeasures = [
    {
      icon: Lock,
      title: "End-to-End Encryption",
      description: "All data transmitted between your device and our servers is encrypted using TLS 1.3 with perfect forward secrecy. Sensitive data at rest is encrypted using AES-256."
    },
    {
      icon: Key,
      title: "Multi-Factor Authentication",
      description: "Required for all accounts. Supports TOTP (Google Authenticator, Authy), hardware keys (YubiKey), and biometric authentication."
    },
    {
      icon: Database,
      title: "Cold Storage Custody",
      description: "95% of member funds stored in multi-signature cold wallets with institutional-grade custody partners. Geographic distribution across secure facilities."
    },
    {
      icon: Server,
      title: "Infrastructure Security",
      description: "SOC 2 Type II certified data centers with 24/7 monitoring, DDoS protection, and intrusion detection systems. Regular penetration testing by third parties."
    },
    {
      icon: Eye,
      title: "Privacy Controls",
      description: "GDPR and CCPA compliant. Members control data sharing preferences. Zero-knowledge architecture where possible. No data sold to third parties."
    },
    {
      icon: AlertTriangle,
      title: "Smart Contract Audits",
      description: "All platform smart contracts audited by Trail of Bits, ConsenSys Diligence, and OpenZeppelin. Bug bounty program up to $1M for critical vulnerabilities."
    }
  ];

  const compliance = [
    {
      standard: "SOC 2 Type II",
      status: "Certified",
      description: "Annual audit of security, availability, and confidentiality controls"
    },
    {
      standard: "ISO 27001",
      status: "Certified",
      description: "Information security management system certification"
    },
    {
      standard: "GDPR",
      status: "Compliant",
      description: "European data protection regulation compliance"
    },
    {
      standard: "CCPA",
      status: "Compliant",
      description: "California Consumer Privacy Act compliance"
    }
  ];

  const insuranceCoverage = [
    { type: "Custody Insurance", coverage: "$100M", provider: "Lloyd's of London" },
    { type: "Cyber Liability", coverage: "$25M", provider: "Chubb" },
    { type: "Professional Liability", coverage: "$50M", provider: "AIG" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(220_85%_65%/0.08),transparent_50%)]" />
      <Header />
      
      <main className="container mx-auto px-4 py-8 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-12 pt-16">
            <Badge className="mb-6 px-6 py-2 text-sm font-semibold bg-primary/10 text-primary border-primary/30">
              <Shield className="w-4 h-4 mr-2" />
              SECURITY
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Security & Trust
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Bank-grade security infrastructure protecting $2.8B+ in member assets
            </p>
          </div>

          {/* Security Measures */}
          <div className="space-y-6 mb-12">
            {securityMeasures.map((measure, i) => (
              <Card key={i} className="p-8 bg-card/80 backdrop-blur-xl border-2 border-primary/20 hover:border-accent/40 transition-all group">
                <div className="flex gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-accent/10 border-2 border-accent/30 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <measure.icon className="w-8 h-8 text-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                      {measure.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {measure.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Compliance */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center mb-8 text-foreground">
              Compliance & Certifications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {compliance.map((item, i) => (
                <Card key={i} className="p-6 bg-card/80 backdrop-blur-xl border-2 border-primary/20">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold text-foreground">{item.standard}</h3>
                    <Badge className="bg-success/10 text-success border-success/30">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      {item.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Insurance */}
          <Card className="p-8 mb-12 bg-card/80 backdrop-blur-xl border-2 border-secondary/20">
            <h2 className="text-3xl font-bold text-center mb-8 text-foreground">
              Insurance Coverage
            </h2>
            <div className="space-y-4">
              {insuranceCoverage.map((insurance, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-lg border border-primary/20 hover:border-secondary/40 transition-all">
                  <div>
                    <div className="font-bold text-foreground">{insurance.type}</div>
                    <div className="text-sm text-muted-foreground">{insurance.provider}</div>
                  </div>
                  <div className="text-2xl font-bold text-secondary">{insurance.coverage}</div>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground text-center mt-6">
              Total coverage: $175M across all policy types
            </p>
          </Card>

          {/* Security Best Practices */}
          <Card className="p-8 bg-gradient-to-br from-accent/10 to-primary/5 border-2 border-accent/30">
            <h3 className="text-2xl font-bold mb-6 text-foreground">
              Member Security Best Practices
            </h3>
            <ul className="space-y-4">
              {[
                "Enable two-factor authentication on all accounts",
                "Use hardware wallets for large holdings (>$100K)",
                "Never share your private keys or seed phrases",
                "Verify contract addresses before transactions",
                "Use separate wallets for trading vs long-term storage",
                "Keep software and firmware updated",
                "Be cautious of phishing attempts via email or social media",
                "Review transaction details carefully before signing"
              ].map((practice, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{practice}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Contact */}
          <div className="mt-12 text-center">
            <h3 className="text-2xl font-bold mb-4 text-foreground">
              Report a Security Issue
            </h3>
            <p className="text-muted-foreground mb-6">
              If you discover a security vulnerability, please report it to our security team immediately.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:security@genesisone.io" className="text-secondary hover:text-secondary/80 font-semibold">
                security@genesisone.io
              </a>
              <span className="hidden sm:block text-muted-foreground">•</span>
              <a href="#" className="text-primary hover:text-primary/80 font-semibold">
                Bug Bounty Program
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Security;
