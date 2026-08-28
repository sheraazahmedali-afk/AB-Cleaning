import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react';

const REVIEWS = [
  {
    id: 1,
    name: 'Sarah Janssens',
    role: 'Eigenaar Vakantiehuis',
    content:
      'Fantastische service. Elke keer als ik mijn gasten verwelkom, ruikt en oogt het huis als nieuw. Zeer betrouwbare partner voor ons vakantiehuis aan zee.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Marc Peeters',
    role: 'Syndicus',
    content:
      'Stipt, grondig en een vlotte communicatie. Ze onderhouden de gemene delen van ons appartementsgebouw al 3 jaar naar volle tevredenheid.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Elena Desmet',
    role: 'Airbnb Host',
    content:
      'De planning is flexibel en het team is uiterst professioneel. Ze controleren zelfs of er schade is na elke check-out. Echt een geruststelling!',
    rating: 5,
  },
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const review = REVIEWS[activeIndex];

  const moveReview = (direction: number) => {
    setActiveIndex((current) => (current + direction + REVIEWS.length) % REVIEWS.length);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;

    const distance = event.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(distance) > 45) moveReview(distance < 0 ? 1 : -1);
    touchStartX.current = null;
  };

  return (
    <section id="reviews" className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto max-w-[1100px] px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="mx-auto max-w-[560px] text-center"
        >
          <div className="mb-3 inline-flex items-center rounded-md bg-primary px-2.5 py-1 text-[10px] font-medium text-primary-foreground">
            Reviews
          </div>
          <h2 className="font-sans text-[30px] font-normal leading-[1.05] tracking-[-0.045em] text-foreground sm:text-[40px]">
            Wat Onze Klanten Zeggen
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-foreground/70 sm:text-sm">
            Meer dan 500 tevreden klanten in Oostende en omstreken.
          </p>
        </motion.div>

        <div
          className="relative mx-auto mt-9 max-w-[760px] touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={review.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="relative min-h-[250px] rounded-[1.25rem] bg-secondary/55 px-6 py-7 sm:min-h-[230px] sm:px-12 sm:py-9"
              aria-live="polite"
            >
              <Quote className="absolute right-6 top-6 h-14 w-14 text-primary/10 sm:right-10 sm:top-8 sm:h-20 sm:w-20" />

              <div className="relative z-10 flex gap-1 text-cta">
                {Array.from({ length: review.rating }).map((_, index) => (
                  <Star key={index} size={16} className="fill-current sm:h-[18px] sm:w-[18px]" />
                ))}
              </div>

              <p className="relative z-10 mt-6 max-w-[610px] font-sans text-[17px] leading-[1.4] tracking-[-0.02em] text-foreground sm:text-[22px]">
                “{review.content}”
              </p>

              <div className="relative z-10 mt-7 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                  {review.name
                    .split(' ')
                    .map((part) => part[0])
                    .join('')}
                </div>
                <div>
                  <h3 className="text-xs font-medium text-foreground">{review.name}</h3>
                  <p className="mt-0.5 text-[10px] text-foreground/60">{review.role}</p>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => moveReview(-1)}
            aria-label="Vorige testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-[6px] bg-primary text-primary-foreground transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <ArrowLeft size={17} strokeWidth={2} />
          </button>

          <div className="flex items-center gap-1.5" aria-label={`Testimonial ${activeIndex + 1} van ${REVIEWS.length}`}>
            {REVIEWS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Toon testimonial van ${item.name}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                className={`h-1.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  index === activeIndex ? 'w-6 bg-primary' : 'w-1.5 bg-primary/25'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => moveReview(1)}
            aria-label="Volgende testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-[6px] bg-primary text-primary-foreground transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <ArrowRight size={17} strokeWidth={2} />
          </button>
        </div>
      </div>
    </section>
  );
}