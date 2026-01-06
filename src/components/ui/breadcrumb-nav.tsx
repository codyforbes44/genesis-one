import { ChevronRight, Home } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbNavProps {
  items?: BreadcrumbItem[];
  className?: string;
}

// Route label mappings
const routeLabels: Record<string, string> = {
  "": "Home",
  "portal": "Portal",
  "dashboard": "Dashboard",
  "wallet": "Wallet",
  "trade": "Trade Bots",
  "launchpad": "Launchpad",
  "rewards": "Rewards",
  "referrals": "Referrals",
  "swap": "Swap",
  "analyze": "Analyze",
  "grok": "SuperGrok",
  "discover": "Discover",
  "library": "Library",
  "insights": "Insights",
  "research": "Research",
  "network": "Network",
  "documentation": "Documentation",
  "explorer": "Explorer",
  "faucet": "Faucet",
  "whitepaper": "Whitepaper",
  "membership": "Membership",
  "community": "Community",
  "comparison": "Why Us",
  "apply": "Apply",
  "auth": "Sign In",
  "admin": "Admin",
  "requests": "Access Requests",
  "applications": "Applications",
  "members": "Members",
  "blockchain": "Blockchain",
  "api-keys": "API Keys",
  "analytics": "Analytics",
  "settings": "Settings",
  "manifesto": "Manifesto",
  "security": "Security",
  "privacy-policy": "Privacy Policy",
  "terms-of-service": "Terms of Service",
  "code-of-conduct": "Code of Conduct",
};

export const BreadcrumbNav = ({ items, className }: BreadcrumbNavProps) => {
  const location = useLocation();
  
  // Auto-generate breadcrumbs from path if items not provided
  const breadcrumbs: BreadcrumbItem[] = items || generateBreadcrumbs(location.pathname);

  if (breadcrumbs.length <= 1) return null;

  return (
    <nav 
      aria-label="Breadcrumb" 
      className={cn("flex items-center text-sm text-muted-foreground mb-4", className)}
    >
      <ol className="flex items-center gap-1 flex-wrap">
        <li>
          <Link 
            to="/" 
            className="hover:text-primary transition-colors flex items-center gap-1"
            aria-label="Home"
          >
            <Home className="w-4 h-4" />
          </Link>
        </li>
        
        {breadcrumbs.slice(1).map((item, index) => (
          <li key={item.path || index} className="flex items-center gap-1">
            <ChevronRight className="w-4 h-4 text-muted-foreground/50" />
            {item.path && index < breadcrumbs.length - 2 ? (
              <Link 
                to={item.path} 
                className="hover:text-primary transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-foreground font-medium" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

function generateBreadcrumbs(pathname: string): BreadcrumbItem[] {
  const segments = pathname.split("/").filter(Boolean);
  const breadcrumbs: BreadcrumbItem[] = [{ label: "Home", path: "/" }];
  
  let currentPath = "";
  
  for (const segment of segments) {
    currentPath += `/${segment}`;
    const label = routeLabels[segment] || segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, " ");
    breadcrumbs.push({ label, path: currentPath });
  }
  
  return breadcrumbs;
}
