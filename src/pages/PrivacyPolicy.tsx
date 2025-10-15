import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText } from "lucide-react";

const PrivacyPolicy = () => {
  const lastUpdated = "January 1, 2025";

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 pt-16">
            <Badge className="mb-6 px-6 py-2 text-sm font-semibold bg-primary/10 text-primary border-primary/30">
              <FileText className="w-4 h-4 mr-2" />
              LEGAL
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 text-foreground">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground">Last updated: {lastUpdated}</p>
          </div>

          <Card className="p-8 md:p-12 bg-card/80 backdrop-blur-xl border-2 border-primary/20">
            <div className="prose prose-invert max-w-none space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">1. Introduction</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Genesis One ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform and services. We comply with GDPR, CCPA, and other applicable data protection regulations.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">2. Information We Collect</h2>
                <h3 className="text-xl font-semibold text-foreground mb-3">2.1 Personal Information</h3>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Name, email address, phone number</li>
                  <li>Government-issued ID for KYC verification</li>
                  <li>Financial information (portfolio size, investment history)</li>
                  <li>Professional background and LinkedIn profile</li>
                  <li>Wallet addresses and transaction history</li>
                </ul>

                <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">2.2 Automatically Collected Information</h3>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Device information (IP address, browser type, operating system)</li>
                  <li>Usage data (pages visited, features used, time spent)</li>
                  <li>Cookies and tracking technologies</li>
                  <li>On-chain transaction data (publicly available)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">3. How We Use Your Information</h2>
                <p className="text-muted-foreground mb-3">We use collected information for:</p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Account creation and authentication</li>
                  <li>KYC/AML compliance and regulatory requirements</li>
                  <li>Providing investment opportunities and platform features</li>
                  <li>Communication regarding your account and investments</li>
                  <li>Platform improvement and analytics</li>
                  <li>Fraud prevention and security monitoring</li>
                  <li>Marketing communications (with your consent)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">4. Data Sharing and Disclosure</h2>
                <h3 className="text-xl font-semibold text-foreground mb-3">We may share your information with:</h3>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li><strong>Service Providers:</strong> KYC vendors, custody partners, analytics platforms</li>
                  <li><strong>Regulatory Authorities:</strong> When required by law or subpoena</li>
                  <li><strong>Investment Partners:</strong> For deal flow and co-investment (with consent)</li>
                  <li><strong>Professional Advisors:</strong> Legal, accounting, audit firms</li>
                </ul>
                <p className="text-muted-foreground mt-4">
                  <strong>We NEVER sell your personal data to third parties.</strong>
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">5. Data Security</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We implement industry-standard security measures including:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                  <li>AES-256 encryption for data at rest</li>
                  <li>TLS 1.3 for data in transit</li>
                  <li>Multi-factor authentication requirements</li>
                  <li>Regular security audits and penetration testing</li>
                  <li>SOC 2 Type II certified infrastructure</li>
                  <li>Limited employee access with audit logging</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">6. Your Privacy Rights</h2>
                <h3 className="text-xl font-semibold text-foreground mb-3">You have the right to:</h3>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li><strong>Access:</strong> Request a copy of your personal data</li>
                  <li><strong>Rectification:</strong> Correct inaccurate or incomplete data</li>
                  <li><strong>Erasure:</strong> Request deletion of your data (subject to legal obligations)</li>
                  <li><strong>Portability:</strong> Receive your data in a structured format</li>
                  <li><strong>Objection:</strong> Object to processing for marketing purposes</li>
                  <li><strong>Restriction:</strong> Request limited processing of your data</li>
                </ul>
                <p className="text-muted-foreground mt-4">
                  To exercise these rights, contact us at privacy@genesisone.io
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">7. Cookies and Tracking</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We use cookies and similar technologies for authentication, preferences, analytics, and security. You can manage cookie preferences in your browser settings. Essential cookies cannot be disabled as they are required for platform functionality.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">8. Data Retention</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We retain personal data for as long as necessary to provide services and comply with legal obligations. Account data is retained for 7 years after account closure per regulatory requirements. Transaction records are retained indefinitely for audit and compliance purposes.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">9. International Transfers</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Your data may be transferred to and processed in countries outside your jurisdiction. We ensure appropriate safeguards through Standard Contractual Clauses (SCCs) and adequacy decisions as required by GDPR.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">10. Children's Privacy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our services are not directed to individuals under 18 years of age. We do not knowingly collect personal information from children. If we become aware of such collection, we will delete the data immediately.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">11. Changes to This Policy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may update this Privacy Policy periodically. Material changes will be communicated via email or platform notification. Continued use after changes constitutes acceptance of the updated policy.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">12. Contact Us</h2>
                <p className="text-muted-foreground leading-relaxed">
                  For privacy-related questions or concerns, contact us at:
                </p>
                <div className="mt-4 p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <p className="text-foreground"><strong>Email:</strong> privacy@genesisone.io</p>
                  <p className="text-foreground mt-2"><strong>Address:</strong> Genesis One LLC, 100 Wall Street, New York, NY 10005</p>
                  <p className="text-foreground mt-2"><strong>Data Protection Officer:</strong> dpo@genesisone.io</p>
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

export default PrivacyPolicy;
