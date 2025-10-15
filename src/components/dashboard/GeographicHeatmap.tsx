import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Location {
  country: string;
  city: string | null;
  count: number;
}

export const GeographicHeatmap = () => {
  const [locations, setLocations] = useState<Location[]>([]);
  const [totalMembers, setTotalMembers] = useState(0);

  useEffect(() => {
    const fetchLocations = async () => {
      const { data } = await supabase
        .from("member_locations")
        .select("country, city")
        .eq("is_public", true);

      if (data) {
        // Aggregate by country
        const countryMap = new Map<string, { country: string; cities: Set<string>; count: number }>();
        
        data.forEach((loc) => {
          if (!countryMap.has(loc.country)) {
            countryMap.set(loc.country, { country: loc.country, cities: new Set(), count: 0 });
          }
          const entry = countryMap.get(loc.country)!;
          entry.count++;
          if (loc.city) entry.cities.add(loc.city);
        });

        const aggregated = Array.from(countryMap.values())
          .map((entry) => ({
            country: entry.country,
            city: entry.cities.size > 0 ? Array.from(entry.cities).join(", ") : null,
            count: entry.count,
          }))
          .sort((a, b) => b.count - a.count);

        setLocations(aggregated);
        setTotalMembers(data.length);
      }
    };

    fetchLocations();
  }, []);

  const topLocations = locations.slice(0, 8);

  return (
    <section className="py-20 bg-gradient-to-b from-background to-background/50">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <Badge className="mb-4 px-6 py-2">
            <Users className="w-4 h-4 mr-2" />
            Global Network
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Member Distribution
          </h2>
          <p className="text-lg text-muted-foreground">
            Our elite community spans across major financial hubs worldwide
          </p>
        </div>

        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              Geographic Presence
            </CardTitle>
            <CardDescription>
              {totalMembers}+ members across {locations.length} countries
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {topLocations.map((location, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg border border-border/40 hover:border-primary/40 transition-all bg-card/50"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm">{location.country}</h4>
                      {location.city && (
                        <p className="text-xs text-muted-foreground mt-1">{location.city}</p>
                      )}
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {location.count}
                    </Badge>
                  </div>
                  <div className="h-1 bg-secondary/20 rounded-full overflow-hidden mt-3">
                    <div
                      className="h-full bg-secondary transition-all"
                      style={{
                        width: `${(location.count / topLocations[0].count) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-border/40">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{locations.length}</div>
                <div className="text-xs text-muted-foreground">Countries</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{totalMembers}+</div>
                <div className="text-xs text-muted-foreground">Total Members</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">$2.8B</div>
                <div className="text-xs text-muted-foreground">Combined AUM</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">127</div>
                <div className="text-xs text-muted-foreground">Active Deals</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
