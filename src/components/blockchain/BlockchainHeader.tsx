import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import genesisLogo from "@/assets/chains/genesis.svg";

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Whitepaper', href: '/whitepaper' },
  { label: 'Explorer', href: '/explorer' },
  { label: 'Faucet', href: '/faucet' },
  { label: 'Docs', href: '/documentation' },
  { label: 'Community', href: '/community' },
  { label: 'GitHub', href: 'https://github.com', external: true },
];

export const BlockchainHeader = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'why', 'roadmap', 'specs'];
      const scrollPosition = window.scrollY + 150;

      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i]);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (link: typeof navLinks[0]) => {
    if (link.external) {
      window.open(link.href, '_blank');
    } else if (link.href.startsWith('#')) {
      const element = document.getElementById(link.href.slice(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(link.href);
    }
    setMobileMenuOpen(false);
  };

  const isActive = (link: typeof navLinks[0]) => {
    if (link.external) return false;
    return location.pathname === link.href;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo & Branding */}
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-3 text-left hover:opacity-80 transition-opacity"
          >
            <img 
              src={genesisLogo} 
              alt="Genesis One" 
              className="w-10 h-10 md:w-12 md:h-12 drop-shadow-[0_0_12px_rgba(0,212,170,0.4)]"
            />
            <div className="flex flex-col">
              <h1 className="font-serif text-xl md:text-2xl font-semibold text-foreground tracking-wide">
                רֵאשִׁית אֶחָד
              </h1>
              <span className="text-xs text-muted-foreground tracking-widest uppercase">
                Genesis One
              </span>
            </div>
          </button>

          {/* Center Tagline - Hidden on mobile */}
          <div className="hidden lg:flex flex-col items-center text-center">
            <p className="text-sm font-medium text-foreground">
              The First Honest Chain
            </p>
            <p className="text-xs text-muted-foreground">
              No pre-mine. No admin keys. No lies.
            </p>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link)}
                className={`group relative text-sm transition-colors duration-200 py-1 ${
                  isActive(link)
                    ? 'text-primary font-medium'
                    : 'text-muted-foreground hover:text-primary'
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300 origin-left ${
                    isActive(link)
                      ? 'w-full scale-x-100'
                      : 'w-full scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Tagline */}
        <div className="lg:hidden text-center mt-2 pb-1">
          <p className="text-xs text-muted-foreground">
            The First Honest Chain
          </p>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-border/50 pt-4">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link)}
                  className={`text-sm text-left transition-colors duration-200 py-1 ${
                    isActive(link)
                      ? 'text-primary font-medium'
                      : 'text-muted-foreground hover:text-primary'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};
