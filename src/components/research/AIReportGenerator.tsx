import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Sparkles, 
  Loader2, 
  FileText, 
  BarChart3, 
  Code, 
  Shield,
  Download,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  Twitter,
  Globe,
  Newspaper
} from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { CitationDisplay } from "@/components/chat/CitationDisplay";
import { MarkdownMessage } from "@/components/chat/MarkdownMessage";

interface ReportData {
  title: string;
  executive_summary: string;
  sections: { heading: string; content: string }[];
  key_findings: string[];
  risk_factors: string[];
  opportunities: string[];
  sentiment_summary: {
    x_sentiment: string;
    news_sentiment: string;
    overall: string;
  };
  data_quality: {
    sources_analyzed: number;
    confidence_level: string;
    data_freshness: string;
  };
  citations: { url: string; title?: string; source_type?: 'x' | 'web' | 'news' }[];
  generated_at: string;
  sources_count: {
    total: number;
    x: number;
    news: number;
    web: number;
  };
}

const reportTypes = [
  { id: "comprehensive", label: "Comprehensive", icon: FileText, description: "Full analysis covering all aspects" },
  { id: "market", label: "Market Analysis", icon: BarChart3, description: "Market dynamics & sentiment" },
  { id: "technical", label: "Technical", icon: Code, description: "Technology & architecture focus" },
  { id: "risk", label: "Risk Assessment", icon: Shield, description: "Risks & mitigation strategies" },
];

export const AIReportGenerator = () => {
  const [topic, setTopic] = useState("");
  const [reportType, setReportType] = useState("comprehensive");
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<ReportData | null>(null);

  const generateReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      toast.error("Please enter a research topic");
      return;
    }

    setLoading(true);
    setReport(null);

    try {
      const { data, error } = await supabase.functions.invoke("generate-research", {
        body: { topic: topic.trim(), reportType },
      });

      if (error) throw error;

      if (data.error) {
        throw new Error(data.error);
      }

      setReport(data);
      toast.success("Research report generated successfully");
    } catch (err) {
      console.error("Report generation error:", err);
      toast.error(err instanceof Error ? err.message : "Failed to generate report");
    } finally {
      setLoading(false);
    }
  };

  const getSentimentColor = (s: string) => {
    if (s === "bullish" || s === "positive") return "text-green-500";
    if (s === "bearish" || s === "negative") return "text-red-500";
    return "text-yellow-500";
  };

  const getConfidenceBadge = (level: string) => {
    switch (level) {
      case "high": return "bg-green-500/10 text-green-500 border-green-500/30";
      case "medium": return "bg-yellow-500/10 text-yellow-500 border-yellow-500/30";
      default: return "bg-red-500/10 text-red-500 border-red-500/30";
    }
  };

  return (
    <div className="space-y-6">
      {/* Generator Form */}
      <Card className="p-6 bg-gradient-to-br from-accent/5 to-primary/5 border-2 border-accent/30">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h2 className="text-xl font-bold">AI Research Generator</h2>
            <p className="text-sm text-muted-foreground">
              Generate institutional-grade reports with real-time data from X, news, and web sources
            </p>
          </div>
        </div>

        <form onSubmit={generateReport} className="space-y-6">
          <div>
            <Label htmlFor="topic" className="text-sm font-medium mb-2 block">
              Research Topic
            </Label>
            <Input
              id="topic"
              placeholder="e.g., Solana ecosystem Q1 2025, Ethereum Layer 2 comparison, DeFi lending protocols..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="bg-background/50"
              disabled={loading}
            />
          </div>

          <div>
            <Label className="text-sm font-medium mb-3 block">Report Type</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {reportTypes.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setReportType(type.id)}
                  disabled={loading}
                  className={`p-4 rounded-lg border-2 text-left transition-all ${
                    reportType === type.id
                      ? "border-accent bg-accent/10"
                      : "border-border hover:border-primary/30"
                  }`}
                >
                  <type.icon className={`w-5 h-5 mb-2 ${reportType === type.id ? "text-accent" : "text-muted-foreground"}`} />
                  <div className="font-medium text-sm">{type.label}</div>
                  <div className="text-xs text-muted-foreground mt-1">{type.description}</div>
                </button>
              ))}
            </div>
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={loading || !topic.trim()}
            className="w-full bg-accent hover:bg-accent/90"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Generating Report...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Generate Research Report
              </>
            )}
          </Button>
        </form>
      </Card>

      {/* Loading State */}
      {loading && (
        <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20">
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-6">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-accent animate-spin" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                <Sparkles className="w-3 h-3 text-primary" />
              </div>
            </div>
            <h3 className="font-semibold text-lg mb-2">Generating Your Report</h3>
            <p className="text-sm text-muted-foreground">
              Analyzing real-time data from X, news sources, and the web...
            </p>
          </div>
        </Card>
      )}

      {/* Report Display */}
      {report && !loading && (
        <div className="space-y-6">
          {/* Report Header */}
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h2 className="text-2xl font-bold mb-2">{report.title}</h2>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span>Generated {new Date(report.generated_at).toLocaleDateString()}</span>
                  <span>•</span>
                  <Badge className={getConfidenceBadge(report.data_quality.confidence_level)}>
                    {report.data_quality.confidence_level} confidence
                  </Badge>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={() => window.print()}>
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>

            {/* Source Stats */}
            <div className="grid grid-cols-4 gap-3 p-4 rounded-lg bg-background/50">
              <div className="text-center">
                <div className="text-lg font-bold text-primary">{report.sources_count.total}</div>
                <div className="text-xs text-muted-foreground">Total Sources</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1">
                  <Twitter className="w-4 h-4 text-[#1DA1F2]" />
                  <span className="text-lg font-bold">{report.sources_count.x}</span>
                </div>
                <div className="text-xs text-muted-foreground">X Posts</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1">
                  <Newspaper className="w-4 h-4 text-accent" />
                  <span className="text-lg font-bold">{report.sources_count.news}</span>
                </div>
                <div className="text-xs text-muted-foreground">News</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1">
                  <Globe className="w-4 h-4 text-secondary" />
                  <span className="text-lg font-bold">{report.sources_count.web}</span>
                </div>
                <div className="text-xs text-muted-foreground">Web</div>
              </div>
            </div>
          </Card>

          {/* Sentiment Summary */}
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
            <h3 className="font-semibold text-lg mb-4">Sentiment Summary</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 rounded-lg bg-background/50">
                <Twitter className="w-5 h-5 mx-auto mb-2 text-[#1DA1F2]" />
                <div className={`font-bold capitalize ${getSentimentColor(report.sentiment_summary.x_sentiment)}`}>
                  {report.sentiment_summary.x_sentiment}
                </div>
                <div className="text-xs text-muted-foreground">X Sentiment</div>
              </div>
              <div className="text-center p-3 rounded-lg bg-background/50">
                <Newspaper className="w-5 h-5 mx-auto mb-2 text-accent" />
                <div className={`font-bold capitalize ${getSentimentColor(report.sentiment_summary.news_sentiment)}`}>
                  {report.sentiment_summary.news_sentiment}
                </div>
                <div className="text-xs text-muted-foreground">News Sentiment</div>
              </div>
              <div className="text-center p-3 rounded-lg bg-background/50">
                <TrendingUp className="w-5 h-5 mx-auto mb-2 text-primary" />
                <div className={`font-bold capitalize ${getSentimentColor(report.sentiment_summary.overall)}`}>
                  {report.sentiment_summary.overall}
                </div>
                <div className="text-xs text-muted-foreground">Overall</div>
              </div>
            </div>
          </Card>

          {/* Executive Summary */}
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
            <h3 className="font-semibold text-lg mb-4">Executive Summary</h3>
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <MarkdownMessage content={report.executive_summary} isUser={false} />
            </div>
          </Card>

          {/* Key Findings & Risks */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                Key Findings
              </h3>
              <ul className="space-y-2">
                {report.key_findings.map((finding, i) => (
                  <li key={i} className="text-sm flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                    {finding}
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-500" />
                Risk Factors
              </h3>
              <ul className="space-y-2">
                {report.risk_factors.map((risk, i) => (
                  <li key={i} className="text-sm flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 mt-2 flex-shrink-0" />
                    {risk}
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-accent" />
                Opportunities
              </h3>
              <ul className="space-y-2">
                {report.opportunities.map((opp, i) => (
                  <li key={i} className="text-sm flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                    {opp}
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Report Sections */}
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
            <h3 className="font-semibold text-lg mb-6">Detailed Analysis</h3>
            <ScrollArea className="max-h-[600px]">
              <div className="space-y-8">
                {report.sections.map((section, i) => (
                  <div key={i}>
                    <h4 className="font-semibold text-lg mb-3 text-primary">{section.heading}</h4>
                    <div className="prose prose-sm dark:prose-invert max-w-none">
                      <MarkdownMessage content={section.content} isUser={false} />
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </Card>

          {/* Citations */}
          {report.citations && report.citations.length > 0 && (
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <h3 className="font-semibold text-lg mb-4">Sources & Citations</h3>
              <CitationDisplay citations={report.citations} />
            </Card>
          )}

          {/* Regenerate Button */}
          <div className="flex justify-center">
            <Button
              variant="outline"
              onClick={() => setReport(null)}
              className="gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Generate New Report
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
