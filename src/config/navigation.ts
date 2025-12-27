import {
  Home,
  Layers,
  TrendingUp,
  FileText,
  Users,
  Gift,
  Wallet,
  Bot,
  Rocket,
  ArrowRightLeft,
  LineChart,
  BookOpen,
  Compass,
  Sparkles,
  MessageSquare,
  Search,
  Shield,
  Lock,
  Globe,
  Droplets,
  Newspaper,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  path: string;
  label: string;
  icon: LucideIcon;
  authRequired?: boolean;
  description?: string;
}

export interface NavCategory {
  label: string;
  items: NavItem[];
}

// Primary navigation items (always visible in header)
export const primaryNavItems: NavItem[] = [
  { path: "/", label: "Home", icon: Home },
  { path: "/membership", label: "Membership", icon: Layers },
  { path: "/community", label: "Community", icon: Users },
  { path: "/comparison", label: "Why Us?", icon: TrendingUp },
];

// Member-only navigation (sidebar for authenticated users)
export const memberNavItems: NavItem[] = [
  { path: "/dashboard", label: "Dashboard", icon: Layers, authRequired: true },
  { path: "/wallet", label: "Wallet", icon: Wallet, authRequired: true },
  { path: "/trade", label: "Trade Bots", icon: Bot, authRequired: true },
  { path: "/launchpad", label: "Launchpad", icon: Rocket, authRequired: true },
  { path: "/rewards", label: "Rewards", icon: Gift, authRequired: true },
  { path: "/referrals", label: "Referrals", icon: Users, authRequired: true },
];

// Tools dropdown items
export const toolsNavItems: NavItem[] = [
  { path: "/swap", label: "Swap", icon: ArrowRightLeft, description: "Token exchange" },
  { path: "/analyze", label: "Analyze", icon: LineChart, description: "AI token analysis" },
  { path: "/grok", label: "SuperGrok", icon: Sparkles, description: "AI assistant" },
  { path: "/discover", label: "Discover", icon: Compass, description: "Explore apps" },
];

// Resources dropdown items
export const resourcesNavItems: NavItem[] = [
  { path: "/library", label: "Library", icon: BookOpen, description: "Documents & guides" },
  { path: "/insights", label: "Insights", icon: TrendingUp, description: "Market intel" },
  { path: "/research", label: "Research", icon: Newspaper, description: "AI reports" },
  { path: "/network", label: "Network", icon: MessageSquare, description: "Status & nodes" },
  { path: "/documentation", label: "Docs", icon: FileText, description: "Technical docs" },
];

// Blockchain/Explorer items
export const blockchainNavItems: NavItem[] = [
  { path: "/blockchain", label: "Genesis One", icon: Globe, description: "Layer 1 chain" },
  { path: "/explorer", label: "Explorer", icon: Search, description: "Block explorer" },
  { path: "/faucet", label: "Faucet", icon: Droplets, description: "Test tokens" },
  { path: "/whitepaper", label: "Whitepaper", icon: FileText, description: "Technical paper" },
];

// Legal/info pages
export const infoNavItems: NavItem[] = [
  { path: "/manifesto", label: "Manifesto", icon: FileText },
  { path: "/security", label: "Security", icon: Shield },
  { path: "/privacy-policy", label: "Privacy", icon: Lock },
  { path: "/terms-of-service", label: "Terms", icon: FileText },
  { path: "/code-of-conduct", label: "Code of Conduct", icon: Users },
];

// Mobile navigation categories
export const mobileNavCategories: NavCategory[] = [
  {
    label: "Main",
    items: primaryNavItems,
  },
  {
    label: "Member Area",
    items: memberNavItems,
  },
  {
    label: "Tools",
    items: toolsNavItems,
  },
  {
    label: "Resources",
    items: resourcesNavItems,
  },
  {
    label: "Blockchain",
    items: blockchainNavItems,
  },
];

// All navigation items combined (for search, etc.)
export const allNavItems: NavItem[] = [
  ...primaryNavItems,
  ...memberNavItems,
  ...toolsNavItems,
  ...resourcesNavItems,
  ...blockchainNavItems,
  ...infoNavItems,
  { path: "/apply", label: "Apply", icon: FileText },
];
