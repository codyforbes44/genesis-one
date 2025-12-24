import { useState, useEffect, useCallback } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card } from "@/components/ui/card";
import { BookOpen, Star, Eye, Download } from "lucide-react";
import { LibraryBrowser } from "@/components/library/LibraryBrowser";
import { supabase } from "@/integrations/supabase/client";
import { StatsGridSkeleton, CardSkeleton } from "@/components/ui/loading-skeleton";
import { InlineError } from "@/components/ErrorBoundary";
import { useLoadingAnnounce } from "@/hooks/useAccessibility";

const Library = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const loadSession = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      setUser(session?.user ?? null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Failed to load session"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [loadSession]);

  useLoadingAnnounce(loading, "Library loaded");

  if (error) {
    return (
      <MainLayout className="cyber-grid">
        <div className="container mx-auto px-4 py-8">
          <InlineError message={error.message} onRetry={loadSession} />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout className="cyber-grid">
      <main className="container mx-auto px-4 py-8" role="main" aria-label="Genesis Library">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <header className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <BookOpen className="w-5 h-5 text-primary" aria-hidden="true" />
              <span className="text-sm font-medium text-primary">Knowledge Library</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Genesis Library
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Essential blockchain whitepapers, research documents, and educational resources for the Genesis One community
            </p>
          </header>

          {/* Features */}
          {loading ? (
            <div className="mb-12">
              <StatsGridSkeleton count={3} />
            </div>
          ) : (
            <section 
              className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
              aria-label="Library features"
            >
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Star className="w-6 h-6 text-primary" aria-hidden="true" />
                  </div>
                  <h2 className="font-semibold text-lg">Curated Content</h2>
                </div>
                <p className="text-sm text-muted-foreground">
                  Hand-picked whitepapers and research from industry leaders
                </p>
              </Card>
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <Eye className="w-6 h-6 text-secondary" aria-hidden="true" />
                  </div>
                  <h2 className="font-semibold text-lg">Free Access</h2>
                </div>
                <p className="text-sm text-muted-foreground">
                  All documents freely accessible to the community
                </p>
              </Card>
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Download className="w-6 h-6 text-accent" aria-hidden="true" />
                  </div>
                  <h2 className="font-semibold text-lg">Easy Download</h2>
                </div>
                <p className="text-sm text-muted-foreground">
                  Download PDFs and documents for offline reading
                </p>
              </Card>
            </section>
          )}

          {/* Library Browser */}
          {loading ? (
            <div className="space-y-6">
              <CardSkeleton className="h-24" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <CardSkeleton className="h-64" />
                <CardSkeleton className="h-64" />
                <CardSkeleton className="h-64" />
              </div>
            </div>
          ) : (
            <LibraryBrowser />
          )}
        </div>
      </main>
    </MainLayout>
  );
};

export default Library;
