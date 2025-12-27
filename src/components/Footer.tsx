import { Github, Twitter, MessageSquare, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import { XVerifiedBadge } from "@/components/XVerifiedBadge";

export const Footer = () => {
  return (
    <footer className="relative py-12 md:py-16 border-t border-primary/20 bg-card/30 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-8 md:mb-12">
          {/* Brand */}
          <div className="space-y-4 col-span-1 sm:col-span-2 lg:col-span-1">
            <Link to="/">
              <h3 className="text-xl md:text-2xl font-bold hover:opacity-80 transition-opacity">
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  רֵאשִׁית אֶחָד
                </span>
              </h3>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Elite blockchain investment syndicate. $2.8B+ AUM. 347% average annual returns.
            </p>
            <div className="flex gap-3">
              <a
                href="https://x.com/Genesis1io"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500/20 to-yellow-600/20 hover:from-amber-500/30 hover:to-yellow-600/30 flex items-center justify-center transition-all duration-300 hover:scale-110 border border-amber-500/30"
                aria-label="X (Twitter) - Verified Organization"
              >
                <Twitter className="w-5 h-5 text-amber-500" />
                <div className="absolute -top-1 -right-1">
                  <XVerifiedBadge size="sm" />
                </div>
              </a>
              <a
                href="https://github.com/genesisone"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5 text-primary" />
              </a>
              <a
                href="https://t.me/genesisone"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Telegram"
              >
                <MessageSquare className="w-5 h-5 text-primary" />
              </a>
            </div>
            {/* Verified Badge */}
            <div className="flex items-center gap-2 pt-2">
              <XVerifiedBadge size="md" showLabel />
              <span className="text-xs text-muted-foreground">on X</span>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-bold text-foreground mb-3 md:mb-4 text-sm md:text-base">Platform</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/manifesto" className="text-sm text-muted-foreground hover:text-secondary transition-colors duration-200">
                  Investment Thesis
                </Link>
              </li>
              <li>
                <Link to="/membership" className="text-sm text-muted-foreground hover:text-secondary transition-colors duration-200">
                  Membership Tiers
                </Link>
              </li>
              <li>
                <Link to="/apply" className="text-sm text-muted-foreground hover:text-secondary transition-colors duration-200">
                  Apply Now
                </Link>
              </li>
              <li>
                <Link to="/insights" className="text-sm text-muted-foreground hover:text-secondary transition-colors duration-200">
                  Market Intelligence
                </Link>
              </li>
              <li>
                <Link to="/comparison" className="text-sm text-muted-foreground hover:text-secondary transition-colors duration-200">
                  Why Us?
                </Link>
              </li>
              <li>
                <Link to="/community" className="text-sm text-muted-foreground hover:text-secondary transition-colors duration-200">
                  Community Preview
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold text-foreground mb-3 md:mb-4 text-sm md:text-base">Resources</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/library" className="text-sm text-muted-foreground hover:text-secondary transition-colors duration-200">
                  Knowledge Library
                </Link>
              </li>
              <li>
                <Link to="/research" className="text-sm text-muted-foreground hover:text-secondary transition-colors duration-200">
                  Research Reports
                </Link>
              </li>
              <li>
                <Link to="/documentation" className="text-sm text-muted-foreground hover:text-secondary transition-colors duration-200">
                  Documentation
                </Link>
              </li>
              <li>
                <Link to="/code-repository" className="text-sm text-muted-foreground hover:text-secondary transition-colors duration-200">
                  Code Repository
                </Link>
              </li>
              <li>
                <Link to="/security" className="text-sm text-muted-foreground hover:text-secondary transition-colors duration-200">
                  Security
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-foreground mb-3 md:mb-4 text-sm md:text-base">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/privacy-policy" className="text-sm text-muted-foreground hover:text-secondary transition-colors duration-200">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="text-sm text-muted-foreground hover:text-secondary transition-colors duration-200">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/code-of-conduct" className="text-sm text-muted-foreground hover:text-secondary transition-colors duration-200">
                  Code of Conduct
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 md:pt-8 border-t border-primary/20 flex flex-col sm:flex-row justify-between items-center gap-3 md:gap-4">
          <p className="text-xs md:text-sm text-muted-foreground text-center sm:text-left">
            © 2009-{new Date().getFullYear()} רֵאשִׁית אֶחָד LLC. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
            <Shield className="w-4 h-4 text-secondary flex-shrink-0" />
            <span className="font-mono">SOC 2 Certified</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
