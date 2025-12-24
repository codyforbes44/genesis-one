import { useState, useEffect, useCallback } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { ExternalLink, Download, Eye, Search, Star, AlertCircle, RefreshCw } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { CardSkeleton } from "@/components/ui/loading-skeleton";

interface Document {
  id: string;
  title: string;
  author: string | null;
  description: string | null;
  file_url: string | null;
  document_type: string;
  category: string;
  is_featured: boolean;
  views: number;
  created_at: string;
}

export const LibraryBrowser = () => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const loadDocuments = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: fetchError } = await supabase
        .from("library_documents")
        .select("*")
        .order("is_featured", { ascending: false })
        .order("created_at", { ascending: false });

      if (fetchError) throw fetchError;
      setDocuments(data || []);
    } catch (err) {
      console.error("Error loading documents:", err);
      setError(err instanceof Error ? err : new Error("Failed to load documents"));
      toast.error("Failed to load library documents");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDocuments();
  }, [loadDocuments]);

  const incrementViews = async (documentId: string) => {
    try {
      const doc = documents.find(d => d.id === documentId);
      if (!doc) return;

      await supabase
        .from("library_documents")
        .update({ views: (doc.views || 0) + 1 })
        .eq("id", documentId);

      setDocuments(prev => prev.map(d => 
        d.id === documentId ? { ...d, views: (d.views || 0) + 1 } : d
      ));
    } catch (err) {
      console.error("Error updating views:", err);
    }
  };

  const handleViewDocument = (doc: Document) => {
    if (doc.file_url) {
      incrementViews(doc.id);
      window.open(doc.file_url, "_blank", "noopener,noreferrer");
    }
  };

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = searchQuery === "" || 
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.author?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.description?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = categoryFilter === "all" || doc.category === categoryFilter;
    const matchesType = typeFilter === "all" || doc.document_type === typeFilter;

    return matchesSearch && matchesCategory && matchesType;
  });

  const categories = Array.from(new Set(documents.map(d => d.category)));
  const types = Array.from(new Set(documents.map(d => d.document_type)));

  if (loading) {
    return (
      <div className="space-y-6" role="status" aria-label="Loading library">
        <CardSkeleton className="h-24" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <CardSkeleton key={i} className="h-64" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <Card className="p-8 bg-destructive/10 border-destructive/30">
        <div className="flex flex-col items-center text-center gap-4">
          <AlertCircle className="w-12 h-12 text-destructive" aria-hidden="true" />
          <div>
            <h3 className="font-semibold text-lg mb-1">Failed to load library</h3>
            <p className="text-sm text-muted-foreground mb-4">{error.message}</p>
          </div>
          <Button onClick={loadDocuments} variant="outline" className="gap-2">
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            Try Again
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6" role="region" aria-label="Document library">
      {/* Search and Filters */}
      <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
        <form className="grid grid-cols-1 md:grid-cols-3 gap-4" onSubmit={(e) => e.preventDefault()}>
          <div className="relative md:col-span-1">
            <Label htmlFor="doc-search" className="sr-only">Search documents</Label>
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
            <Input
              id="doc-search"
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-background/50"
              aria-describedby="search-help"
            />
            <p id="search-help" className="sr-only">Filter documents by title, author, or description</p>
          </div>
          <div>
            <Label htmlFor="category-filter" className="sr-only">Filter by category</Label>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger id="category-filter" className="bg-background/50">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map(cat => (
                  <SelectItem key={cat} value={cat} className="capitalize">
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="type-filter" className="sr-only">Filter by type</Label>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger id="type-filter" className="bg-background/50">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {types.map(type => (
                  <SelectItem key={type} value={type} className="capitalize">
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </form>
      </Card>

      {/* Documents Grid */}
      {filteredDocuments.length === 0 ? (
        <Card 
          className="p-12 bg-card/50 backdrop-blur-sm border-primary/20 text-center"
          role="status"
        >
          <p className="text-muted-foreground">No documents found matching your criteria</p>
        </Card>
      ) : (
        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
          aria-label="Library documents"
        >
          {filteredDocuments.map((doc) => (
            <Card 
              key={doc.id} 
              className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all group"
              role="listitem"
              aria-label={doc.title}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex gap-2 flex-wrap">
                  <Badge variant="secondary" className="capitalize">
                    {doc.document_type}
                  </Badge>
                  {doc.is_featured && (
                    <Badge variant="default" className="gap-1">
                      <Star className="w-3 h-3" aria-hidden="true" />
                      Featured
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-1 text-muted-foreground text-sm" aria-label={`${doc.views || 0} views`}>
                  <Eye className="w-4 h-4" aria-hidden="true" />
                  <span>{doc.views || 0}</span>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                {doc.title}
              </h3>
              
              {doc.author && (
                <p className="text-sm text-muted-foreground mb-3">
                  by {doc.author}
                </p>
              )}

              <Badge variant="outline" className="mb-4 capitalize">
                {doc.category}
              </Badge>

              {doc.description && (
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {doc.description}
                </p>
              )}

              <div className="flex gap-2">
                <Button 
                  className="flex-1" 
                  onClick={() => handleViewDocument(doc)}
                  disabled={!doc.file_url}
                  aria-label={`View ${doc.title}`}
                >
                  <ExternalLink className="w-4 h-4 mr-2" aria-hidden="true" />
                  View Document
                </Button>
                {doc.file_url && (
                  <Button
                    size="icon"
                    variant="outline"
                    asChild
                    aria-label={`Download ${doc.title}`}
                  >
                    <a 
                      href={doc.file_url} 
                      download 
                      target="_blank" 
                      rel="noopener noreferrer"
                      onClick={() => incrementViews(doc.id)}
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
