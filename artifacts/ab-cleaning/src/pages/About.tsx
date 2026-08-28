import { Clock3, HeartHandshake, MessageCircle, Phone, Sparkles, Target } from 'lucide-react';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SiteArrow } from '@/components/ui/site-arrow';
import ctaShape from '@assets/Rectangle_9_1787922227153.png';
import aboutImage from '@assets/Mask_group_(1)_1787917391243.png';
import storyImage from '@assets/17223c0d1a10326c19e342f92124929d1ed91d17_1787917869686.png';

const STATS = [
  { value: '100%', label: 'Tevredenheid' },
  { value: '24u', label: 'Respons tijd' },
  { value: 'Lokaal', label: 'Kustregio' },
];

const VALUES = [
  {
    icon: Sparkles,
    title: 'Grondig vs. Snel',
    description: 'Snel werken is belangrijk, maar nooit ten koste van een grondig resultaat. Wij nemen de tijd voor wat echt telt.',
  },
  {
    icon: MessageCircle,
    title: 'Duidelijke Communicatie',
    description: 'Van de eerste vraag tot de laatste controle weet u waar u aan toe bent. Heldere afspraken geven rust.',
  },
  {
    icon: HeartHandshake,
    title: 'Persoonlijke Aandacht',
    description: 'Geen twee panden zijn hetzelfde. We luisteren naar uw wensen en zorgen voor een aanpak die bij u past.',
  },
];

const actionClass =
  'group inline-flex items-center justify-center gap-2 rounded-[15px] bg-transparent bg-no-repeat px-5 pt-3.5 pb-3 text-sm font-medium text-cta-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2';

export default function About() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-grow">
        <section id="over-ons" className="bg-background pb-16 pt-32 sm:pb-20 sm:pt-36 lg:pb-28 lg:pt-40">
          <div className="container mx-auto grid max-w-[1720px] items-center gap-10 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:px-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mb-5 inline-flex items-center rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground sm:text-sm">
                Onze Missie
              </div>
              <h1 className="max-w-[700px] font-sans text-[44px] font-normal leading-[0.98] tracking-[-0.055em] text-foreground sm:text-[58px] lg:text-[76px]">
                Een Familiebedrijf
                <br />
                Uit Oostende
              </h1>
              <div className="mt-6 max-w-[610px] space-y-4 text-sm leading-[1.45] text-foreground/80 sm:text-base">
                <p>
                  Wat begon aan de keukentafel, groeide uit tot een familiebedrijf met een duidelijke missie: kwaliteit leveren die u elke dag voelt.
                </p>
                <p>
                  Met aandacht voor detail, korte lijnen en liefde voor ons vak zorgen we ervoor dat elke ruimte fris, verzorgd en klaar voor de toekomst is.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden rounded-[1.25rem]"
            >
              <img src={aboutImage} alt="AB Cleaning medewerker aan het werk" className="h-full w-full object-cover" />
            </motion.div>
          </div>
        </section>

        <section className="bg-secondary/35 py-16 sm:py-20 lg:py-28">
          <div className="container mx-auto max-w-[1720px] px-6 lg:px-12">
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden rounded-[1.25rem]"
              >
                <img
                  src={storyImage}
                  alt="Verzorgde ramen en terras aan de kust"
                  className="aspect-[1.15] h-full w-full object-cover sm:aspect-[1.3]"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="mb-4 inline-flex items-center rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground sm:text-sm">
                  Ons Verhaal
                </div>
                <h2 className="max-w-[650px] font-sans text-[36px] font-normal leading-[1.02] tracking-[-0.05em] text-foreground sm:text-[48px] lg:text-[56px]">
                  Van keukentafel naar team
                </h2>
                <div className="mt-5 max-w-[610px] space-y-4 text-sm leading-[1.45] text-foreground/80 sm:text-base">
                  <p>
                    We begonnen klein, met een paar klanten en veel goesting om het verschil te maken. Door goed te luisteren en elke opdracht met dezelfde zorg aan te pakken, groeide onze klantenkring stap voor stap.
                  </p>
                  <p>
                    Vandaag staat er een professioneel team klaar voor woningen, vakantieverblijven en bedrijven in de hele kustregio. Onze start aan de keukentafel blijft onze grootste kracht.
                  </p>
                  <p className="font-semibold text-foreground">
                    We behandelen elke woning alsof het ons eigen thuis is.
                  </p>
                </div>
              </motion.div>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3 lg:mt-14 lg:gap-6">
              {STATS.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="rounded-[1rem] border border-border/60 bg-background px-5 py-5 sm:px-6 sm:py-6"
                >
                  <p className="font-sans text-[34px] font-medium leading-none tracking-[-0.05em] text-primary sm:text-[42px]">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm font-medium text-foreground sm:text-base">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-background py-16 sm:py-20 lg:py-28">
          <div className="container mx-auto max-w-[1720px] px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-[760px] text-center"
            >
              <div className="mb-4 inline-flex items-center rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground sm:text-sm">
                Onze Waarden
              </div>
              <h2 className="font-sans text-[36px] font-normal leading-[1.02] tracking-[-0.05em] text-foreground sm:text-[48px] lg:text-[56px]">
                Jouw visie, onze missie
              </h2>
              <p className="mt-4 text-sm leading-[1.45] text-foreground/80 sm:text-base">
                Wij werken grondig, communiceren helder en houden het persoonlijk. Zo bouwen we aan een resultaat waarop u kunt vertrouwen, elke keer opnieuw.
              </p>
            </motion.div>

            <div className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-14 lg:gap-7">
              {VALUES.map((value, index) => {
                const Icon = value.icon;

                return (
                  <motion.article
                    key={value.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="rounded-[1.15rem] bg-[#FFF0CC] p-6 sm:p-8"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-secondary text-primary">
                      <Icon size={23} strokeWidth={1.7} />
                    </div>
                    <h3 className="mt-7 font-sans text-[24px] font-medium leading-tight tracking-[-0.035em] text-foreground sm:text-[28px]">
                      {value.title}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.45] text-foreground/75 sm:text-base">{value.description}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-background px-6 pb-16 sm:pb-20 lg:px-12 lg:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="container relative mx-auto max-w-[1720px] overflow-hidden rounded-[1.25rem] bg-primary px-6 py-12 text-center text-primary-foreground sm:px-10 sm:py-16 lg:px-12 lg:py-20"
          >
            <div className="pointer-events-none absolute left-1/2 top-[-0.25em] -translate-x-1/2 whitespace-nowrap font-sans text-[clamp(5rem,18vw,17rem)] font-semibold leading-none tracking-[-0.09em] text-white/10">
              START
            </div>
            <div className="relative z-10">
              <div className="mb-4 inline-flex items-center rounded-md bg-cta px-2.5 py-1 text-xs font-medium text-cta-foreground sm:text-sm">
                Persoonlijk Contact
              </div>
              <h2 className="font-sans text-[38px] font-normal leading-none tracking-[-0.05em] sm:text-[54px] lg:text-[64px]">
                Klaar om te beginnen?
              </h2>
              <p className="mx-auto mt-4 max-w-[620px] text-sm leading-[1.45] text-primary-foreground/90 sm:text-base">
                Vertel ons wat u nodig heeft. We luisteren graag, denken met u mee en maken samen een plan dat past bij uw pand.
              </p>

              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a href="tel:0465441812" className={actionClass} style={{ backgroundImage: `url(${ctaShape})`, backgroundSize: '100% 100%' }}>
                  <Phone size={16} strokeWidth={1.8} />
                  Bel: 0465 44 18 12
                  <SiteArrow className="w-[16px]" />
                </a>
                <a href="mailto:abcleaning@outlook.be" className={actionClass} style={{ backgroundImage: `url(${ctaShape})`, backgroundSize: '100% 100%' }}>
                  <MessageCircle size={16} strokeWidth={1.8} />
                  Stuur bericht
                  <SiteArrow className="w-[16px]" />
                </a>
              </div>

              <div className="mt-7 inline-flex items-center gap-2 text-xs text-primary-foreground/85 sm:text-sm">
                <Clock3 size={16} strokeWidth={1.6} />
                Ma-Za: 7:00 - 18:00 · Zo: Gesloten
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}