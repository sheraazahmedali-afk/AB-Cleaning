import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, Sparkles, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '@assets/ABcleaning_Logo_website_1787916165240.png';
import phoneTile from '@assets/Rectangle_6_1787924486524.png';
import phoneIcon from '@assets/Vector_1787924486524.svg';

const NAV_LINKS = [
  { name: 'Diensten', href: '#diensten' },
  { name: 'Over Ons', href: '/over-ons' },
  { name: 'Reviews', href: '/reviews' },
  { name: 'FAQ', href: '/veelgestelde-vragen' },
  { name: 'Contact', href: '/contact' },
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

    const scrollToTarget = () => {
      const target = document.querySelector(href);

      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }

      setLocation(`/${href}`);
      window.setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 320);
    };

    if (isMobileMenuOpen) {
      window.setTimeout(scrollToTarget, 260);
    } else {
      scrollToTarget();
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/95 py-3 shadow-sm backdrop-blur-md border-b border-border'
          : 'bg-background py-4 border-b border-border/60'
      }`}
    >
      <div className="container mx-auto flex max-w-[1720px] items-center px-6 lg:px-[52px]">
        <Link href="/" className="group flex items-center">
          <div className="relative h-12 w-[68px] overflow-hidden mix-blend-multiply transition-transform group-hover:scale-105">
            <img
              src={logo}
              alt="AB Cleaning"
              className="absolute left-[-17px] top-[-11px] max-w-none w-[98px]"
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="ml-auto mr-14 hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="py-1 text-base font-medium text-foreground transition-colors hover:text-primary"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Call Us */}
        <div className="hidden items-center gap-3 md:flex">
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[12px]">
            <img src={phoneTile} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full" />
            <img src={phoneIcon} alt="" aria-hidden="true" className="relative h-6 w-6" />
          </div>
          <div className="flex flex-col items-start">
            <span className="mb-0.5 text-xs font-normal text-foreground/70">Call Us</span>
            <a href="tel:0465441812" className="text-base font-bold text-foreground transition-colors hover:text-primary">
              0465 44 18 12
            </a>
          </div>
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
              <div className="mt-2 flex items-center gap-3 py-2">
                <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[12px]">
                  <img src={phoneTile} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full" />
                  <img src={phoneIcon} alt="" aria-hidden="true" className="relative h-6 w-6" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-normal text-foreground/70">Call Us</span>
                  <a href="tel:0465441812" className="text-lg font-bold text-foreground">
                    0465 44 18 12
                  </a>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
