import { BadgeCheck, MessageCircle, Zap } from 'lucide-react';
import { SiteArrow } from '@/components/ui/site-arrow';
import { motion } from 'framer-motion';
import ctaShape from '@assets/Rectangle_9_1787922227153.png';
import approachImage from '@assets/17223c0d1a10326c19e342f92124929d1ed91d17_1787917869686.png';

const BENEFITS = [
  {
    icon: Zap,
    title: 'Snelle service',
    description: 'Wij zijn actief in de regio Oostende, Brugge en Nieuwpoort en kunnen vaak op korte termijn schakelen.',
  },
  {
    icon: BadgeCheck,
    title: 'Vakkundig resultaat',
    description: 'Met meer dan 6 jaar ervaring beschikken wij over de juiste kennis en materialen voor elke reinigingsklus.',
  },
  {
    icon: MessageCircle,
    title: 'Duidelijke communicatie',
    description: 'Eén aanspreekpunt en heldere afspraken over de uitvoering.',
  },
];

export function HowItWorks() {
  return (
    <section id="kwaliteit" className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto grid max-w-[1720px] items-start gap-10 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-4 inline-flex items-center rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground">
            Onze Aanpak
          </div>

          <h2 className="max-w-[700px] font-sans text-[36px] font-normal leading-[1.02] tracking-[-0.05em] text-foreground sm:text-[48px] lg:text-[56px]">
            Betrouwbaar, Ervaren En Lokaal
          </h2>

          <p className="mt-3 max-w-[620px] text-base leading-[1.35] text-foreground/80">
            Wij werken efficiënt en stemmen onze service volledig af op uw specifieke wensen en planning.
          </p>

          <div className="mt-5 space-y-3">
            {BENEFITS.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="flex items-start gap-2.5"
                >
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#248c211a] text-primary">
                    <Icon size={22} strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="font-sans text-base font-medium leading-tight text-foreground">
                      {benefit.title}
                    </h3>
                    <p className="mt-0.5 max-w-[560px] text-base leading-[1.25] text-foreground/75">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <a
            href="#quote"
            className="group mt-5 inline-flex items-center gap-2 rounded-[16px] bg-transparent bg-no-repeat px-4 pt-3 pb-2.5 text-base font-medium text-cta-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:brightness-95 sm:rounded-[18px] sm:pt-3.5 sm:pb-3 sm:text-[1.1rem]"
            style={{ backgroundImage: `url(${ctaShape})`, backgroundSize: '100% 100%' }}
          >
            Offerte aanvragen
            <SiteArrow className="w-[16px] transition-transform group-hover:translate-x-0.5" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:justify-self-end"
        >
          <img
            src={approachImage}
            alt="Glazen terrasoverkapping met ramen"
            className="aspect-[1.16] h-auto w-full rounded-[1rem] object-cover object-center sm:aspect-[1.2]"
          />
        </motion.div>
      </div>
    </section>
  );
}