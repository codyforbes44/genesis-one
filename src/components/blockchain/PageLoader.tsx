import { useState, useEffect } from 'react';
import genesisLogo from "@/assets/chains/genesis.svg";

export const PageLoader = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(() => setIsVisible(false), 500);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-background transition-opacity duration-500 ${
        isLoading ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="flex flex-col items-center gap-6">
        {/* Animated logo/text */}
        <div className="relative flex flex-col items-center">
          <img 
            src={genesisLogo} 
            alt="Genesis One" 
            className="w-16 h-16 md:w-20 md:h-20 animate-pulse drop-shadow-[0_0_20px_rgba(0,212,170,0.5)]"
          />
          <h1 className="font-serif text-3xl md:text-4xl font-semibold text-foreground tracking-wide mt-4">
            רֵאשִׁית אֶחָד
          </h1>
          <span className="block text-center text-sm text-muted-foreground tracking-widest uppercase mt-2">
            Genesis One
          </span>
        </div>

        {/* Loading bar */}
        <div className="w-48 h-0.5 bg-border/30 rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary rounded-full animate-[loading_1.2s_ease-in-out]"
            style={{
              animation: 'loading 1.2s ease-in-out forwards',
            }}
          />
        </div>

        {/* Tagline */}
        <p className="text-xs text-muted-foreground">
          Building the first honest block...
        </p>
      </div>

      <style>{`
        @keyframes loading {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
};
