import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Rocket, Calendar, DollarSign, CheckCircle2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface Deal {
  id: string;
  deal_name: string;
  category: string;
  stage: string;
  target_raise: number;
  min_investment: number;
  expected_close_date: string;
  description: string;
  highlights: any; // Using any since Json type can be string[] in this case
  is_featured: boolean;
}

export const UpcomingDeals = () => {
  const [deals, setDeals] = useState<Deal[]>([]);

  useEffect(() => {
    const fetchDeals = async () => {
      const { data } = await supabase
        .from("upcoming_deals")
        .select("*")
        .eq("is_active", true)
        .order("expected_close_date")
        .limit(4);
      if (data) setDeals(data);
    };

    fetchDeals();

    const channel = supabase
      .channel("upcoming-deals-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "upcoming_deals",
        },
        fetchDeals
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  if (deals.length === 0) return null;

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4 px-6 py-2">
            <Rocket className="w-4 h-4 mr-2" />
            Deal Pipeline
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Upcoming Investment Opportunities
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Preview of exclusive deals closing soon for members
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {deals.map((deal) => (
            <Card
              key={deal.id}
              className={`border-primary/20 hover:border-primary/40 transition-all ${
                deal.is_featured ? "ring-2 ring-primary/20" : ""
              }`}
            >
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <CardTitle className="text-xl mb-1">{deal.deal_name}</CardTitle>
                    <div className="flex gap-2">
                      <Badge variant="secondary">{deal.category}</Badge>
                      <Badge variant="outline">{deal.stage}</Badge>
                    </div>
                  </div>
                  {deal.is_featured && (
                    <Badge className="bg-gradient-to-r from-secondary to-secondary/80">
                      Featured
                    </Badge>
                  )}
                </div>
                <CardDescription className="text-sm mt-3">
                  {deal.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Target Raise</div>
                    <div className="font-semibold flex items-center gap-1">
                      <DollarSign className="w-4 h-4 text-primary" />
                      ${(deal.target_raise / 1000000).toFixed(1)}M
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Min Investment</div>
                    <div className="font-semibold">${(deal.min_investment / 1000).toFixed(0)}K</div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>
                    Closing {formatDistanceToNow(new Date(deal.expected_close_date), { addSuffix: true })}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-semibold text-muted-foreground uppercase">Highlights</div>
                  {Array.isArray(deal.highlights) && deal.highlights.slice(0, 3).map((highlight: string, index: number) => (
                    <div key={index} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                <Button variant="outline" className="w-full">
                  Request Deal Access
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground mb-4">
            Members get early access to 50+ deals per year
          </p>
          <Button size="lg" onClick={() => window.location.href = "/apply"}>
            Apply for Membership
          </Button>
        </div>
      </div>
    </section>
  );
};
