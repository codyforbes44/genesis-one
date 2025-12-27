import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Shield, Lock, Code, Eye, Database, Cpu, AlertTriangle, CheckCircle2, ExternalLink, FileCode, Bug, Pickaxe } from "lucide-react";

const Security = () => {
  const securityMeasures = [
    {
      icon: Pickaxe,
      title: "SHA-256 Proof-of-Work",
      description: "The same battle-tested algorithm securing Bitcoin since 2009. No novel cryptography experiments—just proven, decade-old security that's never been broken."
    },
    {
      icon: Code,
      title: "Immutable Post-Launch",
      description: "No upgrade proxies, no admin keys, no emergency stops. Once Genesis One launches, the code is final. Changes require network consensus through hard forks."
    },
    {
      icon: Database,
      title: "Substrate Runtime Security",
      description: "Built on Parity's Substrate framework with WASM execution. Formal verification of critical paths. Memory-safe Rust eliminates entire classes of vulnerabilities."
    },
    {
      icon: Lock,
      title: "No Privileged Access",
      description: "Zero sudo functions. No governance backdoors. No team multisigs with special powers. The chain operates by its rules—no exceptions for anyone."
    },
    {
      icon: Eye,
      title: "Full Transparency",
      description: "100% open-source from genesis. Every line of code is auditable. Every block is verifiable. No hidden logic, no obfuscated contracts, no surprises."
    },
    {
      icon: Cpu,
      title: "Decentralized Validation",
      description: "Anyone can run a full node and validate the chain independently. No trusted third parties. No centralized RPC dependencies. True permissionless verification."
    }
  ];

  const audits = [
    {
      auditor: "Trail of Bits",
      scope: "Runtime & Consensus",
      status: "Scheduled Q1 2026",
      findings: "Pre-launch"
    },
    {
      auditor: "ConsenSys Diligence",
      scope: "Bridge Contracts",
      status: "Scheduled Q1 2026",
      findings: "Pre-launch"
    },
    {
      auditor: "OpenZeppelin",
      scope: "Token Standards",
      status: "Scheduled Q2 2026",
      findings: "Pre-launch"
    },
    {
      auditor: "Informal Systems",
      scope: "Formal Verification",
      status: "Scheduled Q2 2026",
      findings: "Pre-launch"
    }
  ];

  const bugBounty = {
    critical: "$1,000,000",
    high: "$100,000",
    medium: "$10,000",
    low: "$1,000"
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.08),transparent_50%)]" />
      <Header />
      
      <main className="container mx-auto px-4 py-8 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-12 pt-16">
            <Badge className="mb-6 px-6 py-2 text-sm font-semibold bg-primary/10 text-primary border-primary/30">
              <Shield className="w-4 h-4 mr-2" />
              CHAIN SECURITY
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Security by Design
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Proven cryptography. Immutable code. No backdoors.
            </p>
          </div>

          {/* Security Philosophy */}
          <Card className="p-8 mb-12 bg-card/80 backdrop-blur-xl border-2 border-primary/20">
            <h2 className="text-2xl font-bold text-foreground mb-4">Our Security Philosophy</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Genesis One doesn't innovate on cryptography—we innovate on honesty. Our security model is 
              deliberately conservative: SHA-256 PoW, no admin keys, no upgrade mechanisms. The most secure 
              code is code that can't be changed.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20 text-center">
                <div className="text-2xl font-bold text-primary mb-1">15+ Years</div>
                <div className="text-sm text-muted-foreground">SHA-256 battle-tested</div>
              </div>
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20 text-center">
                <div className="text-2xl font-bold text-primary mb-1">Zero</div>
                <div className="text-sm text-muted-foreground">Admin key functions</div>
              </div>
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20 text-center">
                <div className="text-2xl font-bold text-primary mb-1">100%</div>
                <div className="text-sm text-muted-foreground">Open-source code</div>
              </div>
            </div>
          </Card>

          {/* Security Measures */}
          <div className="space-y-6 mb-12">
            <h2 className="text-3xl font-bold text-center mb-8 text-foreground">
              Security Architecture
            </h2>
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

          {/* Audits */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center mb-8 text-foreground">
              Security Audits
            </h2>
            <Card className="p-8 bg-card/80 backdrop-blur-xl border-2 border-primary/20">
              <div className="space-y-4">
                {audits.map((audit, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-lg border border-primary/20 hover:border-accent/40 transition-all">
                    <div className="flex-1">
                      <div className="font-bold text-foreground">{audit.auditor}</div>
                      <div className="text-sm text-muted-foreground">{audit.scope}</div>
                    </div>
                    <div className="text-right">
                      <Badge className="bg-secondary/10 text-secondary border-secondary/30">
                        {audit.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground text-center mt-6">
                All audit reports will be published publicly before mainnet launch
              </p>
            </Card>
          </div>

          {/* Bug Bounty */}
          <Card className="p-8 mb-12 bg-gradient-to-br from-accent/10 to-primary/5 border-2 border-accent/30">
            <div className="flex items-start gap-4 mb-6">
              <Bug className="w-10 h-10 text-accent flex-shrink-0" />
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  Bug Bounty Program
                </h3>
                <p className="text-muted-foreground">
                  Up to $1M for critical vulnerabilities. We believe in incentivizing security research.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-lg bg-background/50 border border-destructive/30 text-center">
                <div className="text-xl font-bold text-destructive mb-1">{bugBounty.critical}</div>
                <div className="text-xs text-muted-foreground">Critical</div>
              </div>
              <div className="p-4 rounded-lg bg-background/50 border border-warning/30 text-center">
                <div className="text-xl font-bold text-warning mb-1">{bugBounty.high}</div>
                <div className="text-xs text-muted-foreground">High</div>
              </div>
              <div className="p-4 rounded-lg bg-background/50 border border-secondary/30 text-center">
                <div className="text-xl font-bold text-secondary mb-1">{bugBounty.medium}</div>
                <div className="text-xs text-muted-foreground">Medium</div>
              </div>
              <div className="p-4 rounded-lg bg-background/50 border border-primary/30 text-center">
                <div className="text-xl font-bold text-primary mb-1">{bugBounty.low}</div>
                <div className="text-xs text-muted-foreground">Low</div>
              </div>
            </div>
          </Card>

          {/* Verification */}
          <Card className="p-8 mb-12 bg-card/80 backdrop-blur-xl border-2 border-primary/20">
            <h3 className="text-2xl font-bold mb-6 text-foreground">
              Verify Everything
            </h3>
            <ul className="space-y-4">
              {[
                "Run your own full node to validate every transaction",
                "Review the complete source code on GitHub",
                "Verify all audit reports from independent security firms",
                "Check the deterministic build process for binaries",
                "Monitor the chain with open-source block explorers",
                "Participate in testnet to verify behavior before mainnet"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* CTAs */}
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4 text-foreground">
              Report a Vulnerability
            </h3>
            <p className="text-muted-foreground mb-6">
              Found a security issue? We'll reward responsible disclosure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                <AlertTriangle className="w-5 h-5 mr-2" />
                Submit Report
              </Button>
              <Button size="lg" variant="outline" className="border-accent/50 text-accent hover:bg-accent/10">
                <FileCode className="w-5 h-5 mr-2" />
                View Source Code
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Security;
