import { cn } from "@/lib/utils";

interface XVerifiedBadgeProps {
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

export const XVerifiedBadge = ({ 
  size = 'md', 
  showLabel = false,
  className 
}: XVerifiedBadgeProps) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  return (
    <div className={cn("inline-flex items-center gap-1.5", className)}>
      {/* Gold Checkmark Badge - Premium Plus Verified Organization */}
      <svg 
        viewBox="0 0 22 22" 
        className={cn(sizes[size], "flex-shrink-0")}
        aria-label="Premium Plus Verified Organization"
      >
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5D07A" />
            <stop offset="50%" stopColor="#D4A843" />
            <stop offset="100%" stopColor="#B8860B" />
          </linearGradient>
        </defs>
        <path 
          d="M20.396 11c0-.757-.708-1.426-1.613-1.661.478-.788.478-1.812-.018-2.581-.496-.769-1.371-1.145-2.275-1.009-.178-.892-.719-1.681-1.582-2.082-.863-.401-1.833-.299-2.586.217C11.633 3.034 10.677 2.5 9.604 2.5c-1.073 0-2.029.534-2.718 1.384-.753-.516-1.723-.618-2.586-.217-.863.401-1.404 1.19-1.582 2.082-.904-.136-1.779.24-2.275 1.009-.496.769-.496 1.793-.018 2.581C-.48 9.574-1.188 10.243-1.188 11c0 .757.708 1.426 1.613 1.661-.478.788-.478 1.812.018 2.581.496.769 1.371 1.145 2.275 1.009.178.892.719 1.681 1.582 2.082.863.401 1.833.299 2.586-.217.689.85 1.645 1.384 2.718 1.384 1.073 0 2.029-.534 2.718-1.384.753.516 1.723.618 2.586.217.863-.401 1.404-1.19 1.582-2.082.904.136 1.779-.24 2.275-1.009.496-.769.496-1.793.018-2.581.905-.235 1.613-.904 1.613-1.661z" 
          fill="url(#goldGradient)"
          transform="translate(1, 0)"
        />
        <path 
          d="M9.604 15.125a.625.625 0 0 1-.442-.183l-3.125-3.125a.625.625 0 0 1 .884-.884l2.683 2.683 5.308-5.308a.625.625 0 0 1 .884.884l-5.75 5.75a.625.625 0 0 1-.442.183z" 
          fill="#1a1a1a"
          transform="translate(1, 0)"
        />
      </svg>
      {showLabel && (
        <span className="text-xs font-medium bg-gradient-to-r from-amber-400 to-yellow-600 bg-clip-text text-transparent">
          Verified Org
        </span>
      )}
    </div>
  );
};
