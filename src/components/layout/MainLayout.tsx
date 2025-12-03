import { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "@/components/Footer";
import { ParticleField } from "@/components/ParticleField";

interface MainLayoutProps {
  children: ReactNode;
  showParticles?: boolean;
  className?: string;
}

export const MainLayout = ({ 
  children, 
  showParticles = false,
  className = "" 
}: MainLayoutProps) => {
  return (
    <div className={`relative min-h-screen bg-background text-foreground ${className}`}>
      {showParticles && <ParticleField />}
      <Header />
      <main className="pt-16">
        {children}
      </main>
      <Footer />
    </div>
  );
};
