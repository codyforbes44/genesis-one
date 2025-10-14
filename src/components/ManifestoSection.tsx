import { Shield, Cpu, Globe, Lock } from "lucide-react";

const principles = [
  {
    icon: Shield,
    title: "Decentralization",
    description: "No single point of failure. No central authority. Pure peer-to-peer.",
    quote: "\"The root problem with conventional currency is all the trust that's required.\" - Satoshi"
  },
  {
    icon: Cpu,
    title: "Cryptographic Proof",
    description: "Mathematics over trust. Code over compliance. Verification over faith.",
    quote: "\"What is needed is an electronic payment system based on cryptographic proof.\" - Satoshi"
  },
  {
    icon: Globe,
    title: "Permissionless Access",
    description: "Open to all. Controlled by none. Accessible anywhere.",
    quote: "\"It's completely decentralized, with no central server or trusted parties.\" - Satoshi"
  },
  {
    icon: Lock,
    title: "Privacy by Design",
    description: "Your keys. Your coins. Your sovereignty.",
    quote: "\"The public can see that someone is sending an amount to someone else, but without information linking the transaction to anyone.\" - Satoshi"
  }
];

export const ManifestoSection = () => {
  return (
    <section id="manifesto" className="py-32 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-secondary via-primary to-accent bg-clip-text text-transparent">
              The Foundation
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Built on Satoshi's revolutionary principles of financial sovereignty and cryptographic freedom
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {principles.map((principle, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl border border-primary/20 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,255,229,0.15)] animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <principle.icon className="w-8 h-8 text-primary" />
                </div>

                <h3 className="text-2xl font-bold mb-3 text-foreground">
                  {principle.title}
                </h3>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {principle.description}
                </p>

                <div className="pt-4 border-t border-primary/20">
                  <p className="text-sm text-primary/80 font-mono italic">
                    {principle.quote}
                  </p>
                </div>
              </div>

              {/* Decorative Corner */}
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-secondary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
