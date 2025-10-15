import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Michael R.",
    title: "Former Goldman Sachs MD",
    portfolio: "$180M Portfolio",
    quote: "Genesis One gave me access to deals I couldn't get through traditional channels. Their pre-seed allocation in Layer 2 scaling returned 47x in 18 months.",
    rating: 5,
    return: "+4,700% ROI"
  },
  {
    name: "Sarah K.",
    title: "Tech Startup Founder (3 exits)",
    portfolio: "$95M Portfolio",
    quote: "The network alone is worth the membership. I've co-invested with a16z twice through Genesis One connections. Their diligence process is institutional grade.",
    rating: 5,
    return: "+892% ROI"
  },
  {
    name: "David L.",
    title: "Family Office CIO",
    portfolio: "$420M Portfolio",
    quote: "We allocate $50M annually through Genesis One. The AI-powered analytics and early-stage access have consistently outperformed our traditional VC funds.",
    rating: 5,
    return: "+1,240% ROI"
  }
];

const metrics = [
  { value: "98%", label: "Member Satisfaction" },
  { value: "4.9/5", label: "Platform Rating" },
  { value: "$2.8B", label: "Member AUM" },
  { value: "23", label: "Unicorn Exits" }
];

export const TestimonialsSection = () => {
  return (
    <section className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <Badge className="mb-6 px-6 py-2 text-sm font-semibold bg-primary/10 text-primary border-primary/30">
            <Star className="w-4 h-4 mr-2" />
            MEMBER SUCCESS STORIES
          </Badge>
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary via-secondary to-success bg-clip-text text-transparent">
              Elite Results
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join the investors who are consistently capturing outsized returns in crypto
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-20">
          {testimonials.map((testimonial, i) => (
            <Card 
              key={i}
              className="p-8 bg-card/80 backdrop-blur-xl border-2 border-primary/20 hover:border-secondary/40 transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,215,0,0.15)] group relative"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-secondary/10 group-hover:text-secondary/20 transition-colors" />
              
              <div className="relative z-10 space-y-6">
                {/* Rating */}
                <div className="flex items-center gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-muted-foreground leading-relaxed italic">
                  "{testimonial.quote}"
                </p>

                {/* ROI Badge */}
                <Badge className="bg-success/10 text-success border-success/30 font-mono font-bold">
                  {testimonial.return}
                </Badge>

                {/* Author */}
                <div className="pt-6 border-t border-primary/20">
                  <div className="font-bold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.title}</div>
                  <div className="text-xs text-secondary font-semibold mt-1">{testimonial.portfolio}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Metrics Bar */}
        <div className="max-w-5xl mx-auto">
          <Card className="p-8 bg-gradient-to-r from-card/50 to-card/80 backdrop-blur-xl border-2 border-secondary/20">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {metrics.map((metric, i) => (
                <div key={i} className="text-center">
                  <div className="text-4xl font-bold text-secondary mb-2">
                    {metric.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
