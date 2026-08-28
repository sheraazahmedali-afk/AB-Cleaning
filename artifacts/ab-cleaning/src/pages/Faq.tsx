import { useState } from 'react';
import { Clock3, MessageCircle, Phone, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SiteArrow } from '@/components/ui/site-arrow';
import ctaShape from '@assets/Rectangle_9_1787922227153.png';
import faqImage from '@assets/5e5afd932c9b80cbea0111585ea73a5c503827db_1787917140401.jpg';

type FaqItem = {
  question: string;
  answer: string;
};

type FaqCategory = {
  title: string;
  items: FaqItem[];
};

const CATEGORIES: FaqCategory[] = [
  {
    title: 'Algemene vragen',
    items: [
      {
        question: 'Hoe kan ik een offerte aanvragen of een afspraak maken?',
        answer: 'Via het online contactformulier, per e-mail, telefonisch of via WhatsApp op 0465 44 18 12. U ontvangt binnen 24 uur een reactie.',
      },
      {
        question: 'Zijn jullie verzekerd voor eventuele schade?',
        answer: 'Ja, wij zijn volledig verzekerd via een bedrijfsaansprakelijkheidsverzekering.',
      },
      {
        question: 'Nemen jullie zelf materialen mee?',
        answer: 'Ja, alle professionele en milieuvriendelijke middelen worden door ons meegebracht.',
      },
    ],
  },
  {
    title: "Vakantiewoningen & Airbnb's",
    items: [
      {
        question: 'Kunnen jullie flexibel schoonmaken tijdens wisseldagen?',
        answer: 'Ja, onze planning wordt afgestemd op een strak tijdsbestek, meestal tussen 10:00 en 15:00.',
      },
      {
        question: 'Verzorgen jullie linnen- en wasservice?',
        answer: 'Ja, we wassen beddengoed en handdoeken en maken de bedden opnieuw op.',
      },
      {
        question: 'Worden schade of achtergelaten spullen doorgegeven?',
        answer: 'Ja, we doen bij binnenkomst een controleronde met foto’s en koppelen bijzonderheden aan u terug.',
      },
    ],
  },
  {
    title: 'Kantoorschoonmaak',
    items: [
      {
        question: 'Schoonmaken jullie tijdens of buiten kantoortijden?',
        answer: 'In overleg kan dat tijdens of buiten de kantoortijden. Ook schoonmaak in de vroege ochtend of avond is mogelijk.',
      },
      {
        question: 'Krijgen wij een vaste schoonmaker?',
        answer: 'Ja, we werken met vaste gezichten voor continuïteit. Bij afwezigheid zorgen we voor een passende vervanging.',
      },
      {
        question: 'Beschikbaar voor periodiek onderhoud?',
        answer: 'Ja, inclusief dieptereiniging van sanitair en keuken en glasbewassing.',
      },
    ],
  },
  {
    title: 'Glasbewassing',
    items: [
      {
        question: 'Hoe wassen jullie de ramen?',
        answer: 'Handmatig en met een telescoopsysteem met osmosewater: streeploos en zonder chemische zeep.',
      },
      {
        question: 'Worden kozijnen ook schoongemaakt?',
        answer: 'Ja, de kozijnen en vensterbanken aan de buitenkant zijn inbegrepen.',
      },
      {
        question: 'Wat gebeurt er bij regen?',
        answer: 'Bij lichte regen kan de afspraak doorgaan. Bij zware storm wordt de afspraak in overleg verzet.',
      },
    ],
  },
  {
    title: 'Oplevering, Renovatie & Opritten',
    items: [
      {
        question: 'Wat houdt een nieuwbouw/na-renovatie schoonmaak in?',
        answer: 'We verwijderen cementsluier, verf- en kitresten, bouwstof en stickerschade. Het pand wordt volledig stof- en vetvrij opgeleverd.',
      },
      {
        question: 'Kunnen jullie opritten en terrassen reinigen?',
        answer: 'Ja, met hogedruk- en lagedruktechnieken verwijderen we mos, onkruid en groene aanslag.',
      },
      {
        question: 'Op welke termijn kan opleverschoonmaak worden ingepland?',
        answer: 'Dat kan flexibel. Neem tijdig contact op, zodat we de gewenste datum samen kunnen vastleggen.',
      },
    ],
  },
];

const actionClass =
  'group inline-flex items-center justify-center gap-2 rounded-[15px] bg-transparent bg-no-repeat px-5 pt-3.5 pb-3 text-sm font-medium text-cta-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2';

export default function Faq() {
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-grow">
        <section id="faq" className="bg-background pb-16 pt-32 sm:pb-20 sm:pt-36 lg:pb-28 lg:pt-40">
          <div className="container mx-auto grid max-w-[1720px] items-center gap-10 px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:px-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mb-5 inline-flex items-center rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground sm:text-sm">
                FAQ
              </div>
              <h1 className="max-w-[760px] font-sans text-[46px] font-normal leading-[0.98] tracking-[-0.055em] text-foreground sm:text-[62px] lg:text-[78px]">
                Veelgestelde
                <br />
                Vragen
              </h1>
              <p className="mt-6 max-w-[560px] text-sm leading-[1.45] text-foreground/80 sm:text-base">
                Vind snel antwoorden op de meest gestelde vragen over onze schoonmaakdiensten.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden rounded-[1.25rem]"
            >
              <img src={faqImage} alt="Lichte, verzorgde woonruimte" className="aspect-[1.45] h-full w-full object-cover" />
            </motion.div>
          </div>
        </section>

        <section className="bg-secondary/35 py-16 sm:py-20 lg:py-28">
          <div className="container mx-auto max-w-[1100px] px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mb-10 max-w-[680px] text-center lg:mb-14"
            >
              <div className="mb-4 inline-flex items-center rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground sm:text-sm">
                Alles op een rij
              </div>
              <h2 className="font-sans text-[36px] font-normal leading-[1.02] tracking-[-0.05em] text-foreground sm:text-[50px]">
                Waar kunnen we mee helpen?
              </h2>
              <p className="mt-4 text-sm leading-[1.45] text-foreground/75 sm:text-base">
                Staat uw vraag er niet tussen? Neem gerust contact op. We helpen u graag persoonlijk verder.
              </p>
            </motion.div>

            <div className="space-y-8 lg:space-y-12">
              {CATEGORIES.map((category, categoryIndex) => (
                <motion.section
                  key={category.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.55, delay: categoryIndex * 0.05 }}
                  aria-labelledby={`faq-category-${categoryIndex}`}
                >
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <h3 id={`faq-category-${categoryIndex}`} className="font-sans text-[26px] font-medium leading-tight tracking-[-0.035em] text-foreground sm:text-[32px]">
                      {category.title}
                    </h3>
                    <span className="text-xs font-medium text-foreground/50 sm:text-sm">{category.items.length} vragen</span>
                  </div>

                  <div className="overflow-hidden rounded-[1.15rem] border border-border/60 bg-background">
                    {category.items.map((item, itemIndex) => {
                      const questionId = `${categoryIndex}-${itemIndex}`;
                      const isOpen = openQuestion === questionId;

                      return (
                        <div key={item.question} className={itemIndex > 0 ? 'border-t border-border/70' : ''}>
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={`faq-answer-${questionId}`}
                            onClick={() => setOpenQuestion(isOpen ? null : questionId)}
                            className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left transition-colors hover:bg-secondary/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary sm:px-7 sm:py-6"
                          >
                            <span className="text-sm font-medium leading-[1.35] text-foreground sm:text-base">{item.question}</span>
                            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-primary transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}>
                              <Plus size={18} strokeWidth={1.7} />
                            </span>
                          </button>
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                id={`faq-answer-${questionId}`}
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.22, ease: 'easeOut' }}
                                className="overflow-hidden"
                              >
                                <p className="max-w-[850px] px-5 pb-6 text-sm leading-[1.5] text-foreground/75 sm:px-7 sm:pb-7 sm:text-base">
                                  {item.answer}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </motion.section>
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
            className="container mx-auto max-w-[1720px] overflow-hidden rounded-[1.25rem] bg-primary px-6 py-12 text-center text-primary-foreground sm:px-10 sm:py-16 lg:px-12 lg:py-20"
          >
            <div className="relative z-10">
              <div className="mb-4 inline-flex items-center rounded-md bg-cta px-2.5 py-1 text-xs font-medium text-cta-foreground sm:text-sm">
                Persoonlijk Contact
              </div>
              <h2 className="font-sans text-[38px] font-normal leading-[1.02] tracking-[-0.05em] sm:text-[54px] lg:text-[64px]">
                Heb je nog een vraag?
              </h2>
              <p className="mx-auto mt-4 max-w-[650px] text-sm leading-[1.45] text-primary-foreground/90 sm:text-base">
                Bel, mail of stuur ons een WhatsApp-bericht. We denken graag met je mee en helpen je zo snel mogelijk verder.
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