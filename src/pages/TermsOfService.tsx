import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText } from "lucide-react";

const TermsOfService = () => {
  const lastUpdated = "January 1, 2025";

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 pt-16">
            <Badge className="mb-6 px-6 py-2 text-sm font-semibold bg-secondary/10 text-secondary border-secondary/30">
              <FileText className="w-4 h-4 mr-2" />
              LEGAL
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 text-foreground">
              Terms of Service
            </h1>
            <p className="text-muted-foreground">Last updated: {lastUpdated}</p>
          </div>

          <Card className="p-8 md:p-12 bg-card/80 backdrop-blur-xl border-2 border-secondary/20">
            <div className="prose prose-invert max-w-none space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">1. Acceptance of Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing or using Genesis One ("Platform"), you agree to be bound by these Terms of Service ("Terms"). If you disagree with any part of these Terms, you may not access the Platform. These Terms apply to all members, visitors, and users of the Platform.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">2. Eligibility Requirements</h2>
                <p className="text-muted-foreground mb-3">To use the Platform, you must:</p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Be at least 18 years of age</li>
                  <li>Meet SEC accredited investor requirements ($200K+ annual income or $1M+ net worth)</li>
                  <li>Pass KYC/AML verification</li>
                  <li>Not be located in a restricted jurisdiction</li>
                  <li>Have legal capacity to enter into binding contracts</li>
                  <li>Maintain minimum portfolio requirements for your membership tier</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">3. Membership Tiers and Fees</h2>
                <h3 className="text-xl font-semibold text-foreground mb-3">3.1 Membership Tiers</h3>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li><strong>Initiate:</strong> $25,000 annual fee</li>
                  <li><strong>Pioneer:</strong> $100,000 annual fee</li>
                  <li><strong>Architect:</strong> $500,000 annual fee</li>
                </ul>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">3.2 Payment Terms</h3>
                <p className="text-muted-foreground">
                  Membership fees are non-refundable and billed annually in advance. Members receive pro-rated refunds only in cases of account termination by Genesis One. Additional fees may apply for certain investment opportunities and services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">4. Investment Risks</h2>
                <div className="p-6 rounded-lg bg-destructive/10 border-2 border-destructive/30 mb-4">
                  <p className="text-foreground font-semibold mb-2">IMPORTANT RISK DISCLOSURE</p>
                  <p className="text-muted-foreground leading-relaxed">
                    Cryptocurrency and blockchain investments carry substantial risk. You may lose your entire investment. Past performance does not guarantee future results. Returns are not guaranteed. Only invest capital you can afford to lose.
                  </p>
                </div>
                <p className="text-muted-foreground">
                  Genesis One does not provide investment advice. All investment decisions are made solely by you. We recommend consulting with qualified financial advisors before making investment decisions.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">5. Platform Usage</h2>
                <h3 className="text-xl font-semibold text-foreground mb-3">5.1 Permitted Use</h3>
                <p className="text-muted-foreground mb-3">You may use the Platform only for lawful purposes and in accordance with these Terms. You agree not to:</p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Violate any applicable laws or regulations</li>
                  <li>Share your account credentials with third parties</li>
                  <li>Engage in market manipulation or fraudulent activities</li>
                  <li>Attempt to gain unauthorized access to Platform systems</li>
                  <li>Distribute malware or conduct cyberattacks</li>
                  <li>Scrape or harvest data without authorization</li>
                  <li>Use the Platform for money laundering or terrorist financing</li>
                </ul>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">5.2 Account Security</h3>
                <p className="text-muted-foreground">
                  You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. Notify us immediately of any unauthorized access or security breaches.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">6. Intellectual Property</h2>
                <p className="text-muted-foreground leading-relaxed">
                  All Platform content, including text, graphics, logos, software, and data, is owned by Genesis One or our licensors and protected by copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, or create derivative works without express written permission.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">7. Investment Opportunities</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Access to investment opportunities does not guarantee allocation. Investments are subject to availability, minimum requirements, and compliance checks. Genesis One reserves the right to limit or deny participation in any opportunity at our sole discretion.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">8. Disclaimers and Limitations of Liability</h2>
                <h3 className="text-xl font-semibold text-foreground mb-3">8.1 No Warranties</h3>
                <p className="text-muted-foreground mb-3">
                  THE PLATFORM IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND. WE DO NOT GUARANTEE:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Uninterrupted or error-free operation</li>
                  <li>Accuracy of information or data</li>
                  <li>Investment returns or performance</li>
                  <li>Security against all threats or vulnerabilities</li>
                </ul>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">8.2 Limitation of Liability</h3>
                <p className="text-muted-foreground">
                  TO THE MAXIMUM EXTENT PERMITTED BY LAW, GENESIS ONE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOSS OF PROFITS, DATA, OR INVESTMENTS, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">9. Indemnification</h2>
                <p className="text-muted-foreground leading-relaxed">
                  You agree to indemnify and hold harmless Genesis One, its affiliates, officers, directors, employees, and agents from any claims, losses, damages, liabilities, and expenses arising from your use of the Platform, violation of these Terms, or infringement of third-party rights.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">10. Termination</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may terminate or suspend your account immediately, without prior notice, for conduct that we believe violates these Terms or is harmful to Genesis One, other users, or third parties. You may terminate your account by contacting support@genesisone.io.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">11. Dispute Resolution</h2>
                <h3 className="text-xl font-semibold text-foreground mb-3">11.1 Arbitration</h3>
                <p className="text-muted-foreground mb-3">
                  Any disputes arising from these Terms shall be resolved through binding arbitration in accordance with the rules of the American Arbitration Association. Arbitration shall take place in New York, NY.
                </p>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">11.2 Class Action Waiver</h3>
                <p className="text-muted-foreground">
                  You agree to resolve disputes on an individual basis only. Class actions, class arbitrations, and representative actions are not permitted.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">12. Governing Law</h2>
                <p className="text-muted-foreground leading-relaxed">
                  These Terms are governed by the laws of the State of New York, without regard to conflict of law principles. You consent to the exclusive jurisdiction of courts in New York, NY for any disputes not subject to arbitration.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">13. Changes to Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to modify these Terms at any time. Material changes will be communicated via email or platform notification 30 days in advance. Continued use after changes constitutes acceptance of the updated Terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">14. Contact Information</h2>
                <div className="mt-4 p-4 rounded-lg bg-secondary/5 border border-secondary/20">
                  <p className="text-foreground"><strong>Genesis One LLC</strong></p>
                  <p className="text-muted-foreground mt-2">100 Wall Street, Suite 2500</p>
                  <p className="text-muted-foreground">New York, NY 10005</p>
                  <p className="text-muted-foreground mt-2"><strong>Email:</strong> legal@genesisone.io</p>
                  <p className="text-muted-foreground"><strong>Support:</strong> support@genesisone.io</p>
                </div>
              </section>
            </div>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TermsOfService;
