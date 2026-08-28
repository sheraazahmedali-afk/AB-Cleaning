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

export function CTA() {
  return (
    <section id="contact" className="bg-background px-6 py-14 sm:py-20 lg:px-12 lg:py-24">
      <div className="container mx-auto max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[1.15rem] bg-primary px-6 py-10 text-primary-foreground sm:px-10 sm:py-12 lg:px-12 lg:py-11"
        >
          <div className="relative z-10 text-center">
            <div className="mb-3 inline-flex items-center rounded-[4px] bg-cta px-2.5 py-1 text-[9px] font-medium text-cta-foreground sm:text-[10px]">
              Onze Aanpak
            </div>
            <h2 className="font-sans text-[29px] font-normal leading-none tracking-[-0.045em] text-primary-foreground sm:text-[38px] lg:text-[42px]">
              Hoe We Te Werk Gaan
            </h2>
            <p className="mx-auto mt-3 max-w-[440px] text-[9px] leading-[1.35] text-primary-foreground/90 sm:text-[11px]">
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
                  <span
                    aria-hidden="true"
                    className="absolute left-[calc(50%+42px)] top-[16px] hidden h-5 w-[calc(100%-84px)] -skew-y-[15deg] rounded-[50%] border-t-2 border-dashed border-white/90 lg:block"
                  >
                    <span className="absolute -right-1 -top-[6px] h-2 w-2 rotate-45 border-r-2 border-t-2 border-white/90" />
                  </span>
                )}

                <div className="flex h-[52px] w-[52px] items-center justify-center rounded-[8px] bg-white">
                  <img src={step.icon} alt="" className="h-7 w-7 object-contain" />
                </div>
                <h3 className="mt-4 text-[11px] font-medium leading-tight text-primary-foreground sm:text-xs">
                  {step.title}
                </h3>
                <p className="mt-1 max-w-[150px] text-[8px] leading-[1.25] text-primary-foreground/90 sm:text-[9px]">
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