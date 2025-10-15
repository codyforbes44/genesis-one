import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, CheckCircle2 } from "lucide-react";

const CodeOfConduct = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 pt-16">
            <Badge className="mb-6 px-6 py-2 text-sm font-semibold bg-success/10 text-success border-success/30">
              <Users className="w-4 h-4 mr-2" />
              COMMUNITY
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 text-foreground">
              Code of Conduct
            </h1>
            <p className="text-muted-foreground">Standards for our elite investment community</p>
          </div>

          <Card className="p-8 md:p-12 bg-card/80 backdrop-blur-xl border-2 border-success/20">
            <div className="prose prose-invert max-w-none space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">Our Commitment</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Genesis One is committed to maintaining a professional, respectful, and inclusive environment for all members. We expect all participants to uphold the highest standards of conduct befitting an elite investment community.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">Expected Behavior</h2>
                <ul className="space-y-3">
                  {[
                    "Maintain professional conduct in all interactions",
                    "Share knowledge and insights generously with fellow members",
                    "Respect confidentiality of proprietary deal flow and member information",
                    "Provide constructive feedback and mentorship to newer members",
                    "Act with integrity in all investment activities",
                    "Comply with all applicable laws and regulations",
                    "Honor commitments and investment agreements"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">Unacceptable Behavior</h2>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Harassment, discrimination, or intimidation of any kind</li>
                  <li>Market manipulation or insider trading</li>
                  <li>Sharing false or misleading investment information</li>
                  <li>Unauthorized disclosure of confidential information</li>
                  <li>Aggressive solicitation or spam</li>
                  <li>Conflicts of interest without disclosure</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">Enforcement</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Violations may result in warnings, temporary suspension, or permanent termination of membership. Serious violations may be reported to regulatory authorities. All enforcement decisions are at the sole discretion of Genesis One leadership.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">Reporting</h2>
                <p className="text-muted-foreground">
                  To report violations, contact: conduct@genesisone.io
                </p>
              </section>
            </div>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CodeOfConduct;
