import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { SiteArrow } from '@/components/ui/site-arrow';

const REVIEWS = [
  {
    id: 1,
    name: 'R Singh',
    role: 'Local Guide · 7 maanden geleden',
    initials: 'R',
    avatarClass: 'bg-white text-foreground',
    content:
      'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.',
  },
  {
    id: 2,
    name: 'Mladen Ickovski',
    role: 'een jaar geleden',
    initials: 'M',
    avatarClass: 'bg-[#b9a17d] text-white',
    content:
      'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.',
  },
  {
    id: 3,
    name: 'Christine Bosch',
    role: '2 jaar geleden',
    initials: 'C',
    avatarClass: 'bg-[#262626] text-white',
    content:
      'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.',
  },
  {
    id: 4,
    name: 'Anja Vermeulen',
    role: 'Local Guide · 2 maanden geleden',
    initials: 'A',
    avatarClass: 'bg-[#d2b79a] text-white',
    content:
      'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
  },
  {
    id: 5,
    name: 'Thomas De Smet',
    role: '3 maanden geleden',
    initials: 'T',
    avatarClass: 'bg-[#6f806c] text-white',
    content:
      'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
  },
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [cardOffset, setCardOffset] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);
  const firstCardRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const measureCard = () => {
      if (!firstCardRef.current) return;
      const gap = parseFloat(getComputedStyle(firstCardRef.current.parentElement as HTMLElement).columnGap) || 16;
      setCardOffset(firstCardRef.current.getBoundingClientRect().width + gap);
    };

    measureCard();
    window.addEventListener('resize', measureCard);
    return () => window.removeEventListener('resize', measureCard);
  }, []);

  const moveReview = (direction: number) => {
    setActiveIndex((current) => (current + direction + REVIEWS.length) % REVIEWS.length);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(distance) > 45) moveReview(distance < 0 ? 1 : -1);
    touchStartX.current = null;
  };

  return (
    <section id="reviews" className="overflow-hidden bg-background py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto max-w-[1720px] px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="mx-auto max-w-[620px] text-center"
        >
          <div className="mb-3 inline-flex items-center rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground">
            Reviews
          </div>
          <h2 className="font-sans text-[36px] font-normal leading-none tracking-[-0.05em] text-foreground sm:text-[48px] lg:text-[56px]">
            Wat Klanten Zeggen
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-foreground/75 sm:text-sm">
            Ontdek waarom onze klanten voor ons kiezen.
          </p>
        </motion.div>

        <div
          ref={viewportRef}
          className="mt-9 overflow-hidden lg:overflow-visible"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <motion.div
            animate={{ x: cardOffset ? -(activeIndex * cardOffset) : 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex gap-4"
          >
            {[...REVIEWS, ...REVIEWS.slice(0, 3)].map((review, index) => (
              <article
                key={`${review.id}-${index}`}
                ref={index === 0 ? firstCardRef : undefined}
                className="flex aspect-[1.16] h-auto w-[calc(100%_-_16px)] flex-none flex-col rounded-[1rem] bg-[#FFF0CC] p-4 sm:p-5 lg:w-[calc((100%_-_32px)/3)]"
              >
                <div className="flex gap-0.5 text-[#F2A500]" aria-label="5 sterren">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} size={12} className="fill-current sm:h-[13px] sm:w-[13px]" />
                  ))}
                </div>

                <p className="mt-3 line-clamp-7 text-[11px] leading-[1.42] text-foreground sm:text-xs lg:text-sm">
                  {review.content}
                </p>

                <div className="mt-auto flex items-center gap-2.5 pt-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[11px] font-medium ${review.avatarClass}`}
                    aria-hidden="true"
                  >
                    {review.initials}
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold leading-tight text-foreground sm:text-sm">{review.name}</h3>
                    <p className="mt-0.5 text-[10px] leading-tight text-foreground/75 sm:text-xs">{review.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => moveReview(-1)}
            aria-label="Vorige testimonial"
            className="flex h-9 w-9 items-center justify-center rounded-[6px] bg-primary text-primary-foreground transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <SiteArrow direction="left" color="light" className="w-[18px]" />
          </button>

          <div className="flex items-center gap-1.5" aria-label={`Testimonial ${activeIndex + 1} van ${REVIEWS.length}`}>
            {REVIEWS.map((review, index) => (
              <button
                key={review.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Toon testimonial van ${review.name}`}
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
            className="flex h-9 w-9 items-center justify-center rounded-[6px] bg-primary text-primary-foreground transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <SiteArrow color="light" className="w-[18px]" />
          </button>
        </div>
      </div>
    </section>
  );
}