import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, Sparkles, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { name: 'Diensten', href: '#diensten' },
  { name: 'Over Ons', href: '#over-ons' },
  { name: 'Reviews', href: '#reviews' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    if (!href.startsWith('#')) {
      setLocation(href);
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md shadow-sm py-4 border-b border-border'
          : 'bg-background py-6 border-b border-border/60'
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12 max-w-[1400px] flex items-center justify-between">
        <Link href="/" className="flex flex-col items-center group">
          <div className="text-primary flex items-center justify-center transition-transform group-hover:scale-105">
            <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M24 4L4 40H44L24 4Z" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M24 16L12 36H36L24 16Z" fill="currentColor"/>
              <circle cx="24" cy="30" r="4" fill="var(--color-background)" />
            </svg>
          </div>
          <span className="font-sans font-black italic text-sm tracking-widest text-foreground mt-1">
            AB CLEANING
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm font-medium text-foreground hover:text-primary transition-colors py-1"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Call Us */}
        <div className="hidden md:flex flex-col items-end">
          <span className="text-xs text-foreground/70 font-medium mb-0.5">Call Us</span>
          <a href="tel:0465441812" className="text-base font-bold text-foreground hover:text-primary transition-colors">
            0465 44 18 12
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-foreground p-2 -mr-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b shadow-lg overflow-hidden"
          >
            <nav className="flex flex-col px-6 py-4 gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-base font-medium text-foreground py-2 border-b border-border/50"
                >
                  {link.name}
                </a>
              ))}
              <div className="flex flex-col py-2 mt-2">
                <span className="text-xs text-foreground/70 font-medium">Call Us</span>
                <a href="tel:0465441812" className="text-lg font-bold text-foreground">
                  0465 44 18 12
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
