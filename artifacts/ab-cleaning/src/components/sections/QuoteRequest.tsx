import { FormEvent, useState } from 'react';
import { ChevronDown, Paperclip } from 'lucide-react';
import { motion } from 'framer-motion';
import { SiteArrow } from '@/components/ui/site-arrow';
import phoneIcon from '@assets/Group_33967_1787919191418.svg';
import locationIcon from '@assets/Group_33968_1787919191421.svg';
import emailIcon from '@assets/Group_33969_1787919191421.svg';
import availabilityIcon from '@assets/Group_33970_1787919191422.svg';
import ctaShape from '@assets/Rectangle_9_1787922227153.png';

const inputClassName =
  'mt-1 h-8 w-full rounded-[4px] border border-[#E1D7BD] bg-transparent px-2 text-[10px] text-foreground outline-none placeholder:text-foreground/35 focus:border-primary focus:ring-1 focus:ring-primary/30 sm:h-9 sm:text-xs';

function ContactDetail({
  icon,
  children,
}: {
  icon: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2 text-[10px] text-foreground sm:text-xs">
      <img src={icon} alt="" aria-hidden="true" className="h-[13px] w-[13px] object-contain" />
      <span>{children}</span>
    </div>
  );
}

export function QuoteRequest() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="quote" className="bg-background px-6 py-16 sm:py-20 lg:px-12 lg:py-24">
      <div className="container mx-auto grid max-w-[1720px] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(390px,0.92fr)] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[540px]"
        >
          <div className="mb-3 inline-flex items-center rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground">
            Gratis &amp; Vrijblijvend
          </div>
          <h2 className="max-w-[560px] font-sans text-[36px] font-normal leading-[0.94] tracking-[-0.055em] text-foreground sm:text-[48px] lg:text-[56px]">
            Uw Pand Weer
            <br />
            In Topconditie?
          </h2>
          <p className="mt-4 max-w-[520px] text-[10px] leading-[1.35] text-foreground/80 sm:text-xs lg:text-sm">
            Wilt u weten wat wij voor u kunnen betekenen? Bel ons direct om uw wensen te bespreken.
            <br className="hidden sm:block" /> We geven u graag advies en plannen indien gewenst meteen een afspraak in.
          </p>

          <a
            href="#quote-form"
            className="mt-5 inline-flex items-center gap-2 rounded-[16px] bg-transparent bg-no-repeat px-4 pt-3 pb-2.5 text-xs font-medium text-cta-foreground transition-transform hover:scale-[1.03] hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:rounded-[18px] sm:px-5 sm:pt-3.5 sm:pb-3 sm:text-sm"
            style={{ backgroundImage: `url(${ctaShape})`, backgroundSize: '100% 100%' }}
          >
            Start bericht
            <SiteArrow className="w-[16px]" />
          </a>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 sm:mt-7">
            <ContactDetail icon={phoneIcon}>0465 44 18 12</ContactDetail>
            <ContactDetail icon={emailIcon}>abcleaning@outlook.be</ContactDetail>
            <ContactDetail icon={locationIcon}>Eenrichtingsstraat 50 8400 Oostende</ContactDetail>
            <ContactDetail icon={availabilityIcon}>Ma-Za: 7:00 - 18:00 Zo: Gesloten</ContactDetail>
          </div>
        </motion.div>

        <motion.div
          id="quote-form"
          initial={{ opacity: 0, x: 18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[510px] justify-self-end rounded-[1rem] bg-[#FFF0CC] p-5 sm:p-6 lg:p-7"
        >
          <h3 className="font-sans text-2xl font-normal leading-none tracking-[-0.035em] sm:text-[26px]">
            Snelle Offerte Aanvragen
          </h3>

          <form className="mt-4" onSubmit={handleSubmit}>
            <div className="grid gap-2">
              <label className="block text-[10px] text-foreground sm:text-xs">
                Uw naam
                <input className={inputClassName} name="name" placeholder="Jan Janssens" required />
              </label>

              <label className="block text-[10px] text-foreground sm:text-xs">
                E-mailadres
                <input
                  className={inputClassName}
                  name="email"
                  type="email"
                  placeholder="jan@voorbeeld.be"
                  required
                />
              </label>

              <label className="block text-[10px] text-foreground sm:text-xs">
                Telefoonnummer
                <input className={inputClassName} name="phone" type="tel" placeholder="04XX XX XX XX" required />
              </label>

              <label className="relative block text-[10px] text-foreground sm:text-xs">
                Type pand
                <select className={`${inputClassName} appearance-none pr-7`} name="propertyType" defaultValue="" required>
                  <option value="" disabled>
                    Selecteer type
                  </option>
                  <option>Vakantiehuis / Airbnb</option>
                  <option>Kantoor</option>
                  <option>Gemene delen</option>
                  <option>Oprit of terras</option>
                  <option>Na bouw</option>
                  <option>Ramen</option>
                </select>
                <ChevronDown
                  size={13}
                  strokeWidth={1.6}
                  className="pointer-events-none absolute right-2 top-[21px] text-foreground"
                />
              </label>

              <label className="block text-[10px] text-foreground sm:text-xs">
                Uw bericht (optioneel)
                <textarea
                  className="mt-1 min-h-[48px] w-full resize-none rounded-[4px] border border-[#E1D7BD] bg-transparent px-2 py-1.5 text-[10px] text-foreground outline-none placeholder:text-foreground/35 focus:border-primary focus:ring-1 focus:ring-primary/30 sm:text-xs"
                  name="message"
                  placeholder="Beschrijf kort uw wensen of stel een vraag..."
                />
              </label>

              <div>
                <span className="block text-[10px] text-foreground sm:text-xs">Foto&apos;s toevoegen (optioneel)</span>
                <label className="mt-1 flex h-[34px] cursor-pointer items-center justify-between rounded-[4px] border border-[#E1D7BD] px-2 text-[10px] text-foreground/35 transition-colors hover:border-primary sm:h-9 sm:text-xs">
                  <span>Klik om foto&apos;s toe te voegen</span>
                  <Paperclip size={12} strokeWidth={1.6} className="text-foreground" />
                  <input className="sr-only" type="file" name="photos" accept=".jpg,.jpeg,.png,.webp" multiple />
                </label>
                <p className="mt-1 text-right text-[8px] text-foreground/55 sm:text-[9px]">JPG, PNG of WEBP (max. 5MB per foto)</p>
              </div>
            </div>

            <button
              type="submit"
              className="mt-3 inline-flex items-center gap-2 rounded-[16px] bg-transparent bg-no-repeat px-4 pt-3 pb-2.5 text-xs font-medium text-cta-foreground transition-transform hover:scale-[1.03] hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:rounded-[18px] sm:px-5 sm:pt-3.5 sm:pb-3 sm:text-sm"
              style={{ backgroundImage: `url(${ctaShape})`, backgroundSize: '100% 100%' }}
            >
              {submitted ? 'Aanvraag verzonden' : 'Verstuur aanvraag'}
              <SiteArrow className="w-[16px]" />
            </button>
            {submitted && (
              <p className="mt-2 text-[10px] text-primary sm:text-xs" role="status">
                Bedankt, we nemen zo snel mogelijk contact met u op.
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}