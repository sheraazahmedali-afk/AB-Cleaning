import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Trophy, ShieldCheck } from 'lucide-react';
import heroImg1 from '@assets/generated_images/service-deep.jpg';
import heroImg2 from '@assets/generated_images/hero-living-room.jpg';

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-24 overflow-hidden bg-background">
      <div className="container mx-auto px-6 lg:px-12 max-w-[1400px]">
        {/* Top Content */}
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-24 mb-16 items-start lg:items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium mb-6">
              <MapPin size={16} />
              <span>Actief In De Kustregio</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-[64px] font-medium font-sans leading-[1.1] text-foreground tracking-tight">
              Ramenwasser &<br />
              Schoonmaak In Oostende
            </h1>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 max-w-lg lg:pt-8"
          >
            <p className="text-lg md:text-xl text-foreground/80 mb-8 leading-relaxed">
              Gespecialiseerd in vakantiehuizen, Airbnb's en gemene delen. Meer dan 6 jaar ervaring aan de kust.
            </p>
            
            <a 
              href="#contact" 
              className="inline-flex items-center gap-2 bg-cta text-cta-foreground px-8 py-4 rounded-xl text-lg font-medium hover:bg-cta/90 transition-all hover:-translate-y-1 shadow-sm group mb-8"
            >
              Offerte aanvragen
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>

            <div className="flex flex-col sm:flex-row gap-8 sm:gap-12">
              <div className="flex items-start gap-3">
                <div className="text-primary mt-1 p-2 bg-primary/10 rounded-full">
                  <Trophy size={20} />
                </div>
                <div>
                  <p className="font-bold text-foreground">500+</p>
                  <p className="text-sm text-foreground/70">Tevreden klanten</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-primary mt-1 p-2 bg-primary/10 rounded-full">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="font-bold text-foreground">100%</p>
                  <p className="text-sm text-foreground/70">Tevredenheidsgarantie</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Images */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row gap-6 h-[400px] md:h-[500px]"
        >
          <div className="w-full md:w-1/3 h-full rounded-[2rem] overflow-hidden">
            <img 
              src={heroImg1} 
              alt="Schoonmaak badkamer" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-full md:w-2/3 h-full rounded-[2rem] overflow-hidden">
            <img 
              src={heroImg2} 
              alt="Schoonmaak woonkamer" 
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
