import { CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import aboutImage from '@assets/Mask_group_(1)_1787917391243.png';

const CHECKLIST = [
  'Aan de kust',
  'Gespecialiseerd in diverse reinigingstechnieken',
  'Particulieren en bedrijven',
];

const STATS = [
  { value: '6+', label: 'Jaar Ervaring', detail: 'Aan de kust' },
  { value: '70+', label: 'Klanten', detail: 'Tevreden klanten' },
  { value: '500+', label: 'Schoongemaakte', detail: 'ruimtes' },
  { value: '98%', label: 'Tevreden', detail: 'klanten' },
];

export function Features() {
  return (
    <section id="over-ons" className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto grid max-w-[1400px] items-center gap-10 px-6 lg:grid-cols-[1.2fr_1fr] lg:gap-12 lg:px-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-5 inline-flex items-center rounded-md bg-primary px-2.5 py-1 text-[10px] font-medium text-primary-foreground">
            Over Ons
          </div>

          <h2 className="mb-4 max-w-[600px] font-sans text-[38px] font-normal leading-[1.02] tracking-[-0.05em] text-foreground sm:text-[44px]">
            Kwaliteit Van Aan De Kust
          </h2>

          <div className="max-w-[570px] space-y-4 text-xs leading-[1.35] text-foreground/80 sm:text-[13px]">
            <p>
              Met meer dan 6 jaar ervaring zijn wij uitgegroeid tot een vertrouwde naam in de regio. Wij combineren technische expertise met een sterke focus op de specifieke noden van onze klanten.
            </p>
            <p>
              Of het nu gaat om een particulier woonhuis of een commercieel pand, wij streven bij elke opdracht naar perfectie.
            </p>
          </div>

          <div className="mt-5 max-w-[310px] rounded-md bg-secondary/70 px-3 py-2">
            <ul className="space-y-1.5">
              {CHECKLIST.map((item) => (
                <li key={item} className="flex items-center gap-2 text-[10px] leading-tight text-foreground/80 sm:text-[11px]">
                  <CheckCircle2 size={14} className="shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 grid max-w-[390px] grid-cols-2 gap-x-8 gap-y-4">
            {STATS.map((stat) => (
              <div key={stat.value + stat.label} className="flex items-center gap-2">
                <span className="font-sans text-[32px] font-normal leading-none tracking-[-0.06em] text-foreground sm:text-[36px]">
                  {stat.value}
                </span>
                <span className="text-[9px] leading-[1.15] text-foreground/75 sm:text-[10px]">
                  {stat.label}<br />{stat.detail}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:justify-self-end"
        >
          <img
            src={aboutImage}
            alt="Professionele schoonmaakster"
            className="h-auto w-full rounded-[1.25rem]"
          />
        </motion.div>
      </div>
    </section>
  );
}