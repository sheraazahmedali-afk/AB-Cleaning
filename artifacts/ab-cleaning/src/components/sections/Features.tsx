import { CheckCircle2 } from 'lucide-react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import aboutImage from '@assets/Mask_group_(1)_1787917391243.png';

const CHECKLIST = [
  'Aan de kust',
  'Gespecialiseerd in diverse reinigingstechnieken',
  'Particulieren en bedrijven',
];

const STATS = [
  { value: 6, suffix: '+', label: 'Jaar Ervaring', detail: 'Aan de kust' },
  { value: 70, suffix: '+', label: 'Klanten', detail: 'Tevreden klanten' },
  { value: 500, suffix: '+', label: 'Schoongemaakte', detail: 'ruimtes' },
  { value: 98, suffix: '%', label: 'Tevreden', detail: 'klanten' },
];

function AnimatedStat({
  value,
  suffix,
  isInView,
}: {
  value: number;
  suffix: string;
  isInView: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    if (shouldReduceMotion) {
      setDisplayValue(value);
      return;
    }

    const controls = animate(0, value, {
      duration: 1.4,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [isInView, shouldReduceMotion, value]);

  return (
    <motion.span>
      {displayValue}
      {suffix}
    </motion.span>
  );
}

export function Features() {
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.35 });

  return (
    <section id="over-ons" className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto grid max-w-[1720px] items-center gap-10 px-6 lg:grid-cols-[1.2fr_1fr] lg:gap-12 lg:px-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-5 inline-flex items-center rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground">
            Over Ons
          </div>

          <h2 className="mb-4 max-w-[700px] font-sans text-[36px] font-normal leading-[1.02] tracking-[-0.05em] text-foreground sm:text-[48px] lg:text-[56px]">
            Kwaliteit Van Aan De Kust
          </h2>

          <div className="max-w-[620px] space-y-4 text-[1.2rem] leading-[1.35] text-foreground/80">
            <p>
              Met meer dan 6 jaar ervaring zijn wij uitgegroeid tot een vertrouwde naam in de regio. Wij combineren technische expertise met een sterke focus op de specifieke noden van onze klanten.
            </p>
            <p>
              Of het nu gaat om een particulier woonhuis of een commercieel pand, wij streven bij elke opdracht naar perfectie.
            </p>
          </div>

          <div className="mt-5 w-full max-w-[430px] rounded-[10px] border border-[#248c2126] bg-[#248c211a] px-4 py-3">
            <ul className="space-y-2">
              {CHECKLIST.map((item) => (
                <li key={item} className="flex items-center gap-3 text-base leading-tight text-foreground/80">
                  <CheckCircle2 size={20} className="shrink-0 text-primary" />
                  <span className="lg:whitespace-nowrap">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div ref={statsRef} className="mt-5 grid w-full max-w-[520px] grid-cols-2 gap-x-8 gap-y-5">
            {STATS.map((stat) => (
              <div key={stat.value + stat.label} className="flex min-w-0 items-center gap-2">
                <span className="shrink-0 font-sans text-[38px] font-normal leading-none tracking-[-0.06em] text-foreground sm:text-[58px]">
                  <AnimatedStat value={stat.value} suffix={stat.suffix} isInView={statsInView} />
                </span>
                <span className="min-w-0 text-xs leading-[1.1] text-foreground/75 sm:text-sm lg:whitespace-nowrap">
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