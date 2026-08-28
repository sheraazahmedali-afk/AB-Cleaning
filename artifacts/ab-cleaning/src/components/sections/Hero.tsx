import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Trophy, ShieldCheck } from 'lucide-react';
import heroImg1 from '@assets/generated_images/service-deep.jpg';
import heroImg2 from '@assets/generated_images/hero-living-room.jpg';
import heroImg3 from '@assets/generated_images/service-standard.jpg';
import heroImg4 from '@assets/generated_images/service-move.jpg';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background pb-14 pt-28 sm:pb-16 sm:pt-32">
      <div className="container mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="mb-10 grid items-start gap-8 lg:mb-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.7fr)] lg:gap-16">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[720px]"
          >
            <div className="mb-5 inline-flex items-center gap-1.5 rounded-md bg-primary px-2.5 py-1 text-[11px] font-medium text-primary-foreground sm:text-xs">
              <MapPin size={13} />
              <span>Actief In De Kustregio</span>
            </div>
            
            <h1 className="max-w-[760px] font-sans text-[40px] font-normal leading-[0.99] tracking-[-0.055em] text-foreground sm:text-[42px] lg:text-[42px] xl:text-[58px]">
              Ramenwasser &<br />
              Schoonmaak In Oostende
            </h1>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[390px] lg:pt-1"
          >
            <p className="mb-5 text-xs font-normal leading-[1.3] text-foreground/80 sm:text-[13px]">
              Gespecialiseerd in vakantiehuizen, Airbnb's en gemene delen. Meer dan 6 jaar ervaring aan de kust.
            </p>
            
            <a 
              href="#contact" 
              className="group mb-5 inline-flex items-center gap-2 rounded-lg bg-cta px-4 py-2 text-xs font-medium text-cta-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:bg-cta/90 sm:px-5 sm:py-2.5"
            >
              Offerte aanvragen
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>

            <div className="flex flex-wrap gap-x-7 gap-y-3 sm:gap-x-8">
              <div className="flex items-start gap-2">
                <div className="mt-0.5 rounded-md bg-primary/10 p-1.5 text-primary">
                  <Trophy size={15} />
                </div>
                <div>
                  <p className="text-[11px] font-bold leading-tight text-foreground sm:text-xs">500+</p>
                  <p className="text-[9px] leading-tight text-foreground/70 sm:text-[10px]">Tevreden klanten</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="mt-0.5 rounded-md bg-primary/10 p-1.5 text-primary">
                  <ShieldCheck size={15} />
                </div>
                <div>
                  <p className="text-[11px] font-bold leading-tight text-foreground sm:text-xs">100%</p>
                  <p className="text-[9px] leading-tight text-foreground/70 sm:text-[10px]">Tevredenheidsgarantie</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-[0.8fr_1.65fr_0.8fr] gap-2.5 sm:gap-3"
        >
          <div className="h-[154px] overflow-hidden rounded-[1rem] sm:h-[210px] lg:h-[250px]">
            <img src={heroImg1} alt="Schoonmaak keuken" className="h-full w-full object-cover" />
          </div>
          <div className="h-[154px] overflow-hidden rounded-[1rem] sm:h-[210px] lg:h-[250px]">
            <img src={heroImg3} alt="Opgeruimde slaapkamer" className="h-full w-full object-cover object-center" />
          </div>
          <div className="h-[154px] overflow-hidden rounded-[1rem] sm:h-[210px] lg:h-[250px]">
            <img src={heroImg4} alt="Lichte ruimte met ramen" className="h-full w-full object-cover" />
          </div>
          <div className="h-[112px] overflow-hidden rounded-[1rem] sm:h-[150px] lg:h-[190px]">
            <img src={heroImg2} alt="Schoonmaak woonkamer" className="h-full w-full object-cover" />
          </div>
          <div className="h-[112px] overflow-hidden rounded-[1rem] sm:h-[150px] lg:h-[190px]">
            <img src={heroImg1} alt="Schoonmaak keuken" className="h-full w-full object-cover object-bottom" />
          </div>
          <div className="h-[112px] overflow-hidden rounded-[1rem] sm:h-[150px] lg:h-[190px]">
            <img src={heroImg3} alt="Opgeruimde slaapkamer" className="h-full w-full object-cover object-bottom" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
