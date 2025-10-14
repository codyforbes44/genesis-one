import { useEffect, useState } from "react";
import { Activity, Users, Globe, Lock } from "lucide-react";

const stats = [
  { label: "Active Members", icon: Users, getValue: () => Math.floor(Math.random() * 100) + 1337 },
  { label: "Network Nodes", icon: Globe, getValue: () => Math.floor(Math.random() * 50) + 450 },
  { label: "Projects Incubated", icon: Activity, getValue: () => Math.floor(Math.random() * 10) + 89 },
  { label: "Security Level", icon: Lock, getValue: () => "Military Grade" }
];

export const NetworkStatus = () => {
  const [values, setValues] = useState<Record<string, string | number>>({});

  useEffect(() => {
    const updateStats = () => {
      const newValues: Record<string, string | number> = {};
      stats.forEach(stat => {
        newValues[stat.label] = stat.getValue();
      });
      setValues(newValues);
    };

    updateStats();
    const interval = setInterval(updateStats, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 relative border-y border-primary/20 bg-card/30 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center animate-fade-in group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <stat.icon className="w-8 h-8 text-primary" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-2 font-mono">
                {values[stat.label] || "..."}
              </div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Animated Scanline */}
      <div className="scanline" />
    </section>
  );
};
