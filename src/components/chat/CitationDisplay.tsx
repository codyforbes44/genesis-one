import { ExternalLink, Twitter, Globe, Newspaper, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export interface Citation {
  url: string;
  title?: string;
  source_type?: 'x' | 'web' | 'news';
}

interface CitationDisplayProps {
  citations: Citation[];
}

const getSourceIcon = (citation: Citation) => {
  if (citation.url.includes('x.com') || citation.url.includes('twitter.com') || citation.source_type === 'x') {
    return <Twitter className="w-3 h-3" />;
  }
  if (citation.source_type === 'news') {
    return <Newspaper className="w-3 h-3" />;
  }
  return <Globe className="w-3 h-3" />;
};

const getSourceLabel = (citation: Citation) => {
  if (citation.url.includes('x.com') || citation.url.includes('twitter.com') || citation.source_type === 'x') {
    return 'X Post';
  }
  if (citation.source_type === 'news') {
    return 'News';
  }
  return 'Web';
};

const extractDomain = (url: string) => {
  try {
    const domain = new URL(url).hostname.replace('www.', '');
    return domain;
  } catch {
    return url;
  }
};

export const CitationDisplay = ({ citations }: CitationDisplayProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!citations || citations.length === 0) return null;

  const visibleCitations = isExpanded ? citations : citations.slice(0, 3);
  const hasMore = citations.length > 3;

  return (
    <div className="mt-3 pt-3 border-t border-primary/10">
      <div className="flex items-center gap-2 mb-2">
        <ExternalLink className="w-3 h-3 text-muted-foreground" />
        <span className="text-xs font-medium text-muted-foreground">
          Sources ({citations.length})
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {visibleCitations.map((citation, index) => (
          <a
            key={index}
            href={citation.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2 py-1 text-xs rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
            title={citation.title || citation.url}
          >
            {getSourceIcon(citation)}
            <span className="max-w-[120px] truncate">
              {citation.title || extractDomain(citation.url)}
            </span>
            <span className="text-[10px] text-muted-foreground">
              {getSourceLabel(citation)}
            </span>
          </a>
        ))}
      </div>
      {hasMore && (
        <Button
          variant="ghost"
          size="sm"
          className="mt-2 h-6 text-xs text-muted-foreground hover:text-foreground"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? (
            <>
              <ChevronUp className="w-3 h-3 mr-1" />
              Show less
            </>
          ) : (
            <>
              <ChevronDown className="w-3 h-3 mr-1" />
              Show {citations.length - 3} more sources
            </>
          )}
        </Button>
      )}
    </div>
  );
};
