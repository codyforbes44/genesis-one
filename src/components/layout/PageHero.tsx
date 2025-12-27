import { LucideIcon } from "lucide-react";

interface PageHeroProps {
  /** Icon component to display in the badge */
  icon: LucideIcon;
  /** Text to display in the badge */
  badgeText: string;
  /** Main title of the page */
  title: string;
  /** Description text below the title */
  description: string;
  /** Optional size variant */
  size?: "default" | "large";
}

/**
 * Reusable hero section component for pages.
 * Displays a badge with icon, gradient title, and description.
 */
export function PageHero({ 
  icon: Icon, 
  badgeText, 
  title, 
  description,
  size = "default" 
}: PageHeroProps) {
  const isLarge = size === "large";
  
  return (
    <header className={`text-center ${isLarge ? 'mb-12' : 'mb-8'}`}>
      <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 ${isLarge ? 'mb-6' : 'mb-4'}`}>
        <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
        <span className="text-sm font-medium text-primary">{badgeText}</span>
      </div>
      <h1 className={`${isLarge ? 'text-4xl md:text-5xl' : 'text-3xl md:text-4xl'} font-bold ${isLarge ? 'mb-4' : 'mb-2'} bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent`}>
        {title}
      </h1>
      <p className={`${isLarge ? 'text-lg' : ''} text-muted-foreground max-w-2xl mx-auto`}>
        {description}
      </p>
    </header>
  );
}
