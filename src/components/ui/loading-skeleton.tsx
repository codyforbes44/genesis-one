import { cn } from "@/lib/utils";

// Card skeleton with shimmer effect
export const CardSkeleton = ({ className }: { className?: string }) => (
  <div className={cn("rounded-xl border border-border bg-card p-6 animate-pulse", className)}>
    <div className="space-y-3">
      <div className="h-4 bg-muted rounded w-1/3" />
      <div className="h-8 bg-muted rounded w-2/3" />
    </div>
  </div>
);

// Stat card skeleton
export const StatCardSkeleton = ({ className }: { className?: string }) => (
  <div className={cn("rounded-xl border border-border bg-card p-4 animate-pulse", className)}>
    <div className="space-y-2">
      <div className="h-3 bg-muted rounded w-1/2" />
      <div className="h-7 bg-muted rounded w-3/4" />
    </div>
  </div>
);

// Table row skeleton
export const TableRowSkeleton = ({ columns = 4 }: { columns?: number }) => (
  <tr className="border-b border-border animate-pulse">
    {Array.from({ length: columns }).map((_, i) => (
      <td key={i} className="p-4">
        <div className="h-4 bg-muted rounded" style={{ width: `${60 + Math.random() * 30}%` }} />
      </td>
    ))}
  </tr>
);

// List item skeleton
export const ListItemSkeleton = ({ className }: { className?: string }) => (
  <div className={cn("flex items-center gap-4 p-4 animate-pulse", className)}>
    <div className="w-10 h-10 bg-muted rounded-full flex-shrink-0" />
    <div className="flex-1 space-y-2">
      <div className="h-4 bg-muted rounded w-3/4" />
      <div className="h-3 bg-muted rounded w-1/2" />
    </div>
    <div className="h-6 bg-muted rounded w-16" />
  </div>
);

// Page header skeleton
export const PageHeaderSkeleton = () => (
  <div className="space-y-4 animate-pulse mb-8">
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 bg-muted rounded" />
      <div className="space-y-2">
        <div className="h-7 bg-muted rounded w-48" />
        <div className="h-4 bg-muted rounded w-72" />
      </div>
    </div>
  </div>
);

// Stats grid skeleton
export const StatsGridSkeleton = ({ 
  count = 4, 
  columns 
}: { 
  count?: number;
  /** Number of columns on md+ screens (default: matches count, max 4) */
  columns?: number;
}) => {
  const cols = columns ?? Math.min(count, 4);
  const gridClass = cols === 3 
    ? "grid grid-cols-1 md:grid-cols-3 gap-4"
    : cols === 2
    ? "grid grid-cols-2 gap-4"
    : "grid grid-cols-2 md:grid-cols-4 gap-4";
  
  return (
    <div className={gridClass}>
      {Array.from({ length: count }).map((_, i) => (
        <StatCardSkeleton key={i} />
      ))}
    </div>
  );
};

// Dashboard skeleton layout
export const DashboardSkeleton = () => (
  <div className="space-y-6 animate-pulse">
    <PageHeaderSkeleton />
    <StatsGridSkeleton />
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <CardSkeleton className="h-64" />
        <CardSkeleton className="h-48" />
      </div>
      <div className="space-y-6">
        <CardSkeleton className="h-40" />
        <CardSkeleton className="h-48" />
        <CardSkeleton className="h-36" />
      </div>
    </div>
  </div>
);

// Form skeleton
export const FormSkeleton = ({ fields = 4 }: { fields?: number }) => (
  <div className="space-y-6 animate-pulse">
    {Array.from({ length: fields }).map((_, i) => (
      <div key={i} className="space-y-2">
        <div className="h-4 bg-muted rounded w-24" />
        <div className="h-10 bg-muted rounded w-full" />
      </div>
    ))}
    <div className="h-10 bg-primary/50 rounded w-full mt-4" />
  </div>
);

// Chat message skeleton
export const ChatMessageSkeleton = ({ isUser = false }: { isUser?: boolean }) => (
  <div className={cn("flex gap-3 animate-pulse", isUser && "flex-row-reverse")}>
    <div className="w-8 h-8 bg-muted rounded-full flex-shrink-0" />
    <div className={cn("space-y-2 max-w-[80%]", isUser && "items-end")}>
      <div className="h-4 bg-muted rounded w-48" />
      <div className="h-4 bg-muted rounded w-64" />
      <div className="h-4 bg-muted rounded w-32" />
    </div>
  </div>
);

// Token/Crypto item skeleton
export const TokenSkeleton = () => (
  <div className="flex items-center justify-between p-4 border border-border rounded-lg animate-pulse">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-muted rounded-full" />
      <div className="space-y-2">
        <div className="h-4 bg-muted rounded w-20" />
        <div className="h-3 bg-muted rounded w-12" />
      </div>
    </div>
    <div className="text-right space-y-2">
      <div className="h-4 bg-muted rounded w-24" />
      <div className="h-3 bg-muted rounded w-16" />
    </div>
  </div>
);

// Chart skeleton
export const ChartSkeleton = ({ className }: { className?: string }) => (
  <div className={cn("rounded-xl border border-border bg-card p-6 animate-pulse", className)}>
    <div className="h-5 bg-muted rounded w-32 mb-4" />
    <div className="h-48 bg-muted/50 rounded flex items-end justify-around gap-2 p-4">
      {Array.from({ length: 7 }).map((_, i) => (
        <div
          key={i}
          className="bg-muted rounded-t w-full"
          style={{ height: `${30 + Math.random() * 70}%` }}
        />
      ))}
    </div>
  </div>
);

// Inline text shimmer effect
export const TextShimmer = ({ className, width = "w-24" }: { className?: string; width?: string }) => (
  <div className={cn("inline-block animate-pulse", className)}>
    <div className={cn("h-4 bg-muted rounded", width)} />
  </div>
);
