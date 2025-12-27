import { MainLayout } from "@/components/layout/MainLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, GitBranch, Award, Vote, MessageSquare, Code, ExternalLink, Heart, Trophy, Star, CheckCircle2 } from "lucide-react";

const Community = () => {
  const contributionAreas = [
    {
      icon: Code,
      title: "Core Development",
      description: "Contribute to the Genesis One runtime, consensus, or networking layers",
      reward: "Up to 10,000 GEN1 per merged PR"
    },
    {
      icon: GitBranch,
      title: "Ecosystem Tools",
      description: "Build wallets, explorers, monitoring tools, or developer utilities",
      reward: "Up to 25,000 GEN1 per project"
    },
    {
      icon: MessageSquare,
      title: "Documentation",
      description: "Improve guides, tutorials, translations, and technical documentation",
      reward: "Up to 2,000 GEN1 per contribution"
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Help newcomers, moderate discussions, and organize local meetups",
      reward: "Up to 5,000 GEN1 monthly"
    }
  ];

  const governanceProcess = [
    {
      step: "1",
      title: "Proposal Submission",
      description: "Any token holder can submit a GEN1 Improvement Proposal (GIP) via GitHub"
    },
    {
      step: "2",
      title: "Community Discussion",
      description: "30-day discussion period for feedback and refinement on Discord & forums"
    },
    {
      step: "3",
      title: "On-Chain Voting",
      description: "Token-weighted voting using staked GEN1 with 7-day voting window"
    },
    {
      step: "4",
      title: "Implementation",
      description: "Approved proposals are implemented via hard fork if consensus reached"
    }
  ];

  const topContributors = [
    { rank: 1, name: "satoshi_clone", contributions: 47, reward: "125,000 GEN1" },
    { rank: 2, name: "rust_wizard", contributions: 38, reward: "98,000 GEN1" },
    { rank: 3, name: "chain_builder", contributions: 31, reward: "76,000 GEN1" },
    { rank: 4, name: "security_first", contributions: 24, reward: "52,000 GEN1" },
    { rank: 5, name: "doc_master", contributions: 19, reward: "41,000 GEN1" }
  ];

  return (
    <MainLayout showParticles>
      <div className="pt-8 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <Badge className="mb-6 px-6 py-2 bg-primary/10 text-primary border-primary/30">
              <Users className="w-4 h-4 mr-2" />
              CONTRIBUTORS & GOVERNANCE
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Build With Us
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Genesis One is built by the community, for the community. 
              Contribute code, earn rewards, shape the future.
            </p>
          </div>

          {/* Contribution Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 text-center">
              <div className="text-3xl font-bold text-primary mb-1">100,000</div>
              <div className="text-sm text-muted-foreground">GEN1 Allocated</div>
            </Card>
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 text-center">
              <div className="text-3xl font-bold text-accent mb-1">247</div>
              <div className="text-sm text-muted-foreground">Contributors</div>
            </Card>
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 text-center">
              <div className="text-3xl font-bold text-secondary mb-1">1,892</div>
              <div className="text-sm text-muted-foreground">Merged PRs</div>
            </Card>
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 text-center">
              <div className="text-3xl font-bold text-primary mb-1">12</div>
              <div className="text-sm text-muted-foreground">Countries</div>
            </Card>
          </div>

          {/* Ways to Contribute */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-8 text-foreground">
              Ways to Contribute
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {contributionAreas.map((area, i) => (
                <Card key={i} className="p-8 bg-card/80 backdrop-blur-xl border-2 border-primary/20 hover:border-accent/40 transition-all group">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-accent/10 border-2 border-accent/30 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <area.icon className="w-7 h-7 text-accent" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                        {area.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        {area.description}
                      </p>
                      <Badge className="bg-secondary/10 text-secondary border-secondary/30">
                        <Award className="w-3 h-3 mr-1" />
                        {area.reward}
                      </Badge>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Governance Process */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-8 text-foreground">
              Governance Process
            </h2>
            <Card className="p-8 bg-card/80 backdrop-blur-xl border-2 border-primary/20">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {governanceProcess.map((step, i) => (
                  <div key={i} className="text-center">
                    <div className="w-12 h-12 rounded-full bg-primary/20 border-2 border-primary/40 flex items-center justify-center mx-auto mb-4">
                      <span className="text-xl font-bold text-primary">{step.step}</span>
                    </div>
                    <h4 className="font-bold text-foreground mb-2">{step.title}</h4>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-primary/20 text-center">
                <p className="text-sm text-muted-foreground mb-4">
                  After mainnet launch, all governance will be on-chain with no admin overrides.
                </p>
                <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10">
                  <Vote className="w-4 h-4 mr-2" />
                  View Active Proposals
                </Button>
              </div>
            </Card>
          </div>

          {/* Top Contributors */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-8 text-foreground">
              Top Contributors
            </h2>
            <Card className="p-8 bg-card/80 backdrop-blur-xl border-2 border-secondary/20">
              <div className="space-y-4">
                {topContributors.map((contributor, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-lg border border-primary/20 hover:border-secondary/40 transition-all">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        contributor.rank === 1 ? 'bg-secondary/20 text-secondary' :
                        contributor.rank === 2 ? 'bg-muted/20 text-muted-foreground' :
                        contributor.rank === 3 ? 'bg-accent/20 text-accent' :
                        'bg-primary/10 text-primary'
                      }`}>
                        {contributor.rank <= 3 ? (
                          <Trophy className="w-5 h-5" />
                        ) : (
                          <Star className="w-5 h-5" />
                        )}
                      </div>
                      <div>
                        <div className="font-bold text-foreground">{contributor.name}</div>
                        <div className="text-sm text-muted-foreground">{contributor.contributions} contributions</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-secondary">{contributor.reward}</div>
                      <div className="text-xs text-muted-foreground">Earned</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Get Involved CTAs */}
          <Card className="p-12 bg-gradient-to-br from-primary/10 to-accent/5 border-2 border-primary/30 text-center">
            <Heart className="w-12 h-12 mx-auto mb-6 text-primary" />
            <h3 className="text-3xl font-bold mb-4 text-foreground">
              Ready to Contribute?
            </h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join our Discord, explore the GitHub repo, or start running a testnet node today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 font-bold px-10">
                <MessageSquare className="w-5 h-5 mr-2" />
                Join Discord
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-accent/50 text-accent hover:bg-accent/10 font-semibold px-10">
                <Code className="w-5 h-5 mr-2" />
                View GitHub
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
};

export default Community;
