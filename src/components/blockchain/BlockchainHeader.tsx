import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#hero', id: 'hero' },
  { label: 'Why', href: '#why', id: 'why' },
  { label: 'Roadmap', href: '#roadmap', id: 'roadmap' },
  { label: 'Specs', href: '#specs', id: 'specs' },
  { label: 'Whitepaper', href: '/whitepaper' },
  { label: 'GitHub', href: 'https://github.com', external: true },
];

export const BlockchainHeader = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks
        .filter(link => link.id)
        .map(link => ({
          id: link.id!,
          element: document.getElementById(link.id!),
        }));

      const scrollPosition = window.scrollY + 150;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section.element && section.element.offsetTop <= scrollPosition) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo & Branding */}
          <div className="flex flex-col">
            <h1 className="font-serif text-2xl md:text-3xl font-semibold text-foreground tracking-wide">
              רֵאשִׁית אֶחָד
            </h1>
            <span className="text-xs md:text-sm text-muted-foreground tracking-widest uppercase">
              Genesis One
            </span>
          </div>

          {/* Center Tagline - Hidden on mobile */}
          <div className="hidden lg:flex flex-col items-center text-center">
            <p className="text-sm font-medium text-foreground">
              The First Honest Chain
            </p>
            <p className="text-xs text-muted-foreground">
              We don't sell dreams. We build blocks.
            </p>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className={`group relative text-sm transition-colors duration-200 py-1 ${
                  !link.external && activeSection === link.id
                    ? 'text-primary font-medium'
                    : 'text-muted-foreground hover:text-primary'
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300 origin-left ${
                    !link.external && activeSection === link.id
                      ? 'w-full scale-x-100'
                      : 'w-full scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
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
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className={`text-sm transition-colors duration-200 py-1 ${
                    !link.external && activeSection === link.id
                      ? 'text-primary font-medium'
                      : 'text-muted-foreground hover:text-primary'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};
