import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { FileText, Github, Search, Mail, Play, Twitter } from 'lucide-react';
import { NodeSetupModal } from './NodeSetupModal';
import { XVerifiedBadge } from '@/components/XVerifiedBadge';
import genesisLogo from "@/assets/chains/genesis.svg";

const footerLinks = [
  { label: 'Whitepaper', href: '/whitepaper', icon: FileText },
  { label: 'GitHub Repo', href: 'https://github.com/genesis-one', icon: Github, external: true },
  { label: 'Block Explorer', href: '/explorer', icon: Search },
  { label: 'Contact', href: 'mailto:hello@genesis-one.io', icon: Mail, external: true },
];

export const BlockchainFooter = () => {
  const [nodeModalOpen, setNodeModalOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <footer className="border-t border-border bg-background">
      {/* Bottom CTA */}
      <div className="py-16 text-center border-b border-border">
        <p className="text-xl md:text-2xl text-foreground mb-6 max-w-2xl mx-auto px-4">
          Ready to mine the first honest block?
        </p>
        <Button
          size="lg"
          className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-medium gap-2"
          onClick={() => setNodeModalOpen(true)}
        >
          <Play size={20} />
          Run a node today
        </Button>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Branding */}
          <Link to="/" className="flex items-center gap-3 text-center md:text-left hover:opacity-80 transition-opacity">
            <img 
              src={genesisLogo} 
              alt="Genesis One" 
              className="w-10 h-10"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif text-xl font-semibold text-foreground">
                  רֵאשִׁית אֶחָד
                </h3>
                <XVerifiedBadge size="sm" />
              </div>
              <p className="text-sm text-muted-foreground">Genesis One</p>
            </div>
          </Link>

          {/* Social & Verified Badge */}
          <div className="flex items-center gap-4">
            <a
              href="https://x.com/Genesis1io"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-500/10 to-yellow-600/10 hover:from-amber-500/20 hover:to-yellow-600/20 border border-amber-500/30 transition-all"
            >
              <Twitter size={18} className="text-amber-500" />
              <span className="text-sm font-medium text-foreground">@Genesis1io</span>
              <XVerifiedBadge size="sm" />
            </a>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
            {footerLinks.map((link) => (
              link.external ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <link.icon size={16} />
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.label}
                  to={link.href}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <link.icon size={16} />
                  {link.label}
                </Link>
              )
            ))}
          </nav>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            Genesis One is not an investment opportunity. It is infrastructure.
          </p>
          <p className="text-xs text-muted-foreground/60 mt-4">
            © {new Date().getFullYear()} Genesis One. All code is open source.
          </p>
        </div>
      </div>

      <NodeSetupModal open={nodeModalOpen} onOpenChange={setNodeModalOpen} />
    </footer>
  );
};
