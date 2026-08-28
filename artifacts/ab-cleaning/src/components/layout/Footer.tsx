import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';
import { Link } from 'wouter';

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-20 pb-10">
      <div className="container mx-auto px-6 lg:px-12 max-w-[1400px]">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex flex-col items-start group mb-6">
              <div className="text-white flex items-center justify-center transition-transform group-hover:scale-105 mb-2">
                <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 4L4 40H44L24 4Z" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M24 16L12 36H36L24 16Z" fill="currentColor"/>
                  <circle cx="24" cy="30" r="4" fill="var(--color-primary)" />
                </svg>
              </div>
              <span className="font-sans font-black italic text-sm tracking-widest text-white">
                AB CLEANING
              </span>
            </Link>
            <p className="text-primary-foreground/80 text-sm leading-relaxed mb-6 max-w-xs">
              De referentie voor professionele schoonmaak van vakantiehuizen, Airbnb's en gemene delen aan de Belgische kust.
            </p>
            <div className="flex items-center gap-4 text-primary-foreground/80">
              <a href="#" className="hover:text-white transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-white transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-sans font-bold text-lg mb-6">Diensten</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-primary-foreground/80 hover:text-white text-sm transition-colors">Vakantiehuizen</a></li>
              <li><a href="#services" className="text-primary-foreground/80 hover:text-white text-sm transition-colors">Airbnb's</a></li>
              <li><a href="#services" className="text-primary-foreground/80 hover:text-white text-sm transition-colors">Gemene Delen</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans font-bold text-lg mb-6">Navigatie</h4>
            <ul className="space-y-3">
              <li><a href="#hoe-het-werkt" className="text-primary-foreground/80 hover:text-white text-sm transition-colors">Hoe het werkt</a></li>
              <li><a href="#reviews" className="text-primary-foreground/80 hover:text-white text-sm transition-colors">Reviews</a></li>
              <li><a href="#faq" className="text-primary-foreground/80 hover:text-white text-sm transition-colors">FAQ</a></li>
              <li><a href="#contact" className="text-primary-foreground/80 hover:text-white text-sm transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary-foreground/80 mt-0.5 shrink-0" />
                <span className="text-primary-foreground/80 text-sm">Oostende, België<br/>Actief in de kustregio</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary-foreground/80 shrink-0" />
                <a href="tel:0465441812" className="text-primary-foreground/80 hover:text-white text-sm transition-colors">0465 44 18 12</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary-foreground/80 shrink-0" />
                <a href="mailto:info@abcleaning.be" className="text-primary-foreground/80 hover:text-white text-sm transition-colors">info@abcleaning.be</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} AB CLEANING. Alle rechten voorbehouden.
          </p>
          <div className="flex gap-6 text-sm text-primary-foreground/60">
            <a href="#" className="hover:text-white transition-colors">Algemene Voorwaarden</a>
            <a href="#" className="hover:text-white transition-colors">Privacybeleid</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
