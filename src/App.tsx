import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { SkipToContent } from "./hooks/useAccessibility";
import BlockchainHome from "./pages/BlockchainHome";
import Whitepaper from "./pages/Whitepaper";
import Home from "./pages/Home";
import Manifesto from "./pages/Manifesto";
import Membership from "./pages/Membership";
import Network from "./pages/Network";
import Grok from "./pages/Grok";
import Auth from "./pages/Auth";
import Admin from "./pages/Admin";
import Launchpad from "./pages/Launchpad";
import Swap from "./pages/Swap";
import Trade from "./pages/Trade";
import Analyze from "./pages/Analyze";
import Wallet from "./pages/Wallet";
import Rewards from "./pages/Rewards";
import Discover from "./pages/Discover";
import Library from "./pages/Library";
import Insights from "./pages/Insights";
import RequestAccess from "./pages/RequestAccess";
import Research from "./pages/Research";
import Documentation from "./pages/Documentation";
import CodeRepository from "./pages/CodeRepository";
import Security from "./pages/Security";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import CodeOfConduct from "./pages/CodeOfConduct";
import Comparison from "./pages/Comparison";
import Apply from "./pages/Apply";
import Community from "./pages/Community";
import Referrals from "./pages/Referrals";
import Dashboard from "./pages/Dashboard";
import Faucet from "./pages/Faucet";
import Explorer from "./pages/Explorer";
import NotFound from "./pages/NotFound";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { PWAInstallPrompt } from "./components/PWAInstallPrompt";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 3,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      staleTime: 5 * 60 * 1000,
    },
  },
});

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SkipToContent />
        <Toaster />
        <Sonner />
        <PWAInstallPrompt />
      <BrowserRouter>
        <Routes>
          {/* New blockchain landing page */}
          <Route path="/" element={<BlockchainHome />} />
          <Route path="/whitepaper" element={<Whitepaper />} />
          <Route path="/faucet" element={<Faucet />} />
          <Route path="/explorer" element={<Explorer />} />
          
          {/* Legacy investor portal (accessible via /portal) */}
          <Route path="/portal" element={<Home />} />
          <Route path="/manifesto" element={<Manifesto />} />
          <Route path="/membership" element={<Membership />} />
          <Route path="/network" element={<Network />} />
          <Route path="/grok" element={<Grok />} />
          <Route path="/launchpad" element={<Launchpad />} />
          <Route path="/swap" element={<Swap />} />
          <Route path="/trade" element={<Trade />} />
          <Route path="/analyze" element={<Analyze />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/rewards" element={<Rewards />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/library" element={<Library />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/request-access" element={<RequestAccess />} />
          <Route path="/research" element={<Research />} />
          <Route path="/documentation" element={<Documentation />} />
          <Route path="/code-repository" element={<CodeRepository />} />
          <Route path="/security" element={<Security />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/code-of-conduct" element={<CodeOfConduct />} />
          <Route path="/comparison" element={<Comparison />} />
          <Route path="/apply" element={<ProtectedRoute><Apply /></ProtectedRoute>} />
          <Route path="/community" element={<Community />} />
          <Route path="/referrals" element={<ProtectedRoute><Referrals /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/wallet" element={<ProtectedRoute><Wallet /></ProtectedRoute>} />
          <Route path="/trade" element={<ProtectedRoute><Trade /></ProtectedRoute>} />
          <Route path="/rewards" element={<ProtectedRoute><Rewards /></ProtectedRoute>} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/admin/*" element={<ProtectedRoute><Admin /></ProtectedRoute>} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
</ErrorBoundary>
);

export default App;
