import React from "react";
import { cn } from "@/lib/utils";

interface ResponsiveTableProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Responsive table wrapper that enables horizontal scrolling on small screens
 */
export const ResponsiveTable = ({ children, className }: ResponsiveTableProps) => {
  return (
    <div className={cn("w-full overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0", className)}>
      <div className="min-w-[600px] sm:min-w-0">
        {children}
      </div>
    </div>
  );
};

interface MobileCardListProps<T> {
  items: T[];
  renderCard: (item: T, index: number) => React.ReactNode;
  className?: string;
  emptyMessage?: string;
}

/**
 * Mobile-friendly card list for displaying data that would otherwise be in a table
 */
export function MobileCardList<T>({ 
  items, 
  renderCard, 
  className,
  emptyMessage = "No items to display"
}: MobileCardListProps<T>) {
  if (items.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className={cn("space-y-3", className)}>
      {items.map((item, index) => renderCard(item, index))}
    </div>
  );
}

interface ResponsiveGridProps {
  children: React.ReactNode;
  cols?: {
    default?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  gap?: number;
  className?: string;
}

/**
 * Responsive grid with configurable column counts at different breakpoints
 */
export const ResponsiveGrid = ({ 
  children, 
  cols = { default: 1, sm: 2, md: 3, lg: 4 },
  gap = 4,
  className 
}: ResponsiveGridProps) => {
  const gridCols = [
    cols.default && `grid-cols-${cols.default}`,
    cols.sm && `sm:grid-cols-${cols.sm}`,
    cols.md && `md:grid-cols-${cols.md}`,
    cols.lg && `lg:grid-cols-${cols.lg}`,
    cols.xl && `xl:grid-cols-${cols.xl}`,
  ].filter(Boolean).join(" ");

  return (
    <div className={cn(`grid gap-${gap} ${gridCols}`, className)}>
      {children}
    </div>
  );
};

interface TouchTargetProps {
  children: React.ReactNode;
  className?: string;
  asChild?: boolean;
}

/**
 * Wrapper to ensure minimum touch target size of 44px for accessibility
 */
export const TouchTarget = React.forwardRef<HTMLDivElement, TouchTargetProps>(
  ({ children, className, asChild }, ref) => {
    if (asChild) {
      return <>{children}</>;
    }
    
    return (
      <div 
        ref={ref}
        className={cn("min-h-[44px] min-w-[44px] flex items-center justify-center", className)}
      >
        {children}
      </div>
    );
  }
);

TouchTarget.displayName = "TouchTarget";
