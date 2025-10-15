import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { ExternalLink, Download, Eye, Search, Filter, Star } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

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
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    try {
      let query = supabase
        .from("library_documents")
        .select("*")
        .order("is_featured", { ascending: false })
        .order("created_at", { ascending: false });

      const { data, error } = await query;

      if (error) throw error;
      setDocuments(data || []);
    } catch (error) {
      console.error("Error loading documents:", error);
      toast.error("Failed to load library documents");
    } finally {
      setLoading(false);
    }
  };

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
    } catch (error) {
      console.error("Error updating views:", error);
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 animate-pulse">
            <div className="h-48 bg-muted/20 rounded-lg" />
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative md:col-span-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-background/50"
            />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="bg-background/50">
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
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="bg-background/50">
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
      </Card>

      {/* Documents Grid */}
      {filteredDocuments.length === 0 ? (
        <Card className="p-12 bg-card/50 backdrop-blur-sm border-primary/20 text-center">
          <p className="text-muted-foreground">No documents found matching your criteria</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDocuments.map((doc) => (
            <Card 
              key={doc.id} 
              className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex gap-2">
                  <Badge variant="secondary" className="capitalize">
                    {doc.document_type}
                  </Badge>
                  {doc.is_featured && (
                    <Badge variant="default" className="gap-1">
                      <Star className="w-3 h-3" />
                      Featured
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-1 text-muted-foreground text-sm">
                  <Eye className="w-4 h-4" />
                  {doc.views || 0}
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
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Document
                </Button>
                {doc.file_url && (
                  <Button
                    size="icon"
                    variant="outline"
                    asChild
                  >
                    <a 
                      href={doc.file_url} 
                      download 
                      target="_blank" 
                      rel="noopener noreferrer"
                      onClick={() => incrementViews(doc.id)}
                    >
                      <Download className="w-4 h-4" />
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
