import { Clock3, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SiteArrow } from '@/components/ui/site-arrow';
import ctaShape from '@assets/Rectangle_9_1787922227153.png';

const REVIEWS = [
  {
    initials: 'RS',
    name: 'R Singh',
    meta: 'Local Guide · 7 maanden geleden',
    text: 'Zeer snelle en goede service. Makkelijk bereikbaar.',
    tone: 'bg-[#DDEBC9]',
  },
  {
    initials: 'MI',
    name: 'mladen ickovski',
    meta: 'een jaar geleden',
    text: 'Goede service en vlotte communicatie. Aanrader!!',
    tone: 'bg-[#F6DCA4]',
  },
  {
    initials: 'CB',
    name: 'Christine Bosch',
    meta: '2 jaar geleden',
    text: 'Top service, goed bereikbaar indien vragen. Kortom een aanrader als partner.',
    tone: 'bg-[#D6E6E7]',
  },
  {
    initials: 'PS',
    name: 'pemba Sejdi',
    meta: '2 jaar geleden',
    text: 'Correct mensen !! 😊😊😊',
    tone: 'bg-[#E8D8EA]',
  },
  {
    initials: 'EA',
    name: 'Ermersada Agusi',
    meta: '2 jaar geleden',
    text: 'Goede communicatie.',
    tone: 'bg-[#F0E1C2]',
  },
  {
    initials: 'CD',
    name: 'contact dmdevelopment',
    meta: '2 jaar geleden',
    text: 'Positief. Responsiviteit, Stiptheid en Professionaliteit.',
    tone: 'bg-[#D9E6CF]',
  },
];

const actionClass =
  'group inline-flex items-center justify-center gap-2 rounded-[15px] bg-transparent bg-no-repeat px-5 py-3 text-sm font-medium text-cta-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2';

function ReviewStars({ size = 16 }: { size?: number }) {
  return (
    <div className="flex items-center gap-0.5 text-[#F6C900]" aria-label="5 sterren">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} size={size} fill="currentColor" strokeWidth={1.4} />
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-grow">
        <section id="reviews" className="bg-background pb-16 pt-32 sm:pb-20 sm:pt-36 lg:pb-28 lg:pt-40">
          <div className="container mx-auto grid max-w-[1720px] items-center gap-10 px-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:px-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mb-5 inline-flex items-center rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground sm:text-sm">
                Reviews
              </div>
              <h1 className="max-w-[950px] font-sans text-[39px] font-normal leading-[0.99] tracking-[-0.055em] text-foreground sm:text-[55px] lg:text-[68px]">
                Reviews Abcleaning Oostende —
                <br className="hidden lg:block" /> Wat Onze Klanten Zeggen ⭐⭐⭐⭐⭐
              </h1>
              <p className="mt-6 max-w-[670px] text-sm leading-[1.45] text-foreground/80 sm:text-base">
                Ontdek waarom klanten kiezen voor AB Cleaning. Van een snelle service tot een grondige oplevering: dit is wat zij vertellen over hun ervaring met ons team.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden rounded-[1.25rem] bg-primary px-7 py-8 text-primary-foreground sm:px-10 sm:py-10 lg:min-h-[300px] lg:px-12 lg:py-12"
            >
              <div className="pointer-events-none absolute -right-6 -top-12 font-sans text-[12rem] font-semibold leading-none tracking-[-0.1em] text-white/10">
                “
              </div>
              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <p className="text-sm font-medium text-primary-foreground/80">Onze gemiddelde score</p>
                  <div className="mt-3 flex items-end gap-3">
                    <span className="font-sans text-[84px] font-medium leading-[0.8] tracking-[-0.08em] sm:text-[100px]">4.7</span>
                    <ReviewStars size={20} />
                  </div>
                </div>
                <div className="mt-10 flex items-center gap-2 border-t border-white/20 pt-4 text-sm text-primary-foreground/85">
                  <Star size={16} fill="currentColor" strokeWidth={1.4} className="text-[#F6C900]" />
                  Gebaseerd op Google reviews
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="bg-secondary/35 py-16 sm:py-20 lg:py-28">
          <div className="container mx-auto max-w-[1720px] px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end lg:mb-14"
            >
              <div>
                <div className="mb-4 inline-flex items-center rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground sm:text-sm">
                  Echte Ervaringen
                </div>
                <h2 className="font-sans text-[36px] font-normal leading-[1.02] tracking-[-0.05em] text-foreground sm:text-[50px]">
                  Wat klanten zeggen
                </h2>
              </div>
              <p className="max-w-[380px] text-sm leading-[1.45] text-foreground/70 sm:text-right sm:text-base">
                Persoonlijke service, duidelijke communicatie en een resultaat waar klanten graag voor terugkomen.
              </p>
            </motion.div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {REVIEWS.map((review, index) => (
                <motion.article
                  key={review.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
                  className="flex min-h-[260px] flex-col rounded-[1.15rem] bg-background p-6 sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${review.tone} text-sm font-semibold text-foreground`}>
                        {review.initials}
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold leading-tight text-foreground sm:text-base">{review.name}</h3>
                        <p className="mt-1 text-xs leading-tight text-foreground/55">{review.meta}</p>
                      </div>
                    </div>
                    <ReviewStars />
                  </div>
                  <p className="mt-8 text-base leading-[1.45] text-foreground/85 sm:text-lg">“{review.text}”</p>
                  <div className="mt-auto flex items-center gap-1.5 pt-8 text-xs text-foreground/50">
                    <Clock3 size={14} strokeWidth={1.5} />
                    Geverifieerde review
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-background px-6 pb-16 pt-16 sm:pb-20 sm:pt-20 lg:px-12 lg:pb-28 lg:pt-28">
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
              <h2 className="mx-auto max-w-[900px] font-sans text-[36px] font-normal leading-[1.02] tracking-[-0.05em] sm:text-[52px] lg:text-[62px]">
                Klaar om te ervaren wat onze klanten al weten?
              </h2>
              <p className="mx-auto mt-4 max-w-[600px] text-sm leading-[1.45] text-primary-foreground/90 sm:text-base">
                Ook genieten van een frisse, verzorgde ruimte? Neem contact op en ontdek wat AB Cleaning voor u kan betekenen.
              </p>
              <a
                href="/#quote"
                className={`${actionClass} mt-7`}
                style={{ backgroundImage: `url(${ctaShape})`, backgroundSize: '100% 100%' }}
              >
                Neem contact op
                <SiteArrow className="w-[18px]" />
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}