import { motion } from 'framer-motion';
import phoneIcon from '@assets/Group_33910_1787917988995.svg';
import discussIcon from '@assets/Group_33909_1787917988995.svg';
import calendarIcon from '@assets/Group_33911_1787917988995.svg';
import resultIcon from '@assets/Group_33912_1787917988996.svg';

const STEPS = [
  {
    title: 'U Neemt Contact Op',
    description: 'Bel of stuur een bericht voor uw aanvraag',
    icon: phoneIcon,
  },
  {
    title: 'We Bespreken Uw Wensen',
    description: 'Gratis offerte en persoonlijk advies',
    icon: discussIcon,
  },
  {
    title: 'We Plannen Een Afspraak',
    description: 'Op een moment dat u schikt',
    icon: calendarIcon,
  },
  {
    title: 'Perfect Resultaat',
    description: 'Geniet van een vlekkeloos resultaat',
    icon: resultIcon,
  },
];

function ProcessArrow() {
  return (
    <svg
      viewBox="0 0 220 60"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute left-[calc(50%+36px)] top-0 hidden h-[60px] w-[calc(100%-72px)] lg:block"
    >
      <path
        d="M 8 43 C 50 3, 170 3, 212 43"
        fill="none"
        stroke="white"
        strokeWidth="2.5"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />
      <path
        d="M 202 35 L 212 43 L 201 48"
        fill="none"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CTA() {
  return (
    <section id="contact" className="bg-background px-6 py-14 sm:py-20 lg:px-12 lg:py-24">
      <div className="container mx-auto max-w-[1720px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[1.15rem] bg-primary px-6 py-10 text-primary-foreground sm:px-10 sm:py-12 lg:px-12 lg:py-11"
        >
          <div className="relative z-10 text-center">
            <div className="mb-3 inline-flex items-center rounded-[4px] bg-cta px-2.5 py-1 text-xs font-medium text-cta-foreground">
              Onze Aanpak
            </div>
            <h2 className="font-sans text-[32px] font-normal leading-none tracking-[-0.045em] text-primary-foreground sm:text-[46px] lg:text-[56px]">
              Hoe We Te Werk Gaan
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] text-[10px] leading-[1.35] text-primary-foreground/90 sm:text-xs">
              Snel duidelijk en zonder gedoe. Zo simpel is het om te genieten van een schoon resultaat.
            </p>
          </div>

          <div className="relative z-10 mt-9 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-4">
            {STEPS.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative flex flex-col items-center text-center"
              >
                {index < STEPS.length - 1 && (
                  <ProcessArrow />
                )}

                <div className="flex h-[64px] w-[64px] items-center justify-center rounded-[10px] bg-white">
                  <img src={step.icon} alt="" className="h-8 w-8 object-contain" />
                </div>
                <h3 className="mt-4 text-base font-medium leading-tight text-primary-foreground">
                  {step.title}
                </h3>
                <p className="mt-1 max-w-[180px] text-[9px] leading-[1.25] text-primary-foreground/90 sm:text-[10px]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}