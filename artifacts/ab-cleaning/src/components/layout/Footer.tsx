import { Sparkles, Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#1a2333] text-[#fcfbf9] pt-20 pb-10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-primary-foreground text-primary p-1.5 rounded-md flex items-center justify-center">
                <Sparkles size={20} />
              </div>
              <span className="font-serif font-bold text-xl tracking-tight">
                AB <span className="font-sans font-light opacity-60 mx-1">-</span> Cleaning
              </span>
            </div>
            <p className="text-[#fcfbf9]/70 text-sm leading-relaxed mb-6 max-w-xs">
              Trustworthy, polished cleaning services designed to make your life simpler and your home calmer.
            </p>
            <div className="flex items-center gap-4 text-[#fcfbf9]/70">
              <a href="#" className="hover:text-white transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-white transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-white transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-6">Services</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-[#fcfbf9]/70 hover:text-white text-sm transition-colors">Standard Cleaning</a></li>
              <li><a href="#" className="text-[#fcfbf9]/70 hover:text-white text-sm transition-colors">Deep Cleaning</a></li>
              <li><a href="#" className="text-[#fcfbf9]/70 hover:text-white text-sm transition-colors">Move-in / Move-out</a></li>
              <li><a href="#" className="text-[#fcfbf9]/70 hover:text-white text-sm transition-colors">Post Construction</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-6">Company</h4>
            <ul className="space-y-3">
              <li><a href="#how-it-works" className="text-[#fcfbf9]/70 hover:text-white text-sm transition-colors">How it Works</a></li>
              <li><a href="#reviews" className="text-[#fcfbf9]/70 hover:text-white text-sm transition-colors">Reviews</a></li>
              <li><a href="#faq" className="text-[#fcfbf9]/70 hover:text-white text-sm transition-colors">FAQ</a></li>
              <li><a href="#" className="text-[#fcfbf9]/70 hover:text-white text-sm transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#fcfbf9]/70 mt-0.5 shrink-0" />
                <span className="text-[#fcfbf9]/70 text-sm">123 Clean Street, Suite 400<br/>San Francisco, CA 94107</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[#fcfbf9]/70 shrink-0" />
                <span className="text-[#fcfbf9]/70 text-sm">(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[#fcfbf9]/70 shrink-0" />
                <span className="text-[#fcfbf9]/70 text-sm">hello@ab-cleaning.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#fcfbf9]/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#fcfbf9]/50 text-sm">
            © {new Date().getFullYear()} AB - Cleaning. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-[#fcfbf9]/50">
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
