import { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "@/components/Footer";
import { ParticleField } from "@/components/ParticleField";
import MobileBottomNav from "./MobileBottomNav";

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
      <main id="main-content" className="pt-16 pb-20 lg:pb-0" tabIndex={-1}>
        {children}
      </main>
      <div className="pb-20 lg:pb-0">
        <Footer />
      </div>
      <MobileBottomNav />
    </div>
  );
};
