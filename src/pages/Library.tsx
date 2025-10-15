import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { BookOpen, Star, Eye, Download } from "lucide-react";
import { LibraryBrowser } from "@/components/library/LibraryBrowser";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";

const Library = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background cyber-grid">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <BookOpen className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-primary">Knowledge Library</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Genesis Library
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Essential blockchain whitepapers, research documents, and educational resources for the Genesis One community
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Star className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Curated Content</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Hand-picked whitepapers and research from industry leaders
              </p>
            </Card>
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Eye className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-semibold text-lg">Free Access</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                All documents freely accessible to the community
              </p>
            </Card>
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Download className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-lg">Easy Download</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Download PDFs and documents for offline reading
              </p>
            </Card>
          </div>

          {/* Library Browser */}
          <LibraryBrowser />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Library;
