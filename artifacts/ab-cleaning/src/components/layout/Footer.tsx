import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { SiteArrow } from '@/components/ui/site-arrow';
import ctaShape from '@assets/Rectangle_9_1787922227153.png';

const quickLinks = [
  ['Home', '#home'],
  ['Diensten', '#services'],
  ['Over ons', '#over-ons'],
  ['Reviews', '#reviews'],
  ['Contact', '#quote'],
];

const services = [
  ['Vakantiehuizen / Airbnb’s', '#services'],
  ['Kantoren', '#services'],
  ['Gemene delen', '#services'],
  ['Opritten & Terras', '#services'],
  ['Schoonmaak na bouw', '#services'],
  ['Ramen wassen', '#services'],
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-primary px-6 pb-4 pt-12 text-primary-foreground sm:px-8 sm:pt-16 lg:px-12 lg:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-0.12em] -translate-x-1/2 whitespace-nowrap font-sans text-[clamp(6rem,18vw,17rem)] font-semibold leading-none tracking-[-0.09em] text-[#19751b]/45"
      >
        CLEANING
      </div>

      <div className="relative z-10 mx-auto text-center">
        <div className="inline-flex items-center rounded-[4px] bg-cta px-2.5 py-1 text-[10px] font-medium text-cta-foreground sm:text-xs">
          Free Quote
        </div>
        <h2 className="mx-auto mt-3 max-w-[900px] font-sans text-[32px] font-normal leading-[0.98] tracking-[-0.055em] text-primary-foreground sm:text-[46px] lg:text-[56px]">
          Klaar Om Uw Professionele
          <br />
          Schoonmaakservice Te Boeken?
        </h2>
        <p className="mt-3 text-[10px] text-primary-foreground/80 sm:text-xs">
          Laten we samen een betekenisvolle, meetbare impact creëren!
        </p>
        <a
          href="#quote"
          className="mt-4 inline-flex items-center gap-1.5 rounded-[16px] bg-transparent bg-no-repeat px-4 py-2.5 text-[10px] font-medium text-cta-foreground transition-transform hover:scale-[1.03] hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 focus-visible:ring-offset-primary sm:rounded-[18px] sm:px-5 sm:py-3 sm:text-xs"
          style={{ backgroundImage: `url(${ctaShape})`, backgroundSize: '100% 100%' }}
        >
          Offerte aanvragen
          <SiteArrow className="w-[18px]" />
        </a>
      </div>

      <div className="relative z-10 mx-auto mt-5 w-full max-w-[1060px] rounded-[1.25rem] bg-background px-7 pb-3 pt-7 text-foreground sm:mt-7 sm:px-9 sm:pt-8 lg:w-[82%] lg:px-10">
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-[0.75fr_1.7fr_1.25fr_1.2fr] lg:gap-6">
          <div>
            <h3 className="text-[10px] font-medium sm:text-xs">Snelle links</h3>
            <nav className="mt-3 flex flex-col items-start gap-1" aria-label="Snelle links">
              {quickLinks.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="text-[11px] leading-tight transition-colors hover:text-primary sm:text-xs"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="text-[10px] font-medium sm:text-xs">Diensten</h3>
            <nav className="mt-3 flex flex-col items-start gap-1" aria-label="Diensten">
              {services.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="text-[11px] leading-tight transition-colors hover:text-primary sm:text-xs"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="text-[10px] font-medium sm:text-xs">Contact</h3>
            <div className="mt-3 flex flex-col gap-2">
              <a
                href="tel:0465441812"
                className="flex items-center gap-2 text-[11px] leading-tight transition-colors hover:text-primary sm:text-xs"
              >
                <Phone size={12} strokeWidth={1.5} className="shrink-0 text-primary" />
                0465 44 18 12
              </a>
              <a
                href="mailto:abcleaning@outlook.be"
                className="flex items-center gap-2 text-[11px] leading-tight transition-colors hover:text-primary sm:text-xs"
              >
                <Mail size={12} strokeWidth={1.5} className="shrink-0 text-primary" />
                abcleaning@outlook.be
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:col-span-2 lg:col-span-1 lg:grid-cols-1 lg:gap-4">
            <div>
                <h3 className="text-[10px] font-medium sm:text-xs">Location</h3>
              <a
                href="#quote"
                className="mt-3 flex items-start gap-2 text-[11px] leading-tight transition-colors hover:text-primary sm:text-xs"
              >
                <MapPin size={12} strokeWidth={1.5} className="mt-0.5 shrink-0 text-primary" />
                <span>
                  Eenrichtingsstraat 50
                  <br />
                  8400 Oostende
                </span>
              </a>
            </div>
            <div>
                <h3 className="text-[10px] font-medium sm:text-xs">Working Hours</h3>
              <div className="mt-3 flex items-start gap-2 text-[11px] leading-tight sm:text-xs">
                <MapPin size={12} strokeWidth={1.5} className="mt-0.5 shrink-0 text-primary" />
                <span>
                  Ma-Za: 7:00 - 18:00
                  <br />
                  Zo: Gesloten
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-7 flex items-center justify-between border-t border-[#E5DAC1] pt-2.5">
          <p className="text-[10px] text-foreground/80 sm:text-xs">© 2026. Alle rechten voorbehouden.</p>
          <div className="flex items-center gap-2">
            <a
              href="#"
              aria-label="Facebook"
              className="flex h-5 w-5 items-center justify-center rounded-full border border-primary/35 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <Facebook size={11} strokeWidth={1.5} />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="flex h-5 w-5 items-center justify-center rounded-full border border-primary/35 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <Instagram size={11} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}