import { SiteArrow } from '@/components/ui/site-arrow';
import { motion } from 'framer-motion';
import serviceHoliday from '@assets/bae99f324a3bada72b0897ff9239462b678306f0_1787917527781.jpg';
import serviceOffice from '@assets/96767c2114976c0f78b07718dc6faecaf59efc9f_1787917527780.jpg';
import serviceShared from '@assets/9d2413a893ece6da3bf4439404736a5fc5c5c430_1787917527782.jpg';
import serviceTerrace from '@assets/dbac4142e8b7afcacdb7f7844e5434616e57c600_1787917527782.jpg';
import servicePostBuild from '@assets/af351883022878b3e01e9361edbc7efff065a336_1787917527781.jpg';
import serviceWindows from '@assets/b0ee8de4a62674e5ac63332aff211de25aaae898_1787917527781.jpg';

const SERVICES = [
  {
    title: "Vakantiehuizen / Airbnb's",
    description: 'Professionele schoonmaak voor uw vakantiewoning of Airbnb, wij zorgen voor een zorgeloze start en een frisse uitstraling.',
    tags: ['Huis schoonmaken', 'Woning schoonmaken', 'Appartement schoonmaken'],
    image: serviceHoliday,
    alt: 'Lege vakantiewoning met ramen',
  },
  {
    title: 'Kantoren',
    description: 'Zorg voor een professionele en hygiënische werkomgeving waar u en uw team prettig kunnen werken.',
    tags: ['Huis schoonmaken', 'Woning schoonmaken', 'Appartement schoonmaken'],
    image: serviceOffice,
    alt: 'Kantoor met bureaus en ramen',
  },
  {
    title: 'Gemene Delen',
    description: 'Trappenhal, gangen en gemeenschappelijke ruimtes netjes, fris en verzorgd voor elke bewoner.',
    tags: ['Huis schoonmaken', 'Woning schoonmaken', 'Appartement schoonmaken'],
    image: serviceShared,
    alt: 'Gemeenschappelijk balkon',
  },
  {
    title: 'Opritten & Terras',
    description: 'Terras en oprit professioneel gereinigd zodat elke buitenruimte opnieuw verzorgd en uitnodigend oogt.',
    tags: ['Huis schoonmaken', 'Woning schoonmaken', 'Appartement schoonmaken'],
    image: serviceTerrace,
    alt: 'Terras met railing',
  },
  {
    title: 'Schoonmaak Na Bouw',
    description: 'Wij maken uw ruimte schoon na bouwwerken en verwijderen stof en resten voor een nette oplevering.',
    tags: ['Huis schoonmaken', 'Woning schoonmaken', 'Appartement schoonmaken'],
    image: servicePostBuild,
    alt: 'Ruimte na bouwwerken',
  },
  {
    title: 'Ramen Wassen',
    description: 'Streeploze ramen met zorg voor elk raam, kozijn en glasoppervlak voor een helder resultaat.',
    tags: ['Huis schoonmaken', 'Woning schoonmaken', 'Appartement schoonmaken'],
    image: serviceWindows,
    alt: 'Grote ramen met zicht op het terras',
  },
];

export function Services() {
  return (
    <section id="diensten" className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto max-w-[1720px] px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
        >
          <div className="mb-3 inline-flex items-center rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground">
            Onze Diensten
          </div>
          <h2 className="border-b border-border/70 pb-4 font-sans text-[28px] font-normal leading-none tracking-[-0.045em] text-foreground sm:text-[42px] lg:text-[56px]">
            Deskundige Reiniging Op Maat
          </h2>
        </motion.div>

        <div className="mt-3">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
              className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_16px] items-center gap-4 border-b border-border/60 py-3 last:border-b-0 sm:gap-6 sm:py-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_20px] lg:gap-10"
            >
              <div className="aspect-[1.9] overflow-hidden rounded-[0.85rem]">
                <img src={service.image} alt={service.alt} className="h-full w-full object-cover" />
              </div>

              <div className="min-w-0">
                <h3 className="break-words font-sans text-[32px] font-medium leading-[0.98] tracking-[-0.035em] text-foreground sm:text-[40px] lg:text-[50px]">
                  {service.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-base leading-[1.25] text-foreground/75">
                  {service.description}
                </p>
                <div className="mt-[10px] flex flex-col gap-y-2">
                  <div className="flex flex-wrap gap-2">
                    {service.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="min-w-0 max-w-full break-words rounded-[7px] bg-[#DCE8CC] px-4 py-2 text-base leading-tight text-foreground/75 lg:whitespace-nowrap">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {service.tags.slice(2).map((tag) => (
                      <span key={tag} className="min-w-0 max-w-full break-words rounded-[7px] bg-[#DCE8CC] px-4 py-2 text-base leading-tight text-foreground/75 lg:whitespace-nowrap">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <a
                href="#quote"
                aria-label={`Meer informatie over ${service.title}`}
                className="flex h-9 w-9 items-center justify-center rounded-[6px] bg-primary text-primary-foreground transition-transform hover:scale-105"
              >
                <SiteArrow color="light" className="w-[14px] -rotate-45" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}