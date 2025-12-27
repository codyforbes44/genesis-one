import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Newspaper, ExternalLink, TrendingUp, TrendingDown, Minus } from "lucide-react";

interface NewsArticle {
  title: string;
  source: string;
  published: string;
  summary: string;
  sentiment: "positive" | "negative" | "neutral";
  url?: string;
}

interface TokenNewsProps {
  articles: NewsArticle[];
}

export const TokenNews = ({ articles }: TokenNewsProps) => {
  const getSentimentColor = (s: string) => {
    switch (s) {
      case "positive": return "text-green-500";
      case "negative": return "text-red-500";
      default: return "text-yellow-500";
    }
  };

  const getSentimentIcon = (s: string) => {
    switch (s) {
      case "positive": return <TrendingUp className="w-4 h-4" />;
      case "negative": return <TrendingDown className="w-4 h-4" />;
      default: return <Minus className="w-4 h-4" />;
    }
  };

  const getSentimentBadge = (s: string) => {
    switch (s) {
      case "positive": return "bg-green-500/10 text-green-500 border-green-500/30";
      case "negative": return "bg-red-500/10 text-red-500 border-red-500/30";
      default: return "bg-yellow-500/10 text-yellow-500 border-yellow-500/30";
    }
  };

  if (articles.length === 0) {
    return (
      <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
            <Newspaper className="w-5 h-5 text-accent" />
          </div>
          <h3 className="font-semibold text-lg">Latest News</h3>
        </div>
        <p className="text-sm text-muted-foreground text-center py-8">
          No recent news articles found for this token
        </p>
      </Card>
    );
  }

  return (
    <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
          <Newspaper className="w-5 h-5 text-accent" />
        </div>
        <h3 className="font-semibold text-lg">Latest News & Coverage</h3>
      </div>

      <div className="space-y-4">
        {articles.map((article, i) => (
          <div
            key={i}
            className="p-4 rounded-lg bg-background/50 border border-border/50 hover:border-primary/30 transition-colors group"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <h4 className="font-medium text-sm group-hover:text-primary transition-colors flex-1">
                {article.title}
              </h4>
              {article.url && (
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>

            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
              {article.summary}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="font-medium">{article.source}</span>
                <span>•</span>
                <span>{article.published}</span>
              </div>
              <Badge className={`text-xs ${getSentimentBadge(article.sentiment)}`}>
                <span className={`flex items-center gap-1 ${getSentimentColor(article.sentiment)}`}>
                  {getSentimentIcon(article.sentiment)}
                  {article.sentiment}
                </span>
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
